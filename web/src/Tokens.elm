module Tokens exposing (Tokens, decoder, routing, view)

{-| The tokenomics view: where the tokens of a repo went, read from the server
(GET /tokens, also the gebed\_tokens MCP tool), so agents and the page agree.
-}

import Charts exposing (kpi, panel, thousands)
import Dict
import Html exposing (Html, div, span, table, td, text, th, tr)
import Html.Attributes as A exposing (class, classList)
import Html.Events exposing (onClick)
import Json.Decode as D exposing (Decoder)


type alias Usage =
    { input : Int, output : Int, cacheWrite : Int, cacheRead : Int }


type alias Keyed =
    { key : String, runs : Int, tokens : Int }


type alias Route =
    { model : String, effort : String, runs : Int, tokens : Int, success : Int, failure : Int, pointsDone : Int, tokensPerPoint : Int }


type alias Day =
    { day : String, model : String, tokens : Int }


type alias Spend =
    { id : String, title : String, runs : Int, tokens : Int, attempts : Int, outcome : String }


type alias Tokens =
    { total : Int
    , usage : Usage
    , cacheHitPct : Int
    , byModel : List Keyed
    , byRoute : List Route
    , byDay : List Day
    , byBead : List Spend
    , byEpic : List ( String, Int )
    , waste : ( Int, Int )
    , reported : ( Int, Int )
    }


andMap : Decoder a -> Decoder (a -> b) -> Decoder b
andMap =
    D.map2 (|>)


int : String -> Decoder Int
int name =
    D.oneOf [ D.field name D.int, D.succeed 0 ]


list : String -> Decoder a -> Decoder (List a)
list name d =
    D.oneOf [ D.field name (D.oneOf [ D.list d, D.null [] ]), D.succeed [] ]


decoder : Decoder Tokens
decoder =
    D.succeed Tokens
        |> andMap (int "total")
        |> andMap (D.field "usage" (D.map4 Usage (int "in") (int "out") (int "cacheWrite") (int "cacheRead")))
        |> andMap (int "cacheHitPct")
        |> andMap (list "byModel" (D.map3 Keyed (D.field "key" D.string) (int "runs") (int "tokens")))
        |> andMap
            (list "byModelEffort"
                (D.succeed Route
                    |> andMap (D.field "model" D.string)
                    |> andMap (D.field "effort" D.string)
                    |> andMap (int "runs")
                    |> andMap (int "tokens")
                    |> andMap (int "success")
                    |> andMap (int "failure")
                    |> andMap (int "pointsDone")
                    |> andMap (int "tokensPerPoint")
                )
            )
        |> andMap (list "byDay" (D.map3 Day (D.field "day" D.string) (D.field "model" D.string) (int "tokens")))
        |> andMap
            (list "byBead"
                (D.succeed Spend
                    |> andMap (D.field "id" D.string)
                    |> andMap (D.field "title" D.string)
                    |> andMap (int "runs")
                    |> andMap (int "tokens")
                    |> andMap (int "attempts")
                    |> andMap (D.oneOf [ D.field "outcome" D.string, D.succeed "" ])
                )
            )
        |> andMap (list "byEpic" (D.map2 Tuple.pair (D.field "key" D.string) (int "tokens")))
        |> andMap (D.field "waste" (D.map2 Tuple.pair (int "tokens") (int "beads")))
        |> andMap (D.field "reported" (D.map2 Tuple.pair (int "tokens") (int "costCents")))


k : Int -> String
k n =
    thousands (Just (toFloat n))


pct : Int -> Int -> Int
pct part whole =
    if whole <= 0 then
        0

    else
        100 * part // whole


view : (String -> String) -> (String -> msg) -> Maybe String -> Maybe Tokens -> Html msg
view titleOf select sel mt =
    case mt of
        Nothing ->
            div [ class "empty" ] [ text "loading tokens…" ]

        Just t ->
            if t.total == 0 && Tuple.first t.reported == 0 then
                div [ class "empty" ]
                    [ div [ class "dtitle" ] [ text "No tokens measured yet" ]
                    , div [] [ text "Hand work to a subagent with bead:<repo>/<id> in its description: the gebed hook writes a run: comment with its model, effort and tokens by kind." ]
                    , div [ class "dim" ] [ text "Agents without the hook send tokens in gebed_report." ]
                    ]

            else
                div [ class "metrics tokens" ]
                    [ div [ class "kpis" ] (kpis t)
                    , div [ class "mgrid" ]
                        [ panel "Burn per day, by model" (burn t)
                        , panel "Tokens by kind" (kinds t)
                        , panel "Routing: model × effort" (routes t)
                        , panel "Where tokens went: top beads" (beads select sel t)
                        , panel "By epic" (epics titleOf t)
                        ]
                    ]


