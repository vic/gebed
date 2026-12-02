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
	Tokens    int       `json:"tokens,omitempty"`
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
	e := Event{Harness: "claude", At: now, Effort: c.Effort.Level}
	switch {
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
			e.Tokens, e.Model = Tokens(b)
		}
	default:
		return Event{}, false
	}
	return e, true
}

// Tokens sums the usage of every assistant message of a Claude transcript,
// once per message id (the transcript repeats a message per content block),
// and returns the last model it names.
func Tokens(transcript []byte) (int, string) {
	seen := map[string]bool{}
	total, last := 0, ""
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
		total += u.In + u.Out + u.CacheW + u.CacheR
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
		Harness   string     `json:"harness"`
		Model     string     `json:"model,omitempty"`
		Effort    string     `json:"effort,omitempty"`
		Start     time.Time  `json:"start"`
		End       *time.Time `json:"end,omitempty"`
		Duration  int        `json:"durationMs,omitempty"`
		ToolCalls int        `json:"toolCalls,omitempty"`
		Tokens    int        `json:"tokens,omitempty"`
	}
	w := wire{r.Agent, r.Harness, r.Model, r.Effort, r.Started.UTC(), nil, r.Duration, r.ToolCalls, r.Tokens}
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
	if r.Tokens > 0 {
		parts = append(parts, fmt.Sprintf("%d tokens", r.Tokens))
	}
	if !r.End {
		parts = append(parts, "started")
	}
	return "run: " + string(b) + "\n" + strings.Join(parts, " · ")
}
