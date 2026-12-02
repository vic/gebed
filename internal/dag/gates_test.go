package dag

import (
	"slices"
	"testing"

	"gebed/internal/model"
)

// chains: a <- b <- c, a <- d; lone needs nothing; x needs closed done;
// parked is deferred and needs c; epic e holds lone and needs nothing.
func chains() *plan {
	p := &plan{}
	for _, n := range []string{"p-a", "p-b", "p-c", "p-d", "p-lone", "p-x"} {
		p.bead(n, model.Task, model.Open)
	}
	p.bead("p-done", model.Task, model.Closed)
	p.bead("p-parked", model.Task, model.Deferred)
	p.need("p-b", "p-a")
	p.need("p-c", "p-b")
	p.need("p-d", "p-a")
	p.need("p-x", "p-done")
	p.need("p-parked", "p-c")
	p.bead("p-e", model.Epic, model.Open)
	p.child("p-lone", "p-e")
	return p
}

func ids(gs []Gate) []string {
	var out []string
	for _, g := range gs {
		out = append(out, g.ID)
	}
	return out
}

func TestGates(t *testing.T) {
	p := chains()
	g := Gates(p.beads, p.edges, "")
	if got, want := ids(g.Gates), []string{"p-a", "p-b", "p-d", "p-c"}; !slices.Equal(got, want) {
		t.Fatalf("gates %v, want %v", got, want)
	}
	frees := map[string]int{}
	steps := map[string]int{}
	for _, x := range g.Gates {
		frees[x.ID], steps[x.ID] = x.Frees, x.Step
	}
	if frees["p-a"] != 3 || frees["p-b"] != 1 || frees["p-c"] != 0 || steps["p-c"] != 2 {
		t.Fatalf("frees %v steps %v", frees, steps)
	}
	if want := []string{"p-a", "p-b", "p-c"}; !slices.Equal(g.Critical, want) {
		t.Fatalf("critical %v, want %v", g.Critical, want)
	}
	if g.Open != 6 || len(g.Needs) != 3 {
		t.Fatalf("open %d needs %d, want 6 and 3", g.Open, len(g.Needs))
	}
}

func TestGatesTarget(t *testing.T) {
	p := chains()
	g := Gates(p.beads, p.edges, "p-c")
	if got, want := ids(g.Gates), []string{"p-a", "p-b", "p-c"}; !slices.Equal(got, want) {
		t.Fatalf("what unlocks p-c: %v, want %v", got, want)
	}
	if len(Gates(p.beads, p.edges, "p-lone").Gates) != 0 {
		t.Fatal("p-lone needs nothing open, so nothing gates it")
	}
}

func TestGatesCycleEnds(t *testing.T) {
	p := &plan{}
	p.bead("p-a", model.Task, model.Open)
	p.bead("p-b", model.Task, model.Open)
	p.need("p-a", "p-b")
	p.need("p-b", "p-a")
	g := Gates(p.beads, p.edges, "")
	if len(g.Gates) != 2 || g.Gates[0].Frees != 1 {
		t.Fatalf("cycle: %+v", g.Gates)
	}
}

// A task waits on what its epics need, and a need on an epic waits on the
// open tasks inside it: z needs epic E (tasks e1 open, e2 closed); E's goal G
// needs y, so e1 waits on y too.
func TestGatesInheritEpicNeeds(t *testing.T) {
	p := &plan{}
	p.bead("p-g", model.Epic, model.Open)
	p.bead("p-e", model.Epic, model.Open)
	p.child("p-e", "p-g")
	for _, n := range []string{"p-e1", "p-y", "p-z"} {
		p.bead(n, model.Task, model.Open)
	}
	p.bead("p-e2", model.Task, model.Closed)
	p.child("p-e1", "p-e")
	p.child("p-e2", "p-e")
	p.need("p-g", "p-y")
	p.need("p-z", "p-e")
	g := Gates(p.beads, p.edges, "p-z")
	if got, want := ids(g.Gates), []string{"p-y", "p-e1", "p-z"}; !slices.Equal(got, want) {
		t.Fatalf("what unlocks p-z: %v, want %v", got, want)
	}
	if want := []string{"p-y", "p-e1", "p-z"}; !slices.Equal(g.Critical, want) {
		t.Fatalf("critical %v, want %v", g.Critical, want)
	}
}
