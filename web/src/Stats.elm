module Stats exposing (summary, tab)

{-| The numbers in the status bar, per view.
-}

import Agile
import Board
import Keys exposing (View(..))
import Layout
import Timeline
import Types exposing (Bead, Edge, Status(..), statusLabel, weightOf)


count : (Bead -> Bool) -> List Bead -> Int
count f =
    List.filter f >> List.length


n : Int -> String -> String
n k label =
    String.fromInt k ++ " " ++ label


summary : Int -> Timeline.Clock -> View -> List Bead -> Layout.Gating -> Agile.Boards -> List String
summary today clock view beads gating boards =
    case view of
        KanbanView ->
            n (List.length beads) "beads"
                :: List.map (\( s, bs ) -> n (List.length bs) (statusLabel s)) (Board.columns beads)

        ListView ->
            [ n (List.length beads) "beads"
            , n (count (\b -> b.status /= Closed) beads) "open"
            , n (count (\b -> b.status == Closed) beads) "closed"
            , n (count (\b -> b.priority <= 1 && b.status /= Closed) beads) "urgent"
            ]

        GraphView ->
            [ n (List.length gating.gates) "waiting or holding up"
            , n (List.length (List.filter (\x -> x.step == 0 && x.frees > 0) gating.gates)) "free others"
            , n (List.length gating.critical) "critical"
            ]

        RingsView ->
            [ n (count (\b -> List.member "ring" b.labels) beads) "rings"
            , n (count (\b -> List.member "stage:verified" b.labels) beads) "verified"
            ]

        EpicsView ->
            let
                groups =
                    List.filter (\g -> g.epic /= Nothing) (Agile.epicGroups beads)

                ( done, total ) =
                    Agile.progress (List.concatMap .children groups)
            in
            [ n (List.length groups) "epics", String.fromInt done ++ "/" ++ String.fromInt total ++ " stories done" ]

        StoryMapView ->
            [ n (List.length (List.filter (\g -> g.epic /= Nothing) (Agile.epicGroups beads))) "epics", n (List.length beads) "beads" ]

        RoadmapView ->
            List.map (\c -> n (List.length c.beads) c.title) (lanes boards RoadmapView beads)

        IterationsView ->
            lanes boards IterationsView beads |> List.filter (\c -> not (List.isEmpty c.beads)) |> List.map (\c -> n (List.length c.beads) c.title)

        FlowView ->
            let
                f =
                    Agile.flow today beads
            in
            [ "lead time p50 " ++ String.fromInt f.p50 ++ "d", "p85 " ++ String.fromInt f.p85 ++ "d", n (List.sum (List.map .closed f.weeks)) "closed in 8 weeks" ]

        MetricsView ->
            [ n (outcomes beads) "reports", n (List.length (List.filter (\b -> weightOf b > 0) beads)) "weighed" ]

        TokensView ->
            []

        ChatView ->
            []

        LanesView ->
            []

        MatrixView ->
            let
                quick =
                    quickWins boards beads
            in
            [ n (List.length (List.filter (\b -> b.status /= Closed) beads)) "open", n (List.length quick) "quick wins (frees work, up to 5 points)" ]

        WaterfallView ->
            let
                ss =
                    Timeline.spans clock beads

                late =
                    List.filter (\s -> s.scheduled && s.end < clock.now && s.bead.status /= Closed) ss
            in
            [ n (List.length (List.filter .scheduled ss)) "scheduled"
            , n (List.length (List.filter (not << .scheduled) ss)) "unscheduled"
            , n (List.length late) "late"
            ]


{-| One number for a tab of the view bar: how much there is to see in that view.
-}
tab : Int -> Timeline.Clock -> View -> List Bead -> Layout.Gating -> Agile.Boards -> String
tab today clock view beads gating boards =
    let
        k =
            String.fromInt
    in
    case view of
        KanbanView ->
            k (List.length beads)

        ListView ->
            k (count (\b -> b.status /= Closed) beads)

        GraphView ->
            k (List.length gating.gates)

        RingsView ->
            k (count (\b -> List.member "ring" b.labels) beads)

        WaterfallView ->
            k (List.length (List.filter .scheduled (Timeline.spans clock beads)))

        EpicsView ->
            k (List.length (List.filter (\g -> g.epic /= Nothing) (Agile.epicGroups beads)))

        StoryMapView ->
            k (List.length (List.filter (\g -> g.epic /= Nothing) (Agile.epicGroups beads)))

        RoadmapView ->
            lanes boards RoadmapView beads |> List.head |> Maybe.map (.beads >> List.length >> k) |> Maybe.withDefault "0"

        IterationsView ->
            lanes boards IterationsView beads |> List.head |> Maybe.map (.beads >> List.length >> k) |> Maybe.withDefault "0"

        FlowView ->
            k (List.sum (List.map .closed (Agile.flow today beads).weeks))

        MetricsView ->
            k (outcomes beads)

        TokensView ->
            "$"

        ChatView ->
            ""

        LanesView ->
            ""

        MatrixView ->
            k (List.length (quickWins boards beads))


{-| Beads an agent has reported an outcome on: they carry an outcome: label.
-}
outcomes : List Bead -> Int
outcomes =
    List.length << List.filter (List.any (String.startsWith "outcome:") << .labels)


lanes : Agile.Boards -> View -> List Bead -> List Agile.Col
lanes boards view beads =
    Agile.columnsFor boards view beads |> Maybe.withDefault []


{-| Beads that free other work and take up to 5 points: the matrix's top left.
-}
quickWins : Agile.Boards -> List Bead -> List Bead
quickWins boards beads =
    Agile.matrixRows boards beads |> List.take 3 |> List.concatMap (Tuple.second >> List.drop 1 >> List.take 2 >> List.concatMap .beads)
