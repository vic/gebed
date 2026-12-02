package runs

import (
	"sync"
	"time"
)

// keep is how long an unfinished run or an unmatched event waits for the rest
// of its events before the Book forgets it.
const keep = 24 * time.Hour

type entry struct {
	run      Run
	linked   bool // the spawn call is tied to an agent id
	waitStop bool
	stopped  bool
	begun    bool // the start comment was announced
	seen     time.Time
}

// Book joins the events of each run. Claude Code sends three per run (spawn,
// spawn returns, subagent stops) in an order that depends on whether the agent
// ran in the background; Antigravity sends one.
type Book struct {
	mu      sync.Mutex
	byKey   map[string]*entry
	byAgent map[string]string // agent id -> spawn key
	early   map[string]Event  // events of an agent whose spawn key is not known yet
}

func NewBook() *Book {
	return &Book{byKey: map[string]*entry{}, byAgent: map[string]string{}, early: map[string]Event{}}
}

func merge(r *Run, e Event) {
	if e.Repo != "" {
		r.Repo, r.Bead = e.Repo, e.Bead
	}
	if e.Agent != "" {
		r.Agent = e.Agent
	}
	if e.Session != "" {
		r.Session = e.Session
	}
	if e.Key != "" {
		r.Key = e.Key
	}
	if e.Harness != "" {
		r.Harness = e.Harness
	}
	if e.Start && !r.Start {
		r.Start, r.Started = true, e.At
	}
	if e.End && (!r.End || e.At.After(r.Ended)) {
		r.End, r.Ended = true, e.At
	}
	if e.Model != "" {
		r.Model = e.Model
	}
	if e.Effort != "" {
		r.Effort = e.Effort
	}
	r.Duration = max(r.Duration, e.Duration)
	r.ToolCalls = max(r.ToolCalls, e.ToolCalls)
	if e.Usage.Total() > r.Usage.Total() {
		r.Usage = e.Usage
	}
}

func (x *entry) add(e Event) {
	merge(&x.run, e)
	x.linked = x.linked || e.Agent != ""
	x.waitStop = x.waitStop || e.WaitStop
	x.stopped = x.stopped || e.Stopped
	x.seen = e.At
}

// done: the bead and the start are known, and a run that expects a stop
// event got it.
func (x *entry) done() bool {
	return x.run.Bead != "" && x.run.Start && (!x.waitStop || (x.linked && x.stopped))
}

// Add records e and returns the run it finishes, if any.
func (b *Book) Add(e Event) (Run, bool) {
	_, end := b.Step(e)
	if end == nil {
		return Run{}, false
	}
	return *end, true
}

// Step records e and returns the run it starts (the first time its start and
// bead are known, unless this same event finishes it) and the run it finishes.
func (b *Book) Step(e Event) (begun, ended *Run) {
	b.mu.Lock()
	defer b.mu.Unlock()
	b.prune(e.At)
	key := e.Key
	if key == "" {
		k, ok := b.byAgent[e.Agent]
		if !ok {
			b.early[e.Agent] = e
			return nil, nil
		}
		key = k
	}
	x, ok := b.byKey[key]
	if !ok {
		x = &entry{}
		b.byKey[key] = x
	}
	x.add(e)
	if e.Agent != "" {
		b.byAgent[e.Agent] = key
		// an early event is the stop, so it goes last: its transcript names the model that ran
		if early, ok := b.early[e.Agent]; ok {
			delete(b.early, e.Agent)
			x.add(early)
		}
	}
	if !x.done() {
		if x.run.Bead != "" && x.run.Start && !x.begun {
			x.begun = true
			r := x.run
			return &r, nil
		}
		return nil, nil
	}
	delete(b.byKey, key)
	delete(b.byAgent, x.run.Agent)
	r := x.run
	return nil, &r
}

func (b *Book) prune(now time.Time) {
	for k, x := range b.byKey {
		if now.Sub(x.seen) > keep {
			delete(b.byKey, k)
			delete(b.byAgent, x.run.Agent)
		}
	}
	for a, e := range b.early {
		if now.Sub(e.At) > keep {
			delete(b.early, a)
		}
	}
}
