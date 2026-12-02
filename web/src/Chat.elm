module Chat exposing (Message, authorClass, decoder, readable, segments, view)

{-| The discussions of every bead in one stream: who said what, newest first.
-}

import Html exposing (Html, div, span, text)
import Html.Attributes exposing (class)
import Html.Events exposing (onClick)
import Json.Decode as D exposing (Decoder)
import Notes
import Set


type alias Message =
    { bead : String
    , title : String
    , id : String
    , author : String
    , created : String
    , text : String
    , mentions : List String
    }


str : String -> Decoder String
str name =
    D.oneOf [ D.field name D.string, D.succeed "" ]


decoder : Decoder Message
decoder =
    D.map7 Message
        (str "bead")
        (str "title")
        (D.oneOf [ D.field "id" D.string, D.field "id" (D.map String.fromInt D.int), D.succeed "" ])
        (str "author")
        (str "created")
        (str "text")
        (D.oneOf [ D.field "mentions" (D.oneOf [ D.list D.string, D.null [] ]), D.succeed [] ])


{-| One of eight colors (the accents base08 to base0F) for a name; the same name always gets the same one.
-}
authorClass : String -> String
authorClass name =
    "ac" ++ String.fromInt (modBy 8 (String.foldl (\c h -> modBy 1000003 (h * 31 + Char.toCode c)) 7 name))


{-| The text cut into words, each flagged when it is an @mention.
-}
segments : String -> List ( Bool, String )
segments s =
    String.lines s
        |> List.concatMap
            (\line ->
                List.map (\w -> ( String.startsWith "@" w && String.length w > 1, w ++ " " )) (String.split " " line)
                    ++ [ ( False, "\n" ) ]
            )


{-| What people read: a run: comment is left out (LANES shows runs), and a
report: comment shows its findings instead of its JSON line.
-}
readable : List Message -> List Message
readable =
    List.filterMap
        (\m ->
            if String.startsWith "run: " m.text then
                Nothing

            else if String.startsWith "report: " m.text then
                let
                    outcome =
                        m.text |> String.split "\"outcome\":\"" |> List.drop 1 |> List.head |> Maybe.map (String.split "\"" >> List.head >> Maybe.withDefault "") |> Maybe.withDefault ""

                    findings =
                        m.text |> String.lines |> List.drop 1 |> String.join "\n" |> String.trim
                in
                Just { m | text = String.trim ("report: " ++ outcome ++ "\n" ++ findings) }

            else
                Just m
        )


view : (String -> msg) -> List Message -> Html msg
view goto all =
    let
        ms =
            readable all
    in
    div [ class "chat" ]
        (div [ class "chatsum dim" ]
            [ text (String.fromInt (List.length ms) ++ " messages from " ++ String.fromInt (Set.size (Set.fromList (List.map .author ms))) ++ " authors") ]
            :: List.map (row goto) ms
        )


row : (String -> msg) -> Message -> Html msg
row goto m =
    div [ class "chatmsg" ]
        [ div [ class "chathead", onClick (goto m.bead) ]
            [ span [ class ("author " ++ authorClass m.author) ] [ text m.author ]
            , span [ class "dim" ] [ text ("  " ++ Notes.shortTime m.created ++ "  ") ]
            , span [ class "id" ] [ text m.bead ]
            , text (" " ++ m.title)
            ]
        , div [ class "ctext chattext" ]
            (List.map
                (\( mention, w ) ->
                    if mention then
                        span [ class "mention" ] [ text w ]

                    else
                        text w
                )
                (segments m.text)
            )
        ]
