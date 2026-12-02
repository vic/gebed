package views

import (
	"encoding/json"
	"reflect"
	"slices"
	"testing"
	"time"

	"gebed/internal/model"
)

var today = time.Date(2026, 12, 2, 15, 0, 0, 0, time.UTC)

func at(days int) *time.Time {
	t := time.Date(2026, 12, 2, 1, 0, 0, 0, time.UTC).AddDate(0, 0, days)
	return &t
}

func mk(id string, st model.Status, prio int, labels ...string) model.Bead {
	i, _ := model.ParseID(id)
	p, _ := model.ParsePriority(prio)
	return model.Bead{ID: i, Status: st, Priority: p, Labels: labels}
}

func edge(from, to, project string) model.Edge {
	f, _ := model.ParseID(from)
	t, _ := model.ParseID(to)
	return model.Edge{From: f, To: model.Ref{Project: project, ID: t}, Type: model.Blocks}
}

// fixture: one bead per kanban phase plus extras for the other boards.
func fixture() ([]model.Bead, []model.Edge, map[string]int) {
	closedEarly, closedLate := *at(-5), *at(-1)
	d1, d2 := mk("d-1", model.Closed, 2, "wave:1", "weight:3"), mk("d-2", model.Closed, 2, "wave:1", "weight:2")
	d1.Closed, d2.Closed = &closedEarly, &closedLate
	r1 := mk("r-1", model.Open, 2, "weight:1")
	r1.Due = at(10) // due soon: roadmap Now
	bs := []model.Bead{
		d1, d2,
		r1,
		mk("r-2", model.Open, 0), // ready, urgent, frees 0
		mk("r-3", model.Open, 3), // ready, rest
		mk("w-1", model.Open, 2), // waiting on open local
		mk("w-2", model.Open, 2), // waiting on external
		mk("w-3", model.Open, 2), // blocker closed -> ready
		mk("a-1", model.InProgress, 1, "wave:2", "weight:8"),
		mk("v-1", model.InProgress, 1, "stage:verifying", "wave:2"),
		mk("v-2", model.InProgress, 1, "stage:verified"),
		mk("b-1", model.Blocked, 1),
		mk("p-1", model.Deferred, 2),
		mk("p-2", model.Draft, 2),
		mk("t-1", model.Tombstone, 2),
		mk("f-1", model.Open, 4, "weight:13"), // frees 5
		mk("f-2", model.Open, 4, "weight:5"),  // frees 3
		mk("f-3", model.Open, 4),              // frees 1
	}
	es := []model.Edge{edge("w-1", "r-3", ""), edge("w-2", "x-9", "other"), edge("w-3", "d-1", "")}
	return bs, es, map[string]int{"f-1": 5, "f-2": 3, "f-3": 1, "r-3": 1}
}

func board(t *testing.T, view string) []Column {
	t.Helper()
	bs, es, fr := fixture()
	cols, ok := Board(view, bs, es, fr, today)
	if !ok {
		t.Fatalf("unknown view %s", view)
	}
	return cols
}

func byTitle(cols []Column) map[string]Column {
	m := map[string]Column{}
	for _, c := range cols {
		m[c.Title] = c
	}
	return m
}

func eq(t *testing.T, name string, got, want []string) {
	t.Helper()
	if !slices.Equal(got, want) {
		t.Errorf("%s: got %v want %v", name, got, want)
	}
}

func TestKanban(t *testing.T) {
	cols := board(t, "kanban")
	var titles []string
	for _, c := range cols {
		titles = append(titles, c.Title)
	}
	eq(t, "titles", titles, []string{"Waiting", "Ready", "Active", "Verifying", "Verified", "Done", "Blocked", "Parked"})
	m := byTitle(cols)
	eq(t, "Waiting", m["Waiting"].IDs, []string{"w-1", "w-2"})
	eq(t, "Ready", m["Ready"].IDs, []string{"f-1", "f-2", "r-3", "f-3", "r-2", "r-1", "w-3"})
	eq(t, "Active", m["Active"].IDs, []string{"a-1"})
	eq(t, "Verifying", m["Verifying"].IDs, []string{"v-1"})
	eq(t, "Verified", m["Verified"].IDs, []string{"v-2"})
	eq(t, "Done", m["Done"].IDs, []string{"d-2", "d-1"})
	eq(t, "Blocked", m["Blocked"].IDs, []string{"b-1"})
	eq(t, "Parked", m["Parked"].IDs, []string{"p-1", "p-2"})
	for _, c := range cols {
		if slices.Contains(c.IDs, "t-1") {
			t.Errorf("tombstone shown in %s", c.Title)
		}
	}
	if m["Parked"].Accent != "deferred" || m["Waiting"].Accent != "waiting" || m["Verified"].Accent != "verified" {
		t.Errorf("accents: %+v", cols)
	}
	for title, stage := range map[string]string{"Waiting": "ready", "Ready": "ready", "Active": "active", "Verifying": "verifying", "Verified": "verified", "Done": "done", "Blocked": "blocked", "Parked": "parked"} {
		if want := (map[string]any{"op": "setStage", "stage": stage}); !reflect.DeepEqual(m[title].Move, want) {
			t.Errorf("%s move %v", title, m[title].Move)
		}
	}
	for _, c := range cols {
		if c.Cells == nil || c.IDs == nil {
			t.Errorf("%s: nil slice", c.Title)
		}
	}
}

