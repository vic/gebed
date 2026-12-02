package lanes

import (
	"testing"
	"time"

	"gebed/internal/runs"
)

var t0 = time.Date(2026, 12, 1, 10, 0, 0, 0, time.UTC)

func ptr(t time.Time) *time.Time { return &t }

func start(key string, at time.Time) runs.Record {
	return runs.Record{Key: key, Harness: "claude", Model: "m", Effort: "e", Start: at}
}

func ended(key string, at time.Time, dur time.Duration) runs.Record {
	r := start(key, at)
	r.End, r.DurationMs, r.Tokens, r.Agent = ptr(at.Add(dur)), int(dur.Milliseconds()), 7, "a"
	return r
}

func TestMergeByKey(t *testing.T) {
	b := Bead{Repo: "r", ID: "r-1", Runs: []runs.Record{ended("k", t0, time.Minute), start("k", t0), start("", t0), start("j", t0)}}
	ms := Merge([]Bead{b})
	if len(ms) != 2 { // keyless ignored
		t.Fatalf("%d merged", len(ms))
	}
	r := ms[0].Rec
	if r.Key != "k" || r.End == nil || r.Tokens != 7 || r.Agent != "a" || r.DurationMs != 60000 || ms[1].Rec.End != nil {
		t.Fatalf("%+v", ms)
	}
}

func TestEtaFromEstimate(t *testing.T) {
	now := t0.Add(10 * time.Minute)
	res := Compute([]Bead{{Repo: "r", ID: "r-1", EstimateMin: 30, Runs: []runs.Record{start("k", t0)}}}, now)
	if len(res.Live) != 1 || res.Live[0].EtaMs == nil || *res.Live[0].EtaMs != 20*60000 || res.Live[0].State != "running" || res.Live[0].ElapsedMs != 10*60000 {
		t.Fatalf("%+v", res.Live)
	}
}

func TestEtaFromMedian(t *testing.T) {
	var rs []runs.Record
	for i, m := range []int{2, 4, 100} { // median 4 min
		rs = append(rs, ended(string(rune('a'+i)), t0.Add(-time.Hour), time.Duration(m)*time.Minute))
	}
	died := ended("d", t0.Add(-time.Hour), time.Minute) // died runs are no sample
	died.Outcome = "died"
	zero := ended("z", t0.Add(-time.Hour), 0) // no duration: no sample
	live := Bead{Repo: "r", ID: "r-2", Runs: []runs.Record{start("k", t0)}}
	now := t0.Add(time.Minute)
	res := Compute([]Bead{{Repo: "r", ID: "r-1", Runs: rs}, live}, now)
	if len(res.Live) != 1 || res.Live[0].EtaMs == nil || *res.Live[0].EtaMs != 3*60000 {
		t.Fatalf("%+v", res.Live)
	}
	few := Compute([]Bead{{Repo: "r", ID: "r-1", Runs: append(rs[:2:2], died, zero)}, live}, now) // 2 samples
	if few.Live[0].EtaMs != nil {
		t.Fatalf("eta from %d samples: %d", 2, *few.Live[0].EtaMs)
	}
}

func TestSilent(t *testing.T) {
	now := t0.Add(31 * time.Minute * 3)
	est := Compute([]Bead{{Repo: "r", ID: "r-1", EstimateMin: 30, Runs: []runs.Record{start("k", t0)}}}, now)
	if est.Live[0].State != "silent" || *est.Live[0].EtaMs >= 0 {
		t.Fatalf("%+v", est.Live[0])
	}
	none := Bead{Repo: "r", ID: "r-1", Runs: []runs.Record{start("k", t0)}}
	if s := Compute([]Bead{none}, t0.Add(119*time.Minute)).Live[0]; s.State != "running" || s.EtaMs != nil {
		t.Fatalf("%+v", s)
	}
	if s := Compute([]Bead{none}, t0.Add(121*time.Minute)).Live[0]; s.State != "silent" {
		t.Fatalf("%+v", s)
	}
}

// negative control: a run with an end is never live
func TestEndedRunIsNeverLive(t *testing.T) {
	d := ended("k", t0, time.Minute)
	d.Outcome = "died"
	res := Compute([]Bead{{Repo: "r", ID: "r-1", EstimateMin: 1, Runs: []runs.Record{start("k", t0), d}}}, t0.Add(time.Hour))
	if len(res.Live) != 0 || len(res.Recent) != 1 || res.Recent[0].State != "died" || res.Recent[0].EtaMs != nil {
		t.Fatalf("%+v", res)
	}
}

func TestRecentIsNewestFirstAndCapped(t *testing.T) {
	var rs []runs.Record
	for i := range 35 {
		rs = append(rs, ended(string(rune('A'+i)), t0.Add(time.Duration(i)*time.Minute), time.Second))
	}
	res := Compute([]Bead{{Repo: "r", ID: "r-1", Runs: rs}}, t0.Add(time.Hour))
	if len(res.Recent) != 30 || res.Recent[0].Key != string(rune('A'+34)) {
		t.Fatalf("%d first %s", len(res.Recent), res.Recent[0].Key)
	}
}
