module Rings exposing (Box, Filter, Phase(..), Problem, Role(..), arrows, kept, layout, phase, phaseName, problemDecoder, view)

{-| The rings view: every epic is a box that holds its children, to any
depth. Siblings stack in rows by their needs (blocks edges), lifted to the
sibling that holds each end, so a box comes below every box it needs. A side
panel shows the audit problems and the live queue.
-}

import Calendar
import Dict exposing (Dict)
import Html exposing (Html, div, span, text)
import Html.Attributes exposing (class)
import Html.Events exposing (onClick)
import Json.Decode as D exposing (Decoder)
import Set exposing (Set)
import Svg
import Svg.Attributes as SA
import Svg.Events
import Types exposing (Bead, Edge, weightOf)


{-| Live state of a bead in a plan. See the gebed-pm skill, Rings.
-}
type Phase
    = Done
    | Verified
    | Verifying
    | Active
    | Blocked
    | Deferred
    | Ready
    | Waiting


phaseName : Phase -> String
phaseName p =
    case p of
        Done ->
            "done"

        Verified ->
            "verified"

        Verifying ->
            "verifying"

        Active ->
            "active"

        Blocked ->
            "blocked"

        Deferred ->
            "deferred"

        Ready ->
            "ready"

        Waiting ->
            "waiting"


{-| The phase of a bead from its status, its stage label and whether every
bead it needs is closed. A need on a bead gebed cannot see is never closed.
-}
phase : Dict String Bead -> Bead -> Phase
phase byId b =
    let
        closed id =
            Dict.get id byId |> Maybe.map (\x -> x.status == Types.Closed) |> Maybe.withDefault False
    in
    if b.status == Types.Closed then
        Done

    else if List.member "stage:verified" b.labels then
        Verified

    else if List.member "stage:verifying" b.labels then
        Verifying

    else
        case b.status of
            Types.InProgress ->
                Active

            Types.Blocked ->
                Blocked

            Types.Deferred ->
                Deferred

            Types.Draft ->
                Deferred

            Types.Open ->
                if List.all (\d -> d.kind /= "blocks" || closed d.on) b.deps then
                    Ready

                else
                    Waiting

            _ ->
                Waiting


type alias Problem =
    { kind : String
    , beads : List String
    , text : String
    }


problemDecoder : Decoder Problem
problemDecoder =
    D.map3 Problem
        (D.field "kind" D.string)
        (D.field "beads" (D.list D.string))
        (D.field "text" D.string)



-- LAYOUT


{-| What a box is drawn as. An epic that holds rings is the frame of the plan
and has no box of its own; a ring epic is a band across the plan; any other
epic is a card that draws its children small inside it; a bead without
children is a card, or a mini node when its parent is a card.
-}
type Role
    = Frame
    | Band
    | Card
    | Mini


{-| A column of the progress stripe: rings hold goals, goals hold tasks.
-}
type Tier
    = Ring
    | Goal
    | Task


tierName : Tier -> String
tierName t =
    case t of
        Ring ->
            "ring"

        Goal ->
            "goal"

        Task ->
            "task"


type alias Ctx =
    { children : Dict String (List String)
    , parent : Dict String String
    , needs : Dict String (List String)
    , rings : Set String
    }


type Tree
    = Tree { id : String, role : Role, w : Int, h : Int, kids : List ( ( Int, Int ), Tree ) }


type alias Box =
    { id : String, x : Int, y : Int, w : Int, h : Int, role : Role, container : Bool }


{-| How a box places its children: the gaps between them, the side padding,
the room above (its header) and below, and how many children share a row.
-}
type alias Spacing =
    { gapX : Int, gapY : Int, padX : Int, top : Int, bottom : Int, perRow : Int }


cardW : Int
cardW =
    300


cardHeadH : Int
cardHeadH =
    108


leafH : Int
leafH =
    112


miniW : Int
miniW =
    138


miniH : Int
miniH =
    62


bandHeadH : Int
bandHeadH =
    86


spacing : Role -> Spacing
spacing role =
    case role of
        Frame ->
            { gapX = 0, gapY = 48, padX = 0, top = 0, bottom = 0, perRow = 1 }

        Band ->
            { gapX = 26, gapY = 46, padX = 24, top = bandHeadH + 20, bottom = 26, perRow = 2 }

        Card ->
            { gapX = 12, gapY = 24, padX = 22, top = cardHeadH + 14, bottom = 22, perRow = 2 }

        Mini ->
            { gapX = 0, gapY = 0, padX = 0, top = 0, bottom = 0, perRow = 1 }


push : comparable -> v -> Dict comparable (List v) -> Dict comparable (List v)
push k v =
    Dict.update k (\m -> Just (v :: Maybe.withDefault [] m))


