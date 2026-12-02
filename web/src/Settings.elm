module Settings exposing (Row(..), Settings, decode, default, encode, isOn, label, rows, toggle)

{-| What the user chose for notifications, kept in the browser's localStorage.
-}

import Json.Decode as D
import Json.Encode as E


type alias Settings =
    { toasts : Bool
    , desktop : Bool
    , desktopKinds : List String
    , tokenLimit : Int
    , poll : Bool
    }


{-| One line of the settings popup.
-}
type Row
    = Toasts
    | Desktop
    | Kind String
    | Poll
    | Limit


default : Settings
default =
    { toasts = True
    , desktop = False
    , desktopKinds = [ "ring-done", "blocked", "plan", "report" ]
    , tokenLimit = 0
    , poll = True
    }


{-| The kinds the server marks important, so the only ones worth a desktop alert.
-}
rows : List Row
rows =
    [ Toasts, Desktop, Kind "ring-done", Kind "blocked", Kind "plan", Kind "report", Poll, Limit ]


label : Row -> String
label row =
    case row of
        Toasts ->
            "toasts in the page"

        Desktop ->
            "desktop notifications"

        Kind k ->
            "  desktop alert for " ++ k

        Poll ->
            "poll the server for events"

        Limit ->
            "token limit per day (0 = off)"


isOn : Settings -> Row -> Bool
isOn s row =
    case row of
        Toasts ->
            s.toasts

        Desktop ->
            s.desktop

        Kind k ->
            List.member k s.desktopKinds

        Poll ->
            s.poll

        Limit ->
            s.tokenLimit > 0


{-| Flip a row; the token limit is a number, not a switch.
-}
toggle : Row -> Settings -> Settings
toggle row s =
    case row of
        Toasts ->
            { s | toasts = not s.toasts }

        Desktop ->
            { s | desktop = not s.desktop }

        Kind k ->
            if List.member k s.desktopKinds then
                { s | desktopKinds = List.filter ((/=) k) s.desktopKinds }

            else
                { s | desktopKinds = s.desktopKinds ++ [ k ] }

        Poll ->
            { s | poll = not s.poll }

        Limit ->
            s


encode : Settings -> E.Value
encode s =
    E.object
        [ ( "toasts", E.bool s.toasts )
        , ( "desktop", E.bool s.desktop )
        , ( "desktopKinds", E.list E.string s.desktopKinds )
        , ( "tokenLimit", E.int s.tokenLimit )
        , ( "poll", E.bool s.poll )
        ]


{-| Saved JSON to settings. Anything unreadable gives the defaults, field by field.
-}
decode : String -> Settings
decode raw =
    let
        field name d fallback =
            D.oneOf [ D.field name d, D.succeed fallback ]
    in
    D.map5 Settings
        (field "toasts" D.bool default.toasts)
        (field "desktop" D.bool default.desktop)
        (field "desktopKinds" (D.list D.string) default.desktopKinds)
        (field "tokenLimit" (D.map (max 0) D.int) default.tokenLimit)
        (field "poll" D.bool default.poll)
        |> (\d -> D.decodeString d raw)
        |> Result.withDefault default
