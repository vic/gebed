package main

import (
	"bytes"
	"errors"
	"strings"
	"testing"
)

func TestHookAlwaysAnswersEmptyObject(t *testing.T) {
	pre := `{"hook_event_name":"PreToolUse","tool_name":"Agent","tool_use_id":"tu1","tool_input":{"description":"bead:gebed/gebed-e1b x"}}`
	for name, tc := range map[string]struct {
		in      string
		postErr error
		posts   int
		fails   bool
	}{
		"run event":     {pre, nil, 1, false},
		"other event":   {`{"hook_event_name":"PreToolUse","tool_name":"Bash"}`, nil, 0, false},
		"garbage":       {`not json`, nil, 0, false},
		"gebed is down": {pre, errors.New("connection refused"), 1, true},
	} {
		var out bytes.Buffer
		posts := 0
		err := hook(strings.NewReader(tc.in), &out, "http://x", func(url string, body []byte) error {
			posts++
			if url != "http://x/api/runs/events" || !bytes.Contains(body, []byte(`"bead":"gebed-e1b"`)) {
				t.Errorf("%s: posted %s %s", name, url, body)
			}
			return tc.postErr
		})
		if out.String() != "{}\n" || posts != tc.posts || (err != nil) != tc.fails {
			t.Errorf("%s: stdout %q posts %d err %v", name, out.String(), posts, err)
		}
	}
}
