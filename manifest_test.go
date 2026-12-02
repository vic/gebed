package gebed

import (
	"encoding/json"
	"os"
	"reflect"
	"testing"
)

type server struct {
	Command string   `json:"command"`
	Args    []string `json:"args"`
}

type manifest struct {
	Name       string            `json:"name"`
	Version    *string           `json:"version"`
	MCPServers map[string]server `json:"mcpServers"`
	Plugins    []struct {
		Name   string `json:"name"`
		Source string `json:"source"`
	} `json:"plugins"`
}

func read(t *testing.T, path string) manifest {
	t.Helper()
	b, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	var m manifest
	if err := json.Unmarshal(b, &m); err != nil {
		t.Fatalf("%s: %v", path, err)
	}
	return m
}

// The plugin ships to Claude Code, Gemini CLI and Antigravity from one repo, so
// every manifest must name the same plugin and start the same MCP server.
func TestManifestsAgree(t *testing.T) {
	want := map[string]server{"gebed": {"gebed", []string{"mcp"}}}
	claude := read(t, ".claude-plugin/plugin.json")
	gemini := read(t, "gemini-extension.json")
	agy := read(t, ".antigravity-plugin/plugin.json")
	agyMCP := read(t, "mcp_config.json")
	market := read(t, ".claude-plugin/marketplace.json")

	for path, m := range map[string]manifest{"claude": claude, "gemini": gemini, "agy": agy} {
		if m.Name != "gebed" {
			t.Errorf("%s: name %q", path, m.Name)
		}
	}
	for path, m := range map[string]manifest{"claude": claude, "gemini": gemini, "agy mcp_config": agyMCP} {
		if !reflect.DeepEqual(m.MCPServers, want) {
			t.Errorf("%s: mcpServers %v", path, m.MCPServers)
		}
	}
	// A pinned Claude version freezes updates until someone bumps it; without one
	// Claude Code computes the version from the commit.
	if claude.Version != nil {
		t.Errorf("claude plugin.json pins version %q", *claude.Version)
	}
	if gemini.Version == nil || agy.Version == nil || *gemini.Version != *agy.Version {
		t.Errorf("gemini and antigravity versions differ: %v %v", gemini.Version, agy.Version)
	}
	if len(market.Plugins) != 1 || market.Plugins[0].Name != "gebed" || market.Plugins[0].Source != "./" {
		t.Errorf("marketplace plugins %+v", market.Plugins)
	}
}