{-| Ancestors of a bead, outermost first, the bead last. Each bead has at most
one parent, and a repeat stops the walk.
-}
chain : Dict String String -> String -> List String
chain parent id =
    let
        up cur acc =
            case Dict.get cur parent of
                Just p ->
                    if List.member p acc then
                        acc

                    else
                        up p (p :: acc)

                Nothing ->
                    acc
    in
    up id [ id ]


{-| The two siblings under which the ends of a need part: the need lifted to
the level where both ends sit in the same box. Nothing when one end holds the
other.
-}
split : List String -> List String -> Maybe ( String, String )
split a b =
    case ( a, b ) of
        ( x :: xs, y :: ys ) ->
            if x == y then
                split xs ys

            else
                Just ( x, y )

        _ ->
            Nothing


local : String -> Set String -> List Edge -> List Edge
local kind ids =
    List.filter (\e -> e.toRepo == "" && e.kind == kind && Set.member e.from ids && Set.member e.to ids)


context : List Bead -> List Edge -> ( Ctx, List String )
context beads edges =
    let
        ids =
            Set.fromList (List.map .id beads)

        parent =
            List.foldl
                (\e d ->
                    if Dict.member e.from d then
                        d

                    else
                        Dict.insert e.from e.to d
                )
                Dict.empty
                (local "parent-child" ids edges)

        children =
            Dict.foldl (\c p d -> push p c d) Dict.empty parent |> Dict.map (\_ l -> List.sort l)

        needs =
            local "blocks" ids edges
                |> List.filterMap (\e -> split (chain parent e.from) (chain parent e.to))
                |> List.foldl (\( x, y ) d -> push x y d) Dict.empty

        rings =
            beads
                |> List.filter (\b -> b.kind == "epic" && List.member "ring" b.labels && Dict.member b.id children)
                |> List.map .id
                |> Set.fromList

        roots =
            List.filter (\b -> not (Dict.member b.id parent) && Dict.member b.id children) beads
                |> List.map .id
                |> List.sort
    in
    ( { children = children, parent = parent, needs = needs, rings = rings }, roots )


treeId : Tree -> String
treeId (Tree t) =
    t.id


treeW : Tree -> Int
treeW (Tree t) =
    t.w


treeH : Tree -> Int
treeH (Tree t) =
    t.h


{-| Siblings in rows: level 0 needs no sibling, else one level below its deepest
need. One pass per sibling bounds the work, so a cycle still ends. A level
with more than perRow siblings wraps onto more rows, so a box never sits
beside or above one it needs.
-}
rows : Ctx -> Int -> List Tree -> List (List Tree)
rows ctx perRow ts =
    let
        sibs =
            Set.fromList (List.map treeId ts)

        deps x =
            Dict.get x ctx.needs |> Maybe.withDefault [] |> List.filter (\y -> y /= x && Set.member y sibs)

        pass level =
            List.foldl
                (\t acc ->
                    let
                        x =
                            treeId t
                    in
                    Dict.insert x (List.foldl (\y m -> max m (1 + (Dict.get y acc |> Maybe.withDefault 0))) 0 (deps x)) acc
                )
                level
                ts

        final =
            List.foldl (\_ l -> pass l) (Dict.fromList (List.map (\t -> ( treeId t, 0 )) ts)) ts

        deepest =
            Dict.values final |> List.maximum |> Maybe.withDefault 0
    in
    List.range 0 deepest
        |> List.map (\l -> List.filter (\t -> Dict.get (treeId t) final == Just l) ts)
        |> List.filter (not << List.isEmpty)
        |> List.concatMap (chunks (max 1 perRow))


{-| Rows of at most n trees, in order.
-}
chunks : Int -> List Tree -> List (List Tree)
chunks n ts =
    if List.isEmpty ts then
        []

    else
        List.take n ts :: chunks n (List.drop n ts)


