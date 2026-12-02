package dag

import (
	"cmp"
	"slices"

	"gebed/internal/model"
)

// Gate is one open bead in a chain of needs: Step is how many open beads must
// close before it (0 = it needs nothing open), Frees counts the open beads
// that wait on it, directly or through others.
type Gate struct {
	ID       string
	Title    string
	Status   string
	Assignee string
	Step     int
	Frees    int
}

// Gating is the open work that waits on other open work. Gates are ordered by
// Step, then most freeing first. Critical is one longest chain, first bead
// first. Open counts the open work: live beads with no children; deferred
// (parked) work gates nothing, so it is left out.
type Gating struct {
	Open     int
	Gates    []Gate
	Needs    [][2]string // (bead, the bead it needs)
	Critical []string
}

func (g graph) live(id string) bool {
	s := g.bead[id].Status
	return s != model.Closed && s != model.Deferred
}

// Gates computes the gating of a repo. With target set it keeps only target
// and the open beads it waits on, so the answer is what unlocks target.
func Gates(bs []model.Bead, es []model.Edge, target string) Gating {
	g := build(bs, es)
	// A task waits on what it needs and on what every epic above it needs; a
	// need on an epic is a need on the open tasks inside it. So chains run from
	// task to task, the same work the rings view draws.
	needs := map[string][]string{}
	for _, a := range g.ids() {
		if !g.live(a) || len(g.children[a]) > 0 {
			continue
		}
		above := map[string]bool{}
		for _, up := range g.chain(a) {
			above[up] = true
		}
		for _, up := range g.chain(a) {
			for _, n := range g.needs[up] {
				for _, b := range g.openTasks(n) {
					if b != a && !above[b] && !slices.Contains(needs[a], b) {
						needs[a] = append(needs[a], b)
					}
				}
			}
		}
	}
	if target != "" {
		keep := map[string]bool{target: true}
		walk(needs, target, keep)
		for a := range needs {
			if !keep[a] {
				delete(needs, a)
			}
		}
	}
	dependents := map[string][]string{}
	chained := map[string]bool{}
	var pairs [][2]string
	for _, a := range g.ids() {
		for _, b := range needs[a] {
			dependents[b] = append(dependents[b], a)
			chained[a], chained[b] = true, true
			pairs = append(pairs, [2]string{a, b})
		}
	}
	memo := map[string]int{}
	var gates []Gate
	for _, id := range g.ids() {
		if !chained[id] {
			continue
		}
		freed := map[string]bool{}
		walk(dependents, id, freed)
		delete(freed, id)
		b := g.bead[id]
		gates = append(gates, Gate{id, b.Title, b.Status.String(), b.Assignee, step(needs, id, memo, map[string]bool{}), len(freed)})
	}
	slices.SortStableFunc(gates, func(x, y Gate) int {
		return cmp.Or(cmp.Compare(x.Step, y.Step), cmp.Compare(y.Frees, x.Frees), cmp.Compare(x.ID, y.ID))
	})
	open := 0
	for id := range g.bead {
		if g.live(id) && len(g.children[id]) == 0 {
			open++
		}
	}
	return Gating{open, gates, pairs, critical(gates, needs, memo)}
}

// walk adds every bead reachable from id through next to seen.
func walk(next map[string][]string, id string, seen map[string]bool) {
	for _, k := range next[id] {
		if !seen[k] {
			seen[k] = true
			walk(next, k, seen)
		}
	}
}

// step is the longest chain of open needs below id. A cycle counts each bead
// once, so it always ends.
func step(needs map[string][]string, id string, memo map[string]int, on map[string]bool) int {
	if s, ok := memo[id]; ok {
		return s
	}
	if on[id] {
		return 0
	}
	on[id] = true
	s := 0
	for _, b := range needs[id] {
		s = max(s, 1+step(needs, b, memo, on))
	}
	delete(on, id)
	memo[id] = s
	return s
}

// critical walks back from the deepest gate through needs one step in,
// taking the most freeing need, and returns the chain first bead first.
func critical(gates []Gate, needs map[string][]string, memo map[string]int) []string {
	if len(gates) == 0 {
		return nil
	}
	frees := map[string]int{}
	end := gates[0]
	for _, x := range gates {
		frees[x.ID] = x.Frees
		if x.Step > end.Step {
			end = x
		}
	}
	chain := []string{end.ID}
	for cur := end.ID; memo[cur] > 0; {
		next := ""
		for _, b := range needs[cur] {
			if memo[b] == memo[cur]-1 && (next == "" || frees[b] > frees[next] || frees[b] == frees[next] && b < next) {
				next = b
			}
		}
		if next == "" {
			break
		}
		chain = append(chain, next)
		cur = next
	}
	slices.Reverse(chain)
	return chain
}

// chain is id and every epic above it, nearest first. A parent loop stops at
// the first repeat.
func (g graph) chain(id string) []string {
	var out []string
	seen := map[string]bool{}
	for cur, ok := id, true; ok && !seen[cur]; cur, ok = g.parent[cur] {
		seen[cur] = true
		out = append(out, cur)
	}
	return out
}

// openTasks is the live work a need on id waits for: id itself when it has no
// children, else the live tasks under it, at any depth.
func (g graph) openTasks(id string) []string {
	kids := g.children[id]
	if len(kids) == 0 {
		if g.live(id) && len(g.children[id]) == 0 {
			return []string{id}
		}
		return nil
	}
	var out []string
	seen := map[string]bool{id: true}
	stack := slices.Clone(kids)
	for len(stack) > 0 {
		k := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		if seen[k] {
			continue
		}
		seen[k] = true
		if len(g.children[k]) > 0 {
			stack = append(stack, g.children[k]...)
		} else if g.live(k) {
			out = append(out, k)
		}
	}
	slices.Sort(out)
	return out
}
