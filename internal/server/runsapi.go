package server

import (
	"encoding/json"
	"errors"
	"net/http"

	"gebed/internal/model"
	"gebed/internal/runs"
	"gebed/internal/store"
)

// runEvent takes one hook event from `gebed hook`. When it finishes a run, the
// run is written as a comment on its bead. The reply says whether it did.
func (a *api) runEvent(w http.ResponseWriter, r *http.Request) {
	var e runs.Event
	dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<16))
	dec.DisallowUnknownFields()
	if err := dec.Decode(&e); err != nil {
		fail(w, http.StatusBadRequest, err)
		return
	}
	run, done := a.runs.Add(e)
	if !done {
		reply(w, http.StatusOK, map[string]any{"recorded": false})
		return
	}
	repo, ok := a.reg.Find(run.Repo)
	if !ok {
		fail(w, http.StatusNotFound, errors.New("unknown repo "+run.Repo))
		return
	}
	id, err := model.ParseID(run.Bead)
	au, err2 := model.ParseAuthor(run.Harness)
	body, err3 := model.ParseBody(run.Comment())
	if err := firstErr(err, err2, err3); err != nil {
		fail(w, http.StatusUnprocessableEntity, err)
		return
	}
	s, err := store.Open(repo.Dir, a.run)
	if err != nil {
		fail(w, http.StatusBadGateway, err)
		return
	}
	a.write.Lock()
	_, err = s.Apply(r.Context(), store.AddComment{ID: id, Author: au, Body: body})
	a.write.Unlock()
	if err != nil {
		fail(w, http.StatusBadGateway, err)
		return
	}
	reply(w, http.StatusOK, map[string]any{"recorded": true, "repo": run.Repo, "bead": run.Bead})
}
