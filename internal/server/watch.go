package server

import (
	"context"
	"errors"
	"net/http"
	"slices"
	"strconv"
	"strings"
	"sync"
	"time"

	"gebed/internal/events"
	"gebed/internal/model"
	"gebed/internal/registry"
)

const (
	pollEvery   = 2 * time.Second
	logCap      = 1000
	eventsMax   = 200
	discussMax  = 300
	actorMemory = 30 * time.Second
)

// actorKey names a bead of a repo.
type actorKey struct{ repo, bead string }

type actorAt struct {
	who string
	at  time.Time
}

// live is this server's view of what changed: the last snapshot per repo, the
// event log and who just edited what. Another server derives the same events
// from the repo, so nothing here is shared truth.
type live struct {
	mu     sync.Mutex
	seq    int64
	log    []events.Event
	last   map[string]*events.Snapshot
	fp     map[string]string
	actors map[actorKey]actorAt
}

// remember notes who applied an edit to a bead, so the event it causes names them.
func (a *api) remember(r *http.Request, repo string, bead model.ID) {
	who := strings.TrimSpace(r.Header.Get("X-Gebed-Actor"))
	if who == "" || len(who) > 100 {
		who = "web"
	}
	a.live.mu.Lock()
	defer a.live.mu.Unlock()
	if a.live.actors == nil {
		a.live.actors = map[actorKey]actorAt{}
	}
	a.live.actors[actorKey{repo, bead.String()}] = actorAt{who, time.Now()}
}

// Watch polls every registered repo until ctx ends and logs what changed.
func (s *Server) Watch(ctx context.Context) {
	t := time.NewTicker(pollEvery)
	defer t.Stop()
	for {
		for _, repo := range s.reg.List() {
			s.a.pollRepo(ctx, repo)
		}
		select {
		case <-ctx.Done():
			return
		case <-t.C:
		}
	}
}

// pollRepo reads the repo when its fingerprint changed, diffs it against the
// last snapshot and appends the events. It never takes the write lock.
func (a *api) pollRepo(ctx context.Context, repo registry.Repo) {
	l := a.snaps.lockFor("live:" + repo.Name)
	l.Lock()
	defer l.Unlock()
	fp := fingerprint(repo.Dir)
	a.live.mu.Lock()
	same := a.live.fp[repo.Name] == fp
	a.live.mu.Unlock()
	if same {
		return
	}
	if _, err := a.searchDocs(ctx, repo); err != nil {
		return // the next poll retries
	}
	s, err := a.snapshot(ctx, repo)
	if err != nil || !s.built {
		return // comments are incomplete: the next poll retries
	}
	cur := &events.Snapshot{Repo: repo.Name, Beads: s.beads, Edges: s.edges, Comments: map[string][]model.Comment{}}
	a.snaps.mu.Lock()
	for i, b := range s.beads {
		cur.Comments[b.ID.String()] = s.comments[i]
	}
	a.snaps.mu.Unlock()

	a.live.mu.Lock()
	defer a.live.mu.Unlock()
	if a.live.fp == nil {
		a.live.fp, a.live.last = map[string]string{}, map[string]*events.Snapshot{}
	}
	a.live.fp[repo.Name] = s.fp
	evs := events.Diff(a.live.last[repo.Name], cur)
	a.live.last[repo.Name] = cur
	now := time.Now()
	for _, e := range evs {
		if e.At.IsZero() {
			e.At = now
		}
		if m, ok := a.live.actors[actorKey{e.Repo, e.Bead}]; ok && e.Actor == "" && now.Sub(m.at) < actorMemory {
			e.Actor = m.who
		}
		a.live.seq++
		e.Seq = a.live.seq
		a.live.log = append(a.live.log, e)
	}
	if n := len(a.live.log) - logCap; n > 0 {
		a.live.log = slices.Clone(a.live.log[n:])
	}
	for k, m := range a.live.actors {
		if now.Sub(m.at) >= actorMemory {
			delete(a.live.actors, k)
		}
	}
}

// events answers what changed since a sequence number, newest last.
func (a *api) events(w http.ResponseWriter, r *http.Request) {
	since := int64(0)
	if q := r.URL.Query().Get("since"); q != "" {
		n, err := strconv.ParseInt(q, 10, 64)
		if err != nil || n < 0 {
			fail(w, http.StatusBadRequest, errBadSince)
			return
		}
		since = n
	}
	a.live.mu.Lock()
	out := []events.Event{}
	for _, e := range a.live.log {
		if e.Seq > since {
			out = append(out, e)
		}
	}
	seq := a.live.seq
	a.live.mu.Unlock()
	if len(out) > eventsMax {
		out = out[len(out)-eventsMax:]
	}
	reply(w, http.StatusOK, struct {
		Seq    int64          `json:"seq"`
		Events []events.Event `json:"events"`
	}{seq, out})
}

type discussionJSON struct {
	Bead     string    `json:"bead"`
	Title    string    `json:"title"`
	ID       string    `json:"id"`
	Author   string    `json:"author"`
	Created  time.Time `json:"created"`
	Text     string    `json:"text"`
	Mentions []string  `json:"mentions"`
}

// discussions lists every comment of a repo, newest first.
func (a *api) discussions(w http.ResponseWriter, r *http.Request) {
	repo, ok := a.reg.Find(r.PathValue("name"))
	if !ok {
		fail(w, http.StatusNotFound, errUnknownRepo)
		return
	}
	if _, err := a.searchDocs(r.Context(), repo); err != nil {
		fail(w, http.StatusBadGateway, err)
		return
	}
	s, err := a.snapshot(r.Context(), repo)
	if err != nil {
		fail(w, http.StatusBadGateway, err)
		return
	}
	a.snaps.mu.Lock()
	built := s.built
	out := []discussionJSON{}
	if built {
		for i, b := range s.beads {
			for _, c := range s.comments[i] {
				out = append(out, discussionJSON{b.ID.String(), b.Title, c.ID, c.Author.String(), c.Created, c.Body.String(), append([]string{}, c.Body.Mentions()...)})
			}
		}
	}
	a.snaps.mu.Unlock()
	if !built {
		fail(w, http.StatusBadGateway, errIncomplete)
		return
	}
	slices.SortStableFunc(out, func(x, y discussionJSON) int { return y.Created.Compare(x.Created) })
	if len(out) > discussMax {
		out = out[:discussMax]
	}
	reply(w, http.StatusOK, out)
}

var (
	errBadSince    = errors.New("since must be a non-negative integer")
	errUnknownRepo = errors.New("unknown repo")
	errIncomplete  = errors.New("some comments could not be read; try again")
)
