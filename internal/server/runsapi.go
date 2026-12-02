package server

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"

	"gebed/internal/lanes"
	"gebed/internal/model"
	"gebed/internal/runs"
	"gebed/internal/store"
)

// runEvent takes one hook event from `gebed hook`. A run is written as a
// comment on its bead when it starts and again when it ends; a session that
// ends first marks its live runs died. The reply says how many comments it wrote.
func (a *api) runEvent(w http.ResponseWriter, r *http.Request) {
	var e runs.Event
	dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<16))
	dec.DisallowUnknownFields()
	if err := dec.Decode(&e); err != nil {
		fail(w, http.StatusBadRequest, err)
		return
	}
	if e.SessionEnded {
		a.sessionEnded(w, r, e)
		return
	}
	begun, ended := a.runs.Step(e)
	var run *runs.Run
	switch {
	case ended != nil:
		run = ended
	case begun != nil:
		run = begun
	default:
		reply(w, http.StatusOK, map[string]any{"recorded": false})
		return
	}
	if status, err := a.writeRun(r.Context(), *run); err != nil {
		fail(w, status, err)
		return
	}
	reply(w, http.StatusOK, map[string]any{"recorded": true, "repo": run.Repo, "bead": run.Bead})
}

// sessionEnded writes an end comment, outcome died, on every run of the
// session that has a start comment and no end comment, in every repo.
func (a *api) sessionEnded(w http.ResponseWriter, r *http.Request, e runs.Event) {
	n := 0
	for _, m := range lanes.Merge(a.laneBeads(r.Context())) {
		rec := m.Rec
		if rec.End != nil || rec.Session != e.Session {
			continue
		}
		d := runs.Run{Repo: m.Repo, Bead: m.ID, Started: rec.Start, Ended: e.At, Event: runs.Event{
			Key: rec.Key, Agent: rec.Agent, Harness: rec.Harness, Session: rec.Session, Model: rec.Model, Effort: rec.Effort,
			Start: true, End: true, ToolCalls: rec.ToolCalls, Usage: rec.Usage, Outcome: "died"}}
		if status, err := a.writeRun(r.Context(), d); err != nil {
			fail(w, status, err)
			return
		}
		n++
	}
	reply(w, http.StatusOK, map[string]any{"recorded": n > 0, "died": n})
}

// writeRun writes the run as a comment on its bead; on failure it returns the HTTP status to answer with.
func (a *api) writeRun(ctx context.Context, run runs.Run) (int, error) {
	repo, ok := a.reg.Find(run.Repo)
	if !ok {
		return http.StatusNotFound, errors.New("unknown repo " + run.Repo)
	}
	id, err := model.ParseID(run.Bead)
	au, err2 := model.ParseAuthor(run.Harness)
	body, err3 := model.ParseBody(run.Comment())
	if err := firstErr(err, err2, err3); err != nil {
		return http.StatusUnprocessableEntity, err
	}
	s, err := store.Open(repo.Dir, a.run)
	if err != nil {
		return http.StatusBadGateway, err
	}
	a.write.Lock()
	_, err = s.Apply(ctx, store.AddComment{ID: id, Author: au, Body: body})
	a.write.Unlock()
	if err != nil {
		return http.StatusBadGateway, err
	}
	return 0, nil
}
