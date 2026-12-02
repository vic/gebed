module Layout exposing (Gating, Node, columns, empty, gatingDecoder, nodes)

{-| The unblock view's data. The server computes it (GET /unblock, also the
gebed\_unblock MCP tool), so agents and the page read the same answer.
-}

import Dict
import Json.Decode as D exposing (Decoder)
import Types exposing (Bead)


type alias Gate =
    { id : String, step : Int, frees : Int }


{-| Open beads in a chain of needs, by step and most freeing first; needs as
(bead, the bead it needs); one critical chain, first bead first.
-}
type alias Gating =
    { open : Int
    , gates : List Gate
    , needs : List ( String, String )
    , critical : List String
    }


empty : Gating
empty =
    { open = 0, gates = [], needs = [], critical = [] }


gatingDecoder : Decoder Gating
gatingDecoder =
    D.map4 Gating
        (D.field "open" D.int)
        (D.field "gates" (D.list (D.map3 Gate (D.field "id" D.string) (D.field "step" D.int) (D.field "frees" D.int))))
        (D.field "needs" (D.list (D.map2 Tuple.pair (D.index 0 D.string) (D.index 1 D.string))))
        (D.field "critical" (D.list D.string))


type alias Node =
    { bead : Bead, layer : Int, row : Int, frees : Int }


{-| The gates with their beads, a column per step, rows in the server's order.
A gate whose bead is not loaded is skipped.
-}
nodes : List Bead -> Gating -> List Node
nodes beads g =
    let
        byId =
            Dict.fromList (List.map (\b -> ( b.id, b )) beads)
    in
    g.gates
        |> List.filterMap (\x -> Dict.get x.id byId |> Maybe.map (\b -> { bead = b, layer = x.step, row = 0, frees = x.frees }))
        |> columns
        |> List.concatMap (List.indexedMap (\i n -> { n | row = i }))


columns : List Node -> List (List Node)
columns ns =
    List.foldr (\n d -> Dict.update n.layer (\l -> Just (n :: Maybe.withDefault [] l)) d) Dict.empty ns |> Dict.values
