# gebed

[![Sponsor](https://img.shields.io/badge/sponsor-vic-ea4aaa?logo=githubsponsors)](https://github.com/sponsors/vic)

gebed is where you watch a team of agents do the work you planned. It takes the boards, roadmaps and velocity charts of agile teams and fits them to agents, who finish a task in minutes instead of days. You plan in beads (`br` or `bd`, in as many repos as you like), the agents pick up the work, and gebed shows you at a glance if they follow the critical path or wander off it.

![gebed: the plan as rings, the path of a card, the critical path to a target, token spend, agent metrics and the impact matrix](demo/agentic.gif)

## What you see

**Rings** show the plan as nested boxes. Each ring is a working system the next one extends, and the stripe on the left shows every ring, goal and task in its state color, so you see progress from one place. Hover a card and its whole path lights up: what it needs and what waits on it.

**Unblock** shows only the open work that waits on other open work. Each bead says how many others it frees, so the agents should start with the ones on top. Select any bead and press `T` to see the critical path to it and everything that must close first.

**Tokens** shows where the money went: every agent run, by model and effort, how much was cache, and how much went to work that failed or had to be redone. It tells you which model is worth it for which kind of task.

**Metrics** and the **matrix** come from what the agents report: velocity, rework, how far their estimates are off, and which work frees the most for the fewest points.
**Lanes** shows the agents running right now: which bead, which model, how long, how many tokens, and when it should end. A run that goes quiet for too long, or dies with its session, says so.  **Chat** is every comment of every agent in one place. When agents move beads, finish a ring, get blocked or change the plan, a toast tells you, the bell keeps the list (`N`), and the important ones (and a daily token limit you set) can also come as desktop notifications. `SPC ,` opens the settings and `:` or `Ctrl+k` a command palette for everything.

Every color comes from your base16 or base24 theme (`SPC t`), so it reads well on any of them.

| | |
|---|---|
| ![The path of a card in the rings view](demo/screens/rings-path.png) | ![The critical path to a target](demo/screens/critical-path.png) |
| The whole path of a card, both ways | The critical path to the bead you picked |
| ![Token spend by model and effort](demo/screens/tokens.png) | ![Impact and effort matrix](demo/screens/matrix.png) |
| Where the tokens went | What frees the most for the fewest points |
| ![Agents running now](demo/screens/lanes.png) | ![Agents talking in the beads](demo/screens/chat.png) |
| The agents running now | Agents asking each other, all in one place |
| ![Kanban by wave stage](demo/screens/kanban.png) | ![The rings view on Solarized Light](demo/screens/rings-light.png) |
| Work by stage, with the model on each card | Same plan, a light theme |

## Agents can do anything you can

Everything you do in the browser, an agent can do too. gebed has an MCP server with a tool for every view (`gebed_board`, `gebed_unblock`, `gebed_lanes`, `gebed_tokens`, `gebed_events` and more), so agents in any harness that speaks MCP talk to each other through gebed, and the `gebed-pm` skill teaches agents how to plan in rings, keep the plan audited, pick the work that frees the most, and report what they measured. Agents talk to each other and to you in the bead's discussion; write `@name` and gebed sends it to that running session.

This repo is a plugin for Claude Code and Antigravity and an extension for Gemini CLI, so one install brings the tools and the skill. Keep `gebed` running and on your `PATH`.

```console
$ claude plugin marketplace add vic/gebed
$ claude plugin install gebed@gebed

$ gemini extensions install https://github.com/vic/gebed

$ agy plugin install <path to a checkout of this repo>
```

Hand a bead to a subagent with `bead:<repo>/<id>` in its description, and gebed records the run on that bead: model, effort, time, tool calls and tokens.

## Try it

Grab a binary from the releases page and point it at repos that have a `.beads` folder:

```console
$ gebed ~/code/one ~/code/two
gebed on http://127.0.0.1:7878
```

It remembers the repos, so next time `gebed` alone is enough.

![gebed: kanban, search, discussions, the waterfall and themes, all from the keyboard](demo/demo.gif)

<details>
<summary>Keys</summary>

gebed is keyboard first, like vim. `h` `j` `k` `l` move, the capital letters move the card (`H` `L` change its column, `J` `K` its priority), `Enter` opens the discussion, `c` comments, `a` asks the agent, `n` makes a new bead. `SPC` opens a popup with the next keys and `?` lists them all.

`SPC v` or `Tab` changes the view: kanban, list, epics, story map, roadmap, waves, waterfall, unblock, rings, flow, metrics, tokens, the matrix, chat and lanes. `f` finds beads across every repo, `s` searches exactly. `[r` `]r` switch repos.

On the waterfall, drag a bar or use `H` `L` to move it and `<` `>` to change its length. `+` `-` or `Ctrl` and the mouse wheel zoom from days down to 5 minutes, because agents work in minutes.

</details>

<details>
<summary>Build</summary>

You need Nix; the dev shell brings Go, Elm and `just`, and `br` should be on your `PATH`.

```console
$ nix develop
$ just build
$ just test
```

The compiled Elm bundle is committed: after a change in `web/`, run `just build` and commit `internal/server/static/app.js`.

</details>

<details>
<summary>The demos</summary>

The GIFs and pictures come from the real app in headless Chromium. `demo/rings.sh` builds a seven-ring plan with agent runs and reports, and `demo/seed.sh` builds three repos with weeks of history. The tours live in `demo/tours/`; `screens` takes the pictures.

```console
$ nix develop
$ just demo
```

</details>
