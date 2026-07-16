import React, {useEffect, useState} from "react";
import {AxiosRequest} from "../Models/request";
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {format} from "date-fns";

export function rangeImage() {
    const apiClient = new AxiosRequest();
    const [data, setData] = useState(null)
    const [selectedDate1, setSelectedDate1] = useState("2026-01-01")
    const [selectedDate2, setSelectedDate2] = useState("2026-01-01")
    const [selectedPage, setSelectedPage] = useState(1)

    useEffect(() => {
        apiClient.getRange(format(selectedDate1, 'yyyy-MM-dd'), format(selectedDate2, 'yyyy-MM-dd'), selectedPage).then(response => setData(response))
    }, [selectedDate1 ,selectedDate2, selectedPage]);

    console.log(data)

    if (data) {
        return <div style={{width:'50%'}}>
            <DatePicker
                selected = {selectedDate1}
                onChange={date => setSelectedDate1(date)}
                placeholderText={"Select a date"}/>
            <DatePicker
                selected = {selectedDate2}
                onChange={date => setSelectedDate2(date)}
                placeholderText={"Select a date"}/>
            <input value={selectedPage} onChange={(e) => setSelectedPage(parseInt(e.target.value))}/>
            <div>{
                data.map((item, index) => {return (
                    <div key={index + 1}>
                        <h2>{item.title}</h2>
                        <img style={{width: '70%'}} src={item.url} alt=""/>
                        <p style={{fontSize: '10px'}}>{item.explanation}</p>
                    </div>
                )})
            }</div>
        </div>;
    }
    else {
        return <div style={{width: '100px', height: '100px', backgroundColor: 'red'}}></div>
    }
}