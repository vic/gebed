module Palette exposing (Command(..), Entry, entries, filter)

{-| The command palette: every action of the app as a line, found by typing
some of its letters.
-}

import Keys exposing (Action(..), View)


type Command
    = Run Action
    | GoRepo String


type alias Entry =
    { label : String
    , keys : String
    , command : Command
    }


{-| Views, repos, settings, notifications and the theme first; then every key
of the key tree with its label and sequence.
-}
entries : List View -> List String -> List Entry
entries views repos =
    List.map (\v -> { label = "View: " ++ title (Keys.viewName v), keys = keysOf (Show v), command = Run (Show v) }) views
        ++ List.map (\r -> { label = "Repo: " ++ r, keys = "", command = GoRepo r }) repos
        ++ [ { label = "Settings", keys = keysOf OpenSettings, command = Run OpenSettings }
           , { label = "Notifications", keys = keysOf OpenNotes, command = Run OpenNotes }
           , { label = "Theme…", keys = keysOf PickTheme, command = Run PickTheme }
           ]
        ++ List.filterMap
            (\( path, name, a ) ->
                if covered a then
                    Nothing

                else
                    Just { label = name, keys = keyText path, command = Run a }
            )
            Keys.leaves


covered : Action -> Bool
covered a =
    case a of
        Show _ ->
            True

        OpenSettings ->
            True

        PickTheme ->
            True

        _ ->
            False


keysOf : Action -> String
keysOf a =
    Keys.leaves
        |> List.filter (\( _, _, x ) -> x == a)
        |> List.head
        |> Maybe.map (\( path, _, _ ) -> keyText path)
        |> Maybe.withDefault ""


keyText : List String -> String
keyText path =
    String.join " " (List.map Keys.keyName path)


title : String -> String
title s =
    String.left 1 s ++ String.toLower (String.dropLeft 1 s)


{-| The entries holding the letters of the query in order, ignoring case and
spaces. Those holding them side by side come first; the rest keep their order.
-}
filter : String -> List Entry -> List Entry
filter query es =
    let
        want =
            String.toLower (String.filter (\c -> c /= ' ') query)

        hay e =
            String.toLower (String.filter (\c -> c /= ' ') e.label)
    in
    es
        |> List.filter (\e -> inOrder (String.toList want) (String.toList (hay e)))
        |> List.sortBy
            (\e ->
                if String.contains want (hay e) then
                    0

                else
                    1
            )


inOrder : List Char -> List Char -> Bool
inOrder want text =
    case ( want, text ) of
        ( [], _ ) ->
            True

        ( _, [] ) ->
            False

        ( w :: ws, t :: ts ) ->
            if w == t then
                inOrder ws ts

            else
                inOrder want ts
