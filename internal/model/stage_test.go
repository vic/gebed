package model

import "testing"

func TestParseStage(t *testing.T) {
	for _, ok := range []string{"ready", "active", "verifying", "verified", "done", "blocked", "parked"} {
		if s, err := ParseStage(ok); err != nil || s.String() != ok {
			t.Errorf("%s: %v %v", ok, s, err)
		}
	}
	for _, bad := range []string{"", "Ready", "open", "done ", "--all"} {
		if _, err := ParseStage(bad); err == nil {
			t.Errorf("%q accepted", bad)
		}
	}
}
