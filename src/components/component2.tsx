import {useContext} from "react";
import {CounterContext} from "../context/counterContext";

export function Component2(props) {
    const {count,setCount} = useContext(CounterContext);
    return <button type="button"
                   className="counter"
                   onClick={() => {setCount(count+1)}}>
        CLICK ME
    </button>
}