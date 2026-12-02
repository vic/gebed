// Package events derives what changed in a repo from two snapshots of it. The
// repo (beads and comments) is the shared truth, so every gebed server, given
// the same two snapshots, derives the same events.
package events

import (
	"fmt"
	"slices"
	"strings"
	"time"
	"unicode/utf8"

	"gebed/internal/dag"
	"gebed/internal/model"
)

// Kind is what happened: a closed set.
type Kind string

const (
	Created  Kind = "created"
	Closed   Kind = "closed"
	Reopened Kind = "reopened"
	Status   Kind = "status"
	Stage    Kind = "stage"
	Owner    Kind = "owner"
	Priority Kind = "priority"
	Wave     Kind = "wave"
	Weight   Kind = "weight"
	Moved    Kind = "moved"
	Needs    Kind = "needs"
	Comment  Kind = "comment"
	Run      Kind = "run"
	Report   Kind = "report"
	RingDone Kind = "ring-done"
	Blocked  Kind = "blocked"
	Plan     Kind = "plan"
)

// Event is one change. Seq and At (unless the change carries its own time) are
// set by whoever keeps the log.
type Event struct {
	Seq       int64     `json:"seq"`
	At        time.Time `json:"at"`
	Repo      string    `json:"repo"`
	Bead      string    `json:"bead"`
	Title     string    `json:"title"`
	Kind      Kind      `json:"kind"`
	Text      string    `json:"text"`
	Actor     string    `json:"actor"`
	Important bool      `json:"important"`
}

// Snapshot is one repo at one moment: its beads, edges and comments by bead id.
type Snapshot struct {
	Repo     string
	Beads    []model.Bead
	Edges    []model.Edge
	Comments map[string][]model.Comment
}

// Diff lists what changed from old to cur. A nil old is the baseline of a
// repo: it yields nothing.
func Diff(old, cur *Snapshot) []Event {
	if old == nil || cur == nil {
		return nil
	}
	ob := byID(old.Beads)
	var out []Event
	ev := func(b model.Bead, k Kind, text string) *Event {
		out = append(out, Event{Repo: cur.Repo, Bead: b.ID.String(), Title: b.Title, Kind: k, Text: text})
		return &out[len(out)-1]
	}
	for _, b := range cur.Beads {
		id := b.ID.String()
		o, had := ob[id]
		if !had {
			ev(b, Created, b.Title)
		} else {
			diffBead(o, b, old, cur, ev)
		}
		known := map[string]bool{}
		for _, c := range old.Comments[id] {
			known[c.ID] = true
		}
		for _, c := range cur.Comments[id] {
			if !known[c.ID] {
				commentEvent(c, ev(b, Comment, ""))
			}
		}
	}
	out = append(out, planEvents(old, cur, ob)...)
	out = append(out, ringDone(old, cur)...)
	return out
}

func byID(bs []model.Bead) map[string]model.Bead {
	m := make(map[string]model.Bead, len(bs))
	for _, b := range bs {
		m[b.ID.String()] = b
	}
	return m
}

func diffBead(o, b model.Bead, old, cur *Snapshot, ev func(model.Bead, Kind, string) *Event) {
	if o.Status != b.Status {
		switch {
		case b.Status == model.Closed:
			ev(b, Closed, b.CloseReason)
		case o.Status == model.Closed:
			ev(b, Reopened, "")
		case b.Status == model.Blocked:
			ev(b, Blocked, o.Status.String()+" -> blocked").Important = true
		default:
			ev(b, Status, o.Status.String()+" -> "+b.Status.String())
		}
	}
	if b.Assignee != o.Assignee {
		ev(b, Owner, o.Assignee+" -> "+b.Assignee)
	}
	if b.Priority != o.Priority {
		ev(b, Priority, fmt.Sprintf("P%d -> P%d", o.Priority.Int(), b.Priority.Int()))
	}
	for _, k := range []struct {
		key  string
		kind Kind
	}{{"stage", Stage}, {"wave", Wave}, {"weight", Weight}} {
		if a, c := labelsOf(o.Labels, k.key), labelsOf(b.Labels, k.key); a != c {
			ev(b, k.kind, a+" -> "+c)
		}
	}
	id := b.ID.String()
	if a, c := edgesFrom(old.Edges, id, model.ParentChild), edgesFrom(cur.Edges, id, model.ParentChild); a != c {
		ev(b, Moved, a+" -> "+c)
	}
	oe, ne := edgeSet(old.Edges, id, model.Blocks), edgeSet(cur.Edges, id, model.Blocks)
	var parts []string
	for _, e := range ne {
		if !slices.Contains(oe, e) {
			parts = append(parts, "+"+e)
		}
	}
	for _, e := range oe {
		if !slices.Contains(ne, e) {
			parts = append(parts, "-"+e)
		}
	}
	if len(parts) > 0 {
		ev(b, Needs, strings.Join(parts, " "))
	}
}

