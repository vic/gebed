// Package gebed embeds what the repo ships to agent harnesses: the skills/ tree.
package gebed

import _ "embed"

// Skill is skills/gebed-pm/SKILL.md: the gebed-pm skill for any agent
// harness that reads SKILL.md files (Claude Code, Gemini CLI, Antigravity).
//
//go:embed skills/gebed-pm/SKILL.md
var Skill []byte
