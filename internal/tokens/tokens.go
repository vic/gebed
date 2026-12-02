// Package tokens measures token spend from the agent runs and reports on beads.
package tokens

import (
	"cmp"
	"slices"

	"gebed/internal/metrics"
	"gebed/internal/model"
	"gebed/internal/runs"
)

// Item is a bead with its runs and its reports (oldest first).
type Item struct {
	ID, Title string
	Epics     []string
	Runs      []runs.Record
	Reports   []metrics.Stamped
}

type Usage struct {
	In         int `json:"in"`
	Out        int `json:"out"`
	CacheWrite int `json:"cacheWrite"`
	CacheRead  int `json:"cacheRead"`
}

type Count struct {
	Key    string `json:"key"`
	Runs   int    `json:"runs"`
	Tokens int    `json:"tokens"`
}

type ModelEffort struct {
	Model          string `json:"model"`
	Effort         string `json:"effort"`
	Runs           int    `json:"runs"`
	Tokens         int    `json:"tokens"`
	Success        int    `json:"success"`
	Failure        int    `json:"failure"`
	PointsDone     int    `json:"pointsDone"`
	TokensPerPoint int    `json:"tokensPerPoint"`
}

type Day struct {
	Day    string `json:"day"`
	Model  string `json:"model"`
	Tokens int    `json:"tokens"`
}

type Bead struct {
	ID       string `json:"id"`
	Title    string `json:"title"`
	Runs     int    `json:"runs"`
	Tokens   int    `json:"tokens"`
	Attempts int    `json:"attempts"`
	Outcome  string `json:"outcome"`
}

type Epic struct {
	Key    string `json:"key"`
	Tokens int    `json:"tokens"`
}

type Waste struct {
	Tokens int `json:"tokens"`
	Beads  int `json:"beads"`
}

type Reported struct {
	Tokens    int `json:"tokens"`
	CostCents int `json:"costCents"`
}

type Tokens struct {
	Total         int           `json:"total"`
	Usage         Usage         `json:"usage"`
	CacheHitPct   int           `json:"cacheHitPct"`
	ByModel       []Count       `json:"byModel"`
	ByEffort      []Count       `json:"byEffort"`
	ByModelEffort []ModelEffort `json:"byModelEffort"`
	ByDay         []Day         `json:"byDay"`
	ByBead        []Bead        `json:"byBead"`
	ByEpic        []Epic        `json:"byEpic"`
	Waste         Waste         `json:"waste"`
	Reported      Reported      `json:"reported"`
}

func unknown(s string) string {
	if s == "" {
		return "unknown"
	}
	return s
}

type meKey struct{ model, effort string }

// Compute sums the spend of every run and sets it against how the beads ended.
func Compute(items []Item) Tokens {
	t := Tokens{ByModel: []Count{}, ByEffort: []Count{}, ByModelEffort: []ModelEffort{}, ByDay: []Day{}, ByBead: []Bead{}, ByEpic: []Epic{}}
	models, efforts := map[string]*Count{}, map[string]*Count{}
	mes := map[meKey]*ModelEffort{}
	days := map[[2]string]*Day{}
	epics := map[string]int{}
	bump := func(m map[string]*Count, k string, tok int) {
		c := m[k]
		if c == nil {
			c = &Count{Key: k}
			m[k] = c
		}
		c.Runs++
		c.Tokens += tok
	}
	for _, it := range items {
		var tok int
		seen := map[meKey]bool{}
		for _, r := range it.Runs {
			n := r.Total()
			tok += n
			t.Total += n
			t.Usage.In += r.Usage.In
			t.Usage.Out += r.Usage.Out
			t.Usage.CacheWrite += r.Usage.CacheW
			t.Usage.CacheRead += r.Usage.CacheR
			m, e := unknown(r.Model), unknown(r.Effort)
			bump(models, m, n)
			bump(efforts, e, n)
			k := meKey{m, e}
			x := mes[k]
			if x == nil {
				x = &ModelEffort{Model: m, Effort: e}
				mes[k] = x
			}
			x.Runs++
			x.Tokens += n
			if !r.Start.IsZero() { // a run without a start has no day; it still counts in every other total
				dk := [2]string{r.Start.UTC().Format("2006-01-02"), m}
				if days[dk] == nil {
					days[dk] = &Day{Day: dk[0], Model: m}
				}
				days[dk].Tokens += n
			}
			if !seen[k] {
				seen[k] = true
				if len(it.Reports) > 0 {
					last := it.Reports[len(it.Reports)-1]
					switch last.Outcome {
					case model.Success:
						x.Success++
						x.PointsDone += last.Weight
					case model.Failure:
						x.Failure++
					}
				}
			}
		}
		for _, e := range it.Epics {
			epics[e] += tok
		}
		for _, r := range it.Reports {
			t.Reported.Tokens += r.Tokens
			t.Reported.CostCents += r.CostCents
		}
		if len(it.Runs) == 0 {
			continue
		}
		b := Bead{ID: it.ID, Title: it.Title, Runs: len(it.Runs), Tokens: tok}
		if len(it.Reports) > 0 {
			last := it.Reports[len(it.Reports)-1]
			b.Attempts, b.Outcome = last.Attempts, last.Outcome.String()
			if last.Outcome == model.Failure || last.Outcome == model.Partial {
				t.Waste.Tokens += tok
				t.Waste.Beads++
			} else if last.Attempts >= 2 {
				t.Waste.Tokens += tok - it.Runs[0].Total()
				t.Waste.Beads++
			}
		}
		t.ByBead = append(t.ByBead, b)
	}
	if d := t.Usage.In + t.Usage.CacheRead; d > 0 {
		t.CacheHitPct = 100 * t.Usage.CacheRead / d
	}
	for _, c := range models {
		t.ByModel = append(t.ByModel, *c)
	}
	for _, c := range efforts {
		t.ByEffort = append(t.ByEffort, *c)
	}
	for _, x := range mes {
		if x.PointsDone > 0 {
			x.TokensPerPoint = x.Tokens / x.PointsDone
		}
		t.ByModelEffort = append(t.ByModelEffort, *x)
	}
	for _, d := range days {
		t.ByDay = append(t.ByDay, *d)
	}
	for k, n := range epics {
		t.ByEpic = append(t.ByEpic, Epic{k, n})
	}
	byTok := func(a, b int, ka, kb string) int { return cmp.Or(cmp.Compare(b, a), cmp.Compare(ka, kb)) }
	slices.SortFunc(t.ByModel, func(a, b Count) int { return byTok(a.Tokens, b.Tokens, a.Key, b.Key) })
	slices.SortFunc(t.ByEffort, func(a, b Count) int { return byTok(a.Tokens, b.Tokens, a.Key, b.Key) })
	slices.SortFunc(t.ByModelEffort, func(a, b ModelEffort) int {
		return byTok(a.Tokens, b.Tokens, a.Model+"\x00"+a.Effort, b.Model+"\x00"+b.Effort)
	})
	slices.SortFunc(t.ByDay, func(a, b Day) int { return cmp.Or(cmp.Compare(a.Day, b.Day), cmp.Compare(a.Model, b.Model)) })
	slices.SortFunc(t.ByBead, func(a, b Bead) int { return byTok(a.Tokens, b.Tokens, a.ID, b.ID) })
	slices.SortFunc(t.ByEpic, func(a, b Epic) int { return byTok(a.Tokens, b.Tokens, a.Key, b.Key) })
	t.ByBead = t.ByBead[:min(20, len(t.ByBead))]
	return t
}
