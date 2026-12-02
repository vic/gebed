#!/bin/sh
# Builds a br repo that shows the rings view in every state: seven rings from
# done to deferred, each with epics and tasks, needs inside and across rings,
# owners, review stages, tags, weights, estimates and due dates.
#
#   demo/rings.sh DIR        creates DIR as a br repo (DIR must not exist)
#
# Needs br and jq.
set -eu

DIR=${1:?usage: rings.sh DIR}
[ -e "$DIR" ] && { echo "$DIR exists; give a new directory" >&2; exit 1; }
mkdir -p "$DIR"
cd "$DIR"
br init --prefix ring >/dev/null 2>&1
K=$(mktemp -d) # key -> bead id

day() { date -d "$1 days" +%F; }
new() { # KEY KIND PRIO TITLE
  br create "$4" -t "$2" -p "$3" --json | jq -r .id >"$K/$1"
}
id() { cat "$K/$1"; }
child() { br dep add "$(id "$1")" "$(id "$2")" -t parent-child --json >/dev/null; }
need() { br dep add "$(id "$1")" "$(id "$2")" -t blocks --json >/dev/null; }
upd() { k=$1; shift; br update "$(id "$k")" "$@" --json >/dev/null; }

new plan epic 0 "Atlas 2.0 platform plan"

# key|title
while IFS='|' read -r k title; do
  [ -z "$k" ] && continue
  new "$k" epic 1 "$title"
  br label add "$(id "$k")" ring --json >/dev/null
  child "$k" plan
done <<'EOF'
r0|Core storage engine
r1|Query layer
r2|Replication
r3|Cluster operations
r4|Developer tooling
r5|Multi-region
r6|Analytics add-on
EOF
need r1 r0
need r2 r1
need r3 r2
need r4 r2
need r5 r3
need r6 r4

# ring|key|title|tags
while IFS='|' read -r r k title tags; do
  [ -z "$k" ] && continue
  new "$k" epic 2 "$title"
  child "$k" "$r"
  for t in $(echo "$tags" | tr ',' ' '); do br label add "$(id "$k")" "$t" --json >/dev/null; done
done <<'EOF'
r0|wal|Write-ahead log|storage,durability
r0|sst|Sorted tables and compaction|storage,perf
r1|parse|Query parser|query
r1|plan|Planner and optimizer|query,perf
r2|raft|Raft log replication|replication,consensus
r2|snap|Snapshots and catch-up|replication
r3|deploy|Rolling deploys|ops,infra
r3|backup|Backups and restore|ops,durability
r4|cli|Admin CLI|tooling
r4|sdk|Client SDKs|tooling,api
r5|geo|Cross-region routing|network,infra
r5|conflict|Conflict resolution|consensus
r6|olap|Columnar export|analytics
r6|dash|Usage dashboards|analytics,ui
EOF
need parse sst
need raft wal
need snap raft
need deploy snap
need backup snap
need sdk parse
need geo deploy
need olap cli

# epic|key|title|status|tags|weight|est min|due days|owner|stage
while IFS='|' read -r e k title st tags w est due owner stage; do
  [ -z "$k" ] && continue
  new "$k" task 2 "$title"
  child "$k" "$e"
  args="--add-label=weight:$w --estimate=$est"
  for t in $(echo "$tags" | tr ',' ' '); do args="$args --add-label=$t"; done
  [ -n "$due" ] && args="$args --due=$(day "$due")"
  [ -n "$stage" ] && args="$args --add-label=stage:$stage"
  # shellcheck disable=SC2086
  upd "$k" $args
  case $st in
    closed) br close "$(id "$k")" --reason "merged and verified" --json >/dev/null ;;
    in_progress) upd "$k" -s in_progress ${owner:+--assignee=$owner} ;;
    blocked) upd "$k" -s blocked ;;
    deferred) upd "$k" -s deferred ;;
  esac
