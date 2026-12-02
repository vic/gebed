module AgileTest exposing (suite)

import Agile
import Calendar
import Dict
import Expect
import Json.Decode as D
import Json.Encode as E
import Keys exposing (View(..))
import Nav
import Test exposing (Test, describe, test)
import Types exposing (Bead, Status(..))


bead : String -> String -> Status -> Int -> Bead
bead id kind status prio =
    { id = id
    , title = id
    , description = ""
    , status = status
    , kind = kind
    , priority = prio
    , assignee = ""
    , owner = ""
    , labels = []
    , depCount = 0
    , dependentCount = 0
    , frees = 0
    , deps = []
    , due = ""
    , estDays = 0
    , dueMs = Nothing
    , estMin = 0
    , epics = []
    , createdMs = 0
    , updatedMs = 0
    , closedMs = Nothing
    , closeReason = ""
    , run = Nothing
    , runs = []
    }


inEpic : String -> Bead -> Bead
inEpic e b =
    { b | epics = [ { id = e, title = e } ] }


due : String -> Int -> Bead -> Bead
due iso days b =
    { b | due = iso, estDays = days }


times : Int -> Maybe Int -> Bead -> Bead
times created closed b =
    { b | createdMs = created, closedMs = closed }


ids : List Bead -> List String
ids =
    List.map .id


day : String -> Int
day iso =
    Calendar.fromIso iso |> Maybe.withDefault 0


{-| e1 has a1 (closed) and a2; e2 has b1; l1 has no epic.
-}
world : List Bead
world =
    [ bead "e1" "epic" Open 1
    , bead "e2" "epic" Open 0
    , bead "a1" "task" Closed 2 |> inEpic "e1"
    , bead "a2" "task" Open 0 |> inEpic "e1"
    , bead "b1" "task" InProgress 1 |> inEpic "e2"
    , bead "l1" "task" Open 3
    ]


suite : Test
suite =
    describe "Agile"
        [ test "epic groups: epics by priority, children by priority, loose beads last" <|
            \_ ->
                Agile.epicGroups world
                    |> List.map (\g -> ( Maybe.map .id g.epic, ids g.children ))
                    |> Expect.equal [ ( Just "e2", [ "b1" ] ), ( Just "e1", [ "a2", "a1" ] ), ( Nothing, [ "l1" ] ) ]
        , test "progress counts closed over total" <|
            \_ -> Agile.progress (List.filter (\b -> List.any (\r -> r.id == "e1") b.epics) world) |> Expect.equal ( 1, 2 )
        , test "story map: one column per epic with the epic on top" <|
            \_ ->
                Agile.storyCols world
                    |> List.map (\c -> ( c.title, ids c.beads ))
                    |> Expect.equal [ ( "e2", [ "e2", "b1" ] ), ( "e1", [ "e1", "a2", "a1" ] ), ( "No epic", [ "l1" ] ) ]
        , test "weekStart is the Monday" <|
            \_ ->
                -- 2026-11-10 is a Tuesday; its Monday is 2026-11-09
                Agile.weekStart (day "2026-11-10") |> Expect.equal (day "2026-11-09")
        , test "percentile" <|
            \_ ->
                ( Agile.percentile 50 [ 1, 2, 3, 4, 5 ], Agile.percentile 85 [ 1, 2, 3, 4, 5 ], Agile.percentile 50 [] )
                    |> Expect.equal ( 3, 5, 0 )
        , test "flow: lead time of a closed bead, weekly closed count" <|
            \_ ->
                let
                    d =
                        86400000

                    t =
                        day "2026-11-10"

                    closedNow =
                        times ((t - 4) * d) (Just (t * d)) (bead "c" "task" Closed 1)

                    f =
                        Agile.flow t [ closedNow, times ((t - 1) * d) Nothing (bead "open" "task" Open 1) ]
                in
                ( ( f.leadDays, f.p50 ), ( List.sum (List.map .closed f.weeks), List.length f.weeks ) )
                    |> Expect.equal ( ( [ 4 ], 4 ), ( 1, 8 ) )
        , test "flow: running totals never go down" <|
            \_ ->
                let
                    d =
                        86400000

                    t =
                        day "2026-11-10"

                    f =
                        Agile.flow t (List.map (\i -> times ((t - 7 * i) * d) (Just ((t - 7 * i + 2) * d)) (bead "x" "task" Closed 1)) (List.range 0 5))
                in
                (List.map .totalCreated f.weeks == List.sort (List.map .totalCreated f.weeks) && List.map .totalClosed f.weeks == List.sort (List.map .totalClosed f.weeks))
                    |> Expect.equal True
        , test "board views take the server's columns in order and carry each column's move" <|
            \_ ->
                let
                    json =
                        """[{"title":"Ready","accent":"ready","note":"","ids":["b1","gone"],"move":{"op":"setStage","stage":"ready"},"cells":[]},{"title":"Active","accent":"active","note":"","ids":[],"move":{"op":"setStage","stage":"active"},"cells":[]}]"""

                    boards =
                        D.decodeString (D.list Agile.laneDecoder) json |> Result.map (Dict.singleton "kanban") |> Result.withDefault Dict.empty
                in
                ( Agile.columnsFor boards KanbanView world |> Maybe.map (List.map (\c -> ( c.title, ids c.beads, Maybe.map (E.encode 0) c.move )))
                , List.map (\v -> Agile.columnsFor boards v world /= Nothing) [ KanbanView, StoryMapView, RoadmapView, IterationsView ]
                )
                    |> Expect.equal
                        ( Just [ ( "Ready", [ "b1" ], Just "{\"op\":\"setStage\",\"stage\":\"ready\"}" ), ( "Active", [], Just "{\"op\":\"setStage\",\"stage\":\"active\"}" ) ]
                        , [ True, True, True, True ]
                        )
        , test "Nav: l moves to the next epic column in the story map" <|
            \_ ->
                Nav.step Dict.empty StoryMapView Keys.Right (Just "e2") world |> Expect.equal (Just "e1")
        , test "Nav: j walks the epics view top to bottom" <|
            \_ ->
                Nav.step Dict.empty EpicsView Keys.Down (Just "e2") world |> Expect.equal (Just "b1")
        ]
