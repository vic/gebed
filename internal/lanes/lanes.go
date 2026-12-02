// Package lanes derives the live agent lanes from the run comments of every
// repo: nothing lives in server memory, the repo is the shared truth.
package lanes

import (
	"cmp"
	"slices"
	"time"

	"gebed/internal/runs"
)

// recentMax is how many ended runs the recent list keeps.
const recentMax = 30

// samples is how many ended runs a model x effort needs before its median is an expectation.
const samples = 3

// Bead is what lanes needs of one bead.
type Bead struct {
	Repo, ID, Title string
	EstimateMin     int
	Runs            []runs.Record
}

// Merged is one run, its start and end comments joined by key.
type Merged struct {
	Bead
	Rec runs.Record
}

// Merge joins the run records of each bead by key. The earliest record is the
// base; the end, tokens, usage, duration and outcome come from the record with
// an end. Records without a key are ignored.
func Merge(beads []Bead) []Merged {
	var out []Merged
	for _, b := range beads {
		byKey := map[string]*runs.Record{}
		var order []string
		sorted := slices.SortedStableFunc(slices.Values(b.Runs), func(x, y runs.Record) int { return x.Start.Compare(y.Start) })
		for _, r := range sorted {
			if r.Key == "" {
				continue
			}
			m, ok := byKey[r.Key]
			if !ok {
				c := r
				byKey[r.Key] = &c
				order = append(order, r.Key)
				m = &c
			}
			if r.End != nil {
				m.End, m.Tokens, m.Usage, m.DurationMs, m.Outcome = r.End, r.Tokens, r.Usage, r.DurationMs, r.Outcome
				m.ToolCalls = r.ToolCalls
				if r.Agent != "" {
					m.Agent = r.Agent
				}
				if r.Model != "" {
					m.Model = r.Model
				}
			}
		}
		for _, k := range order {
			bb := b
			bb.Runs = nil
			out = append(out, Merged{bb, *byKey[k]})
		}
	}
	return out
}

// Lane is one run as the lanes view shows it.
type Lane struct {
	Repo       string    `json:"repo"`
	Bead       string    `json:"bead"`
	Title      string    `json:"title"`
	Key        string    `json:"key"`
	Agent      string    `json:"agent"`
	Harness    string    `json:"harness"`
	Model      string    `json:"model"`
	Effort     string    `json:"effort"`
	Start      time.Time `json:"start"`
	ElapsedMs  int64     `json:"elapsedMs"`
	Tokens     int       `json:"tokens"`
	ToolCalls  int       `json:"toolCalls"`
	EtaMs      *int64    `json:"etaMs"`
	State      string    `json:"state"` // running | silent | done | died
	end        time.Time
	expectedMs int64
}

// Result is what GET /api/lanes returns.
type Result struct {
	Live   []Lane `json:"live"`
	Recent []Lane `json:"recent"`
}

type shape struct{ model, effort string }

// Compute lists the live runs (a start and no end) and the last ended ones.
func Compute(beads []Bead, now time.Time) Result {
	all := Merge(beads)
	durs := map[shape][]int64{}
	for _, m := range all {
		if m.Rec.End != nil && m.Rec.Outcome != "died" && m.Rec.DurationMs > 0 {
			k := shape{m.Rec.Model, m.Rec.Effort}
			durs[k] = append(durs[k], int64(m.Rec.DurationMs))
		}
	}
	res := Result{Live: []Lane{}, Recent: []Lane{}}
	for _, m := range all {
		r := m.Rec
		l := Lane{Repo: m.Repo, Bead: m.ID, Title: m.Title, Key: r.Key, Agent: r.Agent, Harness: r.Harness,
			Model: r.Model, Effort: r.Effort, Start: r.Start, Tokens: r.Total(), ToolCalls: r.ToolCalls}
		if r.End != nil {
			l.end = *r.End
			l.ElapsedMs = r.End.Sub(r.Start).Milliseconds()
			l.State = "done"
			if r.Outcome == "died" {
				l.State = "died"
			}
			res.Recent = append(res.Recent, l)
			continue
		}
		l.ElapsedMs = now.Sub(r.Start).Milliseconds()
		switch d := durs[shape{r.Model, r.Effort}]; {
		case m.EstimateMin > 0:
			l.expectedMs = int64(m.EstimateMin) * 60000
		case len(d) >= samples:
			l.expectedMs = median(d)
		}
		l.State = "running"
		if l.expectedMs > 0 {
			eta := l.expectedMs - l.ElapsedMs
			l.EtaMs = &eta
			if l.ElapsedMs > 3*l.expectedMs {
				l.State = "silent"
			}
		} else if l.ElapsedMs > (2 * time.Hour).Milliseconds() {
			l.State = "silent"
		}
		res.Live = append(res.Live, l)
	}
	slices.SortStableFunc(res.Live, func(a, b Lane) int { return a.Start.Compare(b.Start) })
	slices.SortStableFunc(res.Recent, func(a, b Lane) int { return cmp.Compare(b.end.UnixNano(), a.end.UnixNano()) })
	if len(res.Recent) > recentMax {
		res.Recent = res.Recent[:recentMax]
	}
	return res
}

func median(d []int64) int64 {
	s := slices.Sorted(slices.Values(d))
	return s[len(s)/2]
}
