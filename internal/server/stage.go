package server

import (
	"fmt"
	"net/http"
	"strings"
	"unicode"

	"gebed/internal/model"
	"gebed/internal/store"
)

// stageOps returns the least edits that move b to stage s, in order: reopen,
// status, label removals, label additions, assignee clear, close.
func stageOps(b model.Bead, s model.Stage) ([]store.Op, error) {
	var status model.Status
	want := ""
	switch s {
	case model.StageReady:
		status = model.Open
	case model.StageActive:
		status = model.InProgress
	case model.StageVerifying:
		status, want = model.InProgress, "stage:verifying"
	case model.StageVerified:
		status, want = model.InProgress, "stage:verified"
	case model.StageDone:
		status = model.Closed
	case model.StageBlocked:
		status = model.Blocked
	case model.StageParked:
		status = model.Deferred
	}
	var ops []store.Op
	cur := b.Status
	if cur == model.Closed && s != model.StageDone {
		ops = append(ops, store.Reopen{ID: b.ID})
		cur = model.Open
	}
	if s != model.StageDone && cur != status {
		ops = append(ops, store.SetStatus{ID: b.ID, Status: status})
	}
	has := false
	for _, l := range b.Labels {
		if !strings.HasPrefix(l, "stage:") {
			continue
		}
		if l == want {
			has = true
			continue
		}
		lb, err := model.ParseLabel(l)
		if err != nil {
			return nil, err
		}
		ops = append(ops, store.RemoveLabel{ID: b.ID, Label: lb})
	}
	if want != "" && !has {
		lb, err := model.ParseLabel(want)
		if err != nil {
			return nil, err
		}
		ops = append(ops, store.AddLabel{ID: b.ID, Label: lb})
	}
	if (s == model.StageVerified || s == model.StageDone) && b.Assignee != "" {
		ops = append(ops, store.SetAssignee{ID: b.ID})
	}
	if s == model.StageDone && cur != model.Closed {
		ops = append(ops, store.Close{ID: b.ID, Reason: "landed"})
	}
	return ops, nil
}

func labelWord(s string) bool {
	for _, r := range s {
		if r != '-' && !unicode.IsLetter(r) && !unicode.IsDigit(r) {
			return false
		}
	}
	return true
}

// labelValueOps makes key:value the only key:* label; an empty value removes the key.
func labelValueOps(b model.Bead, key, value string) ([]store.Op, error) {
	if key == "" || !labelWord(key) || !labelWord(value) {
		return nil, fmt.Errorf("key and value are words of letters, digits and '-': got %q, %q", key, value)
	}
	want := key + ":" + value
	var ops []store.Op
	has := false
	for _, l := range b.Labels {
		if !strings.HasPrefix(l, key+":") {
			continue
		}
		if l == want {
			has = true
			continue
		}
		lb, err := model.ParseLabel(l)
		if err != nil {
			return nil, err
		}
		ops = append(ops, store.RemoveLabel{ID: b.ID, Label: lb})
	}
	if value != "" && !has {
		lb, err := model.ParseLabel(want)
		if err != nil {
			return nil, err
		}
		ops = append(ops, store.AddLabel{ID: b.ID, Label: lb})
	}
	return ops, nil
}

// applyEdits reads the bead, lets plan compute its edits, and applies them in order.
func (a *api) applyEdits(w http.ResponseWriter, r *http.Request, s *store.CLI, in opJSON, plan func(model.Bead) ([]store.Op, error)) {
	id, err := model.ParseID(in.ID)
	if err != nil {
		fail(w, http.StatusUnprocessableEntity, err)
		return
	}
	// Other servers, agents and browsers may edit the same bead at the same
	// time, so the plan is a target state, not a script: read, apply what is
	// still missing, read again, until nothing is missing.
	a.write.Lock()
	defer a.write.Unlock()
	for round := 0; ; round++ {
		bead, err := s.Get(r.Context(), id)
		if err != nil {
			fail(w, http.StatusBadGateway, err)
			return
		}
		ops, err := plan(bead)
		if err != nil {
			fail(w, http.StatusUnprocessableEntity, err)
			return
		}
		if len(ops) == 0 {
			break
		}
		if round == maxRounds {
			fail(w, http.StatusConflict, fmt.Errorf("%s keeps changing under another writer; try again", id))
			return
		}
		for _, op := range ops {
			if _, err := s.Apply(r.Context(), op); err != nil {
				fail(w, http.StatusBadGateway, err)
				return
			}
		}
	}
	a.remember(r, r.PathValue("name"), id)
	reply(w, http.StatusOK, struct {
		ID        string         `json:"id"`
		Delivered []deliveryJSON `json:"delivered"`
	}{ID: id.String(), Delivered: []deliveryJSON{}})
}

// maxRounds bounds the read-apply loop of applyEdits: a bead that another
// writer keeps changing gets a conflict instead of a fight.
const maxRounds = 3
