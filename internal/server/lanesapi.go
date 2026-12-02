package server

import (
	"context"
	"net/http"
	"time"

	"gebed/internal/lanes"
)

// laneBeads reads the run comments of every registered repo. A repo that
// cannot be read is left out: one broken repo must not hide the others' lanes.
func (a *api) laneBeads(ctx context.Context) []lanes.Bead {
	var out []lanes.Bead
	for _, repo := range a.reg.List() {
		if _, err := a.searchDocs(ctx, repo); err != nil {
			continue
		}
		sn, err := a.snapshot(ctx, repo)
		if err != nil {
			continue
		}
		a.snaps.mu.Lock()
		for i, b := range sn.beads {
			if i < len(sn.runs) && len(sn.runs[i]) > 0 {
				out = append(out, lanes.Bead{Repo: repo.Name, ID: b.ID.String(), Title: b.Title, EstimateMin: b.EstimateMin, Runs: sn.runs[i]})
			}
		}
		a.snaps.mu.Unlock()
	}
	return out
}

// lanes shows the agent runs live now in every repo and the last ones that ended.
func (a *api) lanes(w http.ResponseWriter, r *http.Request) {
	reply(w, http.StatusOK, lanes.Compute(a.laneBeads(r.Context()), time.Now()))
}