{-| Place rows of trees, each row centered; returns the size and the placed
trees.
-}
pack : Spacing -> Int -> List (List Tree) -> ( ( Int, Int ), List ( ( Int, Int ), Tree ) )
pack s minW rs =
    let
        rowW r =
            List.sum (List.map treeW r) + s.gapX * (List.length r - 1)

        rowH r =
            List.map treeH r |> List.maximum |> Maybe.withDefault 0

        w =
            max minW ((List.map rowW rs |> List.maximum |> Maybe.withDefault 0) + 2 * s.padX)

        step r ( y, acc ) =
            ( y + rowH r + s.gapY
            , List.foldl (\t ( x, l ) -> ( x + treeW t + s.gapX, ( ( x, y ), t ) :: l )) ( (w - rowW r) // 2, [] ) r
                |> Tuple.second
                |> (\l -> l ++ acc)
            )

        ( yEnd, kids ) =
            List.foldl step ( s.top, [] ) rs
    in
    ( ( w, yEnd - s.gapY + s.bottom ), kids )


{-| A band as wide as w, its content still centered: every band of a plan
spans the same width.
-}
widen : Int -> Tree -> Tree
widen w (Tree t) =
    if t.role == Band && w > t.w then
        Tree { t | w = w, kids = List.map (\( ( x, y ), k ) -> ( ( x + (w - t.w) // 2, y ), k )) t.kids }

    else
        Tree t


tree : Ctx -> Role -> String -> Tree
tree ctx parentRole id =
    case Dict.get id ctx.children of
        Just ks ->
            let
                role =
                    if Set.member id ctx.rings then
                        Band

                    else if List.any (\k -> Set.member k ctx.rings) ks then
                        Frame

                    else
                        Card

                kids =
                    List.map (tree ctx role) ks

                widest =
                    List.map treeW kids |> List.maximum |> Maybe.withDefault 0

                s =
                    spacing role

                ( ( w, h ), placed ) =
                    pack s
                        (if role == Card then
                            cardW

                         else
                            0
                        )
                        (rows ctx s.perRow (List.map (widen widest) kids))
            in
            Tree { id = id, role = role, w = w, h = h, kids = placed }

        Nothing ->
            if parentRole == Card then
                Tree { id = id, role = Mini, w = miniW, h = miniH, kids = [] }

            else
                Tree { id = id, role = Card, w = cardW, h = leafH, kids = [] }


flatten : ( Int, Int ) -> Tree -> List Box
flatten ( ox, oy ) (Tree t) =
    { id = t.id, x = ox, y = oy, w = t.w, h = t.h, role = t.role, container = not (List.isEmpty t.kids) }
        :: List.concatMap (\( ( x, y ), k ) -> flatten ( ox + x, oy + y ) k) t.kids


{-| Boxes of every epic with children and everything under it, parents before
children, and the size of the whole drawing.
-}
layout : List Bead -> List Edge -> { w : Int, h : Int, boxes : List Box }
layout beads edges =
    let
        ( ctx, roots ) =
            context beads edges

        s =
            { gapX = 26, gapY = 30, padX = 16, top = 16, bottom = 16, perRow = 1 }

        ( ( w, h ), kids ) =
            pack s 0 (rows ctx s.perRow (List.map (tree ctx Frame) roots))
    in
    { w = w, h = h, boxes = List.concatMap (\( at, t ) -> flatten at t) kids }


{-| Where each need is drawn, as (needed, needing) pairs of drawn boxes. Inside
one card the minis themselves; else the outermost card on each side, so the
plan reads as goals needing goals; a need that leaves no card on one side
(ring order, a ring that needs a goal) is drawn between the outermost boxes
that part.
-}
arrows : List Bead -> List Edge -> List Box -> List ( String, String )
arrows beads edges boxes =
    let
        ( ctx, _ ) =
            context beads edges

        role =
            Dict.fromList (List.map (\b -> ( b.id, b.role )) boxes)

        cardOf id =
            chain ctx.parent id |> List.filter (\c -> Dict.get c role == Just Card) |> List.head

        ends e =
            case ( cardOf e.from, cardOf e.to ) of
                ( Just a, Just b ) ->
                    if a == b then
                        split (chain ctx.parent e.from) (chain ctx.parent e.to)

                    else
                        Just ( a, b )

                _ ->
                    split (chain ctx.parent e.from) (chain ctx.parent e.to)
    in
    local "blocks" (Set.fromList (Dict.keys role)) edges
        |> List.filterMap ends
        |> List.map (\( a, b ) -> ( b, a ))
        |> Set.fromList
        |> Set.toList



-- VIEW


inside : Box -> Box -> Bool
inside a b =
    a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h


{-| Words of s in lines of at most n characters, at most k lines; a cut line
ends with an ellipsis.
-}
lines : Int -> Int -> String -> List String
lines n k s =
    let
        step word ( cur, done ) =
            if cur == "" then
                ( word, done )

            else if String.length cur + 1 + String.length word <= n then
                ( cur ++ " " ++ word, done )

            else
                ( word, cur :: done )

        ( last, rest ) =
            List.foldl step ( "", [] ) (String.words s)

        all =
            List.reverse (last :: rest) |> List.filter ((/=) "")
    in
    if List.length all > k then
        List.take (k - 1) all ++ [ clip n (String.join " " (List.drop (k - 1) all)) ]

    else
        List.map (clip n) all


clip : Int -> String -> String
clip n s =
    if String.length s > n then
        String.left (n - 1) s ++ "…"

    else
        s


num : Int -> String
num =
    String.fromInt


{-| What the strip filters on: ring ids and phase names. Empty shows all.
-}
type alias Filter msg =
    { rings : List String
    , phases : List String
    , toggleRing : String -> msg
    , togglePhase : String -> msg
    , clear : msg
    , hovered : Maybe String
    , hover : Maybe String -> msg
    }


{-| The beads a filter keeps: a bead without children is kept when it sits in
a chosen ring (or no ring is chosen) and its phase is chosen (or none is); an
epic is kept when anything under it is kept.
-}
kept : List String -> List String -> (String -> Phase) -> List Bead -> List Edge -> Set String
kept rings phases ph beads edges =
    let
        ( ctx, roots ) =
            context beads edges

        inRing id =
            List.isEmpty rings || List.any (\r -> List.member r rings) (chain ctx.parent id)

        phaseOk id =
            List.isEmpty phases || List.member (phaseName (ph id)) phases

        walk id acc =
            case Dict.get id ctx.children of
                Just ks ->
                    let
                        inner =
                            List.foldl walk acc ks
                    in
                    if List.any (\k -> Set.member k inner) ks then
                        Set.insert id inner

                    else
                        inner

                Nothing ->
                    if inRing id && phaseOk id then
                        Set.insert id acc

                    else
                        acc
    in
    List.foldl walk Set.empty roots


view : Filter msg -> (String -> msg) -> Maybe String -> List Problem -> List Bead -> List Edge -> Html msg
view filter select sel problems beads edges =
    let
        byId =
            Dict.fromList (List.map (\b -> ( b.id, b )) beads)

        full =
            layout beads edges

        filtering =
            not (List.isEmpty filter.rings && List.isEmpty filter.phases)

        l =
            if filtering then
                let
                    keep =
                        kept filter.rings filter.phases ph beads edges
                in
                layout (List.filter (\b -> Set.member b.id keep) beads) edges

            else
                full

        at =
            Dict.fromList (List.map (\b -> ( b.id, b )) l.boxes)

        ph id =
            Dict.get id byId |> Maybe.map (phase byId) |> Maybe.withDefault Waiting

        -- children over the whole plan, so stats and progress do not change with
        -- the filter
        children =
            List.foldl (\e d -> push e.to e.from d) Dict.empty (local "parent-child" (Set.fromList (List.map .id full.boxes)) edges)

        kidsOf id =
            Dict.get id children |> Maybe.withDefault []

        -- an open epic shows the work under it: active while anything inside is
        -- being worked or checked; a set state (closed, blocked, ...) shows as set
        shown id =
            case ( ph id, kidsOf id ) of
                ( p, (_ :: _) as ks ) ->
                    if (p == Ready || p == Waiting) && List.any (\k -> List.member (shown k) [ Active, Verifying, Verified ]) ks then
                        Active

                    else
                        p

                ( p, [] ) ->
                    p

        bands =
            List.filter (\b -> b.role == Band) full.boxes |> List.sortBy (\b -> ( b.y, b.x ))

        badge =
            Dict.fromList (List.indexedMap (\i b -> ( b.id, "R" ++ num i )) bands)

        titleOf id =
            Dict.get id byId |> Maybe.map .title |> Maybe.withDefault ""

        txt x y c s =
            Svg.text_ [ SA.x (num x), SA.y (num y), SA.class c ] [ Svg.text s ]

        group b cls body =
            Svg.g
                ([ SA.class
                    (cls
                        ++ when (filter.hovered /= Nothing && b.role /= Band && onPath b.id) " onpath"
                        ++ (if sel == Just b.id then
                                " current"

                            else
                                ""
                           )
                    )
                 , Svg.Events.onClick (select b.id)
                 , Svg.Events.onMouseOver (filter.hover (Just b.id))
                 , Svg.Events.onMouseOut (filter.hover Nothing)
                 ]
                    ++ (if sel == Just b.id then
                            [ SA.id "sel" ]

                        else
                            []
                       )
                )
                body

        rect b rx cls =
            Svg.rect [ SA.x (num b.x), SA.y (num b.y), SA.width (num b.w), SA.height (num b.h), SA.rx rx, SA.class cls ] []

        pill x y label cls =
            let
                w =
                    7 * String.length label + 14
            in
            [ Svg.rect [ SA.x (num x), SA.y (num (y - 13)), SA.width (num w), SA.height "18", SA.rx "9", SA.class cls ] []
            , txt (x + 7) y (cls ++ "-t") label
            ]

        progress id =
            let
                ks =
                    kidsOf id
            in
            num (List.length (List.filter (\k -> boxPhase k == Done) ks)) ++ "/" ++ num (List.length ks)

        -- a band or epic card shows done when every child is done, else its own
        -- shown state
        boxPhase id =
            let
                ks =
                    kidsOf id
            in
            if not (List.isEmpty ks) && List.all (\k -> boxPhase k == Done) ks then
                Done

            else
                shown id

        subtree id =
            id :: List.concatMap subtree (kidsOf id)

        beadsOf id =
            List.filterMap (\k -> Dict.get k byId) (subtree id)

        leavesOf id =
            List.filter (\k -> List.isEmpty (kidsOf k)) (subtree id)

        -- tags: the labels people read; ring, weight, stage and report labels
        -- already show as the badge, the points, the color and the stats
        tagsOf id =
            Dict.get id byId
                |> Maybe.map (.labels >> List.filter (\x -> x /= "ring" && not (List.any (\k -> String.startsWith k x) [ "weight:", "complexity:", "outcome:", "stage:" ])))
                |> Maybe.withDefault []
                |> List.map (\x -> "#" ++ x)
                |> String.join " "

        day ms =
            let
                c =
                    Calendar.civil (ms // 86400000)
            in
            Calendar.monthName c.month ++ " " ++ num c.day

        -- Start: earliest planned start (due minus estimate) or creation in the
        -- subtree. ETA: latest due date of open work; when all is done, the
        -- last close.
        schedule id =
            let
                bs =
                    beadsOf id

                starts =
                    List.map
                        (\x ->
                            case x.dueMs of
                                Just d ->
                                    min x.createdMs (d - x.estMin * 60000)

                                Nothing ->
                                    x.createdMs
                        )
                        bs

                open =
                    List.filter (\x -> x.status /= Types.Closed) bs

                eta =
                    if List.isEmpty open then
                        List.filterMap .closedMs bs |> List.maximum |> Maybe.map (\m -> "done " ++ day m)

                    else
                        List.filterMap .dueMs open |> List.maximum |> Maybe.map (\m -> "ETA " ++ day m)
            in
            String.join " · "
                ((List.minimum starts |> Maybe.map (\m -> "Start " ++ day m) |> Maybe.withDefault "")
                    :: [ Maybe.withDefault "ETA none" eta ]
                    |> List.filter ((/=) "")
                )

        stats id =
            let
                leaves =
                    leavesOf id |> List.filter ((/=) id)

                doneLeaves =
                    List.filter (\k -> ph k == Done) leaves

                pts =
                    List.sum (List.map weightOf (beadsOf id))

                ptsDone =
                    List.sum (List.filterMap (\k -> Dict.get k byId |> Maybe.map weightOf) doneLeaves)
            in
            num (List.length doneLeaves) ++ "/" ++ num (List.length leaves) ++ " tasks · " ++ num ptsDone ++ "/" ++ num pts ++ " pts"

        drawBand b =
            let
                count p name =
                    case List.length (List.filter (\k -> boxPhase k == p) (kidsOf b.id)) of
                        0 ->
                            []

                        n ->
                            [ num n ++ " " ++ name ]

                meta =
                    String.join " · " ((progress b.id ++ " goals done") :: stats b.id :: count Active "active" ++ count Verifying "verifying" ++ count Verified "verified" ++ count Blocked "blocked")
            in
            group b
                ("rk-band " ++ phaseName (boxPhase b.id))
                [ rect b "12" "rk-band-bg"
                , Svg.rect [ SA.x (num b.x), SA.y (num b.y), SA.width (num b.w), SA.height (num bandHeadH), SA.rx "12", SA.class "rk-band-head" ] []
                , Svg.rect [ SA.x (num (b.x + 16)), SA.y (num (b.y + 13)), SA.width "56", SA.height "40", SA.rx "9", SA.class "rk-badge" ] []
                , Svg.text_ [ SA.x (num (b.x + 44)), SA.y (num (b.y + 40)), SA.class "rk-badge-t", SA.textAnchor "middle" ] [ Svg.text (Dict.get b.id badge |> Maybe.withDefault "R") ]
                , txt (b.x + 86) (b.y + 29) "rk-band-title" (clip ((b.w - 110) // 10) (titleOf b.id))
                , txt (b.x + 86) (b.y + 49) "rk-band-meta" (clip ((b.w - 110) // 6) (b.id ++ " · " ++ phaseName (boxPhase b.id) ++ " · " ++ meta))
                , txt (b.x + 86) (b.y + 68) "rk-band-when" (clip ((b.w - 110) // 6) (String.join "   " (List.filter ((/=) "") [ schedule b.id, tagsOf b.id ])))
                ]

        drawCard b =
            let
                bead =
                    Dict.get b.id byId

                owner =
                    bead |> Maybe.map .assignee |> Maybe.withDefault ""

                prio =
                    bead |> Maybe.map (\x -> "P" ++ num x.priority) |> Maybe.withDefault ""

                idEnd =
                    b.x + 14 + 8 * String.length b.id

                head =
                    txt (b.x + 14) (b.y + 23) "rk-cid" b.id
                        :: txt (idEnd + 8) (b.y + 23) "rk-prio" prio
                        :: (if b.container then
                                pill (idEnd + 36) (b.y + 23) (progress b.id) "rk-mods"

                            else
                                []
                           )
                        ++ (if owner == "" then
                                []

                            else
                                pill (b.x + b.w - 7 * (String.length owner + 1) - 28) (b.y + 23) ("@" ++ owner) "rk-owner"
                           )

                title =
                    lines ((b.w - 28) // 7) 2 (titleOf b.id)
                        |> List.indexedMap (\i s -> txt (b.x + 14) (b.y + 44 + 17 * i) "rk-ctitle" s)

                facts =
                    [ txt (b.x + 14) (b.y + 81) "rk-tags" (clip ((b.w - 28) // 6) (tagsOf b.id))
                    , txt (b.x + 14)
                        (b.y + 98)
                        "rk-when"
                        (clip ((b.w - 28) // 6)
                            (if b.container then
                                stats b.id ++ " · " ++ schedule b.id

                             else
                                phaseName (boxPhase b.id) ++ " · " ++ schedule b.id
                            )
                        )
                    ]

                sub =
                    if b.container then
                        [ Svg.rect [ SA.x (num (b.x + 10)), SA.y (num (b.y + cardHeadH)), SA.width (num (b.w - 20)), SA.height (num (b.h - cardHeadH - 10)), SA.rx "8", SA.class "rk-sub" ] [] ]

                    else
                        []
            in
            group b ("rk-card " ++ phaseName (boxPhase b.id)) (rect b "10" "rk-card-bg" :: head ++ title ++ facts ++ sub)

        drawMini b =
            let
                due =
                    Dict.get b.id byId |> Maybe.andThen .dueMs |> Maybe.map (\m -> day m ++ " ") |> Maybe.withDefault ""
            in
            group b
                ("rk-mini " ++ phaseName (ph b.id))
                [ rect b "7" "rk-mini-bg"
                , Svg.circle [ SA.cx (num (b.x + 11)), SA.cy (num (b.y + 14)), SA.r "4", SA.class "rk-dot" ] []
                , txt (b.x + 20) (b.y + 18) "rk-mid" (clip ((b.w - 26) // 7) b.id)
                , txt (b.x + 9) (b.y + 34) "rk-mtitle" (clip ((b.w - 16) // 6) (titleOf b.id))
                , txt (b.x + 9) (b.y + 51) "rk-mtags" (clip ((b.w - 16) // 6) (due ++ tagsOf b.id))
                ]

        draw b =
            case b.role of
                Frame ->
                    []

                Band ->
                    [ drawBand b ]

                Card ->
                    [ drawCard b ]

                Mini ->
                    [ drawMini b ]

        localNeeds =
            local "blocks" (Set.fromList (List.map .id beads)) edges

        dependents =
            List.foldl (\e d -> push e.to e.from d) Dict.empty localNeeds

        needed =
            List.foldl (\e d -> push e.from e.to d) Dict.empty localNeeds

        -- one step along needs from x, through every box that holds x, to the
        -- beads on the other side and all the work inside them
        step dir x =
            List.concatMap (\a -> Dict.get a dir |> Maybe.withDefault [] |> List.concatMap subtree) (chain ctxAll.parent x)

        closure dir frontier seen =
            case frontier of
                [] ->
                    seen

                x :: rest ->
                    let
                        new =
                            List.filter (\k -> not (Set.member k seen)) (step dir x)
                    in
                    closure dir (new ++ rest) (List.foldl Set.insert seen new)

        reach dir src =
            let
                first =
                    List.concatMap (step dir) src
            in
            closure dir first (Set.fromList first)

        -- hover shows the whole path of a card, both ways; else the selection
        -- shows what flows from it
        ( source, up, down ) =
            case ( filter.hovered, sel ) of
                ( Just h, _ ) ->
                    ( Set.fromList (subtree h), reach needed (subtree h), reach dependents (subtree h) )

                ( Nothing, Just s ) ->
                    ( Set.fromList (subtree s), Set.empty, reach dependents (subtree s) )

                ( Nothing, Nothing ) ->
                    ( Set.empty, Set.empty, Set.empty )

        touches set id =
            List.any (\k -> Set.member k set) (subtree id)

        flows ( need, needing ) =
            (touches (Set.union source down) need && touches down needing)
                || (touches up need && touches (Set.union source up) needing)

        onPath id =
            Set.member id source || Set.member id up || Set.member id down

        drawnArrows =
            arrows beads edges l.boxes

        link ( need, needing ) =
            case ( Dict.get need at, Dict.get needing at ) of
                ( Just a, Just b ) ->
                    if inside a b || inside b a then
                        []

                    else
                        let
                            ( x1, y1 ) =
                                ( a.x + a.w // 2, a.y + a.h )

                            ( x2, y2 ) =
                                ( b.x + b.w // 2, b.y )

                            bend =
                                clamp 16 80 (abs (y2 - y1) // 2)
                        in
                        [ Svg.path
                            [ SA.d ("M" ++ num x1 ++ "," ++ num y1 ++ " C" ++ num x1 ++ "," ++ num (y1 + bend) ++ " " ++ num x2 ++ "," ++ num (y2 - bend) ++ " " ++ num x2 ++ "," ++ num y2)
                            , SA.class ("rk-edge " ++ phaseName (ph need) ++ when (flows ( need, needing )) " flow")
                            , SA.markerEnd "url(#rk-arrow)"
                            ]
                            []
                        ]

                _ ->
                    []

        arrowHead =
            Svg.defs []
                [ Svg.marker [ SA.id "rk-arrow", SA.viewBox "0 0 10 10", SA.refX "9", SA.refY "5", SA.markerWidth "6", SA.markerHeight "6", SA.orient "auto" ]
                    [ Svg.path [ SA.d "M0,0 L10,5 L0,10 z", SA.class "rk-arrowhead" ] [] ]
                ]

        ( ctxAll, roots ) =
            context beads edges

        -- how many rings hold this ring: 0 for a top ring
        ringDepth id =
            List.length (List.filter (\c -> Set.member c ctxAll.rings) (chain ctxAll.parent id)) - 1

        boxAt =
            Dict.fromList (List.map (\b -> ( b.id, b )) full.boxes)

        -- children in the order the plan draws them
        drawn ids =
            List.filterMap (\k -> Dict.get k boxAt) ids |> List.sortBy (\b -> ( b.y, b.x )) |> List.map .id

        -- the tasks of a goal, top to bottom; a goal without tasks is its own
        leavesIn id =
            case drawn (kidsOf id) of
                [] ->
                    [ id ]

                ks ->
                    List.concatMap leavesIn ks

        taskRows id =
            List.length (leavesIn id)

        ringCols =
            List.map (\b -> ringDepth b.id + 1) bands |> List.maximum |> Maybe.withDefault 0

        -- (tier, first row, id): a ring spans its goals, a goal its tasks
        cellsAt row id =
            case Dict.get id boxAt |> Maybe.map .role of
                Just Band ->
                    ( Ring, row, id ) :: cellsUnder row id

                Just Card ->
                    ( Goal, row, id ) :: List.indexedMap (\i t -> ( Task, row + i, t )) (leavesIn id)

                _ ->
                    cellsUnder row id

        stack row ids =
            List.foldl (\k ( r, acc ) -> ( r + taskRows k, acc ++ cellsAt r k )) ( row, [] ) ids |> Tuple.second

        cellsUnder row id =
            stack row (drawn (kidsOf id))

        cells =
            stack 1 (drawn roots)

        column tier id =
            case tier of
                Ring ->
                    ringDepth id + 1

                Goal ->
                    ringCols + 1

                Task ->
                    ringCols + 2

        ofTier t =
            List.filterMap
                (\( tier, _, id ) ->
                    if tier == t then
                        Just (boxPhase id)

                    else
                        Nothing
                )
                cells

        summary label t =
            let
                ps =
                    ofTier t

                n p =
                    List.length (List.filter ((==) p) ps)

                parts =
                    List.filterMap
                        (\p ->
                            if n p > 0 then
                                Just (num (n p) ++ " " ++ phaseName p)

                            else
                                Nothing
                        )
                        [ Done, Verified, Verifying, Active, Ready, Waiting, Deferred, Blocked ]
            in
            div [ class "rk-hsum", Html.Attributes.title (label ++ ": " ++ String.join ", " parts) ]
                [ text (label ++ " "), Html.b [] [ text (num (n Done + n Verified) ++ "/" ++ num (List.length ps)) ] ]

        who id =
            case Dict.get id byId |> Maybe.map .assignee of
                Just a ->
                    if a == "" then
                        ""

                    else
                        " @" ++ a

                Nothing ->
                    ""

        ringBadge id =
            Dict.get id badge |> Maybe.withDefault ""

        -- a ring shows its badge and toggles its filter; a goal or task is selected
        cell ( tier, row, id ) =
            let
                ( tip, label, act ) =
                    case tier of
                        Ring ->
                            ( ringBadge id ++ " · " ++ titleOf id ++ " · " ++ progress id ++ " goals done", ringBadge id, filter.toggleRing id )

                        _ ->
                            ( id ++ ": " ++ titleOf id ++ " [" ++ phaseName (boxPhase id) ++ "]" ++ who id, "", select id )
            in
            div
                [ class ("rk-hc " ++ tierName tier ++ " " ++ phaseName (boxPhase id) ++ on (List.member id filter.rings || sel == Just id))
                , Html.Attributes.style "grid-column" (num (column tier id))
                , Html.Attributes.style "grid-row" (num row ++ " / span " ++ num (taskRows id))
                , Html.Attributes.title tip
                , onClick act
                ]
                [ text label ]

        -- the old dag viewer's Rings/Goals/Tasks strip, stood on end: one row per
        -- task, so each ring and goal lines up with the work under it
        stripe =
            div [ class "rk-hier" ]
                [ summary "Rings" Ring
                , summary "Goals" Goal
                , summary "Tasks" Task
                , div
                    [ class "rk-htrack"
                    , Html.Attributes.style "grid-template-columns" (String.repeat ringCols "26px " ++ "14px 10px")
                    , Html.Attributes.style "grid-template-rows" ("repeat(" ++ num (List.length (ofTier Task)) ++ ", minmax(0, 1fr))")
                    ]
                    (List.map cell cells)
                ]

        strip =
            div [ class "rk-strip" ]
                (List.map (\p -> span [ class ("rk-key " ++ phaseName p ++ on (List.member (phaseName p) filter.phases)), onClick (filter.togglePhase (phaseName p)) ] [ text (phaseName p) ]) [ Done, Verified, Verifying, Active, Ready, Waiting, Deferred, Blocked ]
                    ++ (if filtering then
                            [ span [ class "rk-clear", onClick filter.clear ] [ text "clear ✕" ] ]

                        else
                            []
                       )
                )

        isMini b =
            b.role == Mini

        when cond name =
            if cond then
                name

            else
                ""

        on chosen =
            if chosen then
                " on"

            else
                ""
    in
    if List.isEmpty full.boxes then
        div [ class "empty" ]
            [ div [ class "dtitle" ] [ text "No plan yet" ]
            , div [] [ text "Make epics, add children with parent-child, and label each ring epic `ring`. See the gebed-pm skill, Rings." ]
            ]

    else
        div [ class "rings" ]
            [ stripe
            , div [ class "rk-pane", Html.Attributes.id "rkpane" ]
                [ strip
                , if List.isEmpty l.boxes then
                    div [ class "empty rk-none" ]
                        [ div [ class "dtitle" ] [ text "Nothing matches the filter" ]
                        , span [ class "rk-clear", onClick filter.clear ] [ text "clear ✕" ]
                        ]

                  else
                    Svg.svg [ SA.viewBox ("0 0 " ++ num l.w ++ " " ++ num l.h), SA.width "100%", SA.style ("max-width: " ++ num l.w ++ "px"), SA.class ("rk-svg" ++ when (List.any flows drawnArrows) " flowing" ++ when (filter.hovered /= Nothing) " pathing") ]
                        (arrowHead
                            :: List.concatMap draw (List.filter (not << isMini) l.boxes)
                            ++ List.concatMap link (List.filter (not << flows) drawnArrows)
                            ++ List.concatMap link (List.filter flows drawnArrows)
                            ++ List.concatMap draw (List.filter isMini l.boxes)
                        )
                ]
            , panel select problems (List.filterMap (\b -> Dict.get b.id byId |> Maybe.map (\x -> ( x, b.container ))) full.boxes) ph
            ]


panel : (String -> msg) -> List Problem -> List ( Bead, Bool ) -> (String -> Phase) -> Html msg
panel select problems plan ph =
    let
        lane p name beads =
            if List.isEmpty beads then
                []

            else
                div [ class "rk-lane" ] [ text (name ++ " (" ++ num (List.length beads) ++ ")") ]
                    :: List.map (card p) beads

        card p b =
            div [ class ("rk-q " ++ phaseName p), onClick (select b.id) ]
                ([ div []
                    [ span [ class "id" ] [ text b.id ]
                    , span [ class "dim" ]
                        [ text
                            (if b.assignee == "" then
                                ""

                             else
                                "  @" ++ b.assignee
                            )
                        ]
                    ]
                 , div [] [ text b.title ]
                 ]
                    ++ (if p == Done && b.closeReason /= "" then
                            [ div [ class "rk-reason" ] [ text b.closeReason ] ]

                        else
                            []
                       )
                )

        inPhase p =
            List.filter (\b -> ph b.id == p) (List.map Tuple.first plan)

        containers =
            List.filter Tuple.second plan |> List.map (Tuple.first >> .id)

        completed =
            inPhase Done
                |> List.sortBy (\b -> negate (Maybe.withDefault 0 b.closedMs))
                |> List.take 50

        problem p =
            div [ class "rk-problem", onClick (select (List.head p.beads |> Maybe.withDefault "")) ]
                [ span [ class "rk-kind" ] [ text p.kind ], text (" " ++ p.text) ]
    in
    div [ class "rk-panel" ]
        ((if List.isEmpty problems then
            [ div [ class "rk-lane ok" ] [ text "Audit: clean" ] ]

          else
            div [ class "rk-lane bad" ] [ text ("Audit: " ++ num (List.length problems) ++ " problems") ]
                :: List.map problem problems
         )
            ++ lane Active "Active now" (inPhase Active)
            ++ lane Verifying "Under verification" (inPhase Verifying)
            ++ lane Verified "Verified, to land" (inPhase Verified)
            ++ lane Blocked "Blocked" (inPhase Blocked)
            ++ lane Ready "Ready" (List.filter (\b -> not (List.member b.id containers)) (inPhase Ready))
            ++ lane Done "Completed" completed
        )
