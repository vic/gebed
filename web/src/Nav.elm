module Nav exposing (edge, linear, order, section, sections, step)

{-| Moving the selection with h j k l. The selection is a bead id, so it
survives a reload and follows a card that changes column.
-}

import Agile
import Board
import Keys exposing (Dir(..), View(..))
import Timeline
import Types exposing (Bead)


{-| The beads in the order the view shows them, for j and k.
-}
order : Agile.Boards -> View -> List Bead -> List Bead
order boards view beads =
    case ( view, Agile.columnsFor boards view beads ) of
        ( WaterfallView, _ ) ->
            Timeline.spans { offset = 0, now = 0 } beads |> List.map .bead

        ( _, Just cols ) ->
            List.concatMap .beads cols

        ( EpicsView, _ ) ->
            Agile.epicGroups beads |> List.concatMap (\g -> Maybe.map List.singleton g.epic |> Maybe.withDefault [] |> (\e -> e ++ g.children))

        ( MatrixView, _ ) ->
            Agile.matrixRows boards beads |> List.concatMap (Tuple.second >> List.concatMap .beads)

        ( MetricsView, _ ) ->
            []

        ( TokensView, _ ) ->
            []

        ( ChatView, _ ) ->
            []

        ( LanesView, _ ) ->
            []

        ( FlowView, _ ) ->
            []

        _ ->
            Board.ordered beads


at : Int -> List a -> Maybe a
at i xs =
    List.drop i xs |> List.head


index : String -> List Bead -> Maybe Int
index id beads =
    beads
        |> List.indexedMap Tuple.pair
        |> List.filter (\( _, b ) -> b.id == id)
        |> List.head
        |> Maybe.map Tuple.first


{-| The new selection after one step. With nothing selected the first bead in
view is selected.
-}
step : Agile.Boards -> View -> Dir -> Maybe String -> List Bead -> Maybe String
step boards view dir sel beads =
    case ( sel, Agile.columnsFor boards view beads ) of
        ( Just id, Just cols ) ->
            if List.any (List.any (\b -> b.id == id) << .beads) cols then
                kanban dir id (List.map .beads cols)

            else
                linear dir sel (order boards view beads)

        _ ->
            linear dir sel (order boards view beads)


{-| One step up or down a flat list; a selection outside it goes to the first.
-}
linear : Dir -> Maybe String -> List Bead -> Maybe String
linear dir sel flat =
    case sel |> Maybe.andThen (\id -> index id flat) of
        Nothing ->
            List.head flat |> Maybe.map .id

        Just i ->
            case dir of
                Up ->
                    at (max 0 (i - 1)) flat |> Maybe.map .id

                Down ->
                    at (min (List.length flat - 1) (i + 1)) flat |> Maybe.map .id

                _ ->
                    sel


kanban : Dir -> String -> List (List Bead) -> Maybe String
kanban dir id cols =
    let
        pos =
            cols
                |> List.indexedMap (\c col -> index id col |> Maybe.map (\r -> ( c, r )))
                |> List.filterMap identity
                |> List.head
    in
    case pos of
        Nothing ->
            Just id

        Just ( c, r ) ->
            case dir of
                Up ->
                    at (max 0 (r - 1)) (Maybe.withDefault [] (at c cols)) |> Maybe.map .id

                Down ->
                    let
                        col =
                            Maybe.withDefault [] (at c cols)
                    in
                    at (min (List.length col - 1) (r + 1)) col |> Maybe.map .id

                Left ->
                    sideways -1 c r cols |> Maybe.withDefault id |> Just

                Right ->
                    sideways 1 c r cols |> Maybe.withDefault id |> Just


{-| The bead in the nearest non-empty column on that side, at the same row or
the last one that column has.
-}
sideways : Int -> Int -> Int -> List (List Bead) -> Maybe String
sideways dx c r cols =
    case at (c + dx) cols of
        Nothing ->
            Nothing

        Just [] ->
            sideways dx (c + dx) r cols

        Just col ->
            at (min r (List.length col - 1)) col |> Maybe.map .id


{-| The sections of a view, as vim's [[ and ]] see them: the columns of a board,
the status groups of the list, an epic with its children, a priority row of the
matrix; elsewhere blocks of ten rows. Empty sections are left out.
-}
sections : Agile.Boards -> View -> List Bead -> List (List Bead)
sections boards view beads =
    let
        flat =
            order boards view beads

        chunks xs =
            if List.isEmpty xs then
                []

            else
                List.take 10 xs :: chunks (List.drop 10 xs)
    in
    (case ( Agile.columnsFor boards view beads, view ) of
        ( Just cols, _ ) ->
            List.map .beads cols

        ( _, ListView ) ->
            List.map Tuple.second (Board.columns beads)

        ( _, EpicsView ) ->
            Agile.epicGroups beads |> List.map (\g -> (Maybe.map List.singleton g.epic |> Maybe.withDefault []) ++ g.children)

        ( _, MatrixView ) ->
            Agile.matrixRows boards beads |> List.map (Tuple.second >> List.concatMap .beads)

        _ ->
            chunks flat
    )
        |> List.filter (not << List.isEmpty)


sectionOf : String -> List (List Bead) -> Maybe Int
sectionOf id secs =
    secs
        |> List.indexedMap (\i s -> ( i, List.any (\b -> b.id == id) s ))
        |> List.filter Tuple.second
        |> List.head
        |> Maybe.map Tuple.first


firstOf : Int -> List (List Bead) -> Maybe String
firstOf i secs =
    List.drop i secs |> List.head |> Maybe.andThen List.head |> Maybe.map .id


{-| [[ goes to the start of this section, or of the previous one when already
there; ]] goes to the start of the next. Nothing selected starts at the first
section.
-}
section : Int -> Maybe String -> List (List Bead) -> Maybe String
section dir sel secs =
    case sel |> Maybe.andThen (\id -> sectionOf id secs |> Maybe.map (\i -> ( id, i ))) of
        Nothing ->
            firstOf 0 secs

        Just ( id, i ) ->
            if dir < 0 then
                if firstOf i secs /= Just id then
                    firstOf i secs

                else
                    firstOf (max 0 (i - 1)) secs

            else
                firstOf (min (List.length secs - 1) (i + 1)) secs


{-| { and } go to the first and last bead of the current section.
-}
edge : Int -> Maybe String -> List (List Bead) -> Maybe String
edge dir sel secs =
    case sel |> Maybe.andThen (\id -> sectionOf id secs) |> Maybe.andThen (\i -> List.drop i secs |> List.head) of
        Nothing ->
            firstOf 0 secs

        Just s ->
            (if dir < 0 then
                List.head s

             else
                List.reverse s |> List.head
            )
                |> Maybe.map .id
