module NotesTest exposing (suite)

import Expect
import Json.Decode as D
import Notes exposing (Event)
import Settings
import Test exposing (Test, describe, test)


event : Event
event =
    { seq = 1, at = "2026-12-02T10:11:12Z", repo = "r", bead = "b-1", title = "t", kind = "blocked", text = "x", actor = "claude", important = True }


on : Settings.Settings
on =
    { toasts = True, desktop = True, desktopKinds = [ "blocked" ], tokenLimit = 0, poll = True }


suite : Test
suite =
    describe "Notes"
        [ test "an event from another actor gets a toast and a desktop alert" <|
            \_ -> Notes.judge on event |> Expect.equal { toast = True, desktop = True }
        , test "NEGATIVE: an event from this tab (actor web) gets no toast" <|
            \_ -> (Notes.judge on { event | actor = "web" }).toast |> Expect.equal False
        , test "NEGATIVE: a not important event gets no desktop alert" <|
            \_ -> (Notes.judge on { event | important = False }).desktop |> Expect.equal False
        , test "NEGATIVE: a kind the user switched off gets no desktop alert" <|
            \_ -> (Notes.judge on { event | kind = "plan" }).desktop |> Expect.equal False
        , test "toasts off: no toast" <|
            \_ -> (Notes.judge { on | toasts = False } event).toast |> Expect.equal False
        , test "desktop off: no desktop alert" <|
            \_ -> (Notes.judge { on | desktop = False } event).desktop |> Expect.equal False
        , test "the limit is crossed only from below" <|
            \_ -> Notes.crossed 100 (Just 90) 100 |> Expect.equal True
        , test "NEGATIVE: already above the limit is not a crossing" <|
            \_ -> Notes.crossed 100 (Just 120) 150 |> Expect.equal False
        , test "NEGATIVE: no earlier sample, no crossing; limit 0 is off" <|
            \_ -> [ Notes.crossed 100 Nothing 150, Notes.crossed 0 (Just 0) 5 ] |> Expect.equal [ False, False ]
        , test "the feed decodes, with missing fields tolerated" <|
            \_ ->
                D.decodeString Notes.feedDecoder """{"seq":7,"events":[{"seq":7,"kind":"closed","bead":"b"}]}"""
                    |> Result.map (\f -> ( f.seq, List.map .kind f.events, List.map .important f.events ))
                    |> Expect.equal (Ok ( 7, [ "closed" ], [ False ] ))
        , test "short time" <|
            \_ -> Notes.shortTime "2026-12-02T10:11:12Z" |> Expect.equal "12-02 10:11"
        ]
