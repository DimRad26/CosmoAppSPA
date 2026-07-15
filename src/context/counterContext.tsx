// @ts-ignore
import React, {useState} from "react";

export const CounterContext= React.createContext();

function CounterProvider({ children }) {
    const [count, setCount] = useState(0);
    const value={count, setCount};
    return (
        <CounterContext.Provider value={value}>
            {children}
        </CounterContext.Provider>
    )
}

export default CounterProvider;