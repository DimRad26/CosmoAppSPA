import {Component2} from "./component2";
import {Component3} from "./component3";
import {useContext, useState} from "react";

export function Component1(props) {
    return <div>
        <Component2/>
        <Component3/>
    </div>
}