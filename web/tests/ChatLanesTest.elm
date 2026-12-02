module ChatLanesTest exposing (suite)

import Chat
import Expect
import Json.Decode as D
import Lanes
import Test exposing (Test, describe, test)


suite : Test
suite =
    describe "Chat and Lanes"
        [ readableSuite
        , test "mentions are cut out of the text" <|
            \_ ->
                Chat.segments "hi @bob and\n@amy" |> List.filter Tuple.first |> List.map Tuple.second |> Expect.equal [ "@bob ", "@amy " ]
        , test "NEGATIVE: a lone @ is no mention" <|
            \_ -> Chat.segments "a @ b" |> List.filter Tuple.first |> Expect.equal []
        , test "an author keeps one color" <|
            \_ -> Chat.authorClass "claude" |> Expect.equal (Chat.authorClass "claude")
        , test "elapsed as m:ss" <|
            \_ -> Lanes.elapsed 125000 |> Expect.equal "2:05"
        , test "lanes decode with missing fields and a null eta" <|
            \_ ->
                D.decodeString Lanes.decoder """{"live":[{"repo":"r","bead":"b","state":"running","elapsedMs":3000,"etaMs":null}],"recent":null}"""
                    |> Result.map (\l -> ( List.length l.live, List.length l.recent, List.map Lanes.etaPercent l.live ))
                    |> Expect.equal (Ok ( 1, 0, [ Nothing ] ))
        , test "the eta bar is elapsed over elapsed plus eta" <|
            \_ ->
                D.decodeString Lanes.decoder """{"live":[{"elapsedMs":3000,"etaMs":1000}]}"""
                    |> Result.map (\l -> List.map Lanes.etaPercent l.live)
                    |> Expect.equal (Ok [ Just 75 ])
        ]


readableSuite : Test
readableSuite =
    let
        m t =
            { bead = "b", title = "", id = "1", author = "a", created = "", text = t, mentions = [] }
    in
    test "chat leaves out run comments and shows a report as its outcome and findings" <|
        \_ ->
            Chat.readable [ m "run: {\"model\":\"x\"}\nclaude · x", m "report: {\"agent\":\"a\",\"outcome\":\"failure\"}\nflaky test", m "hi @b" ]
                |> List.map .text
                |> Expect.equal [ "report: failure\nflaky test", "hi @b" ]
