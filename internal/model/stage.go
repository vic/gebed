package model

import "fmt"

// Stage is where a bead stands in a wave: a closed set.
type Stage struct{ s string }

var (
	StageReady     = Stage{"ready"}
	StageActive    = Stage{"active"}
	StageVerifying = Stage{"verifying"}
	StageVerified  = Stage{"verified"}
	StageDone      = Stage{"done"}
	StageBlocked   = Stage{"blocked"}
	StageParked    = Stage{"parked"}
)

func ParseStage(s string) (Stage, error) {
	for _, st := range []Stage{StageReady, StageActive, StageVerifying, StageVerified, StageDone, StageBlocked, StageParked} {
		if st.s == s {
			return st, nil
		}
	}
	return Stage{}, fmt.Errorf("invalid stage %q: use ready, active, verifying, verified, done, blocked or parked", s)
}

func (s Stage) String() string { return s.s }
