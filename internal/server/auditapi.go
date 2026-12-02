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

type gateJSON struct {
	ID       string `json:"id"`
	Title    string `json:"title"`
	Status   string `json:"status"`
	Assignee string `json:"assignee"`
	Step     int    `json:"step"`
	Frees    int    `json:"frees"`
}

type gatingJSON struct {
	Open     int         `json:"open"`
	Gates    []gateJSON  `json:"gates"`
	Needs    [][2]string `json:"needs"`
	Critical []string    `json:"critical"`
}

// unblock returns the open work that waits on other open work, what each bead
// frees and one critical path; ?id= keeps only what unlocks that bead.
func (a *api) unblock(w http.ResponseWriter, r *http.Request) {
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
	g := dag.Gates(sn.beads, sn.edges, r.URL.Query().Get("id"))
	out := gatingJSON{g.Open, make([]gateJSON, len(g.Gates)), g.Needs, g.Critical}
	for i, x := range g.Gates {
		out.Gates[i] = gateJSON(x)
	}
	if out.Needs == nil {
		out.Needs = [][2]string{}
	}
	if out.Critical == nil {
		out.Critical = []string{}
	}
	reply(w, http.StatusOK, out)
}
