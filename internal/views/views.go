// Package views computes the boards of a repo (kanban, roadmap, waves, matrix)
// once, so the web UI and agents read the same columns. Each column carries the
// op that moves a bead into it.
package views

import (
	"cmp"
	"fmt"
	"slices"
	"strconv"
	"strings"
	"time"

	"gebed/internal/model"
)

// Column is one lane of a board.
type Column struct {
	Title  string         `json:"title"`
	Accent string         `json:"accent"`
	Note   string         `json:"note"`
	IDs    []string       `json:"ids"`
	Move   map[string]any `json:"move"`
	Cells  []Cell         `json:"cells"`
}

// Cell is one matrix cell of a row.
type Cell struct {
	Title string         `json:"title"`
	IDs   []string       `json:"ids"`
	Move  map[string]any `json:"move"`
}

// phase is where a bead stands in its life; the int order is the wave sort order.
type phase int

const (
	active phase = iota
	verifying
	verified
	ready
	waiting
	blocked
	parked
	done
	dropped
)

type bead struct {
	id     string
	prio   int
	frees  int
	weight int
	wave   int // 0 = none
	due    *time.Time
	closed time.Time
	phase  phase
	live   bool // not closed, not tombstone
	status model.Status
}

// phaseOf is the one place that reads status and stage labels.
func phaseOf(b model.Bead, hasOpenBlock bool) phase {
	switch {
	case b.Status == model.Tombstone:
		return dropped
	case b.Status == model.Closed:
		return done
	case slices.Contains(b.Labels, "stage:verified"):
		return verified
	case slices.Contains(b.Labels, "stage:verifying"):
		return verifying
	case b.Status == model.InProgress:
		return active
	case b.Status == model.Blocked:
		return blocked
	case b.Status == model.Deferred, b.Status == model.Draft:
		return parked
	case hasOpenBlock:
		return waiting
	}
	return ready
}

func labelInt(labels []string, key string) int {
	for _, l := range labels {
		if v, ok := strings.CutPrefix(l, key+":"); ok {
			if n, err := strconv.Atoi(v); err == nil {
				return n
			}
		}
	}
	return 0
}

func load(beads []model.Bead, edges []model.Edge, frees map[string]int) []bead {
	byID := map[string]model.Bead{}
	for _, b := range beads {
		byID[b.ID.String()] = b
	}
	openBlock := map[string]bool{}
	for _, e := range edges {
		if e.Type != model.Blocks {
			continue
		}
		if e.To.Project == "" {
			if t, ok := byID[e.To.ID.String()]; ok && t.Status == model.Closed {
				continue
			}
		}
		openBlock[e.From.String()] = true
	}
	out := make([]bead, 0, len(beads))
	for _, b := range beads {
		id := b.ID.String()
		x := bead{id: id, prio: b.Priority.Int(), frees: frees[id], weight: labelInt(b.Labels, "weight"),
			wave: labelInt(b.Labels, "wave"), due: b.Due, status: b.Status, phase: phaseOf(b, openBlock[id])}
		x.live = x.phase != done && x.phase != dropped
		if b.Closed != nil {
			x.closed = *b.Closed
		}
		if x.phase != dropped {
			out = append(out, x)
		}
	}
	return out
}

func byFreesThenPrio(a, b bead) int {
	return cmp.Or(cmp.Compare(b.frees, a.frees), cmp.Compare(a.prio, b.prio), cmp.Compare(a.id, b.id))
}

func ids(bs []bead) []string {
	out := make([]string, 0, len(bs))
	for _, b := range bs {
		out = append(out, b.id)
	}
	return out
}

func where(bs []bead, keep func(bead) bool) []bead {
	var out []bead
	for _, b := range bs {
		if keep(b) {
			out = append(out, b)
		}
	}
	return out
}

func op(kv ...string) map[string]any {
	m := map[string]any{}
	for i := 0; i+1 < len(kv); i += 2 {
		m[kv[i]] = kv[i+1]
	}
	return m
}

// Board computes one view; false means the view is unknown.
func Board(view string, beads []model.Bead, edges []model.Edge, frees map[string]int, today time.Time) ([]Column, bool) {
	bs := load(beads, edges, frees)
	switch view {
	case "kanban":
		return kanban(bs), true
	case "roadmap":
		return roadmap(bs, today), true
	case "waves":
		return waves(bs), true
	case "matrix":
		return matrix(bs), true
	}
	return nil, false
}

func kanban(bs []bead) []Column {
	lanes := []struct {
		p             phase
		title, accent string
		stage         string
	}{
		{waiting, "Waiting", "waiting", "ready"}, {ready, "Ready", "ready", "ready"}, {active, "Active", "active", "active"},
		{verifying, "Verifying", "verifying", "verifying"}, {verified, "Verified", "verified", "verified"},
		{done, "Done", "done", "done"}, {blocked, "Blocked", "blocked", "blocked"}, {parked, "Parked", "deferred", "parked"},
	}
	out := make([]Column, 0, len(lanes))
	for _, l := range lanes {
		in := where(bs, func(b bead) bool { return b.phase == l.p })
		if l.p == done {
			slices.SortFunc(in, func(a, b bead) int { return cmp.Or(b.closed.Compare(a.closed), cmp.Compare(a.id, b.id)) })
		} else {
			slices.SortFunc(in, byFreesThenPrio)
		}
		out = append(out, Column{Title: l.title, Accent: l.accent, IDs: ids(in), Move: op("op", "setStage", "stage", l.stage), Cells: []Cell{}})
	}
	return out
}