done <<'EOF'
wal|wal-a|Segment files|closed|rust|3|240|-20||
wal|wal-b|Checksums per record|closed|rust|2|120|-18||
wal|wal-c|Crash recovery replay|closed|rust,testing|5|480|-15||
sst|sst-a|Table writer|closed|rust|3|300|-14||
sst|sst-b|Bloom filters|closed|rust,perf|2|180|-12||
sst|sst-c|Leveled compaction|closed|rust,perf|8|900|-8||
parse|parse-a|Tokenizer|closed|parser|2|120|-6||
parse|parse-b|Grammar and AST|in_progress|parser|5|480|2||verified
parse|parse-c|Error messages|in_progress|parser,ux|3|240|3||verified
plan|plan-a|Cost model|closed|optimizer|5|600|-3||
plan|plan-b|Join reordering|in_progress|optimizer,perf|8|900|4|qa|verifying
plan|plan-c|Index selection|in_progress|optimizer|5|480|5|impl|
raft|raft-a|Leader election|in_progress|consensus|5|600|6|impl|
raft|raft-b|Log matching|open|consensus|5|480|9||
raft|raft-c|Membership changes|blocked|consensus|8|900|14||
snap|snap-a|Snapshot format|open|storage|3|240|11||
snap|snap-b|Install snapshot RPC|open|network|5|480|13||
deploy|deploy-a|Health checks|in_progress|infra|2|120|7|infra|
deploy|deploy-b|Drain and restart|blocked|infra|5|480|12||
deploy|deploy-c|Canary rollout|open|infra|5|600|16||
backup|backup-a|Incremental backups|open|durability|8|900|18||
backup|backup-b|Point-in-time restore|open|durability|8|960|22||
cli|cli-a|Status command|open|cli|2|120|8||
cli|cli-b|Config editing|open|cli,ux|3|240|10||
sdk|sdk-a|Go client|open|go,api|5|480|15||
sdk|sdk-b|TypeScript client|open|ts,api|5|480|17||
sdk|sdk-c|Retry and backoff|open|api|3|240|19||
geo|geo-a|Latency-aware routing|open|network|8|900|28||
geo|geo-b|Region failover|open|network|8|960|32||
conflict|conflict-a|Vector clocks|open|consensus|5|600|30||
conflict|conflict-b|Merge rules|open|consensus|5|480|34||
olap|olap-a|Parquet writer|deferred|analytics|5|480|40||
olap|olap-b|Scheduled exports|deferred|analytics|3|240|45||
dash|dash-a|Usage charts|deferred|ui|3|300|42||
dash|dash-b|Tenant drill-down|deferred|ui|5|480|48||
EOF
need wal-b wal-a
need wal-c wal-b
need sst-b sst-a
need sst-c sst-b
need parse-b parse-a
need parse-c parse-b
need plan-b plan-a
need plan-c plan-a
need raft-b raft-a
need raft-c raft-b
need snap-b snap-a
need deploy-b deploy-a
need deploy-c deploy-b
need backup-b backup-a
need cli-b cli-a
need sdk-c sdk-a
need sdk-c sdk-b
need geo-b geo-a
need conflict-b conflict-a
need olap-b olap-a
need dash-b dash-a

# finished epics and the finished ring are closed; the deferred ring waits
for k in wal sst r0; do br close "$(id "$k")" --reason "all children merged" --json >/dev/null; done
for k in olap dash r6; do upd "$k" -s deferred; done
# waves: the batches agents land together, one per ring so far
for k in wal-a wal-b wal-c sst-a sst-b sst-c; do upd "$k" --add-label=wave:1; done
for k in parse-a parse-b parse-c plan-a plan-b plan-c; do upd "$k" --add-label=wave:2; done
for k in raft-a raft-b raft-c deploy-a deploy-b; do upd "$k" --add-label=wave:3; done


