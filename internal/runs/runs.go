// Package runs turns agent-harness hook events into runs: one agent working
// on one bead, with what the harness measured (model, effort, start, end,
// duration, tool calls, tokens). A hook process sees one event; the server
// joins the events of a run in a Book, in whatever order they arrive.
package runs

import (
	"bufio"
	"bytes"
	"encoding/json"
	"fmt"
	"regexp"
	"strings"
	"time"

	"gebed/internal/model"
)

// Event is one hook event, already reduced to what a run needs. It is the
// JSON that `gebed hook` posts to the server.
type Event struct {
	Key       string    `json:"key,omitempty"`   // the spawning tool call (Claude tool_use_id, Antigravity toolCall.id)
	Agent     string    `json:"agent,omitempty"` // the spawned agent's id
	Repo      string    `json:"repo,omitempty"`
	Bead      string    `json:"bead,omitempty"`
	Harness   string    `json:"harness"`
	At        time.Time `json:"at"`
	Start     bool      `json:"start,omitempty"`    // the run starts at At
	End       bool      `json:"end,omitempty"`      // the run ends at At
	WaitStop  bool      `json:"waitStop,omitempty"` // a stop event with tokens will follow
	Stopped   bool      `json:"stopped,omitempty"`  // this is that stop event
	Model     string    `json:"model,omitempty"`
	Effort    string    `json:"effort,omitempty"`
	Duration  int       `json:"durationMs,omitempty"`
	ToolCalls int       `json:"toolCalls,omitempty"`
	Usage     Usage     `json:"usage,omitzero"`
	Session   string    `json:"session,omitempty"` // the parent session (Claude session_id)
	Outcome   string    `json:"outcome,omitempty"` // "died": the parent session ended before the run did
	// SessionEnded: the parent session ended, so its live runs died.
	SessionEnded bool `json:"sessionEnded,omitempty"`
}

// beadToken is how a spawn names its bead: bead:<repo>/<id> in its
// description or prompt.
var beadToken = regexp.MustCompile(`bead:([A-Za-z0-9._-]+)/([A-Za-z0-9._-]+)`)

// bead finds the first bead token in any string of v.
func bead(v any) (repo, id string, ok bool) {
	b, err := json.Marshal(v)
	if err != nil {
		return "", "", false
	}
	m := beadToken.FindSubmatch(b)
	if m == nil {
		return "", "", false
	}
	if _, err := model.ParseID(string(m[2])); err != nil {
		return "", "", false
	}
	return string(m[1]), string(m[2]), true
}

type claude struct {
	Event      string                 `json:"hook_event_name"`
	Tool       string                 `json:"tool_name"`
	UseID      string                 `json:"tool_use_id"`
	Input      json.RawMessage        `json:"tool_input"`
	Response   json.RawMessage        `json:"tool_response"`
	Effort     struct{ Level string } `json:"effort"`
	AgentID    string                 `json:"agent_id"`
	Transcript string                 `json:"agent_transcript_path"`
	Session    string                 `json:"session_id"`
}

type agyHook struct {
	Event string `json:"hookEventName"`
	Model string `json:"modelName"`
	Call  struct {
		ID   string          `json:"id"`
		Name string          `json:"name"`
		Args json.RawMessage `json:"args"`
	} `json:"toolCall"`
}

// FromHook reads the stdin of a Claude Code or Antigravity hook. ok is false
// for an event that is no part of a run: another tool, or a spawn without a
// bead token. read opens a subagent transcript to sum its tokens.
func FromHook(raw []byte, now time.Time, read func(string) ([]byte, error)) (Event, bool) {
	var a agyHook
	if json.Unmarshal(raw, &a) == nil && a.Event != "" {
		var args any
		if a.Event != "PostToolUse" || a.Call.Name != "swarm" || json.Unmarshal(a.Call.Args, &args) != nil {
			return Event{}, false
		}
		repo, id, ok := bead(args)
		if !ok {
			return Event{}, false
		}
		return Event{Key: a.Call.ID, Repo: repo, Bead: id, Harness: "antigravity", At: now, Start: true, Model: a.Model}, true
	}
	var c claude
	if json.Unmarshal(raw, &c) != nil {
		return Event{}, false
	}
	e := Event{Harness: "claude", At: now, Effort: c.Effort.Level, Session: c.Session}
	switch {
	case c.Event == "SessionEnd" && c.Session != "":
		return Event{Harness: "claude", At: now, Session: c.Session, SessionEnded: true}, true
	case c.Event == "PreToolUse" && c.Tool == "Agent":
		var in struct {
			Model string `json:"model"`
		}
		var args any
		if json.Unmarshal(c.Input, &in) != nil || json.Unmarshal(c.Input, &args) != nil {
			return Event{}, false
		}
		repo, id, ok := bead(args)
		if !ok {
			return Event{}, false
		}
		e.Key, e.Repo, e.Bead, e.Start, e.WaitStop, e.Model = c.UseID, repo, id, true, true, in.Model
	case c.Event == "PostToolUse" && c.Tool == "Agent":
		var out struct {
			Status   string `json:"status"`
			AgentID  string `json:"agentId"`
			Model    string `json:"resolvedModel"`
			Duration int    `json:"totalDurationMs"`
			Tools    int    `json:"totalToolUseCount"`
		}
		if json.Unmarshal(c.Response, &out) != nil || out.AgentID == "" {
			return Event{}, false
		}
		e.Key, e.Agent, e.Model = c.UseID, out.AgentID, out.Model
		if out.Status == "completed" {
			e.End, e.Duration, e.ToolCalls = true, out.Duration, out.Tools
		}
	case c.Event == "SubagentStop" && c.AgentID != "":
		e.Agent, e.End, e.Stopped = c.AgentID, true, true
		if b, err := read(c.Transcript); err == nil {
			e.Usage, e.Model = Tokens(b)
		}
	default:
		return Event{}, false
	}
	return e, true
}

