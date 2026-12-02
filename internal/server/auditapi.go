package server

import (
	"errors"
	"net/http"

	"gebed/internal/dag"
)

type problemJSON struct {
	Kind  string   `json:"kind"`
	Beads []string `json:"beads"`
	Text  string   `json:"text"`
}

// audit returns the structural problems of the ring plan of a repo; [] = clean.
func (a *api) audit(w http.ResponseWriter, r *http.Request) {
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
	ps := dag.Audit(sn.beads, sn.edges)
	out := make([]problemJSON, len(ps))
	for i, p := range ps {
		out[i] = problemJSON{p.Kind.String(), p.Beads, p.Text}
	}
	reply(w, http.StatusOK, out)
}
