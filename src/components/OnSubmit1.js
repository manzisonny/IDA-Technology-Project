import React from "react"
import React, {useState} from "react"
import Students from "./student/student1";

function OnSubmit1(){
    const [value1, SetValue1] = useState("");
    const [value2, SetValue2] = usestate("");
    const [Result, SetResult] = useState("");
    function handleSubmit(e) {
        e.preventDefault()
        SetResult("my first name:" + value1 <br>"my second name"+ value2)
    }
    function handlechange1(e){
        SetValue1(e.target.value)
        SetResult("")
    }
    function handlechange2(e){
        SetValue2(e.target.value)
        SetResult("")
    }
    return(
        <form onSubmit ={handleSubmit}>
            <label>first name:</label>
            <input type="text" value={value1} oninput={handlechange1} required/>
            <label>second name:</label>
            <input type="text" value={value2} oninput={handlechange2} required/>
            <button type="submit" >submit </button>
            <h3>{Result}</h3>
        </form>
        
    )
}
export default OnSubmit1;