// Usage is the tokens of a run by kind; they are priced apart, so they are
// kept apart. The total is derived, so it cannot disagree with the kinds.
type Usage struct {
	In     int `json:"in,omitempty"`
	Out    int `json:"out,omitempty"`
	CacheW int `json:"cacheWrite,omitempty"`
	CacheR int `json:"cacheRead,omitempty"`
}

// Total is every token of the run.
func (u Usage) Total() int { return u.In + u.Out + u.CacheW + u.CacheR }

// Tokens sums the usage of every assistant message of a Claude transcript,
// once per message id (the transcript repeats a message per content block),
// and returns the last model it names.
func Tokens(transcript []byte) (Usage, string) {
	seen := map[string]bool{}
	var total Usage
	last := ""
	sc := bufio.NewScanner(bytes.NewReader(transcript))
	sc.Buffer(nil, 16<<20)
	for sc.Scan() {
		var l struct {
			Type    string `json:"type"`
			Message struct {
				ID    string `json:"id"`
				Model string `json:"model"`
				Usage struct {
					In     int `json:"input_tokens"`
					Out    int `json:"output_tokens"`
					CacheW int `json:"cache_creation_input_tokens"`
					CacheR int `json:"cache_read_input_tokens"`
				} `json:"usage"`
			} `json:"message"`
		}
		if json.Unmarshal(sc.Bytes(), &l) != nil || l.Type != "assistant" || seen[l.Message.ID] {
			continue
		}
		seen[l.Message.ID] = true
		u := l.Message.Usage
		total = Usage{total.In + u.In, total.Out + u.Out, total.CacheW + u.CacheW, total.CacheR + u.CacheR}
		if l.Message.Model != "" {
			last = l.Message.Model
		}
	}
	return total, last
}

// Run is a finished run of an agent on a bead.
type Run struct {
	Repo, Bead string
	Event      // merged fields; Start/End flags mean "seen"
	Started    time.Time
	Ended      time.Time
}

// Comment is the bead comment that records a run: a first line "run: <json>"
// that tools read, then one line for people.
func (r Run) Comment() string {
	type wire struct {
		Agent     string     `json:"agent,omitempty"`
		Key       string     `json:"key,omitempty"`
		Session   string     `json:"session,omitempty"`
		Harness   string     `json:"harness"`
		Model     string     `json:"model,omitempty"`
		Effort    string     `json:"effort,omitempty"`
		Start     time.Time  `json:"start"`
		End       *time.Time `json:"end,omitempty"`
		Duration  int        `json:"durationMs,omitempty"`
		ToolCalls int        `json:"toolCalls,omitempty"`
		Tokens    int        `json:"tokens,omitempty"`
		Usage     Usage      `json:"usage,omitzero"`
		Outcome   string     `json:"outcome,omitempty"`
	}
	w := wire{r.Agent, r.Key, r.Session, r.Harness, r.Model, r.Effort, r.Started.UTC(), nil, r.Duration, r.ToolCalls, r.Usage.Total(), r.Usage, r.Outcome}
	if r.End {
		t := r.Ended.UTC()
		w.End = &t
	}
	b, _ := json.Marshal(w) // only strings, ints and times: Marshal cannot fail
	parts := []string{r.Harness}
	for _, s := range []string{r.Model, r.Effort} {
		if s != "" {
			parts = append(parts, s)
		}
	}
	if r.Duration > 0 {
		parts = append(parts, (time.Duration(r.Duration) * time.Millisecond).Round(time.Second).String())
	}
	if r.ToolCalls > 0 {
		parts = append(parts, fmt.Sprintf("%d tool calls", r.ToolCalls))
	}
	if r.Usage.Total() > 0 {
		parts = append(parts, fmt.Sprintf("%d tokens", r.Usage.Total()))
	}
	if r.Outcome != "" {
		parts = append(parts, r.Outcome)
	}
	if !r.End {
		parts = append(parts, "started")
	}
	return "run: " + string(b) + "\n" + strings.Join(parts, " · ")
}

// Record is a run as read back from its bead comment.
type Record struct {
	Agent      string     `json:"agent"`
	Key        string     `json:"key"`
	Session    string     `json:"session"`
	Harness    string     `json:"harness"`
	Model      string     `json:"model"`
	Effort     string     `json:"effort"`
	Start      time.Time  `json:"start"`
	End        *time.Time `json:"end"`
	Outcome    string     `json:"outcome"`
	DurationMs int        `json:"durationMs"`
	ToolCalls  int        `json:"toolCalls"`
	Tokens     int        `json:"tokens"` // total; the only count in comments written before usage existed
	Usage      Usage      `json:"usage"`
}

// Total is the run's tokens: the sum of the kinds, or the old total when there are no kinds.
func (r Record) Total() int {
	if t := r.Usage.Total(); t > 0 {
		return t
	}
	return r.Tokens
}

// Parse reads a run comment: its first line is "run: <json>".
func Parse(body string) (Record, bool) {
	first, _, _ := strings.Cut(body, "\n")
	js, ok := strings.CutPrefix(first, "run: ")
	if !ok {
		return Record{}, false
	}
	var r Record
	if json.Unmarshal([]byte(js), &r) != nil {
		return Record{}, false
	}
	return r, true
}
