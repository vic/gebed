package server

import (
	"regexp"
	"strings"
	"testing"
)

// Every color of the page comes from the theme palette (var(--baseXX) or a
// color-mix of them), so the page reads well on any base16 or base24 theme.
// Only the first :root block may name colors: it is the fallback palette.
func TestStylesUseOnlyThePalette(t *testing.T) {
	b, err := static.ReadFile("static/index.html")
	if err != nil {
		t.Fatal(err)
	}
	page := string(b)
	start, end := strings.Index(page, "<style>"), strings.Index(page, "</style>")
	if start < 0 || end < start {
		t.Fatal("no <style> block")
	}
	css := page[start:end]
	fallback := regexp.MustCompile(`(?s):root \{.*?\}`).FindStringIndex(css)
	if fallback == nil {
		t.Fatal("no fallback :root palette")
	}
	rest := css[fallback[1]:]
	color := regexp.MustCompile(`#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(|:\s*(white|black|red|green|blue|yellow|orange|gray|grey|silver)\b|\b(white|black)\)`)
	for i, line := range strings.Split(rest, "\n") {
		if m := color.FindString(line); m != "" {
			t.Errorf("style line %d names color %q outside the palette: %s", i+1, m, strings.TrimSpace(line))
		}
	}
}
