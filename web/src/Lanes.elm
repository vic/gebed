module Lanes exposing (Lane, Lanes, decoder, elapsed, etaPercent, view)

{-| Agent runs across all repos: the ones going now and the ones just ended.
-}

import Html exposing (Html, div, span, text)
import Html.Attributes as A exposing (class)
import Html.Events exposing (onClick)
import Json.Decode as D exposing (Decoder)


type alias Lane =
    { repo : String
    , bead : String
    , title : String
    , agent : String
    , model : String
    , effort : String
    , elapsedMs : Int
    , tokens : Int
    , etaMs : Maybe Int
    , state : String
    }


type alias Lanes =
    { live : List Lane
    , recent : List Lane
    }


str : String -> Decoder String
str name =
    D.oneOf [ D.field name D.string, D.succeed "" ]


int : String -> Decoder Int
int name =
    D.oneOf [ D.field name D.int, D.succeed 0 ]


laneDecoder : Decoder Lane
laneDecoder =
    D.map8 Lane
        (str "repo")
        (str "bead")
        (str "title")
        (str "agent")
        (str "model")
        (str "effort")
        (int "elapsedMs")
        (int "tokens")
        |> D.andThen
            (\f ->
                D.map2 (\eta state -> f eta state)
                    (D.oneOf [ D.field "etaMs" (D.nullable D.int), D.succeed Nothing ])
                    (str "state")
            )


decoder : Decoder Lanes
decoder =
    let
        list name =
            D.oneOf [ D.field name (D.oneOf [ D.list laneDecoder, D.null [] ]), D.succeed [] ]
    in
    D.map2 Lanes (list "live") (list "recent")


{-| 125000 ms as 2:05.
-}
elapsed : Int -> String
elapsed ms =
    let
        s =
            ms // 1000
    in
    String.fromInt (s // 60) ++ ":" ++ String.padLeft 2 '0' (String.fromInt (modBy 60 s))


{-| How far along a run is: elapsed over elapsed plus what is left; Nothing without an estimate.
-}
etaPercent : Lane -> Maybe Int
etaPercent l =
    l.etaMs
        |> Maybe.map (\eta -> 100 * l.elapsedMs // max 1 (l.elapsedMs + max 0 eta))


view : (String -> String -> msg) -> Lanes -> Html msg
view goto ls =
    div [ class "lanes" ]
        [ div [ class "dtitle" ] [ text ("Live runs: " ++ String.fromInt (List.length ls.live)) ]
        , table goto "no agent is running" ls.live
        , div [ class "dtitle recent" ] [ text "Recently ended" ]
        , table goto "nothing ended yet" ls.recent
        ]


table : (String -> String -> msg) -> String -> List Lane -> Html msg
table goto none lanes =
    if List.isEmpty lanes then
        div [ class "dim" ] [ text none ]

    else
        div [ class "lanetable" ]
            (div [ class "lanerow lanehead" ]
                [ span [] [], span [] [ text "AGENT" ], span [] [ text "MODEL" ], span [] [ text "BEAD" ], span [] [ text "ELAPSED" ], span [] [ text "TOKENS" ], span [] [ text "ETA" ] ]
                :: List.map (row goto) lanes
            )


row : (String -> String -> msg) -> Lane -> Html msg
row goto l =
    div [ class "lanerow", onClick (goto l.repo l.bead) ]
        [ span [ class ("ldot st-" ++ l.state), A.title l.state ] [ text "●" ]
        , span [] [ text l.agent ]
        , span [ class "dim" ]
            [ text
                (l.model
                    ++ (if String.isEmpty l.effort then
                            ""

                        else
                            "/" ++ l.effort
                       )
                )
            ]
        , span [ class "ltitle" ] [ span [ class "id" ] [ text (l.repo ++ ":" ++ l.bead) ], text (" " ++ l.title) ]
        , span [] [ text (elapsed l.elapsedMs) ]
        , span [] [ text (String.fromInt l.tokens) ]
        , case etaPercent l of
            Just p ->
                span [ class "etabar", A.title (String.fromInt p ++ "%") ] [ span [ class "etafill", A.style "width" (String.fromInt (min 100 p) ++ "%") ] [] ]

            Nothing ->
                span [ class "dim" ] [ text "—" ]
        ]
