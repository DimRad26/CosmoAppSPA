import React, {useEffect, useState} from "react";
import {AxiosRequest} from "../Models/request";

export function todayImage() {
    const apiClient = new AxiosRequest();
    const [data, setData] = useState(null)

    useEffect(() => {
        apiClient.getToday().then(response => setData(response))
    }, []);

    console.log(data)

    if (data) {
        return <div style={{width:'50%'}}>
            <h2>{data.title}</h2>
            <img style={{width: '70%'}} src={data.url} alt=""/>
            <p style={{fontSize: '10px'}}>{data.explanation}</p>
        </div>;
    }
    else {
        return <div style={{width: '100px', height: '100px', backgroundColor: 'black', color: 'white'}}></div>
    }
}