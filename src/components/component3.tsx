import {Component4} from "./component4";
import {useContext} from "react";
import {CounterContext} from "../context/counterContext";

export function Component3(props) {
    return <div>
        <Component4/>
        Clicks in total!
    </div>
}