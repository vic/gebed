module Notes exposing (Event, Feed, Verdict, crossed, decoder, feedDecoder, judge, shortTime)

{-| Events the server saw in the repos, and what to do about each one.
-}

import Json.Decode as D exposing (Decoder)
import Settings exposing (Settings)


type alias Event =
    { seq : Int
    , at : String
    , repo : String
    , bead : String
    , title : String
    , kind : String
    , text : String
    , actor : String
    , important : Bool
    }


type alias Feed =
    { seq : Int
    , events : List Event
    }


type alias Verdict =
    { toast : Bool
    , desktop : Bool
    }


str : String -> Decoder String
str name =
    D.oneOf [ D.field name D.string, D.succeed "" ]


decoder : Decoder Event
decoder =
    D.map8 (\seq at repo bead title kind text actor -> { seq = seq, at = at, repo = repo, bead = bead, title = title, kind = kind, text = text, actor = actor, important = False })
        (D.oneOf [ D.field "seq" D.int, D.succeed 0 ])
        (str "at")
        (str "repo")
        (str "bead")
        (str "title")
        (str "kind")
        (str "text")
        (str "actor")
        |> D.andThen (\e -> D.map (\i -> { e | important = i }) (D.oneOf [ D.field "important" D.bool, D.succeed False ]))


feedDecoder : Decoder Feed
feedDecoder =
    D.map2 Feed
        (D.oneOf [ D.field "seq" D.int, D.succeed 0 ])
        (D.oneOf [ D.field "events" (D.oneOf [ D.list decoder, D.null [] ]), D.succeed [] ])


{-| A toast for what others did (the page's own edits are already on screen);
a desktop alert only for an important event of a kind the user switched on.
-}
judge : Settings -> Event -> Verdict
judge s e =
    { toast = s.toasts && e.actor /= "web"
    , desktop = s.desktop && e.important && List.member e.kind s.desktopKinds
    }


{-| The daily token total passed the limit with this sample: the one before was below it.
-}
crossed : Int -> Maybe Int -> Int -> Bool
crossed limit before now =
    case before of
        Just b ->
            limit > 0 && b < limit && now >= limit

        Nothing ->
            False


{-| 2026-12-02T10:11:12Z as "12-02 10:11"; anything shorter stays as it is.
-}
shortTime : String -> String
shortTime t =
    if String.length t >= 16 then
        String.slice 5 10 t ++ " " ++ String.slice 11 16 t

    else
        t
