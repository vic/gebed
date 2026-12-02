package runs

import (
	"errors"
	"reflect"
	"strings"
	"testing"
	"time"
)

var t0 = time.Date(2026, 12, 1, 10, 0, 0, 0, time.UTC)

func at(s int) time.Time { return t0.Add(time.Duration(s) * time.Second) }

// transcript repeats message m1 once per content block, as Claude Code writes it.
const transcript = `{"type":"user","message":{"content":"x"}}
{"type":"assistant","message":{"id":"m1","model":"claude-sonnet-5-5","usage":{"input_tokens":10,"output_tokens":5,"cache_creation_input_tokens":60,"cache_read_input_tokens":0}}}
{"type":"assistant","message":{"id":"m1","model":"claude-sonnet-5-5","usage":{"input_tokens":10,"output_tokens":5,"cache_creation_input_tokens":60,"cache_read_input_tokens":0}}}
{"type":"assistant","message":{"id":"m2","model":"claude-sonnet-5-5","usage":{"input_tokens":2,"output_tokens":3,"cache_creation_input_tokens":0,"cache_read_input_tokens":140}}}`

func files(p string) ([]byte, error) {
	if p == "/t.jsonl" {
		return []byte(transcript), nil
	}
	return nil, errors.New("no file")
}

const (
	pre       = `{"hook_event_name":"PreToolUse","tool_name":"Agent","tool_use_id":"tu1","effort":{"level":"medium"},"tool_input":{"description":"sonnet/medium: bead:gebed/gebed-e1b audit","prompt":"do it","model":"sonnet"}}`
	postFg    = `{"hook_event_name":"PostToolUse","tool_name":"Agent","tool_use_id":"tu1","tool_response":{"status":"completed","agentId":"a1","resolvedModel":"claude-sonnet-5-5","totalDurationMs":48211,"totalToolUseCount":7}}`
	postAsync = `{"hook_event_name":"PostToolUse","tool_name":"Agent","tool_use_id":"tu1","tool_response":{"status":"async_launched","agentId":"a1","resolvedModel":"claude-sonnet-5-5"}}`
	stop      = `{"hook_event_name":"SubagentStop","agent_id":"a1","agent_type":"vic-rung","agent_transcript_path":"/t.jsonl","effort":{"level":"medium"}}`
	agy       = `{"hookEventName":"PostToolUse","conversationId":"c","modelName":"gemini-3-pro","toolCall":{"id":"tc9","name":"swarm","args":{"action":"add","brief":"bead:srs/srs-12 lexer"}},"stepIdx":3}`
)

func events(t *testing.T, raws ...string) []Event {
	t.Helper()
	var es []Event
	for i, r := range raws {
		e, ok := FromHook([]byte(r), at(i*10), files)
		if !ok {
			t.Fatalf("event %d not read: %s", i, r)
		}
		es = append(es, e)
	}
	return es
}

func TestTokensCountsEachMessageOnce(t *testing.T) {
	u, m := Tokens([]byte(transcript))
	if u != (Usage{In: 12, Out: 8, CacheW: 60, CacheR: 140}) || u.Total() != 220 || m != "claude-sonnet-5-5" {
		t.Fatalf("got %+v %q", u, m)
	}
}

func TestFromHookIgnoresWhatIsNoRun(t *testing.T) {
	for name, raw := range map[string]string{
		"spawn without bead": strings.Replace(pre, "bead:gebed/gebed-e1b", "no token", 1),
		"other tool":         strings.Replace(pre, `"tool_name":"Agent"`, `"tool_name":"Bash"`, 1),
		"bad id":             strings.Replace(pre, "gebed-e1b", "-x", 1),
		"agy other tool":     strings.Replace(agy, `"name":"swarm"`, `"name":"run_command"`, 1),
		"agy pre":            strings.Replace(agy, `"PostToolUse"`, `"PreToolUse"`, 1),
		"not json":           `{`,
	} {
		if _, ok := FromHook([]byte(raw), t0, files); ok {
			t.Errorf("%s: read as a run event", name)
		}
	}
}

