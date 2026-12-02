// The overview tour: kanban, find, the discussion, every view, themes.
export default async function ({ sleep, keys, type, press, ctrlEnter, run, caption, hidePointer, boxAt, doubleClick, scrollPane, centerOf, click, view, next }) {
  await caption("gebed: every bead of every repo in one place. The kanban columns are the stages agents move work through");
  await sleep(3000);
  await keys("l j j h j l", 380);
  await caption("hjkl move around, like vim");
  await sleep(900);
  await keys("L", 300);
  await caption("HJKL move the card to the next stage…");
  await sleep(1400);
  await keys("K", 300);
  await caption("…and K raises its priority");
  await sleep(1400);

  await caption("f: fuzzy find across every repo: ids, titles, text, comments, dates");
  await keys("f", 500);
  await type("tokrace");
  await sleep(1600);
  await press("Enter");
  await sleep(2200);
  await caption("The discussion lives in the bead, with the agent's own report");
  await sleep(3000);
  await keys("a", 600);
  await type("@impl what is left before this can merge?", 40);
  await caption("@name sends the message to the live Claude session");
  await sleep(500);
  await ctrlEnter();
  await sleep(2200);
  await press("Escape");
  await sleep(250);
  await press("Escape");
  await sleep(500);

  await caption("s: exact search finds text inside comments");
  await keys("s", 500);
  await type("maintenance window", 40);
  await sleep(1700);
  await press("Escape");
  await sleep(400);

  await next("Every view is a tab with its counts: gt, gT or Tab. List", 1700);
  await next("Epics: progress of each epic", 2200);
  await next("Story map: epics by priority", 2000);
  await next("Roadmap: now, what frees the most next, later", 2000);
  await next("Waves: the batches agents land together", 2000);
  await next("Waterfall: a time ruler. Drag or HJKL to re-plan", 2000);
  await caption("Agents finish in minutes, so + zooms from days down to 5 minutes");
  await keys("+ + +", 800);
  await sleep(1700);
  await caption("H and L slide a task, < and > shorten or extend it");
  await keys("L L", 600);
  await keys("> >", 600);
  await sleep(1000);
  await keys("H", 600);
  await sleep(900);
  await keys("0", 500);
  await sleep(900);

  await next("Unblock: open work that waits on other open work, and what each bead frees", 2000);
  await next("Rings: the plan as nested epics, with its audit and the live queue", 2400);
  await caption("Double click any card to open its discussion");
  await doubleClick(await boxAt("Fix token refresh"));
  await sleep(3000);
  await hidePointer();
  await press("Escape");
  await sleep(500);
  await next("Flow: burnup, throughput, lead time", 2000);
  await next("Metrics from what agents report: velocity, forecast, success, rework", 2400);
  await next("Tokens: what each agent run spent, by model and effort", 2200);
  await next("Matrix: what frees the most for the fewest points", 2000);
  await next("Chat: every comment of every agent in one place", 2400);
  await next("Lanes: the agents running right now", 2400);

  await caption("SPC opens a menu for everything: which-key");
  await keys("SPC", 900);
  await keys("v", 1300);
  await press("Escape");
  await sleep(250);
  await caption("SPC then Backspace lists every key");
  await keys("SPC Backspace", 400);
  await sleep(3000);
  await press("Escape");
  await sleep(300);

  await keys("SPC v k", 220);
  await caption("Several repos, br and bd side by side: ] r and [ r");
  await keys("] r", 300);
  await sleep(1600);
  await keys("] r", 300);
  await sleep(4200); // the bd repo takes longer to load
  await keys("[ r", 300);
  await keys("[ r", 300);
  await sleep(1200);

  await caption("SPC t: 613 base16 and base24 themes, fuzzy, with a live preview");
  await keys("SPC t", 300);
  await type("gruvbox", 70);
  await sleep(1000);
  for (const _ of [0, 1, 2]) {
    await press("ArrowDown");
    await sleep(900);
  }
  await press("Escape"); // Esc goes back to the theme you had
  await sleep(500);
  await keys("SPC v k", 220);
  await caption("All of it from the keyboard. Agents get the same power through MCP.");
  await sleep(3000);
  await caption("");
  await sleep(600);

}
