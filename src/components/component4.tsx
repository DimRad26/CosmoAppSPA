import {useContext} from "react";
import {CounterContext} from "../context/counterContext";

export function Component4(props) {
    const {count,setCount} = useContext(CounterContext);
    return <div>{count}</div>
}