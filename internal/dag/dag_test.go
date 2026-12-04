package dag

import (
	"slices"
	"testing"

	"gebed/internal/model"
)

type plan struct {
	beads []model.Bead
	edges []model.Edge
}

func id(s string) model.ID {
	i, err := model.ParseID(s)
	if err != nil {
		panic(err)
	}
	return i
}

func (p *plan) bead(name string, k model.Kind, st model.Status, labels ...string) {
	p.beads = append(p.beads, model.Bead{ID: id(name), Title: name, Kind: k, Status: st, Labels: labels,
		Description: "Purpose: x\n  Oracle: go test ./...\nFiles: x"})
}
func (p *plan) edge(from, to string, t model.DepType) {
	p.edges = append(p.edges, model.Edge{From: id(from), To: model.Ref{ID: id(to)}, Type: t})
}
func (p *plan) child(c, parent string) { p.edge(c, parent, model.ParentChild) }
func (p *plan) need(a, b string)       { p.edge(a, b, model.Blocks) }
func (p *plan) set(name string, f func(*model.Bead)) {
	for i := range p.beads {
		if p.beads[i].ID.String() == name {
			f(&p.beads[i])
		}
	}
}

// clean is a three-ring plan that breaks no rule: R0 < R1 < R2 under root P,
// one goal per ring, tasks under each goal.
func clean() *plan {
	p := &plan{}
	p.bead("p-root", model.Epic, model.Open)
	for _, r := range []string{"p-r0", "p-r1", "p-r2"} {
		p.bead(r, model.Epic, model.Open, RingLabel)
		p.child(r, "p-root")
	}
	p.need("p-r1", "p-r0")
	p.need("p-r2", "p-r1")
	p.bead("p-g0", model.Epic, model.Closed)
	p.child("p-g0", "p-r0")
	for _, t := range []string{"p-t0a", "p-t0b", "p-t0c"} {
		p.bead(t, model.Task, model.Closed)
		p.child(t, "p-g0")
	}
	p.need("p-t0b", "p-t0a")
	p.need("p-t0c", "p-t0b")
	p.bead("p-g1", model.Epic, model.InProgress, VerifiedLabel)
	p.child("p-g1", "p-r1")
	p.need("p-g1", "p-g0")
	p.bead("p-t1", model.Task, model.Closed)
	p.child("p-t1", "p-g1")
	p.bead("p-g2", model.Epic, model.Open)
	p.child("p-g2", "p-r2")
	p.need("p-g2", "p-g1")
	p.bead("p-t2", model.Task, model.InProgress)
	p.child("p-t2", "p-g2")
	p.set("p-t2", func(b *model.Bead) { b.Assignee = "worker" })
	return p
}

// goal adds an epic goal with one task, so it is not unrefined.
func (p *plan) goal(g, ring string) {
	p.bead(g, model.Epic, model.Open)
	p.child(g, ring)
	p.bead(g+"t", model.Task, model.Open)
	p.child(g+"t", g)
}

func kinds(ps []Problem) []string {
	var ks []string
	for _, x := range ps {
		if !slices.Contains(ks, x.Kind.String()) {
			ks = append(ks, x.Kind.String())
		}
	}
	return ks
}

func TestCleanPlanHasNoProblems(t *testing.T) {
	p := clean()
	if ps := Audit(p.beads, p.edges); len(ps) != 0 {
		t.Fatalf("clean plan: %+v", ps)
	}
}

