// Package server serves the embedded Elm bundle and the JSON API.
package server

import (
	"context"
	"embed"
	"io/fs"
	"net/http"

	"gebed/internal/registry"
	"gebed/internal/runs"
	"gebed/internal/store"
	"gebed/internal/theme"
)

//go:embed static
var static embed.FS

// Server is the http handler of gebed, with a way to warm its caches.
type Server struct {
	http.Handler
	a   *api
	reg *registry.Registry
}

// New serves the web bundle at / and the JSON API under /api.
func New(reg *registry.Registry, run store.Runner, themes func() []theme.Scheme, peers Peers, user string) *Server {
	sub, err := fs.Sub(static, "static")
	if err != nil {
		panic(err) // static is embedded at build time; Sub only fails on a bad path literal
	}
	a := &api{reg: reg, run: run, themes: themes, peers: peers, user: user, runs: runs.NewBook()}
	mux := http.NewServeMux()
	for _, r := range a.reads() {
		mux.HandleFunc("GET "+r.path, r.h)
	}
	mux.HandleFunc("POST /api/repos", a.addRepo)
	mux.HandleFunc("DELETE /api/repos/{name}", a.removeRepo)
	mux.HandleFunc("POST /api/repos/{name}/ops", a.applyOp)
	mux.HandleFunc("POST /api/runs/events", a.runEvent)
	// version is the web page's change poll, not something an agent reads
	mux.HandleFunc("GET /api/repos/{name}/version", a.version)
	mux.Handle("/", http.FileServerFS(sub))
	return &Server{Handler: mux, a: a, reg: reg}
}

// Warm reads every registered repo in the background: its beads and edges, and
// the text and reports that search and metrics need. The first search or metrics
// view then does not wait for hundreds of CLI calls, and a slow backend such as
// bd does not stall it.
func (s *Server) Warm() {
	for _, repo := range s.reg.List() {
		go func() { _, _ = s.a.searchDocs(context.Background(), repo) }() // a failure only means the first use builds it
	}
}

type read struct {
	path string
	h    http.HandlerFunc
}

// reads are the GET routes of what the web UI shows. Each one has an MCP tool
// (see ReadPaths), so an agent sees every view the user sees.
func (a *api) reads() []read {
	return []read{
		{"/api/repos", a.listRepos},
		{"/api/themes", a.listThemes},
		{"/api/repos/{name}/beads", a.listBeads},
		{"/api/repos/{name}/beads/{id}", a.getBead},
		{"/api/repos/{name}/beads/{id}/comments", a.listComments},
		{"/api/sessions", a.listSessions},
		{"/api/links", a.links},
		{"/api/repos/{name}/metrics", a.repoMetrics},
		{"/api/repos/{name}/tokens", a.tokens},
		{"/api/lanes", a.lanes},
		{"/api/repos/{name}/board/{view}", a.board},
		{"/api/search", a.searchAll},
		{"/api/repos/{name}/edges", a.listEdges},
		{"/api/repos/{name}/audit", a.audit},
		{"/api/repos/{name}/unblock", a.unblock},
		{"/api/events", a.events},
		{"/api/repos/{name}/discussions", a.discussions},
	}
}

// ReadPaths lists the read routes, for the test that every one has an MCP tool.
func ReadPaths() []string {
	var ps []string
	for _, r := range (&api{}).reads() {
		ps = append(ps, r.path)
	}
	return ps
}
