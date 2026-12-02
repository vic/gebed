package server

import (
	"errors"
	"net/http"
	"time"

	"gebed/internal/dag"
	"gebed/internal/views"
)

// board serves one computed board (kanban, roadmap, waves, matrix) of a repo.
func (a *api) board(w http.ResponseWriter, r *http.Request) {
	repo, ok := a.reg.Find(r.PathValue("name"))
	if !ok {
		fail(w, http.StatusNotFound, errors.New("unknown repo"))
		return
	}
	sn, err := a.snapshot(r.Context(), repo)
	if err != nil {
		fail(w, http.StatusBadGateway, err)
		return
	}
	frees := map[string]int{}
	for _, g := range dag.Gates(sn.beads, sn.edges, "").Gates {
		frees[g.ID] = g.Frees
	}
	cols, ok := views.Board(r.PathValue("view"), sn.beads, sn.edges, frees, time.Now())
	if !ok {
		fail(w, http.StatusNotFound, errors.New("unknown view"))
		return
	}
	reply(w, http.StatusOK, cols)
}
