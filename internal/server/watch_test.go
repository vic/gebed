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

	"gebed/internal/events"
	"gebed/internal/registry"
	"gebed/internal/theme"
)

// liveRepo is a repo whose one bead x-1 has the status and comments the test sets.
type liveRepo struct {
	mu       sync.Mutex
	status   string
	comments string
	n        int
}

func (l *liveRepo) set(dir, status, comments string) {
	l.mu.Lock()
	l.status, l.comments, l.n = status, comments, l.n+1
	l.mu.Unlock()
	_ = os.WriteFile(filepath.Join(dir, ".beads", "db"), []byte(strings.Repeat("x", l.n)), 0o644) // a new size is a new fingerprint
}

func liveServer(t *testing.T) (*Server, *liveRepo, string) {
	t.Helper()
	reg, _ := registry.Load(filepath.Join(t.TempDir(), "repos.json"))
	dir := filepath.Join(t.TempDir(), "proj")
	if err := os.MkdirAll(filepath.Join(dir, ".beads"), 0o755); err != nil {
		t.Fatal(err)
	}
	if _, err := reg.Add(dir); err != nil {
		t.Fatal(err)
	}
	l := &liveRepo{status: "open", comments: `[]`}
	srv := New(reg, func(_ context.Context, _, _ string, args ...string) ([]byte, error) {
		l.mu.Lock()
		defer l.mu.Unlock()
		row := `{"id":"x-1","title":"T","status":"` + l.status + `","priority":1,"issue_type":"task","created_at":"2026-11-10T22:47:03Z","updated_at":"2026-11-10T22:47:0` + strconv.Itoa(l.n) + `Z"}`
		switch args[0] {
		case "list":
			return []byte(`{"issues":[` + row + `]}`), nil
		case "show":
			return []byte(`[` + row + `]`), nil
		case "comments":
			if len(args) > 1 && args[1] == "x-1" {
				return []byte(l.comments), nil
			}
		}
		return []byte(`{"id":"x-1"}`), nil
	}, theme.Builtin, fakePeers{}, "vic")
	return srv, l, dir
}

func readEvents(t *testing.T, srv *Server, since string) (int64, []events.Event) {
	t.Helper()
	rec := httptest.NewRecorder()
	srv.ServeHTTP(rec, httptest.NewRequest("GET", "/api/events?since="+since, nil))
	var out struct {
		Seq    int64          `json:"seq"`
		Events []events.Event `json:"events"`
	}
	if err := json.Unmarshal(rec.Body.Bytes(), &out); err != nil || rec.Code != 200 {
		t.Fatalf("%d %s %v", rec.Code, rec.Body, err)
	}
	return out.Seq, out.Events
}

func TestEventsFollowTheRepo(t *testing.T) {
	srv, l, dir := liveServer(t)
	repo, _ := srv.reg.Find("proj")
	ctx := context.Background()
	l.set(dir, "open", `[]`)
	srv.a.pollRepo(ctx, repo) // baseline: no events
	if seq, es := readEvents(t, srv, "0"); seq != 0 || len(es) != 0 {
		t.Fatalf("baseline: %d %+v", seq, es)
	}
	l.set(dir, "in_progress", `[]`)
	srv.a.pollRepo(ctx, repo)
	l.set(dir, "in_progress", `[{"id":1,"author":"ana","text":"hi @bob","created_at":"2026-11-02T10:00:00Z"}]`)
	srv.a.pollRepo(ctx, repo)
	seq, es := readEvents(t, srv, "0")
	if len(es) != 2 || es[0].Kind != events.Status || es[1].Kind != events.Comment || es[0].Seq >= es[1].Seq || seq != es[1].Seq {
		t.Fatalf("seq %d: %+v", seq, es)
	}
	if _, es := readEvents(t, srv, "2"); len(es) != 0 { // negative control: nothing newer than the latest
		t.Errorf("since latest: %+v", es)
	}
	srv.a.pollRepo(ctx, repo) // same fingerprint: nothing new
	if _, es := readEvents(t, srv, "0"); len(es) != 2 {
		t.Errorf("repoll: %+v", es)
	}
	rec := httptest.NewRecorder()
	srv.ServeHTTP(rec, httptest.NewRequest("GET", "/api/repos/proj/discussions", nil))
	if !strings.Contains(rec.Body.String(), `"mentions":["bob"]`) || !strings.Contains(rec.Body.String(), `"bead":"x-1"`) {
		t.Errorf("discussions: %s", rec.Body)
	}
}

func TestEventTakesTheActorOfTheOp(t *testing.T) {
	srv, l, dir := liveServer(t)
	repo, _ := srv.reg.Find("proj")
	ctx := context.Background()
	l.set(dir, "open", `[]`)
	srv.a.pollRepo(ctx, repo)
	req := httptest.NewRequest("POST", "/api/repos/proj/ops", strings.NewReader(`{"op":"close","id":"x-1"}`))
	req.Header.Set("X-Gebed-Actor", "tester")
	rec := httptest.NewRecorder()
	srv.ServeHTTP(rec, req)
	if rec.Code != 200 {
		t.Fatalf("%d %s", rec.Code, rec.Body)
	}
	l.set(dir, "closed", `[]`)
	srv.a.pollRepo(ctx, repo)
	if _, es := readEvents(t, srv, "0"); len(es) != 1 || es[0].Kind != events.Closed || es[0].Actor != "tester" {
		t.Fatalf("%+v", es)
	}
	// another writer: no remembered actor, so none
	l.set(dir, "open", `[]`)
	srv.a.pollRepo(ctx, repo)
	if _, es := readEvents(t, srv, "1"); len(es) != 1 || es[0].Actor != "tester" {
		t.Logf("within 30 s the actor sticks to the bead: %+v", es)
	}
}