// Claude Code sends the same three events in every order the docs allow; each
// order must give one run with the same fields.
func TestBookJoinsEveryOrder(t *testing.T) {
	for name, raws := range map[string][]string{
		"foreground, stop first": {pre, stop, postFg},
		"foreground, post first": {pre, postFg, stop},
		"background":             {pre, postAsync, stop},
	} {
		b := NewBook()
		var got []Run
		for _, e := range events(t, raws...) {
			if r, ok := b.Add(e); ok {
				got = append(got, r)
			}
		}
		if len(got) != 1 {
			t.Errorf("%s: %d runs", name, len(got))
			continue
		}
		r := got[0]
		if r.Repo != "gebed" || r.Bead != "gebed-e1b" || r.Agent != "a1" || r.Usage.Total() != 220 ||
			r.Model != "claude-sonnet-5-5" || r.Effort != "medium" || !r.Started.Equal(t0) || !r.End {
			t.Errorf("%s: %+v", name, r)
		}
		if len(b.byKey)+len(b.byAgent)+len(b.early) != 0 {
			t.Errorf("%s: book keeps %d %d %d", name, len(b.byKey), len(b.byAgent), len(b.early))
		}
	}
}

// The spawn reply names the model the agent started on; the transcript names
// the one that ran. The transcript wins in either order.
func TestTranscriptModelWins(t *testing.T) {
	swapped := strings.Replace(postFg, "claude-sonnet-5-5", "claude-haiku-5-5", 1)
	for name, raws := range map[string][]string{
		"stop first": {pre, stop, swapped},
		"post first": {pre, swapped, stop},
	} {
		b := NewBook()
		var r Run
		for _, e := range events(t, raws...) {
			r, _ = b.Add(e)
		}
		if r.Model != "claude-sonnet-5-5" {
			t.Errorf("%s: model %q", name, r.Model)
		}
	}
}

func TestBookWaitsForTheStop(t *testing.T) {
	b := NewBook()
	for _, e := range events(t, pre, postFg) {
		if _, ok := b.Add(e); ok {
			t.Fatal("run finished before its stop event brought the tokens")
		}
	}
}

func TestAntigravityRunIsOneEvent(t *testing.T) {
	b := NewBook()
	r, ok := b.Add(events(t, agy)[0])
	if !ok || r.Repo != "srs" || r.Bead != "srs-12" || r.Harness != "antigravity" || r.End {
		t.Fatalf("%v %+v", ok, r)
	}
	if !strings.HasPrefix(r.Comment(), `run: {"key":"tc9","harness":"antigravity","model":"gemini-3-pro","start":"2026-12-01T10:00:00Z"}`) {
		t.Fatalf("%q", r.Comment())
	}
}

func TestBookForgetsOldEvents(t *testing.T) {
	b := NewBook()
	b.Add(events(t, stop)[0]) // a subagent without a bead: never finishes
	b.Add(Event{Key: "k", Harness: "claude", At: t0.Add(keep + time.Hour)})
	if _, ok := b.early["a1"]; ok {
		t.Fatal("old event kept")
	}
}

func TestComment(t *testing.T) {
	b := NewBook()
	var r Run
	for _, e := range events(t, pre, stop, postFg) {
		r, _ = b.Add(e)
	}
	want := `run: {"agent":"a1","key":"tu1","harness":"claude","model":"claude-sonnet-5-5","effort":"medium","start":"2026-12-01T10:00:00Z","end":"2026-12-01T10:00:20Z","durationMs":48211,"toolCalls":7,"tokens":220,"usage":{"in":12,"out":8,"cacheWrite":60,"cacheRead":140}}` +
		"\nclaude · claude-sonnet-5-5 · medium · 48s · 7 tool calls · 220 tokens"
	if r.Comment() != want {
		t.Fatalf("got\n%s\nwant\n%s", r.Comment(), want)
	}
}