// Each mutant breaks one rule; the audit must report that kind and no other.
func TestEachMutantIsCaught(t *testing.T) {
	for name, tc := range map[string]struct {
		mutate func(*plan)
		want   []string
	}{
		"cycle":     {func(p *plan) { p.need("p-t0a", "p-t0c") }, []string{"cycle"}},
		"redundant": {func(p *plan) { p.need("p-t0c", "p-t0a") }, []string{"redundant"}},
		"ring-skip": {func(p *plan) { p.goal("p-g2b", "p-r2"); p.need("p-g2b", "p-g0") }, []string{"ring-skip"}},
		"backward":  {func(p *plan) { p.goal("p-g0b", "p-r0"); p.need("p-g0b", "p-g1") }, []string{"backward"}},
		"unrefined": {func(p *plan) { p.bead("p-g1b", model.Epic, model.Open); p.child("p-g1b", "p-r1") }, []string{"unrefined"}},
		"status-order closed needs open": {func(p *plan) {
			p.bead("p-t0d", model.Task, model.Open)
			p.child("p-t0d", "p-g0")
		}, []string{"status-order"}},
		"status-order verified needs open": {func(p *plan) { p.set("p-t1", func(b *model.Bead) { b.Status = model.Open }) }, []string{"status-order"}},
		"stale-owner":                      {func(p *plan) { p.set("p-t0a", func(b *model.Bead) { b.Assignee = "worker" }) }, []string{"stale-owner"}},
		"orphan":                           {func(p *plan) { p.bead("p-x", model.Task, model.Open); p.need("p-t2", "p-x") }, []string{"orphan"}},
		"no-oracle no description":         {func(p *plan) { p.set("p-t2", func(b *model.Bead) { b.Description = "" }) }, []string{"no-oracle"}},
		"no-oracle blank line":             {func(p *plan) { p.set("p-r2", func(b *model.Bead) { b.Description = "Oracle:  \nPurpose: x" }) }, []string{"no-oracle"}},
		"no-oracle mid-line":               {func(p *plan) { p.set("p-g2", func(b *model.Bead) { b.Description = "see Oracle: x" }) }, []string{"no-oracle"}},
		"verified needs oracle":            {func(p *plan) { p.set("p-g1", func(b *model.Bead) { b.Description = "" }) }, []string{"no-oracle"}},
	} {
		p := clean()
		tc.mutate(p)
		if got := kinds(Audit(p.beads, p.edges)); !slices.Equal(got, tc.want) {
			t.Errorf("%s: got %v want %v", name, got, tc.want)
		}
	}
}

// Rings nest: a ring inside a ring orders against its siblings only.
func TestNestedRings(t *testing.T) {
	p := clean()
	p.bead("p-r1a", model.Epic, model.Open, RingLabel)
	p.bead("p-r1b", model.Epic, model.Open, RingLabel)
	p.child("p-r1a", "p-r1")
	p.child("p-r1b", "p-r1")
	p.need("p-r1b", "p-r1a")
	p.goal("p-ga", "p-r1a")
	p.goal("p-gb", "p-r1b")
	p.need("p-gb", "p-ga")
	if ps := Audit(p.beads, p.edges); len(ps) != 0 {
		t.Fatalf("nested clean: %+v", ps)
	}
	p.need("p-ga", "p-gb")
	if got := kinds(Audit(p.beads, p.edges)); !slices.Equal(got, []string{"backward", "cycle"}) {
		t.Fatalf("nested backward: %v", got)
	}
}

// Closed and deferred beads need no oracle: done work and parked work.
func TestOracleOnlyOnLiveWork(t *testing.T) {
	p := clean()
	for _, n := range []string{"p-t0a", "p-g0"} {
		p.set(n, func(b *model.Bead) { b.Description = "" })
	}
	p.bead("p-g2d", model.Epic, model.Deferred)
	p.child("p-g2d", "p-r2")
	p.set("p-g2d", func(b *model.Bead) { b.Description = "" })
	if ps := Audit(p.beads, p.edges); len(ps) != 0 {
		t.Fatalf("closed or deferred without oracle: %+v", ps)
	}
}

// A repo without rings gets only the checks that need no rings.
func TestNoRingsNoRingProblems(t *testing.T) {
	p := &plan{}
	p.bead("q-e", model.Epic, model.Open)
	p.bead("q-a", model.Task, model.Open)
	p.bead("q-b", model.Task, model.Open)
	p.need("q-b", "q-a")
	if ps := Audit(p.beads, p.edges); len(ps) != 0 {
		t.Fatalf("plain repo: %+v", ps)
	}
}
