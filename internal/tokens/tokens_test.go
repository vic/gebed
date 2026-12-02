package tokens

import (
	"encoding/json"
	"reflect"
	"testing"
	"time"

	"gebed/internal/metrics"
	"gebed/internal/model"
	"gebed/internal/runs"
)

func rep(o model.Outcome, w, attempts, tok, cents int) metrics.Stamped {
	return metrics.Stamped{Report: model.Report{Outcome: o, Weight: w, Attempts: attempts, Tokens: tok, CostCents: cents}}
}

func run(m, e, day string, u runs.Usage) runs.Record {
	d, _ := time.Parse("2006-01-02", day)
	return runs.Record{Model: m, Effort: e, Start: d.Add(time.Hour), Usage: u}
}

func fixture(cw, cr int) []Item {
	return []Item{
		{ID: "a", Title: "A", Epics: []string{"e1"}, Runs: []runs.Record{
			run("opus", "high", "2026-12-01", runs.Usage{In: 100, Out: 50, CacheW: cw, CacheR: cr})},
			Reports: []metrics.Stamped{rep(model.Success, 3, 1, 10, 5)}},
		{ID: "b", Title: "B", Epics: []string{"e1"}, Runs: []runs.Record{
			run("sonnet", "medium", "2026-12-01", runs.Usage{In: 10}),
			run("sonnet", "medium", "2026-12-02", runs.Usage{In: 20})},
			Reports: []metrics.Stamped{rep(model.Failure, 0, 1, 0, 0), rep(model.Success, 2, 2, 7, 3)}},
		{ID: "c", Title: "C", Runs: []runs.Record{{Tokens: 40}},
			Reports: []metrics.Stamped{rep(model.Failure, 5, 1, 0, 0)}},
	}
}

func TestCompute(t *testing.T) {
	got := Compute(fixture(200, 300))
	want := Tokens{
		Total: 720, // a=650 b=30 c=40
		Usage: Usage{In: 130, Out: 50, CacheWrite: 200, CacheRead: 300},
		// 100*300/(130+300)
		CacheHitPct: 69,
		ByModel:     []Count{{"opus", 1, 650}, {"unknown", 1, 40}, {"sonnet", 2, 30}},
		ByEffort:    []Count{{"high", 1, 650}, {"unknown", 1, 40}, {"medium", 2, 30}},
		ByModelEffort: []ModelEffort{
			{"opus", "high", 1, 650, 1, 0, 3, 216},
			{"unknown", "unknown", 1, 40, 0, 1, 0, 0},
			{"sonnet", "medium", 2, 30, 1, 0, 2, 15},
		},
		ByDay: []Day{{"2026-12-01", "opus", 650}, {"2026-12-01", "sonnet", 10}, {"2026-12-02", "sonnet", 20}},
		ByBead: []Bead{
			{"a", "A", 1, 650, 1, "success"},
			{"c", "C", 1, 40, 1, "failure"},
			{"b", "B", 2, 30, 2, "success"},
		},
		ByEpic:   []Epic{{"e1", 680}},
		Waste:    Waste{Tokens: 40 + 20, Beads: 2},
		Reported: Reported{Tokens: 17, CostCents: 8},
	}
	// sorted day then model: the zero day sorts first
	want.ByDay = []Day{{"2026-12-01", "opus", 650}, {"2026-12-01", "sonnet", 10}, {"2026-12-02", "sonnet", 20}}
	if !reflect.DeepEqual(got, want) {
		g, _ := json.MarshalIndent(got, "", " ")
		w, _ := json.MarshalIndent(want, "", " ")
		t.Fatalf("got\n%s\nwant\n%s", g, w)
	}
}

// Swapping cache write and read must move the hit rate: 100*200/(130+200) = 60.
func TestCacheHitSwap(t *testing.T) {
	if got := Compute(fixture(300, 200)).CacheHitPct; got != 60 {
		t.Fatalf("cacheHitPct %d, want 60", got)
	}
	if got := Compute(nil).CacheHitPct; got != 0 {
		t.Fatalf("empty cacheHitPct %d", got)
	}
}
