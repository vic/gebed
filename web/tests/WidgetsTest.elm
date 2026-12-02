module WidgetsTest exposing (suite)

import Expect
import Json.Decode as D
import Test exposing (Test, describe, test)
import Widgets


{-| An element as the DOM shows it to a decoder: its classes, then its parent.
-}
el : String -> String -> String
el cls parent =
    "{\"classList\":{\"value\":\"" ++ cls ++ "\"},\"parentElement\":" ++ parent ++ "}"


hits : String -> Bool
hits json =
    case D.decodeString Widgets.insideSel json of
        Ok () ->
            True

        Err _ ->
            False


suite : Test
suite =
    describe "double click opens the selected card"
        [ test "on the card" <| \_ -> Expect.equal True (hits (el "card current" "null"))
        , test "on a span inside the card" <| \_ -> Expect.equal True (hits (el "id" (el "card current" (el "main" "null"))))
        , test "on an SVG box of the rings view" <| \_ -> Expect.equal True (hits (el "rk-box card active current" (el "" "null")))
        , test "on empty space" <| \_ -> Expect.equal False (hits (el "col" (el "main" (el "" "null"))))
        , test "a class that only contains the word" <| \_ -> Expect.equal False (hits (el "currently" "null"))
        ]
