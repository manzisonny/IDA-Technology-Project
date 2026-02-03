import { data } from "@remix-run/router/dist/utils";
import React from "react";
import React, { useEffect, useState } from 'react'

function Api() {
    const [data,setData]=useState([])
    useEffect(() =>{
        fetch('https:')
        .then(response => response.json())
        .then(json=>{
            console.log(json);
            setData(json)
        })
        .catch(err => console.log(err))
        },[]) 
       }
       return(
        <h1>This is an error</h1>
       );
       export default Api;
       
