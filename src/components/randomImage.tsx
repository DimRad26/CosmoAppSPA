import React, {useEffect, useState} from "react";
import {AxiosRequest} from "../Models/request";
import 'react-datepicker/dist/react-datepicker.css';

export function randomImage() {
    const apiClient = new AxiosRequest();
    const [data, setData] = useState(null)
    const [count, setCount] = useState(1)

    useEffect(() => {
        apiClient.getRandom(count).then(response => setData(response))
    }, [count]);

    console.log(data)

    if (data) {
        return <div style={{width:'50%'}}>
            <input value={count} onChange={(e) => setCount(parseInt(e.target.value))}/>
            <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center'}}>{
                data.map((item, index) => {return (
                    <div key={index + 1} style={{width: String(100 / data.length - 1) + '%'}}>
                        <h2>{item.title}</h2>
                        <img style={{width: '70%'}} src={item.url} alt=""/>
                        <p style={{fontSize: '10px'}}>{item.explanation}</p>
                    </div>
                )})
            }</div>
        </div>;
    }
    else {
        return <div style={{width: '100px', height: '100px', backgroundColor: 'blue'}}></div>
    }
}