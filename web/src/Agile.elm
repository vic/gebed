module Agile exposing
    ( Boards
    , Col
    , EpicGroup
    , Flow
    , Lane
    , WeekStat
    , boardName
    , columnsFor
    , epicGroups
    , flow
    , laneDecoder
    , matrixRows
    , percentile
    , progress
    , storyCols
    , weekStart
    )

{-| The agile views as data: epics, the story map and flow metrics are worked
out here; the kanban, roadmap, waves and matrix boards come from the server.
-}

import Calendar
import Dict exposing (Dict)
import Json.Decode as D exposing (Decoder)
import Json.Encode as E
import Keys exposing (View(..))
import Types exposing (Bead, Status(..))


{-| A board column: a title, a color name for CSS, a note under the title and
the beads in it.
-}
type alias Col =
    { title : String
    , accent : String
    , note : String
    , beads : List Bead
    , move : Maybe E.Value
    }


byPrio : List Bead -> List Bead
byPrio =
    List.sortBy (\b -> ( b.priority, b.id ))


isEpic : Bead -> Bool
isEpic b =
    b.kind == "epic"


isOpen : Bead -> Bool
isOpen b =
    b.status /= Closed && b.status /= Tombstone


{-| A column of a board as the server computes it (GET /board/{view}, also the
gebed\_board MCP tool): the bead ids in it, and `move`, the op that puts a bead
there (the id is added when it is sent). Matrix rows carry their cells.
-}
type alias Lane =
    { title : String
    , accent : String
    , note : String
    , ids : List String
    , move : Maybe E.Value
    , cells : List Cell
    }


{-| One cell of a matrix row: its beads and the op that puts a bead there.
-}
type alias Cell =
    { title : String, ids : List String, move : Maybe E.Value }


moveField : Decoder (Maybe E.Value)
moveField =
    D.maybe (D.field "move" D.value)
        |> D.map
            (Maybe.andThen
                (\v ->
                    if v == E.null then
                        Nothing

                    else
                        Just v
                )
            )


ids : Decoder (List String)
ids =
    D.oneOf [ D.field "ids" (D.list D.string), D.succeed [] ]


laneDecoder : Decoder Lane
laneDecoder =
    D.map6 Lane
        (D.field "title" D.string)
        (D.oneOf [ D.field "accent" D.string, D.succeed "" ])
        (D.oneOf [ D.field "note" D.string, D.succeed "" ])
        ids
        moveField
        (D.oneOf [ D.field "cells" (D.list (D.map3 Cell (D.field "title" D.string) ids moveField)), D.succeed [] ])


{-| The boards the server sent, by view name: kanban, roadmap, waves, matrix.
-}
type alias Boards =
    Dict String (List Lane)


{-| The server's name of a view's board, if it has one.
-}
boardName : View -> Maybe String
boardName view =
    case view of
        KanbanView ->
            Just "kanban"

        RoadmapView ->
            Just "roadmap"

        IterationsView ->
            Just "waves"

        MatrixView ->
            Just "matrix"

        _ ->
            Nothing


{-| A lane with its beads, in the server's order; an id not loaded is skipped.
-}
toCol : Dict String Bead -> Lane -> Col
toCol byId l =
    { title = l.title, accent = l.accent, note = l.note, beads = List.filterMap (\i -> Dict.get i byId) l.ids, move = l.move }


{-| The columns of every board-like view, so h and l mean the same everywhere.
The story map is grouped here; the other boards come from the server.
-}
columnsFor : Boards -> View -> List Bead -> Maybe (List Col)
columnsFor boards view beads =
    case ( view, boardName view ) of
        ( StoryMapView, _ ) ->
            Just (storyCols beads)

        ( MatrixView, _ ) ->
            Nothing

        ( _, Just name ) ->
            Just (List.map (toCol (Dict.fromList (List.map (\b -> ( b.id, b )) beads))) (Dict.get name boards |> Maybe.withDefault []))

        _ ->
            Nothing


{-| The matrix as rows of cells, each cell a column of beads with its move.
-}
matrixRows : Boards -> List Bead -> List ( String, List Col )
matrixRows boards beads =
    let
        byId =
            Dict.fromList (List.map (\b -> ( b.id, b )) beads)
    in
    Dict.get "matrix" boards
        |> Maybe.withDefault []
        |> List.map (\r -> ( r.title, List.map (\c -> toCol byId { title = c.title, accent = "", note = "", ids = c.ids, move = c.move, cells = [] }) r.cells ))



