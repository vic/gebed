package server

import (
	"errors"
	"net/http"

	"gebed/internal/tokens"
)

// tokens measures the token spend of one repo from the runs and reports in its comments.
func (a *api) tokens(w http.ResponseWriter, r *http.Request) {
	repo, ok := a.reg.Find(r.PathValue("name"))
	if !ok {
		fail(w, http.StatusNotFound, errors.New("unknown repo"))
		return
	}
	if _, err := a.searchDocs(r.Context(), repo); err != nil {
		fail(w, http.StatusBadGateway, err)
		return
	}
	sn, err := a.snapshot(r.Context(), repo)
	if err != nil {
		fail(w, http.StatusBadGateway, err)
		return
	}
	a.snaps.mu.Lock()
	items := make([]tokens.Item, len(sn.beads))
	for i, b := range sn.beads {
		it := &items[i]
		it.ID, it.Title = b.ID.String(), b.Title
		for _, e := range sn.epics[it.ID] {
			it.Epics = append(it.Epics, e.ID)
		}
		if i < len(sn.reports) {
			it.Reports = sn.reports[i]
		}
		if i < len(sn.runs) {
			it.Runs = sn.runs[i]
		}
	}
	a.snaps.mu.Unlock()
	reply(w, http.StatusOK, tokens.Compute(items))
}
