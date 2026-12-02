package model

import (
	"fmt"
	"strings"
	"unicode/utf8"
)

// plain reports whether s is a safe CLI word: non-empty, no whitespace, and no
// leading "-", so it can never be read as a flag by br or bd.
func plain(s string) bool {
	return s != "" && s[0] != '-' && !strings.ContainsAny(s, " \t\r\n")
}

// Label is a bead label: a plain word without commas.
type Label struct{ s string }

func ParseLabel(s string) (Label, error) {
	if !plain(s) || strings.Contains(s, ",") {
		return Label{}, fmt.Errorf("invalid label %q", s)
	}
	return Label{s}, nil
}

func (l Label) String() string { return l.s }

// Title is a one-line bead title of 1 to 500 characters.
type Title struct{ s string }

func ParseTitle(s string) (Title, error) {
	s = strings.TrimSpace(s)
	if n := utf8.RuneCountInString(s); n < 1 || n > 500 || strings.ContainsAny(s, "\r\n") {
		return Title{}, fmt.Errorf("title must be 1 to 500 characters on one line")
	}
	return Title{s}, nil
}

func (t Title) String() string { return t.s }

// Description is the free text of a bead: 0 to 20000 characters. Empty means none.
type Description struct{ s string }

func ParseDescription(s string) (Description, error) {
	if utf8.RuneCountInString(s) > 20000 {
		return Description{}, fmt.Errorf("description must be at most 20000 characters")
	}
	return Description{s}, nil
}

func (d Description) String() string { return d.s }

// Assignee is the owner of a bead: one line of 0 to 100 characters. Empty means nobody.
type Assignee struct{ s string }

func ParseAssignee(s string) (Assignee, error) {
	s = strings.TrimSpace(s)
	if utf8.RuneCountInString(s) > 100 || strings.ContainsAny(s, "\r\n") {
		return Assignee{}, fmt.Errorf("assignee must be at most 100 characters on one line")
	}
	return Assignee{s}, nil
}

func (a Assignee) String() string { return a.s }
