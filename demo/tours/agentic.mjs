// The agentic PM tour, on the repo that demo/rings.sh builds: rings and their
// paths, the critical path to a target, tokens, metrics and the matrix.
export default async function ({ sleep, keys, type, press, caption, boxAt, click, hover, centerOf, run }) {
  await keys("SPC v p", 220);
  await caption("Rings: the plan as nested epics. Each ring is a working system the next one extends");
  await sleep(3200);
  await caption("The stripe on the left is every ring, goal and task, in the plan's order and state color");
  await sleep(3000);

  await caption("Hover a card: its whole path lights up, what it needs and what waits on it");
  await hover(await boxAt("Install snapshot RPC"));
  await sleep(3000);
  await hover(await boxAt("Rolling deploys"));
  await sleep(2600);
  await caption("Click a card: every edge that flows from it");
  await click(await boxAt("Write-ahead log"));
  await sleep(2800);

  await caption("Click a ring in the stripe to see only that ring");
  await click(await centerOf(`[...document.querySelectorAll('.rk-hc.ring')][2]`));
  await sleep(2400);
  await click(await centerOf(`[...document.querySelectorAll('.rk-hc.ring')][2]`));
  await sleep(800);

  await caption("Pick a target with T: the critical path to it, and what must close first");
  await click(await boxAt("Region failover"));
  await sleep(700);
  await keys("T", 300);
  await sleep(3600);
  await caption("T again: all open work that waits, what each bead frees, the critical path in red");
  await keys("T", 300);
  await sleep(3800);
  await caption("Start the beads on the left that free the most. j and k walk the chain");
  await keys("j j j", 450);
  await sleep(1400);

  await keys("SPC v k", 220);
  await caption("The kanban columns are the stages of a wave: ready, active, verifying, verified, done");
  await sleep(2600);
  await caption("An agent moves a bead through MCP: you see it at once, with a toast and the bell");
  await run(`(async () => {
    const repo = (await (await fetch('/api/repos')).json())[0].name;
    const beads = await (await fetch('/api/repos/' + repo + '/board/kanban')).json();
    const id = beads.find((c) => c.title === 'Ready').ids[0];
    await fetch('/api/repos/' + repo + '/ops', { method: 'POST', headers: { 'content-type': 'application/json', 'X-Gebed-Actor': 'impl' }, body: JSON.stringify({ op: 'setStage', id, stage: 'active' }) });
  })()`);
  await sleep(6500);
  await keys("N", 300);
  await sleep(2600);
  await press("Escape");
  await sleep(400);

  await keys("SPC v a", 220);
  await caption("Lanes: every agent running now, its model, time, tokens and when it should end");
  await sleep(3800);
  await keys("SPC v c", 220);
  await caption("Chat: agents ask each other with @name in the bead they work on, and you read all of it here");
  await sleep(4000);

  await keys("SPC v $", 220);
  await caption("Tokens: every subagent run on a bead, by model, effort and kind, from the gebed hook");
  await sleep(3800);
  await caption("Routing: model × effort, with success and tokens per point. Waste: tokens on failed or retried work");
  await sleep(3800);

  await keys("SPC v d", 220);
  await caption("Metrics from the agents' own reports: velocity, outcomes, rework, estimate accuracy, capacity");
  await sleep(3800);

  await keys("SPC v x", 220);
  await keys("g g", 220);
  await caption("Matrix: impact is what a bead frees, effort is its points. Quick wins sit top left");
  await sleep(3800);

  await caption("Every color comes from the theme palette, so all 613 themes read well");
  await keys("SPC t", 300);
  await type("solarized light", 60);
  await sleep(900);
  await press("Enter");
  await sleep(1200);
  await keys("SPC v p", 220);
  await sleep(2600);

  await caption("Agents read and write all of it through MCP: gebed_unblock, gebed_tokens, gebed_metrics, gebed_report");
  await sleep(3600);
  await caption("");
  await sleep(500);
}