// labelsOf joins the values of the key:* labels of a bead.
func labelsOf(labels []string, key string) string {
	var vs []string
	for _, l := range labels {
		if v, ok := strings.CutPrefix(l, key+":"); ok {
			vs = append(vs, v)
		}
	}
	slices.Sort(vs)
	return strings.Join(vs, ",")
}

func edgeSet(es []model.Edge, from string, t model.DepType) []string {
	var out []string
	for _, e := range es {
		if e.Type == t && e.From.String() == from {
			out = append(out, refString(e.To))
		}
	}
	slices.Sort(out)
	return out
}

func edgesFrom(es []model.Edge, from string, t model.DepType) string {
	return strings.Join(edgeSet(es, from, t), ",")
}

func refString(r model.Ref) string {
	if r.Project != "" {
		return r.Project + ":" + r.ID.String()
	}
	return r.ID.String()
}

func commentEvent(c model.Comment, e *Event) {
	body := c.Body.String()
	e.Actor, e.At = c.Author.String(), c.Created
	first, rest, _ := strings.Cut(body, "\n")
	switch {
	case strings.HasPrefix(body, "run: "):
		e.Kind, e.Text = Run, strings.TrimSpace(rest)
	case strings.HasPrefix(body, "report: "):
		e.Kind = Report
		if r, ok, err := model.ParseReport(body); ok && err == nil {
			e.Text = "outcome " + r.Outcome.String()
			e.Important = r.Outcome == model.Failure || r.Outcome == model.Stuck
		} else {
			e.Kind, e.Text = Comment, cut(first)
		}
	default:
		e.Text = cut(body)
	}
}

func cut(s string) string {
	if utf8.RuneCountInString(s) <= 140 {
		return s
	}
	return string([]rune(s)[:140])
}

// ancestors are the parents of id by parent-child edges, transitively.
func ancestors(es []model.Edge, id string) []string {
	var out []string
	for todo := []string{id}; len(todo) > 0; todo = todo[1:] {
		for _, e := range es {
			if p := e.To.ID.String(); e.Type == model.ParentChild && e.To.Project == "" && e.From.String() == todo[0] && !slices.Contains(out, p) && p != id {
				out = append(out, p)
				todo = append(todo, p)
			}
		}
	}
	return out
}

func isRing(b model.Bead) bool {
	return b.Kind == model.Epic && slices.Contains(b.Labels, dag.RingLabel)
}

func underRing(s *Snapshot, bs map[string]model.Bead, id string) bool {
	return slices.ContainsFunc(ancestors(s.Edges, id), func(a string) bool { return isRing(bs[a]) })
}

// planEvents is one event when the ring plan changed: parent-child or blocks
// edges added or removed, or beads created or removed under a ring.
func planEvents(old, cur *Snapshot, ob map[string]model.Bead) []Event {
	cb := byID(cur.Beads)
	key := func(e model.Edge) string { return e.From.String() + " " + e.Type.String() + " " + refString(e.To) }
	set := func(s *Snapshot) map[string]bool {
		m := map[string]bool{}
		for _, e := range s.Edges {
			if e.Type == model.ParentChild || e.Type == model.Blocks {
				m[key(e)] = true
			}
		}
		return m
	}
	os, ns := set(old), set(cur)
	added, removed, made, gone := 0, 0, 0, 0
	for k := range ns {
		if !os[k] {
			added++
		}
	}
	for k := range os {
		if !ns[k] {
			removed++
		}
	}
	for id := range cb {
		if _, ok := ob[id]; !ok && underRing(cur, cb, id) {
			made++
		}
	}
	for id := range ob {
		if _, ok := cb[id]; !ok && underRing(old, ob, id) {
			gone++
		}
	}
	if added+removed+made+gone == 0 {
		return nil
	}
	return []Event{{Repo: cur.Repo, Kind: Plan, Important: true,
		Text: fmt.Sprintf("%d edges added, %d removed, %d beads created, %d removed", added, removed, made, gone)}}
}

// ringDone is an event for each ring epic that is done in cur and was not in
// old: closed itself, or every bead under it closed.
func ringDone(old, cur *Snapshot) []Event {
	was, now := doneRings(old), doneRings(cur)
	var out []Event
	for _, b := range cur.Beads {
		if id := b.ID.String(); now[id] && !was[id] {
			out = append(out, Event{Repo: cur.Repo, Bead: id, Title: b.Title, Kind: RingDone, Important: true, Text: "ring done"})
		}
	}
	return out
}

func doneRings(s *Snapshot) map[string]bool {
	bs := byID(s.Beads)
	kids := map[string][]string{}
	for _, b := range s.Beads {
		for _, a := range ancestors(s.Edges, b.ID.String()) {
			kids[a] = append(kids[a], b.ID.String())
		}
	}
	done := map[string]bool{}
	for id, b := range bs {
		if !isRing(b) {
			continue
		}
		all := len(kids[id]) > 0
		for _, k := range kids[id] {
			all = all && bs[k].Status == model.Closed
		}
		done[id] = b.Status == model.Closed || all
	}
	return done
}