func TestRoadmap(t *testing.T) {
	m := byTitle(board(t, "roadmap"))
	eq(t, "Now", m["Now"].IDs, []string{"a-1", "b-1", "v-1", "v-2", "r-1"})
	eq(t, "Next", m["Next"].IDs, []string{"f-1", "f-2", "r-3", "f-3", "r-2"})
	eq(t, "Later", m["Later"].IDs, []string{"p-1", "p-2", "w-1", "w-2", "w-3"})
	if m["Now"].Accent != "doing" || m["Next"].Accent != "open" || m["Later"].Accent != "other" {
		t.Errorf("accents %+v", m)
	}
	for title, st := range map[string]string{"Now": "in_progress", "Next": "open", "Later": "deferred"} {
		if want := (map[string]any{"op": "setStatus", "status": st}); !reflect.DeepEqual(m[title].Move, want) {
			t.Errorf("%s move %v", title, m[title].Move)
		}
	}
}

func TestWaves(t *testing.T) {
	cols := board(t, "waves")
	m := byTitle(cols)
	if len(cols) != 3 || cols[0].Title != "Wave 1" || cols[1].Title != "Wave 2" || cols[2].Title != "No wave" {
		t.Fatalf("columns %+v", cols)
	}
	eq(t, "Wave 1", m["Wave 1"].IDs, []string{"d-1", "d-2"})
	eq(t, "Wave 2", m["Wave 2"].IDs, []string{"a-1", "v-1"})
	eq(t, "No wave", m["No wave"].IDs, []string{"v-2", "r-2", "r-1", "w-3", "r-3", "f-1", "f-2", "f-3", "w-1", "w-2", "b-1", "p-1", "p-2"})
	if m["Wave 1"].Note != "2/2 landed · 5 pts" || m["Wave 2"].Note != "0/2 landed · 8 pts" || m["No wave"].Note != "13 open" {
		t.Errorf("notes %q %q %q", m["Wave 1"].Note, m["Wave 2"].Note, m["No wave"].Note)
	}
	if m["Wave 1"].Accent != "done" || m["Wave 2"].Accent != "doing" || m["No wave"].Accent != "other" {
		t.Errorf("accents %+v", cols)
	}
	if want := (map[string]any{"op": "setLabelValue", "key": "wave", "value": "2"}); !reflect.DeepEqual(m["Wave 2"].Move, want) {
		t.Errorf("move %v", m["Wave 2"].Move)
	}
	if want := (map[string]any{"op": "setLabelValue", "key": "wave", "value": ""}); !reflect.DeepEqual(m["No wave"].Move, want) {
		t.Errorf("move %v", m["No wave"].Move)
	}
}

func TestMatrix(t *testing.T) {
	cols := board(t, "matrix")
	m := byTitle(cols)
	if len(cols) != 5 || len(cols[0].Cells) != 5 {
		t.Fatalf("shape %+v", cols)
	}
	eq(t, "frees 5+", m["frees 5+"].IDs, []string{"f-1"})
	eq(t, "frees 5+ cell 13", m["frees 5+"].Cells[4].IDs, []string{"f-1"})
	eq(t, "frees 2-4 cell 3-5", m["frees 2–4"].Cells[2].IDs, []string{"f-2"})
	eq(t, "frees 1", m["frees 1"].Cells[0].IDs, []string{"f-3", "r-3"})
	eq(t, "urgent unweighed", m["urgent P0–P1"].Cells[0].IDs, []string{"b-1", "r-2", "v-1", "v-2"})
	eq(t, "urgent 8", m["urgent P0–P1"].Cells[3].IDs, []string{"a-1"})
	eq(t, "urgent row", m["urgent P0–P1"].IDs, []string{"b-1", "r-2", "v-1", "v-2", "a-1"})
	eq(t, "rest 1-2", m["the rest"].Cells[1].IDs, []string{"r-1"})
	eq(t, "rest unweighed", m["the rest"].Cells[0].IDs, []string{"p-1", "p-2", "w-1", "w-2", "w-3"})
	for i, v := range []string{"", "1", "3", "8", "13"} {
		if want := (map[string]any{"op": "setLabelValue", "key": "weight", "value": v}); !reflect.DeepEqual(m["the rest"].Cells[i].Move, want) {
			t.Errorf("cell %d move %v", i, m["the rest"].Cells[i].Move)
		}
	}
	if m["the rest"].Move != nil {
		t.Error("row move must be null")
	}
}

// Negative control: closed and tombstone beads are never on the roadmap or the matrix.
func TestClosedNeverOnRoadmapOrMatrix(t *testing.T) {
	for _, view := range []string{"roadmap", "matrix"} {
		for _, c := range board(t, view) {
			for _, id := range c.IDs {
				if id == "d-1" || id == "d-2" || id == "t-1" {
					t.Errorf("%s/%s shows %s", view, c.Title, id)
				}
			}
		}
	}
}

func TestUnknownView(t *testing.T) {
	if _, ok := Board("nope", nil, nil, nil, today); ok {
		t.Error("unknown view accepted")
	}
}

func TestKanbanJSON(t *testing.T) {
	b, _ := json.Marshal(board(t, "kanban"))
	t.Log(string(b))
}