func TestParse(t *testing.T) {
	b := NewBook()
	var r Run
	for _, e := range events(t, pre, stop, postFg) {
		r, _ = b.Add(e)
	}
	got, ok := Parse(r.Comment())
	end := at(20)
	want := Record{Agent: "a1", Key: "tu1", Harness: "claude", Model: "claude-sonnet-5-5", Effort: "medium",
		Start: time.Date(2026, 12, 1, 10, 0, 0, 0, time.UTC), End: &end, DurationMs: 48211, ToolCalls: 7, Tokens: 220,
		Usage: Usage{In: 12, Out: 8, CacheW: 60, CacheR: 140}}
	if !ok || !reflect.DeepEqual(got, want) || got.Total() != 220 {
		t.Fatalf("got %+v %v", got, ok)
	}
	if _, ok := Parse("hello"); ok {
		t.Fatal("plain comment parsed")
	}
	if _, ok := Parse("run: {bad"); ok {
		t.Fatal("bad json parsed")
	}
	if old, _ := Parse(`run: {"tokens":9}`); old.Total() != 9 {
		t.Fatal("old total lost")
	}
}

const (
	sess     = `"session_id":"s1",`
	preSess  = `{"hook_event_name":"PreToolUse",` + sess + `"tool_name":"Agent","tool_use_id":"tu1","tool_input":{"description":"bead:gebed/gebed-e1b x","model":"sonnet"}}`
	sessEnd  = `{"hook_event_name":"SessionEnd","session_id":"s1","reason":"exit"}`
	startRun = `run: {"key":"tu1","session":"s1","harness":"claude","start":"2026-12-01T10:00:00Z"}`
	endRun   = `run: {"agent":"a1","key":"tu1","session":"s1","harness":"claude","start":"2026-12-01T10:00:00Z","end":"2026-12-01T10:01:00Z","durationMs":60000,"tokens":9,"outcome":"died"}`
)

func TestParseStartAndEndComments(t *testing.T) {
	s, ok := Parse(startRun + "\nclaude · started")
	if !ok || s.Key != "tu1" || s.Session != "s1" || s.End != nil || !s.Start.Equal(t0) {
		t.Fatalf("start: %+v %v", s, ok)
	}
	e, ok := Parse(endRun)
	if !ok || e.End == nil || !e.End.Equal(at(60)) || e.Outcome != "died" || e.Total() != 9 {
		t.Fatalf("end: %+v %v", e, ok)
	}
}

func TestSessionEndEvent(t *testing.T) {
	e, ok := FromHook([]byte(sessEnd), t0, files)
	if !ok || e.Session != "s1" || !e.SessionEnded || e.Bead != "" {
		t.Fatalf("%+v %v", e, ok)
	}
	if _, ok := FromHook([]byte(`{"hook_event_name":"SessionEnd"}`), t0, files); ok {
		t.Fatal("session end without a session read")
	}
}

// The start is announced once, with the session; the end comes later; an agy run is one comment.
func TestBookAnnouncesStartOnce(t *testing.T) {
	b := NewBook()
	pre, _ := FromHook([]byte(preSess), at(0), files)
	begun, ended := b.Step(pre)
	if begun == nil || ended != nil || begun.Key != "tu1" || begun.Session != "s1" || begun.End {
		t.Fatalf("%+v %+v", begun, ended)
	}
	if !strings.Contains(begun.Comment(), `"key":"tu1","session":"s1"`) {
		t.Fatal(begun.Comment())
	}
	if begun, _ := b.Step(pre); begun != nil { // negative control: never twice
		t.Fatal("start announced twice")
	}
	for _, e := range events(t, postFg, stop) {
		begun, ended = b.Step(e)
		if begun != nil {
			t.Fatal("start announced again")
		}
	}
	if ended == nil || !ended.End || ended.Session != "s1" {
		t.Fatalf("%+v", ended)
	}
	if begun, ended := NewBook().Step(events(t, agy)[0]); begun != nil || ended == nil {
		t.Fatalf("agy %+v %+v", begun, ended)
	}
}
