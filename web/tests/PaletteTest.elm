module PaletteTest exposing (suite)

import Expect
import Keys exposing (Action(..), View(..))
import Palette exposing (Command(..))
import Test exposing (Test, describe, test)


all : List Palette.Entry
all =
    Palette.entries Keys.views [ "gebed", "vix" ]


labels : List Palette.Entry -> List String
labels =
    List.map .label


suite : Test
suite =
    describe "Palette"
        [ test "every view appears with its key sequence" <|
            \_ ->
                Keys.views
                    |> List.filter (\v -> not (List.any (\e -> e.command == Run (Show v) && String.startsWith "View: " e.label && not (String.isEmpty e.keys)) all))
                    |> Expect.equal []
        , test "every repo, and chat and lanes, appear" <|
            \_ ->
                List.filter (\l -> List.member l (labels all)) [ "Repo: gebed", "Repo: vix", "View: Chat", "View: Lanes", "Settings", "Notifications", "Theme…" ]
                    |> List.length
                    |> Expect.equal 7
        , test "every leaf of the key tree is reachable by its label or as a view" <|
            \_ ->
                Keys.leaves
                    |> List.filter (\( _, _, a ) -> not (List.any (\e -> e.command == Run a) all))
                    |> Expect.equal []
        , test "the filter keeps letters in order, ignoring case" <|
            \_ -> Palette.filter "VKB" all |> labels |> List.member "View: Kanban" |> Expect.equal True
        , test "NEGATIVE: letters out of order do not match" <|
            \_ -> Palette.filter "nak" (Palette.entries [ KanbanView ] []) |> labels |> List.member "View: Kanban" |> Expect.equal False
        , test "an exact stretch ranks before scattered letters" <|
            \_ ->
                Palette.filter "kan" all |> labels |> List.head |> Expect.equal (Just "View: Kanban")
        , test "the empty query keeps everything in order" <|
            \_ -> Palette.filter "" all |> Expect.equal all
        , test "a key sequence is shown with SPC" <|
            \_ ->
                all |> List.filter (\e -> e.command == Run OpenSettings) |> List.map .keys |> List.head |> Expect.equal (Just "SPC ,")
        ]
