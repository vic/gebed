// Package dag audits the structure of a ring plan made of beads: rings are
// epics labelled "ring", children hang on parent-child edges, and needs are
// blocks edges. Levels are never stored, so they are never checked: they are
// derived from the needs.
package dag

import (
	"cmp"
	"fmt"
	"slices"
	"strings"

	"gebed/internal/model"
)

// Kind is the closed set of problems the audit reports.
type Kind struct{ s string }

var (
	Cycle       = Kind{"cycle"}
	Redundant   = Kind{"redundant"}
	RingSkip    = Kind{"ring-skip"}
	Backward    = Kind{"backward"}
	Unrefined   = Kind{"unrefined"}
	StatusOrder = Kind{"status-order"}
	StaleOwner  = Kind{"stale-owner"}
	Orphan      = Kind{"orphan"}
	NoOracle    = Kind{"no-oracle"}
)

func (k Kind) String() string { return k.s }

// Labels that carry plan state; see the gebed-pm skill.
const (
	RingLabel     = "ring"
	VerifiedLabel = "stage:verified"
	// OracleLine starts the description line that names the check of a bead.
	OracleLine = "Oracle:"
)

// Problem is one broken rule. Beads names the beads involved, in the order the
// text reads them.
type Problem struct {
	Kind  Kind
	Beads []string
	Text  string
}

type graph struct {
	bead     map[string]model.Bead
	needs    map[string][]string // a -> beads a needs (local blocks edges)
	parent   map[string]string   // child -> its parent (first parent-child edge)
	children map[string][]string
}

func build(bs []model.Bead, es []model.Edge) graph {
	g := graph{map[string]model.Bead{}, map[string][]string{}, map[string]string{}, map[string][]string{}}
	for _, b := range bs {
		if b.Status != model.Tombstone {
			g.bead[b.ID.String()] = b
		}
	}
	for _, e := range es {
		from, to := e.From.String(), e.To.ID.String()
		_, okF := g.bead[from]
		_, okT := g.bead[to]
		if e.To.Project != "" || !okF || !okT {
			continue
		}
		switch e.Type {
		case model.Blocks:
			g.needs[from] = append(g.needs[from], to)
		case model.ParentChild:
			if _, has := g.parent[from]; !has {
				g.parent[from] = to
				g.children[to] = append(g.children[to], from)
			}
		}
	}
	return g
}

func (g graph) ids() []string {
	ids := make([]string, 0, len(g.bead))
	for id := range g.bead {
		ids = append(ids, id)
	}
	slices.Sort(ids)
	return ids
}

func (g graph) closed(id string) bool { return g.bead[id].Status == model.Closed }
func (g graph) verified(id string) bool {
	return slices.Contains(g.bead[id].Labels, VerifiedLabel)
}
func (g graph) ring(id string) bool {
	b := g.bead[id]
	return b.Kind == model.Epic && slices.Contains(b.Labels, RingLabel)
}

// rings is the chain of ring ancestors of id, outermost first, id included
// when it is a ring. A parent loop stops at the first repeat.
func (g graph) rings(id string) []string {
	var chain []string
	seen := map[string]bool{}
	for cur, ok := id, true; ok && !seen[cur]; cur, ok = g.parent[cur] {
		seen[cur] = true
		if g.ring(cur) {
			chain = append(chain, cur)
		}
	}
	slices.Reverse(chain)
	return chain
}

// level is the longest needs path from ring r to rings that share its parent
// ring. A cycle counts each ring once, so it always ends.
func (g graph) level(r string, memo map[string]int, on map[string]bool) int {
	if l, ok := memo[r]; ok {
		return l
	}
	if on[r] {
		return 0
	}
	on[r] = true
	l := 0
	for _, n := range g.needs[r] {
		if g.ring(n) && g.parent[n] == g.parent[r] {
			l = max(l, 1+g.level(n, memo, on))
		}
	}
	on[r] = false
	memo[r] = l
	return l
}

// reaches reports whether b is reachable from a without the direct edge a->b.
func (g graph) reaches(a, b string) bool {
	seen := map[string]bool{a: true}
	stack := []string{}
	for _, n := range g.needs[a] {
		if n != b && !seen[n] {
			seen[n] = true
			stack = append(stack, n)
		}
	}
	for len(stack) > 0 {
		cur := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		if cur == b {
			return true
		}
		for _, n := range g.needs[cur] {
			if !seen[n] {
				seen[n] = true
				stack = append(stack, n)
			}
		}
	}
	return false
}