// dueIn is whole calendar days from today to due, in today's zone.
func dueIn(due, today time.Time) int {
	day := func(t time.Time) time.Time {
		y, m, d := t.In(today.Location()).Date()
		return time.Date(y, m, d, 0, 0, 0, 0, time.UTC)
	}
	return int(day(due).Sub(day(today)) / (24 * time.Hour))
}

func roadmap(bs []bead, today time.Time) []Column {
	soon := func(b bead, days int) bool { return b.due != nil && dueIn(*b.due, today) <= days }
	live := where(bs, func(b bead) bool { return b.live })
	isNow := func(b bead) bool {
		return b.status == model.InProgress || b.status == model.Blocked || (b.status == model.Open && soon(b, 14))
	}
	now := where(live, isNow)
	rest := where(live, func(b bead) bool { return !isNow(b) })
	next := where(rest, func(b bead) bool { return b.frees > 0 || b.prio <= 1 || soon(b, 42) })
	later := where(rest, func(b bead) bool { return b.frees <= 0 && b.prio > 1 && !soon(b, 42) })
	col := func(title, accent, note, status string, in []bead) Column {
		slices.SortFunc(in, byFreesThenPrio)
		return Column{Title: title, Accent: accent, Note: note, IDs: ids(in), Move: op("op", "setStatus", "status", status), Cells: []Cell{}}
	}
	return []Column{
		col("Now", "doing", "in progress, blocked, or due in 2 weeks", "in_progress", now),
		col("Next", "open", "frees other work, urgent, or due in 6 weeks; most freeing first", "open", next),
		col("Later", "other", "everything else still open", "deferred", later),
	}
}

func waves(bs []bead) []Column {
	var nums []int
	for _, b := range bs {
		if b.wave != 0 && !slices.Contains(nums, b.wave) {
			nums = append(nums, b.wave)
		}
	}
	slices.Sort(nums)
	byPhase := func(a, b bead) int {
		return cmp.Or(cmp.Compare(a.phase, b.phase), cmp.Compare(a.prio, b.prio), cmp.Compare(a.id, b.id))
	}
	var out []Column
	for _, n := range nums {
		in := where(bs, func(b bead) bool { return b.wave == n })
		slices.SortFunc(in, byPhase)
		landed, pts, accent := 0, 0, "open"
		for _, b := range in {
			pts += b.weight
			if b.phase == done {
				landed++
			}
			if b.phase == active || b.phase == verifying || b.phase == verified {
				accent = "doing"
			}
		}
		if landed == len(in) {
			accent = "done"
		}
		out = append(out, Column{Title: fmt.Sprintf("Wave %d", n), Accent: accent, Note: fmt.Sprintf("%d/%d landed · %d pts", landed, len(in), pts),
			IDs: ids(in), Move: op("op", "setLabelValue", "key", "wave", "value", strconv.Itoa(n)), Cells: []Cell{}})
	}
	none := where(bs, func(b bead) bool { return b.live && b.wave == 0 })
	slices.SortFunc(none, byPhase)
	return append(out, Column{Title: "No wave", Accent: "other", Note: fmt.Sprintf("%d open", len(none)), IDs: ids(none),
		Move: op("op", "setLabelValue", "key", "wave", "value", ""), Cells: []Cell{}})
}

func impactOf(b bead) int {
	switch {
	case b.frees >= 5:
		return 0
	case b.frees >= 2:
		return 1
	case b.frees == 1:
		return 2
	case b.prio <= 1:
		return 3
	}
	return 4
}

func bucketOf(b bead) int {
	switch {
	case b.weight <= 0:
		return 0
	case b.weight <= 2:
		return 1
	case b.weight <= 5:
		return 2
	case b.weight <= 8:
		return 3
	}
	return 4
}

func matrix(bs []bead) []Column {
	rows := []string{"frees 5+", "frees 2–4", "frees 1", "urgent P0–P1", "the rest"}
	buckets := []string{"unweighed", "1–2 pts", "3–5 pts", "8 pts", "13+ pts"}
	weights := []string{"", "1", "3", "8", "13"}
	live := where(bs, func(b bead) bool { return b.live })
	slices.SortFunc(live, func(a, b bead) int { return cmp.Or(cmp.Compare(b.frees, a.frees), cmp.Compare(a.id, b.id)) })
	out := make([]Column, 0, len(rows))
	for r, title := range rows {
		c := Column{Title: title, Accent: "other", IDs: []string{}, Cells: []Cell{}}
		for k, bt := range buckets {
			in := ids(where(live, func(b bead) bool { return impactOf(b) == r && bucketOf(b) == k }))
			c.Cells = append(c.Cells, Cell{Title: bt, IDs: in, Move: op("op", "setLabelValue", "key", "weight", "value", weights[k])})
			c.IDs = append(c.IDs, in...)
		}
		out = append(out, c)
	}
	return out
}