# agent runs and reports, so the tokens and metrics views have data: what the
# gebed hook writes after a subagent run, and what the agent reports at the end
# key|model|effort|days ago|in|out|cache write|cache read|outcome|attempts|weight
run() {
  at=$(date -u -d "$4 days ago 10:00" +%Y-%m-%dT%H:%M:%SZ)
  usage="{\"in\":$5,\"out\":$6,\"cacheWrite\":$7,\"cacheRead\":$8}"
  br comments add "$(id "$1")" --author claude "run: {\"agent\":\"a-$1\",\"harness\":\"claude\",\"model\":\"$2\",\"effort\":\"$3\",\"start\":\"$at\",\"tokens\":$(($5 + $6 + $7 + $8)),\"usage\":$usage}
claude · $2 · $3" --json >/dev/null
}
report() {
  br comments add "$(id "$1")" --author impl "report: {\"agent\":\"a-$1\",\"outcome\":\"$2\",\"weight\":$4,\"attempts\":$3,\"tokens\":$5}" --json >/dev/null
}
while IFS='|' read -r k model effort ago in out cw cr outcome attempts w; do
  [ -z "$k" ] && continue
  run "$k" "$model" "$effort" "$ago" "$in" "$out" "$cw" "$cr"
  [ -n "$outcome" ] && report "$k" "$outcome" "$attempts" "$w" $((in + out + cw + cr))
done <<'EOF'
wal-a|claude-sonnet-5-5|medium|20|18000|6000|40000|120000|success|1|3
wal-b|claude-haiku-5-5|low|18|9000|3000|20000|60000|success|1|2
wal-c|claude-sonnet-5-5|medium|16|30000|9000|60000|90000||
wal-c|claude-opus-5-5|high|15|40000|14000|80000|240000|success|2|5
sst-a|claude-sonnet-5-5|medium|14|22000|7000|45000|150000|success|1|3
sst-b|claude-haiku-5-5|low|12|8000|2500|15000|70000|success|1|2
sst-c|claude-opus-5-5|high|9|60000|22000|120000|380000|success|1|8
parse-a|claude-haiku-5-5|low|6|7000|2000|12000|50000|success|1|2
plan-a|claude-sonnet-5-5|medium|4|26000|8000|50000|160000|success|1|5
parse-b|claude-sonnet-5-5|medium|3|24000|8000|40000|140000|success|1|5
parse-c|claude-haiku-5-5|low|2|6000|2000|14000|30000||
parse-c|claude-haiku-5-5|low|2|6000|2000|14000|30000|failure|1|3
parse-c|claude-sonnet-5-5|medium|1|15000|5000|30000|90000|success|3|3
plan-b|claude-opus-5-5|high|1|50000|18000|90000|300000|partial|1|8
raft-a|claude-opus-5-5|high|0|30000|10000|60000|120000||
plan-c|claude-sonnet-5-5|medium|0|14000|4000|30000|60000||
deploy-a|claude-haiku-5-5|low|0|5000|1500|10000|20000||
EOF

# live runs: started a few minutes ago and not ended yet, as the hook writes them
live() {
  at=$(date -u -d "$4 minutes ago" +%Y-%m-%dT%H:%M:%SZ)
  br comments add "$(id "$1")" --author claude "run: {\"agent\":\"a-$1\",\"key\":\"live-$1\",\"session\":\"demo\",\"harness\":\"claude\",\"model\":\"$2\",\"effort\":\"$3\",\"start\":\"$at\"}
claude · $2 · $3" --json >/dev/null
}
live raft-a claude-opus-5-5 high 42
live plan-c claude-sonnet-5-5 medium 18
live deploy-a claude-haiku-5-5 low 6

# agents talk in the beads they work on
say() { br comments add "$(id "$1")" --author "$2" "$3" --json >/dev/null; }
say plan-b impl "Join reordering is in. 1x to 8x grows 7.6x, report attached. @qa can you verify?"
say plan-b qa "On it. @impl the cost model test for left-deep plans fails on my side, looking."
say raft-a orchestrator "@impl leader election gates log matching and membership changes, it is on the critical path, take it first"
say raft-a impl "Started. Election timeout is randomized per node, I will add a property test for split votes."
say deploy-b infra "Blocked: drain needs the health check endpoint from deploy-a. @orchestrator please keep this in wave 3."
say parse-c qa "Third try passes. @orchestrator error messages are verified, ready to land with wave 2."
echo "built $DIR: $(br list --all --json | jq '.issues | length') beads in 7 rings"
