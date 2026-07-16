import React, {useEffect, useState} from "react";
import {AxiosRequest} from "../Models/request";
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {format} from "date-fns";

export function dateImage() {
    const apiClient = new AxiosRequest();
    const [data, setData] = useState(null)
    const [selectedDate, setSelectedDate] = useState("2026-01-01")

    useEffect(() => {
        apiClient.getDate(format(selectedDate, 'yyyy-MM-dd')).then(response => setData(response))
    }, [selectedDate]);

    console.log(data)

    if (data) {
        return <div style={{width:'50%'}}>
            <DatePicker
            selected = {selectedDate}
            onChange={date => setSelectedDate(date)}
            placeholderText={"Select a date"}/>
            <h2>{data.title}</h2>
            <img style={{width: '70%'}} src={data.url} alt=""/>
            <p style={{fontSize: '10px'}}>{data.explanation}</p>
        </div>;
    }
    else {
        return <div style={{width: '100px', height: '100px', backgroundColor: 'white'}}></div>
    }
}