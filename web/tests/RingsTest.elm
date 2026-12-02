module RingsTest exposing (suite)

import Dict
import Expect
import Rings exposing (Phase(..))
import Set
import Test exposing (Test, describe, test)
import Test.Html.Event as Event
import Test.Html.Query as Query
import Test.Html.Selector as Selector
import Types exposing (Bead, Edge)


bead : String -> Bead
bead id =
    { id = id
    , title = id
    , description = ""
    , status = Types.Open
    , kind = "task"
    , priority = 1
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


edge : String -> String -> String -> Edge
edge kind from to =
    { from = from, toRepo = "", to = to, kind = kind }


{-| Two rings under a root; goal g1 in r1 needs goal g0 in r0 through their tasks.
-}
plan : ( List Bead, List Edge )
plan =
    ( List.map bead [ "root", "r0", "r1", "g0", "g1", "t0", "t1" ]
    , [ edge "parent-child" "r0" "root"
      , edge "parent-child" "r1" "root"
      , edge "parent-child" "g0" "r0"
      , edge "parent-child" "g1" "r1"
      , edge "parent-child" "t0" "g0"
      , edge "parent-child" "t1" "g1"
      , edge "blocks" "t1" "t0"
      ]
    )


boxOf : String -> List Rings.Box -> Maybe Rings.Box
boxOf id =
    List.filter (\b -> b.id == id) >> List.head


inside : Maybe Rings.Box -> Maybe Rings.Box -> Bool
inside a b =
    case ( a, b ) of
        ( Just x, Just y ) ->
            x.x >= y.x && x.y >= y.y && x.x + x.w <= y.x + y.w && x.y + x.h <= y.y + y.h

        _ ->
            False


phaseOf : List Bead -> String -> Maybe Phase
phaseOf beads id =
    let
        byId =
            Dict.fromList (List.map (\b -> ( b.id, b )) beads)
    in
    Dict.get id byId |> Maybe.map (Rings.phase byId)


suite : Test
suite =
    describe "Rings"
        [ test "every child box sits inside its parent box, at any depth" <|
            \_ ->
                let
                    bs =
                        (Rings.layout (Tuple.first plan) (Tuple.second plan)).boxes
                in
                [ inside (boxOf "t1" bs) (boxOf "g1" bs), inside (boxOf "g1" bs) (boxOf "r1" bs), inside (boxOf "r1" bs) (boxOf "root" bs) ]
                    |> Expect.equal [ True, True, True ]
        , test "a need between tasks lifts to the rings: r1 sits below r0" <|
            \_ ->
                let
                    bs =
                        (Rings.layout (Tuple.first plan) (Tuple.second plan)).boxes

                    bottom =
                        boxOf "r0" bs |> Maybe.map (\b -> b.y + b.h)

                    top =
                        boxOf "r1" bs |> Maybe.map .y
                in
                Expect.equal True (Maybe.map2 (<) bottom top |> Maybe.withDefault False)
        , test "without the need the rings share a row" <|
            \_ ->
                let
                    bs =
                        (Rings.layout (Tuple.first plan) (List.filter (\e -> e.kind /= "blocks") (Tuple.second plan))).boxes
                in
                Expect.equal (boxOf "r0" bs |> Maybe.map .y) (boxOf "r1" bs |> Maybe.map .y)
        , test "a wide level wraps to rows of two, and a need still sits below" <|
            \_ ->
                let
                    kids =
                        [ "k1", "k2", "k3", "k4", "k5" ]

                    bs =
                        (Rings.layout (List.map bead ("wide" :: "k6" :: kids))
                            (edge "parent-child" "k6" "wide" :: edge "blocks" "k6" "k1" :: List.map (\k -> edge "parent-child" k "wide") kids)
                        ).boxes

                    ys =
                        List.filterMap (\k -> boxOf k bs |> Maybe.map .y) kids

                    rowsUsed =
                        List.length
                            (List.foldl
                                (\y acc ->
                                    if List.member y acc then
                                        acc

                                    else
                                        y :: acc
                                )
                                []
                                ys
                            )

                    below =
                        Maybe.map2 (\k6 k1 -> k6.y > k1.y + k1.h) (boxOf "k6" bs) (boxOf "k1" bs)
                in
                Expect.equal ( 3, Just True ) ( rowsUsed, below )
        , test "ring epics are bands, the epic that holds them is the frame, epics are cards, their leaves minis" <|
            \_ ->
                let
                    ringed =
                        List.map
                            (\b ->
                                if b.id == "r0" || b.id == "r1" then
                                    { b | kind = "epic", labels = [ "ring" ] }

                                else
                                    b
                            )
                            (Tuple.first plan)

                    bs =
                        (Rings.layout (bead "lone" :: ringed) (edge "parent-child" "lone" "r0" :: Tuple.second plan)).boxes

                    roleOf id =
                        boxOf id bs |> Maybe.map (.role >> roleName)
                in
                List.map roleOf [ "root", "r0", "g0", "t0", "lone" ]
                    |> Expect.equal (List.map Just [ "frame", "band", "card", "mini", "card" ])
        , test "ring order is drawn as an arrow from the ring needed to the ring that needs it" <|
            \_ ->
                let
                    bs =
                        List.map
                            (\b ->
                                if b.id == "r0" || b.id == "r1" then
                                    { b | kind = "epic", labels = [ "ring" ] }

                                else
                                    b
                            )
                            (Tuple.first plan)

                    es =
                        edge "blocks" "r1" "r0" :: List.filter (\e -> e.kind /= "blocks") (Tuple.second plan)
                in
                Rings.arrows bs es (Rings.layout bs es).boxes |> Expect.equal [ ( "r0", "r1" ) ]
        , test "every band of a plan has the same width" <|
            \_ ->
                let
                    ringed =
                        List.map
                            (\b ->
                                if b.id == "r0" || b.id == "r1" then
                                    { b | kind = "epic", labels = [ "ring" ] }

                                else
                                    b
                            )
                            (Tuple.first (withWideR1 plan))

                    bs =
                        (Rings.layout ringed (Tuple.second (withWideR1 plan))).boxes
                in
                Expect.equal (boxOf "r0" bs |> Maybe.map .w) (boxOf "r1" bs |> Maybe.map .w)
        , test "a filter keeps the chosen ring or phase and the epics above it" <|
            \_ ->
                let
                    ( bs0, es ) =
                        plan

                    -- t1 needs t0, which is open, so t1 waits
                    bs =
                        List.map
                            (\b ->
                                if b.id == "t1" then
                                    { b | deps = [ { on = "t0", kind = "blocks" } ] }

                                else
                                    b
                            )
                            bs0

                    byId =
                        Dict.fromList (List.map (\b -> ( b.id, b )) bs)

                    ph id =
                        Dict.get id byId |> Maybe.map (Rings.phase byId) |> Maybe.withDefault Rings.Waiting

                    keep rs ps =
                        Rings.kept rs ps ph bs es |> Set.toList
                in
                ( keep [ "r1" ] [], keep [] [ "ready" ], keep [ "r1" ] [ "ready" ] )
                    |> Expect.equal ( [ "g1", "r1", "root", "t1" ], [ "g0", "r0", "root", "t0" ], [] )
        , test "a filter that matches nothing still shows the ring list and clear" <|
            \_ ->
                let
                    ringed =
                        List.map
                            (\b ->
                                if b.id == "r0" || b.id == "r1" then
                                    { b | kind = "epic", labels = [ "ring" ] }

                                else
                                    b
                            )
                            (Tuple.first plan)

                    filter =
                        { rings = [ "r0" ], phases = [ "blocked" ], toggleRing = identity, togglePhase = identity, clear = "clear", hovered = Nothing, hover = \_ -> "hover" }
                in
                Rings.view filter identity Nothing [] ringed (Tuple.second plan)
                    |> Query.fromHtml
                    |> Expect.all
                        [ Query.has [ Selector.class "rk-none" ]
                        , Query.findAll [ Selector.class "rk-hc", Selector.class "ring" ] >> Query.count (Expect.equal 2)
                        , Query.find [ Selector.class "rk-none" ] >> Query.find [ Selector.class "rk-clear" ] >> Event.simulate Event.click >> Event.expect "clear"
                        ]
        , test "a selected card lights every edge that flows from it, and no other" <|
            \_ ->
                let
                    -- t1 needs t0, drawn as g0 -> g1; z needs g1, drawn as r1 -> z
                    ( bs, es ) =
                        plan

                    withZ =
                        ( bs ++ [ bead "z" ], es ++ [ edge "parent-child" "z" "root", edge "blocks" "z" "g1" ] )

                    filter =
                        { rings = [], phases = [], toggleRing = identity, togglePhase = identity, clear = "clear", hovered = Nothing, hover = \_ -> "hover" }

                    lit s =
                        Rings.view filter identity s [] (Tuple.first withZ) (Tuple.second withZ)
                            |> Query.fromHtml
                            |> Query.findAll [ Selector.class "rk-edge", Selector.class "flow" ]
                in
                Expect.all
                    [ \_ -> lit (Just "t0") |> Query.count (Expect.equal 2)
                    , \_ -> lit (Just "t1") |> Query.count (Expect.equal 1)
                    , \_ -> lit (Just "z") |> Query.count (Expect.equal 0)
                    , \_ -> lit Nothing |> Query.count (Expect.equal 0)
                    ]
                    ()
        , test "hovering a card lights its whole path, into it and out of it" <|
            \_ ->
                let
                    ( bs, es ) =
                        plan

                    withZ =
                        ( bs ++ [ bead "z" ], es ++ [ edge "parent-child" "z" "root", edge "blocks" "z" "g1" ] )

                    html h =
                        Rings.view { rings = [], phases = [], toggleRing = identity, togglePhase = identity, clear = "clear", hovered = h, hover = \_ -> "hover" } identity Nothing [] (Tuple.first withZ) (Tuple.second withZ)
                            |> Query.fromHtml

                    lit h =
                        html h |> Query.findAll [ Selector.class "rk-edge", Selector.class "flow" ]
                in
                Expect.all
                    [ -- z is downstream only: both edges lead into it
                      \_ -> lit (Just "z") |> Query.count (Expect.equal 2)
                    , \_ -> lit (Just "t0") |> Query.count (Expect.equal 2)
                    , \_ -> html (Just "z") |> Query.has [ Selector.class "pathing" ]
                    , \_ -> html (Just "z") |> Query.findAll [ Selector.class "onpath" ] |> Query.count (Expect.atLeast 3)
                    , \_ -> html Nothing |> Query.hasNot [ Selector.class "pathing" ]
                    ]
                    ()
        , test "the stripe gives a ring one row per task under it and clicks filter or select" <|
            \_ ->
                let
                    ( bs, es ) =
                        withWideR1 plan

                    ringed =
                        List.map
                            (\b ->
                                if b.id == "r0" || b.id == "r1" then
                                    { b | kind = "epic", labels = [ "ring" ] }

                                else
                                    b
                            )
                            bs

                    filter =
                        { rings = [], phases = [], toggleRing = (++) "ring:", togglePhase = identity, clear = "clear", hovered = Nothing, hover = \_ -> "hover" }

                    rings =
                        Query.findAll [ Selector.class "rk-hc", Selector.class "ring" ]
                in
                Rings.view filter identity Nothing [] ringed es
                    |> Query.fromHtml
                    |> Expect.all
                        [ rings >> Query.index 0 >> Query.has [ Selector.style "grid-row" "1 / span 1" ]
                        , rings >> Query.index 1 >> Query.has [ Selector.style "grid-row" "2 / span 3" ]
                        , Query.findAll [ Selector.class "rk-hc", Selector.class "task" ] >> Query.count (Expect.equal 4)
                        , rings >> Query.index 1 >> Event.simulate Event.click >> Event.expect "ring:r1"
                        , Query.findAll [ Selector.class "rk-hc", Selector.class "goal" ] >> Query.first >> Event.simulate Event.click >> Event.expect "g0"
                        ]
        , test "a bead outside every epic tree is not drawn" <|
            \_ ->
                (Rings.layout (bead "loose" :: Tuple.first plan) (Tuple.second plan)).boxes
                    |> boxOf "loose"
                    |> Expect.equal Nothing
        , test "phases follow status, stage label and needs" <|
            \_ ->
                let
                    open needs id =
                        let
                            b =
                                bead id
                        in
                        { b | deps = List.map (\n -> { on = n, kind = "blocks" }) needs }

                    with f id =
                        f (bead id)

                    beads =
                        [ with (\b -> { b | status = Types.Closed }) "done"
                        , with (\b -> { b | status = Types.InProgress, labels = [ "stage:verified" ] }) "verified"
                        , with (\b -> { b | status = Types.InProgress, labels = [ "stage:verifying" ] }) "verifying"
                        , with (\b -> { b | status = Types.InProgress }) "active"
                        , with (\b -> { b | status = Types.Blocked }) "blocked"
                        , with (\b -> { b | status = Types.Deferred }) "deferred"
                        , open [ "done" ] "ready"
                        , open [ "active" ] "waiting"
                        , open [ "external:x:y-1" ] "external"
                        ]
                in
                List.map (phaseOf beads) [ "done", "verified", "verifying", "active", "blocked", "deferred", "ready", "waiting", "external" ]
                    |> Expect.equal (List.map Just [ Done, Verified, Verifying, Active, Blocked, Deferred, Ready, Waiting, Waiting ])
        ]


roleName : Rings.Role -> String
roleName r =
    case r of
        Rings.Frame ->
            "frame"

        Rings.Band ->
            "band"

        Rings.Card ->
            "card"

        Rings.Mini ->
            "mini"


{-| The plan with two more goals in r1, so r1 is wider than r0.
-}
withWideR1 : ( List Bead, List Edge ) -> ( List Bead, List Edge )
withWideR1 ( bs, es ) =
    ( bs ++ List.map bead [ "g1b", "g1c" ], es ++ [ edge "parent-child" "g1b" "r1", edge "parent-child" "g1c" "r1" ] )