// cycles returns every strongly connected set of more than one bead, and every
// bead that needs itself (Tarjan).
func (g graph) cycles() [][]string {
	index, low, on := map[string]int{}, map[string]int{}, map[string]bool{}
	var stack []string
	var out [][]string
	var visit func(v string)
	visit = func(v string) {
		index[v], low[v] = len(index), len(index)
		stack = append(stack, v)
		on[v] = true
		for _, w := range g.needs[v] {
			if _, ok := index[w]; !ok {
				visit(w)
				low[v] = min(low[v], low[w])
			} else if on[w] {
				low[v] = min(low[v], index[w])
			}
		}
		if low[v] != index[v] {
			return
		}
		var scc []string
		for {
			w := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			on[w] = false
			scc = append(scc, w)
			if w == v {
				break
			}
		}
		if len(scc) > 1 || slices.Contains(g.needs[v], v) {
			slices.Sort(scc)
			out = append(out, scc)
		}
	}
	for _, id := range g.ids() {
		if _, ok := index[id]; !ok {
			visit(id)
		}
	}
	return out
}

// hasOracle reports whether a line of d starts with OracleLine and names a check.
func hasOracle(d string) bool {
	for l := range strings.Lines(d) {
		if s, ok := strings.CutPrefix(strings.TrimSpace(l), OracleLine); ok && strings.TrimSpace(s) != "" {
			return true
		}
	}
	return false
}

// Audit returns every structural problem of the plan, sorted by kind and beads.
// Cross-repo edges are not checked: their far end belongs to another repo.
func Audit(bs []model.Bead, es []model.Edge) []Problem {
	g := build(bs, es)
	var ps []Problem
	add := func(k Kind, text string, beads ...string) {
		ps = append(ps, Problem{k, beads, text})
	}
	for _, c := range g.cycles() {
		add(Cycle, fmt.Sprintf("needs go around in a loop: %v", c), c...)
	}
	memo := map[string]int{}
	for _, a := range g.ids() {
		ra := g.rings(a)
		for _, b := range g.needs[a] {
			if a != b && g.reaches(a, b) {
				add(Redundant, fmt.Sprintf("%s needs %s directly and through another bead", a, b), a, b)
			}
			rb := g.rings(b)
			if len(ra) == 0 && len(rb) > 0 {
				add(Orphan, fmt.Sprintf("%s needs %s of a ring but is in no ring", a, b), a, b)
			}
			if len(rb) == 0 && len(ra) > 0 {
				add(Orphan, fmt.Sprintf("%s of a ring needs %s, which is in no ring", a, b), b, a)
			}
			i := 0
			for i < len(ra) && i < len(rb) && ra[i] == rb[i] {
				i++
			}
			if i < len(ra) && i < len(rb) {
				x, y := ra[i], rb[i]
				switch d := g.level(x, memo, map[string]bool{}) - g.level(y, memo, map[string]bool{}); {
				case d <= 0:
					add(Backward, fmt.Sprintf("%s needs %s, but ring %s does not come after ring %s", a, b, x, y), a, b)
				case d > 1:
					add(RingSkip, fmt.Sprintf("%s needs %s across %d rings (%s to %s)", a, b, d, x, y), a, b)
				}
			}
			switch {
			case g.closed(a) && !g.closed(b):
				add(StatusOrder, fmt.Sprintf("%s is closed but needs %s, which is not", a, b), a, b)
			case g.verified(a) && !g.closed(b) && !g.verified(b):
				add(StatusOrder, fmt.Sprintf("%s is verified but needs %s, which is neither closed nor verified", a, b), a, b)
			}
		}
		for _, c := range g.children[a] {
			switch {
			case g.closed(a) && !g.closed(c):
				add(StatusOrder, fmt.Sprintf("%s is closed but its child %s is not", a, c), a, c)
			case g.verified(a) && !g.closed(c) && !g.verified(c):
				add(StatusOrder, fmt.Sprintf("%s is verified but its child %s is neither closed nor verified", a, c), a, c)
			}
		}
		b := g.bead[a]
		if (g.closed(a) || g.verified(a)) && b.Assignee != "" {
			add(StaleOwner, fmt.Sprintf("%s is done or verified but still has assignee %s", a, b.Assignee), a)
		}
		if len(ra) > 0 && b.Kind == model.Epic && len(g.children[a]) == 0 &&
			!g.closed(a) && b.Status != model.Deferred {
			add(Unrefined, fmt.Sprintf("%s is an open epic with no children", a), a)
		}
		if !g.closed(a) && b.Status != model.Deferred && !hasOracle(b.Description) {
			add(NoOracle, fmt.Sprintf("%s is not done and its description has no %s line", a, OracleLine), a)
		}
	}
	slices.SortStableFunc(ps, func(x, y Problem) int {
		return cmp.Or(cmp.Compare(x.Kind.s, y.Kind.s), slices.Compare(x.Beads, y.Beads))
	})
	return ps
}
