// Hook command: `gebed hook` is the command an agent harness runs on hook
// events (Claude Code PreToolUse/PostToolUse on Agent and SubagentStop;
// Antigravity PostToolUse on swarm). It never blocks the agent: whatever
// happens it prints {} and exits 0; main logs a failure on stderr.
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"time"

	"gebed/internal/runs"
)

func hook(stdin io.Reader, stdout io.Writer, base string, post func(url string, body []byte) error) error {
	defer func() { _, _ = io.WriteString(stdout, "{}\n") }() // the harness reads it; a closed stdout leaves nobody to tell
	raw, err := io.ReadAll(io.LimitReader(stdin, 64<<20))
	if err != nil {
		return err
	}
	e, ok := runs.FromHook(raw, time.Now(), os.ReadFile)
	if !ok {
		return nil
	}
	b, _ := json.Marshal(e) // strings, ints, bools and a time: Marshal cannot fail
	return post(base+"/api/runs/events", b)
}

func postJSON(url string, body []byte) error {
	c := http.Client{Timeout: 2 * time.Second}
	res, err := c.Post(url, "application/json", bytes.NewReader(body))
	if err != nil {
		return err
	}
	defer func() { _ = res.Body.Close() }()
	if res.StatusCode != http.StatusOK {
		msg, _ := io.ReadAll(io.LimitReader(res.Body, 512))
		return fmt.Errorf("%s: %s", res.Status, bytes.TrimSpace(msg))
	}
	return nil
}
