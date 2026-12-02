package events

import (
	"slices"
	"testing"
	"time"

	"gebed/internal/model"
)

func id(s string) model.ID {
	i, err := model.ParseID(s)
	if err != nil {
		panic(err)
	}
	return i
}

func bead(s string, st model.Status, k model.Kind, labels ...string) model.Bead {
	return model.Bead{ID: id(s), Title: "T " + s, Status: st, Kind: k, Labels: labels}
}

func edge(from, to string, t model.DepType) model.Edge {
	return model.Edge{From: id(from), To: model.Ref{ID: id(to)}, Type: t}
}

func com(cid, author, body string) model.Comment {
	a, _ := model.ParseAuthor(author)
	b, _ := model.ParseBody(body)
	return model.Comment{ID: cid, Author: a, Body: b, Created: time.Unix(100, 0)}
}

func snap(bs []model.Bead, es []model.Edge, cs map[string][]model.Comment) *Snapshot {
	return &Snapshot{Repo: "r", Beads: bs, Edges: es, Comments: cs}
}

func kinds(es []Event) []Kind {
	var k []Kind
	for _, e := range es {
		k = append(k, e.Kind)
	}
	return k
}

func TestDiffKinds(t *testing.T) {
	task := func(s model.Status, labels ...string) []model.Bead {
		return []model.Bead{bead("p-1", s, model.Task, labels...)}
	}
	ring := func(s model.Status) model.Bead { return bead("p-r", s, model.Epic, "ring") }
	pc := edge("p-1", "p-r", model.ParentChild)
	rep := func(o string) string { return `report: {"outcome":"` + o + `"}` + "\nfindings" }
	hi := func(b model.Bead) model.Bead { b.Priority, _ = model.ParsePriority(1); return b }
	cases := []struct {
		name      string
		old, cur  *Snapshot
		want      []Kind
		important bool
	}{
		{"created", snap(nil, nil, nil), snap(task(model.Open), nil, nil), []Kind{Created}, false},
		{"closed", snap(task(model.Open), nil, nil), snap(task(model.Closed), nil, nil), []Kind{Closed}, false},
		{"reopened", snap(task(model.Closed), nil, nil), snap(task(model.Open), nil, nil), []Kind{Reopened}, false},
		{"status", snap(task(model.Open), nil, nil), snap(task(model.InProgress), nil, nil), []Kind{Status}, false},
		{"blocked", snap(task(model.Open), nil, nil), snap(task(model.Blocked), nil, nil), []Kind{Blocked}, true},
		{"stage", snap(task(model.Open), nil, nil), snap(task(model.Open, "stage:verifying"), nil, nil), []Kind{Stage}, false},
		{"wave", snap(task(model.Open, "wave:a"), nil, nil), snap(task(model.Open, "wave:b"), nil, nil), []Kind{Wave}, false},
		{"weight", snap(task(model.Open), nil, nil), snap(task(model.Open, "weight:3"), nil, nil), []Kind{Weight}, false},
		{"priority", snap(task(model.Open), nil, nil), snap([]model.Bead{hi(task(model.Open)[0])}, nil, nil), []Kind{Priority}, false},
		{"owner", snap(task(model.Open), nil, nil), snap([]model.Bead{func() model.Bead { b := task(model.Open)[0]; b.Assignee = "x"; return b }()}, nil, nil), []Kind{Owner}, false},
		{"moved", snap(task(model.Open), nil, nil), snap(task(model.Open), []model.Edge{pc}, nil), []Kind{Moved, Plan}, true},
		{"needs", snap(task(model.Open), nil, nil), snap(task(model.Open), []model.Edge{edge("p-1", "p-2", model.Blocks)}, nil), []Kind{Needs, Plan}, true},
		{"comment", snap(task(model.Open), nil, nil), snap(task(model.Open), nil, map[string][]model.Comment{"p-1": {com("1", "ann", "hi @bob")}}), []Kind{Comment}, false},
		{"run", snap(task(model.Open), nil, nil), snap(task(model.Open), nil, map[string][]model.Comment{"p-1": {com("1", "claude", "run: {}\nclaude · 3s")}}), []Kind{Run}, false},
		{"report ok", snap(task(model.Open), nil, nil), snap(task(model.Open), nil, map[string][]model.Comment{"p-1": {com("1", "a", rep("success"))}}), []Kind{Report}, false},
		{"report failure", snap(task(model.Open), nil, nil), snap(task(model.Open), nil, map[string][]model.Comment{"p-1": {com("1", "a", rep("failure"))}}), []Kind{Report}, true},
		{"ring closed", snap([]model.Bead{ring(model.Open)}, nil, nil), snap([]model.Bead{ring(model.Closed)}, nil, nil), []Kind{Closed, RingDone}, true},
		{"ring done by last descendant",
			snap([]model.Bead{ring(model.Open), bead("p-1", model.Open, model.Task)}, []model.Edge{pc}, nil),
			snap([]model.Bead{ring(model.Open), bead("p-1", model.Closed, model.Task)}, []model.Edge{pc}, nil),
			[]Kind{Closed, RingDone}, true},
		{"plan: bead created under ring",
			snap([]model.Bead{ring(model.Open)}, nil, nil),
			snap([]model.Bead{ring(model.Open), bead("p-1", model.Open, model.Task)}, []model.Edge{pc}, nil),
			[]Kind{Created, Plan}, true},
	}
	for _, c := range cases {
		got := Diff(c.old, c.cur)
		if !slices.Equal(kinds(got), c.want) {
			t.Errorf("%s: got %v want %v", c.name, kinds(got), c.want)
			continue
		}
		if len(got) > 0 && got[len(got)-1].Important != c.important {
			t.Errorf("%s: important %v", c.name, got[len(got)-1].Important)
		}
	}
}

func TestComment(t *testing.T) {
	cs := map[string][]model.Comment{"p-1": {com("1", "ann", "hi @bob")}}
	es := Diff(snap([]model.Bead{bead("p-1", model.Open, model.Task)}, nil, nil), snap([]model.Bead{bead("p-1", model.Open, model.Task)}, nil, cs))
	if len(es) != 1 || es[0].Actor != "ann" || es[0].Text != "hi @bob" || es[0].Bead != "p-1" {
		t.Fatalf("%+v", es)
	}
}

func TestBaselineAndIdentical(t *testing.T) {
	s := snap([]model.Bead{bead("p-1", model.Open, model.Task, "stage:x")}, []model.Edge{edge("p-1", "p-r", model.ParentChild)},
		map[string][]model.Comment{"p-1": {com("1", "ann", "x")}})
	if es := Diff(nil, s); len(es) != 0 {
		t.Errorf("baseline: %+v", es)
	}
	if es := Diff(s, s); len(es) != 0 { // negative control: nothing changed
		t.Errorf("identical: %+v", es)
	}
}
