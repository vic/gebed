package server

import (
	"context"
	"encoding/json"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"testing"
	"time"

	"gebed/internal/lanes"
	"gebed/internal/registry"
	"gebed/internal/theme"
)

// commentRepo is a repo with bead x-1 whose comments are the ones `br comments add` wrote.
type commentRepo struct {
	mu       sync.Mutex
	dir      string
	comments []string
	other    string // the title of a second bead, x-2; changing it changes only x-2
}

func (c *commentRepo) run(_ context.Context, _, _ string, args ...string) ([]byte, error) {
	c.mu.Lock()
	defer c.mu.Unlock()
	row := `{"id":"x-1","title":"T","status":"open","priority":1,"issue_type":"task","estimated_minutes":30,"created_at":"2026-11-10T22:47:03Z","updated_at":"2026-11-10T22:47:03Z","comment_count":` + strconv.Itoa(len(c.comments)) + `}`
	switch args[0] {
	case "list":
		other := `{"id":"x-2","title":"` + c.other + `","status":"open","priority":1,"issue_type":"task","created_at":"2026-11-10T22:47:03Z","updated_at":"2026-11-10T22:47:03Z"}`
		return []byte(`{"issues":[` + row + `,` + other + `]}`), nil
	case "show":
		return []byte(`[` + row + `]`), nil
	case "comments":
		if len(args) > 1 && args[1] == "add" {
			c.comments = append(c.comments, args[len(args)-1])
			_ = os.WriteFile(filepath.Join(c.dir, ".beads", "db"), []byte(strings.Repeat("x", len(c.comments))), 0o644) // a new size is a new fingerprint
			return []byte(`{"id":"x-1"}`), nil
		}
		if len(args) > 1 && args[1] == "x-2" {
			return []byte("[]"), nil // only x-1 has comments
		}
		var out []string
		for i, b := range c.comments {
			j, _ := json.Marshal(b)
			out = append(out, `{"id":`+strconv.Itoa(i+1)+`,"author":"claude","text":`+string(j)+`,"created_at":"2026-12-01T10:00:00Z"}`)
		}
		return []byte("[" + strings.Join(out, ",") + "]"), nil
	}
	return []byte(`{"id":"x-1"}`), nil
}

func commentServer(t *testing.T) (*Server, *commentRepo) {
	t.Helper()
	reg, _ := registry.Load(filepath.Join(t.TempDir(), "repos.json"))
	dir := filepath.Join(t.TempDir(), "proj")
	if err := os.MkdirAll(filepath.Join(dir, ".beads"), 0o755); err != nil {
		t.Fatal(err)
	}
	if _, err := reg.Add(dir); err != nil {
		t.Fatal(err)
	}
	c := &commentRepo{dir: dir}
	return New(reg, c.run, theme.Builtin, fakePeers{}, "vic"), c
}

func hookEvent(t *testing.T, srv *Server, raw string) {
	t.Helper()
	rec := httptest.NewRecorder()
	srv.ServeHTTP(rec, httptest.NewRequest("POST", "/api/runs/events", strings.NewReader(raw)))
	if rec.Code != 200 {
		t.Fatalf("%d %s", rec.Code, rec.Body)
	}
}

func lanesOf(t *testing.T, srv *Server) lanes.Result {
	t.Helper()
	rec := httptest.NewRecorder()
	srv.ServeHTTP(rec, httptest.NewRequest("GET", "/api/lanes", nil))
	var res lanes.Result
	if err := json.Unmarshal(rec.Body.Bytes(), &res); err != nil || rec.Code != 200 {
		t.Fatalf("%d %s %v", rec.Code, rec.Body, err)
	}
	return res
}

const (
	laneStart = `{"key":"tu1","repo":"proj","bead":"x-1","harness":"claude","at":"2026-12-01T10:00:00Z","start":true,"waitStop":true,"model":"sonnet","session":"s1"}`
	endOf     = `{"hook_event_name":"SessionEnd","session_id":"s1"}`
)

func TestLanesLiveThenDied(t *testing.T) {
	srv, c := commentServer(t)
	hookEvent(t, srv, laneStart)
	hookEvent(t, srv, laneStart) // the same start again: no second comment
	if len(c.comments) != 1 || !strings.HasPrefix(c.comments[0], `run: {"key":"tu1","session":"s1"`) {
		t.Fatalf("%q", c.comments)
	}
	res := lanesOf(t, srv)
	if len(res.Live) != 1 || len(res.Recent) != 0 || res.Live[0].Key != "tu1" || res.Live[0].Bead != "x-1" || res.Live[0].EtaMs == nil {
		t.Fatalf("before: %+v", res)
	}
	// SessionEnd is the harness event; the hook turns it into this event
	hookEvent(t, srv, `{"harness":"claude","at":"2026-12-01T10:05:00Z","session":"other","sessionEnded":true}`)
	if len(c.comments) != 1 || len(lanesOf(t, srv).Live) != 1 { // negative control: another session ending changes nothing
		t.Fatalf("other session ended: %q", c.comments)
	}
	hookEvent(t, srv, `{"harness":"claude","at":"2026-12-01T10:05:00Z","session":"s1","sessionEnded":true}`)
	if len(c.comments) != 2 || !strings.Contains(c.comments[1], `"outcome":"died"`) || !strings.Contains(c.comments[1], `"end":"2026-12-01T10:05:00Z"`) {
		t.Fatalf("%q", c.comments)
	}
	res = lanesOf(t, srv)
	if len(res.Live) != 0 || len(res.Recent) != 1 || res.Recent[0].State != "died" {
		t.Fatalf("after: %+v", res)
	}
	hookEvent(t, srv, `{"harness":"claude","at":"2026-12-01T10:06:00Z","session":"s1","sessionEnded":true}`) // already ended: nothing more
	if len(c.comments) != 2 {
		t.Fatalf("%q", c.comments)
	}
	t.Log(func() string { b, _ := json.Marshal(res); return string(b) }())
}

// A change to another bead rebuilds the docs from the cache for x-1: its runs
// must come along, or every lane and token count drops to zero after any edit.
func TestRunsSurviveAChangeToAnotherBead(t *testing.T) {
	srv, c := commentServer(t)
	c.mu.Lock()
	c.comments = []string{"run: {\"key\":\"k1\",\"session\":\"s1\",\"harness\":\"claude\",\"model\":\"m\",\"start\":\"" + time.Now().UTC().Add(-time.Minute).Format(time.RFC3339) + "\"}"}
	c.other = "first"
	_ = os.WriteFile(filepath.Join(c.dir, ".beads", "db"), []byte("a"), 0o644)
	c.mu.Unlock()
	if n := len(lanesOf(t, srv).Live); n != 1 {
		t.Fatalf("before: %d live", n)
	}
	c.mu.Lock()
	c.other = "second"
	_ = os.WriteFile(filepath.Join(c.dir, ".beads", "db"), []byte("bb"), 0o644)
	c.mu.Unlock()
	if n := len(lanesOf(t, srv).Live); n != 1 {
		t.Fatalf("after x-2 changed: %d live, want 1", n)
	}
}