-- EPICS


type alias EpicGroup =
    { epic : Maybe Bead
    , children : List Bead
    }


{-| Epics in priority order, each with its children; beads with no epic come last.
-}
epicGroups : List Bead -> List EpicGroup
epicGroups beads =
    let
        epics =
            beads |> List.filter isEpic |> byPrio

        childrenOf e =
            beads
                |> List.filter (\b -> not (isEpic b) && List.any (\r -> r.id == e.id) b.epics)
                |> byPrio

        loose =
            beads |> List.filter (\b -> not (isEpic b) && List.isEmpty b.epics) |> byPrio
    in
    List.map (\e -> { epic = Just e, children = childrenOf e }) epics
        ++ (if List.isEmpty loose then
                []

            else
                [ { epic = Nothing, children = loose } ]
           )


{-| Closed and total.
-}
progress : List Bead -> ( Int, Int )
progress bs =
    ( List.length (List.filter (\b -> b.status == Closed) bs), List.length bs )



-- STORY MAP


{-| One column per epic, the epic on top and its stories under it by priority.
-}
storyCols : List Bead -> List Col
storyCols beads =
    epicGroups beads
        |> List.map
            (\g ->
                let
                    ( done, total ) =
                        progress g.children
                in
                case g.epic of
                    Just e ->
                        { title = e.title
                        , accent = "epic"
                        , note = String.fromInt done ++ "/" ++ String.fromInt total ++ " done"
                        , beads = e :: g.children
                        , move = Nothing
                        }

                    Nothing ->
                        { title = "No epic", accent = "other", note = String.fromInt total ++ " stories", beads = g.children, move = Nothing }
            )


{-| The Monday of the week that holds `day`. 1970-01-01 was a Thursday.
-}
weekStart : Int -> Int
weekStart day =
    day - modBy 7 (day + 3)



-- FLOW METRICS


type alias WeekStat =
    { start : Int
    , created : Int
    , closed : Int
    , totalCreated : Int
    , totalClosed : Int
    }


type alias Flow =
    { weeks : List WeekStat
    , leadDays : List Int
    , p50 : Int
    , p85 : Int
    , p95 : Int
    }


{-| Timestamps are UTC days: a bead made or closed near midnight can land one
day off. Weekly counts hide that.
-}
dayOfMs : Int -> Int
dayOfMs ms =
    ms // 86400000


percentile : Int -> List Int -> Int
percentile p xs =
    case List.sort xs of
        [] ->
            0

        sorted ->
            let
                n =
                    List.length sorted

                i =
                    ceiling (toFloat p / 100 * toFloat n) - 1
            in
            List.drop (max 0 (min (n - 1) i)) sorted |> List.head |> Maybe.withDefault 0


{-| The last eight weeks: what was created and closed each week, running totals
for the burnup, and how long closed beads took from creation to close.
-}
flow : Int -> List Bead -> Flow
flow today beads =
    let
        cur =
            weekStart today

        starts =
            List.range 0 7 |> List.map (\i -> cur - 7 * (7 - i))

        createdDay b =
            dayOfMs b.createdMs

        closedDay b =
            b.closedMs |> Maybe.map dayOfMs

        stat s =
            { start = s
            , created = List.length (List.filter (\b -> createdDay b >= s && createdDay b < s + 7) beads)
            , closed = List.length (List.filter (\b -> closedDay b |> Maybe.map (\d -> d >= s && d < s + 7) |> Maybe.withDefault False) beads)
            , totalCreated = List.length (List.filter (\b -> createdDay b < s + 7) beads)
            , totalClosed = List.length (List.filter (\b -> closedDay b |> Maybe.map (\d -> d < s + 7) |> Maybe.withDefault False) beads)
            }

        lead =
            beads
                |> List.filterMap (\b -> closedDay b |> Maybe.map (\c -> max 0 (c - createdDay b)))
    in
    { weeks = List.map stat starts
    , leadDays = lead
    , p50 = percentile 50 lead
    , p85 = percentile 85 lead
    , p95 = percentile 95 lead
    }
