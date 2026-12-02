module TokensTest exposing (suite)

import Expect
import Json.Decode as D
import Test exposing (Test, describe, test)
import Tokens


{-| The JSON of internal/tokens' fixture test, as the server sends it.
-}
json : String
json =
    """{"total":720,"usage":{"in":130,"out":50,"cacheWrite":200,"cacheRead":300},"cacheHitPct":69,"byModel":[{"key":"opus","runs":1,"tokens":650},{"key":"sonnet","runs":2,"tokens":30}],"byEffort":[],"byModelEffort":[{"model":"opus","effort":"high","runs":1,"tokens":650,"success":1,"failure":0,"pointsDone":3,"tokensPerPoint":216}],"byDay":[{"day":"2026-12-01","model":"opus","tokens":650}],"byBead":[{"id":"a","title":"A","runs":1,"tokens":650,"attempts":1,"outcome":"success"}],"byEpic":[{"key":"e1","tokens":680}],"waste":{"tokens":60,"beads":2},"reported":{"tokens":17,"costCents":8}}"""


suite : Test
suite =
    describe "Tokens"
        [ test "decodes what the server sends" <|
            \_ ->
                case D.decodeString Tokens.decoder json of
                    Ok t ->
                        ( ( t.total, t.cacheHitPct, ( t.usage.cacheWrite, t.usage.cacheRead ) )
                        , ( List.map .tokensPerPoint t.byRoute, t.waste, t.reported )
                        , ( List.map .outcome t.byBead, t.byEpic )
                        )
                            |> Expect.equal
                                ( ( 720, 69, ( 200, 300 ) )
                                , ( [ 216 ], ( 60, 2 ), ( 17, 8 ) )
                                , ( [ "success" ], [ ( "e1", 680 ) ] )
                                )

                    Err e ->
                        Expect.fail (D.errorToString e)
        ]
