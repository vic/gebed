package server

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"sync"

	"fmt"
	"gebed/internal/registry"
	"gebed/internal/theme"
	"reflect"
	"testing"

	"gebed/internal/model"
	"gebed/internal/store"
)

func tid(t *testing.T) model.ID {
	id, err := model.ParseID("x-1")
	if err != nil {
		t.Fatal(err)
	}
	return id
}

func TestStageOps(t *testing.T) {
	id := tid(t)
	closed := model.Bead{ID: id, Status: model.Closed, Labels: []string{"stage:verifying", "wave:2"}, Assignee: "auditor"}
	open := model.Bead{ID: id, Status: model.Open}
	cases := []struct {
		stage      string
		closedWant []string
		openWant   []string
	}{
		{"ready", []string{"reopen", "remove stage:verifying"}, nil},
		{"active", []string{"reopen", "status in_progress", "remove stage:verifying"}, []string{"status in_progress"}},
		{"verifying", []string{"reopen", "status in_progress"}, []string{"status in_progress", "add stage:verifying"}},
		{"verified", []string{"reopen", "status in_progress", "remove stage:verifying", "add stage:verified", "assignee \"\""}, []string{"status in_progress", "add stage:verified"}},
		{"done", []string{"remove stage:verifying", "assignee \"\""}, []string{"close landed"}},
		{"blocked", []string{"reopen", "status blocked", "remove stage:verifying"}, []string{"status blocked"}},
		{"parked", []string{"reopen", "status deferred", "remove stage:verifying"}, []string{"status deferred"}},
	}
	for _, c := range cases {
		st, err := model.ParseStage(c.stage)
		if err != nil {
			t.Fatal(err)
		}
		for name, b := range map[string]model.Bead{"closed": closed, "open": open} {
			want := c.closedWant
			if name == "open" {
				want = c.openWant
			}
			ops, err := stageOps(b, st)
			if err != nil {
				t.Fatal(err)
			}
			if got := describe(ops); !reflect.DeepEqual(got, want) && (len(got) > 0 || len(want) > 0) {
				t.Errorf("%s from %s: got %q want %q", c.stage, name, got, want)
			}
		}
	}
}

// Negative control: the old stage label must go when the stage changes.
func TestStageOpsRemovesOldStageLabel(t *testing.T) {
	b := model.Bead{ID: tid(t), Status: model.InProgress, Labels: []string{"stage:verified"}}
	ops, err := stageOps(b, model.StageActive)
	if err != nil {
		t.Fatal(err)
	}
	if got := describe(ops); !reflect.DeepEqual(got, []string{"remove stage:verified"}) {
		t.Errorf("got %q", got)
	}
}

func TestLabelValueOps(t *testing.T) {
	b := model.Bead{ID: tid(t), Labels: []string{"wave:2", "weight:5"}}
	for _, c := range []struct {
		key, value string
		want       []string
	}{
		{"wave", "3", []string{"remove wave:2", "add wave:3"}},
		{"wave", "", []string{"remove wave:2"}},
		{"weight", "5", nil},
		{"new", "1", []string{"add new:1"}},
	} {
		ops, err := labelValueOps(b, c.key, c.value)
		if err != nil {
			t.Fatal(err)
		}
		if got := describe(ops); !reflect.DeepEqual(got, c.want) && (len(got) > 0 || len(c.want) > 0) {
			t.Errorf("%s=%s: got %q want %q", c.key, c.value, got, c.want)
		}
	}
	for _, bad := range [][2]string{{"a:b", "1"}, {"", "1"}, {"wave", "a:b"}, {"wave", "a b"}} {
		if _, err := labelValueOps(b, bad[0], bad[1]); err == nil {
			t.Errorf("%q accepted", bad)
		}
	}
}

func describe(ops []store.Op) []string {
	var out []string
	for _, op := range ops {
		switch o := op.(type) {
		case store.Reopen:
			out = append(out, "reopen")
		case store.SetStatus:
			out = append(out, "status "+o.Status.String())
		case store.RemoveLabel:
			out = append(out, "remove "+o.Label.String())
		case store.AddLabel:
			out = append(out, "add "+o.Label.String())
		case store.SetAssignee:
			out = append(out, fmt.Sprintf("assignee %q", o.Assignee.String()))
		case store.Close:
			out = append(out, "close "+o.Reason)
		}
	}
	return out
}

// Another writer re-adds stage:verified right after our first edit; setStage
// reads again and removes it, so the bead ends where we sent it.
func TestSetStageConvergesUnderAnotherWriter(t *testing.T) {
	reg, _ := registry.Load(filepath.Join(t.TempDir(), "repos.json"))
	dir := filepath.Join(t.TempDir(), "proj")
	if err := os.MkdirAll(filepath.Join(dir, ".beads"), 0o755); err != nil {
		t.Fatal(err)
	}
	if _, err := reg.Add(dir); err != nil {
		t.Fatal(err)
	}
	var mu sync.Mutex
	status, labels, shows, raced := "in_progress", []string{"stage:verified"}, 0, false
	run := func(_ context.Context, _, _ string, args ...string) ([]byte, error) {
		mu.Lock()
		defer mu.Unlock()
		switch {
		case args[0] == "show":
			shows++
			b, _ := json.Marshal([]map[string]any{{"id": "proj-1", "title": "t", "status": status, "priority": 2, "issue_type": "task", "labels": labels}})
			return b, nil
		case args[0] == "label" && args[1] == "remove":
			labels = slices.DeleteFunc(labels, func(l string) bool { return l == args[3] })
			if !raced { // the other writer strikes once
				raced = true
				labels = append(labels, "stage:verified")
			}
		case args[0] == "label" && args[1] == "add":
			labels = append(labels, args[3])
		case args[0] == "update":
			status = strings.TrimPrefix(args[2], "--status=")
		}
		return []byte(`{"id":"proj-1"}`), nil
	}
	h := New(reg, run, theme.Builtin, fakePeers{}, "vic")
	rec := get(h, "POST", "/api/repos/proj/ops", `{"op":"setStage","id":"proj-1","stage":"active"}`)
	if rec.Code != 200 {
		t.Fatalf("setStage: %d %s", rec.Code, rec.Body)
	}
	if status != "in_progress" || slices.Contains(labels, "stage:verified") || shows < 2 {
		t.Fatalf("status %s labels %v shows %d: want in_progress, no stage label, a second read", status, labels, shows)
	}
}
