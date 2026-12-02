module LayoutTest exposing (suite)

import Expect
import Json.Decode as D
import Layout
import Test exposing (Test, describe, test)
import Types exposing (Bead, Status(..))


bead : String -> Int -> Maybe Int -> Bead
bead id created closed =
    { id = id
    , title = id
    , description = ""
    , status = Open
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
    , createdMs = created
    , updatedMs = created + 10
    , closedMs = closed
    , closeReason = ""
    , run = Nothing
    , runs = []
    }


suite : Test
suite =
    describe "Layout"
        [ test "the server's gating decodes and joins its beads, a column per step" <|
            \_ ->
                let
                    json =
                        """{"open":6,"gates":[{"id":"a","step":0,"frees":3},{"id":"gone","step":0,"frees":1},{"id":"b","step":1,"frees":1},{"id":"d","step":1,"frees":0},{"id":"c","step":2,"frees":0}],"needs":[["b","a"],["c","b"],["d","a"]],"critical":["a","b","c"]}"""
                in
                case D.decodeString Layout.gatingDecoder json of
                    Ok g ->
                        ( Layout.nodes (List.map (\i -> bead i 0 Nothing) [ "a", "b", "c", "d" ]) g |> List.map (\n -> ( n.bead.id, n.layer, n.row ))
                        , ( g.needs, g.critical )
                        )
                            |> Expect.equal
                                ( [ ( "a", 0, 0 ), ( "b", 1, 0 ), ( "d", 1, 1 ), ( "c", 2, 0 ) ]
                                , ( [ ( "b", "a" ), ( "c", "b" ), ( "d", "a" ) ], [ "a", "b", "c" ] )
                                )

                    Err e ->
                        Expect.fail (D.errorToString e)
        ]
