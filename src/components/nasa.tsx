// @ts-ignore
import React, {useEffect, useState} from "react";
// @ts-ignore
import nasaLogo from '../assets/nasa_logo.png'
import {todayImage as Today} from "./todayImage";
import {dateImage as Date} from "./dateImage";
import {randomImage as Random} from "./randomImage";
import {rangeImage as Range} from "./rangeImage";

enum ImageOptions {
    Today = 0,
    Date = 1,
    Range = 2,
    Random = 3,
}

function Template(props) {
    return <div>
        <h2>{props.title}</h2>
        <p>{props.paragraph1}</p>
        <p>{props.paragraph2}</p>
        <img src={props.image} className="base" height={props.size} alt="" />
    </div>
}

function ButtonCounter() {
    const [count, setCount] = useState(parseInt(localStorage.getItem("NASAclicker")));

    useEffect(() => {localStorage.setItem("NASAclicker", String(count))}, [count]);

    return <button type="button"
                   className="counter"
                   onClick={() => {setCount(count + 1)}}>
        NASA clicker: {count}!
    </button>
}

function SelectType() {
    const [selectedOption, setSelectedOption] = useState(ImageOptions.Today);
    const [imageSection, setImageSection] = useState(<div style={{width: '100px', height: '100px', backgroundColor: 'purple'}}></div>);

    const selectionMenu = <div style={{width:'50%'}}>
        <h3>Select then image u want!</h3>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <button className={(selectedOption === 0) ? "counter_selected" : "counter"}
                    onClick={() => {setSelectedOption(ImageOptions.Today)}}>Today</button>
            <button className={(selectedOption === 1) ? "counter_selected" : "counter"}
                    onClick={() => {setSelectedOption(ImageOptions.Date)}}>Date</button>
            <button className={(selectedOption === 2) ? "counter_selected" : "counter"}
                    onClick={() => {setSelectedOption(ImageOptions.Range)}}>Range</button>
            <button className={(selectedOption === 3) ? "counter_selected" : "counter"}
                    onClick={() => {setSelectedOption(ImageOptions.Random)}}>Random</button>
        </div>
    </div>

    useEffect(() => {
        switch (selectedOption) {
            case ImageOptions.Today:
                setImageSection(<Today/>)
                break
            case ImageOptions.Date:
                setImageSection(<Date/>)
                break
            case ImageOptions.Range:
                setImageSection(<Range/>)
                break
            case ImageOptions.Random:
                setImageSection(<Random/>)
                break
        }
    }, [selectedOption]);

    return <div style={{width: '100%',
                        display: 'flex',
                        justifyContent: 'space-evenly',
                        alignItems: 'center'}}>
        {selectionMenu}
        {imageSection}
    </div>
}

export function NASA() {
    return <>
        <Template title="WELCOME TO NASA"
                  paragraph1="Information is important!"
                  paragraph2="But MORE Information is MUCH MORE IMPORTANT!!!"
                  image={nasaLogo}
                  size={90}/>
        <ButtonCounter/>
        <SelectType/>
    </>
}