kpis : Tokens -> List (Html msg)
kpis t =
    let
        points =
            List.sum (List.map .pointsDone t.byRoute)

        ( wasted, wasteBeads ) =
            t.waste

        ( _, cents ) =
            t.reported
    in
    [ kpi "" "tokens" (k t.total) "every run on a bead, all kinds"
    , kpi
        (if t.cacheHitPct >= 50 then
            "good"

         else
            "warn"
        )
        "cache hit"
        (String.fromInt t.cacheHitPct ++ "%")
        "cache read of all input read"
    , kpi
        (if wasted > 0 then
            "bad"

         else
            "good"
        )
        "waste"
        (String.fromInt (pct wasted t.total) ++ "%")
        (k wasted ++ " tokens on " ++ String.fromInt wasteBeads ++ " failed or retried beads")
    , kpi ""
        "tokens / point"
        (if points > 0 then
            k (t.total // points)

         else
            "—"
        )
        (String.fromInt points ++ " points done")
    , kpi ""
        "reported cost"
        (if cents > 0 then
            "$" ++ String.fromFloat (toFloat cents / 100)

         else
            "—"
        )
        "costCents the agents reported"
    ]


{-| The color class of a model: its place in the byModel order, over eight accents.
-}
tone : List Keyed -> String -> String
tone models m =
    List.indexedMap (\i x -> ( x.key, i )) models
        |> Dict.fromList
        |> Dict.get m
        |> Maybe.withDefault 0
        |> modBy 8
        |> (\i -> "tm" ++ String.fromInt i)


burn : Tokens -> Html msg
burn t =
    let
        days =
            List.foldr (\d acc -> Dict.update d.day (\l -> Just (d :: Maybe.withDefault [] l)) acc) Dict.empty t.byDay
                |> Dict.toList
                |> List.reverse
                |> List.take 14
                |> List.reverse

        top =
            List.map (Tuple.second >> List.map .tokens >> List.sum) days |> List.maximum |> Maybe.withDefault 1 |> max 1

        legend =
            div [ class "tlegend" ] (List.map (\m -> span [ class ("tkey " ++ tone t.byModel m.key) ] [ text m.key ]) t.byModel)
    in
    div []
        [ div [ class "bars small" ]
            (List.map
                (\( day, ds ) ->
                    let
                        sum =
                            List.sum (List.map .tokens ds)
                    in
                    div [ class "barcol", A.title (day ++ ": " ++ k sum) ]
                        [ div [ class "barnum" ] [ text (k sum) ]
                        , div [ class "tstack", A.style "height" (String.fromInt (100 * sum // top) ++ "%") ]
                            (List.map (\d -> div [ class ("tseg " ++ tone t.byModel d.model), A.style "flex-grow" (String.fromInt d.tokens), A.title (d.model ++ ": " ++ k d.tokens) ] []) ds)
                        , div [ class "barlabel" ] [ text (String.dropLeft 5 day) ]
                        ]
                )
                days
            )
        , legend
        ]


kinds : Tokens -> Html msg
kinds t =
    let
        u =
            t.usage

        row name n =
            div [ class "outrow" ]
                [ span [ class "outname" ] [ text name ]
                , div [ class "outtrack" ] [ div [ class "outfill tkind", A.style "width" (String.fromInt (pct n (max 1 t.total)) ++ "%") ] [] ]
                , span [ class "dim" ] [ text (k n) ]
                ]
    in
    div [ class "outcomes" ] [ row "input" u.input, row "output" u.output, row "cache write" u.cacheWrite, row "cache read" u.cacheRead ]


routes : Tokens -> Html msg
routes t =
    table [ class "ttable" ]
        (tr [] (List.map (\h -> th [] [ text h ]) [ "model", "effort", "runs", "tokens", "ok", "failed", "points", "tokens/pt" ])
            :: List.map
                (\r ->
                    tr []
                        [ td [] [ span [ class ("tkey " ++ tone t.byModel r.model) ] [ text r.model ] ]
                        , td [] [ text r.effort ]
                        , td [ class "num" ] [ text (String.fromInt r.runs) ]
                        , td [ class "num" ] [ text (k r.tokens) ]
                        , td [ class "num" ] [ text (String.fromInt r.success) ]
                        , td [ classList [ ( "num", True ), ( "bad", r.failure > 0 ) ] ] [ text (String.fromInt r.failure) ]
                        , td [ class "num" ] [ text (String.fromInt r.pointsDone) ]
                        , td [ class "num" ]
                            [ text
                                (if r.tokensPerPoint > 0 then
                                    k r.tokensPerPoint

                                 else
                                    "—"
                                )
                            ]
                        ]
                )
                t.byRoute
        )


beads : (String -> msg) -> Maybe String -> Tokens -> Html msg
beads select sel t =
    table [ class "ttable" ]
        (tr [] (List.map (\h -> th [] [ text h ]) [ "bead", "runs", "tokens", "tries", "outcome" ])
            :: List.map
                (\b ->
                    tr
                        ([ classList [ ( "trow", True ), ( "current", sel == Just b.id ) ], onClick (select b.id) ]
                            ++ (if sel == Just b.id then
                                    [ A.id "sel" ]

                                else
                                    []
                               )
                        )
                        [ td [] [ span [ class "id" ] [ text b.id ], text (" " ++ String.left 34 b.title) ]
                        , td [ class "num" ] [ text (String.fromInt b.runs) ]
                        , td [ class "num" ] [ text (k b.tokens) ]
                        , td [ classList [ ( "num", True ), ( "bad", b.attempts > 1 ) ] ] [ text (String.fromInt b.attempts) ]
                        , td [ class ("tout " ++ b.outcome) ] [ text b.outcome ]
                        ]
                )
                t.byBead
        )


epics : (String -> String) -> Tokens -> Html msg
epics titleOf t =
    div [ class "outcomes" ]
        (List.map
            (\( e, n ) ->
                div [ class "outrow" ]
                    [ span [ class "outname", A.title e ] [ text (String.left 26 (titleOf e)) ]
                    , div [ class "outtrack" ] [ div [ class "outfill tkind", A.style "width" (String.fromInt (pct n (max 1 t.total)) ++ "%") ] [] ]
                    , span [ class "dim" ] [ text (k n) ]
                    ]
            )
            (List.filter (\( _, n ) -> n > 0) t.byEpic)
        )


{-| The routing table as a panel, for the metrics view: which model and effort
did which work, how often it succeeded, and at what cost per point.
-}
routing : Maybe Tokens -> Html msg
routing mt =
    case mt of
        Just t ->
            if List.isEmpty t.byRoute then
                text ""

            else
                div [ class "metrics tokens" ] [ panel "Routing: model × effort, from agent runs" (routes t) ]

        Nothing ->
            text ""
