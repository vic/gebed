module SettingsTest exposing (suite)

import Expect
import Json.Encode as E
import Settings exposing (Row(..))
import Test exposing (Test, describe, test)


suite : Test
suite =
    describe "Settings"
        [ test "what is encoded decodes to the same settings" <|
            \_ ->
                let
                    s =
                        { toasts = False, desktop = True, desktopKinds = [ "plan" ], tokenLimit = 5000, poll = False }
                in
                Settings.decode (E.encode 0 (Settings.encode s)) |> Expect.equal s
        , test "garbage gives the defaults" <|
            \_ ->
                Settings.decode "not json {" |> Expect.equal Settings.default
        , test "a missing or wrong field takes its default, the others stay" <|
            \_ ->
                Settings.decode """{"toasts":false,"tokenLimit":"x"}"""
                    |> Expect.equal { toasts = False, desktop = False, desktopKinds = Settings.default.desktopKinds, tokenLimit = 0, poll = True }
        , test "a negative limit is off" <|
            \_ ->
                (Settings.decode """{"tokenLimit":-7}""").tokenLimit |> Expect.equal 0
        , test "the default desktop kinds" <|
            \_ ->
                Settings.default.desktopKinds |> Expect.equal [ "ring-done", "blocked", "plan", "report" ]
        , test "toggling a kind twice restores the settings" <|
            \_ ->
                (Settings.default |> Settings.toggle (Kind "plan") |> Settings.toggle (Kind "plan")).desktopKinds |> List.sort |> Expect.equal (List.sort Settings.default.desktopKinds)
        , test "toggling a kind off removes it" <|
            \_ ->
                (Settings.toggle (Kind "plan") Settings.default).desktopKinds |> Expect.equal [ "ring-done", "blocked", "report" ]
        , test "the limit row is not a switch" <|
            \_ ->
                Settings.toggle Limit Settings.default |> Expect.equal Settings.default
        ]
