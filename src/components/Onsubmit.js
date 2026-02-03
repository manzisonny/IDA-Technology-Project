import React, { useState }from "react";
function App() {
    const [value,setvalue]=useState("");
    const [result,setresult]=useState("");
    function handleSubmit(e){
        e.preventDefault();
        setresult(
            "Form has been submitted with input: " +
            value
        );
    }
    function handleCharge(e){
        setvalue(e.target.value);
        setresult("");
    }
    return
        <div style={{ textAlign:"center", margin:"auto"}}>
            <h1 style={{color:"Green"}}>
                Geeksforgeeks
            </h1>
            <h3>
                Example for React onSubmit Event handleCharge
            </h3>
            <form onSubmit = {handleSubmit}
            input
        
            value={value}
            onInput={handlechange}
            required
            />
            <button type ="submit">submit</button>
            
            <h4>{result}</h4>
                
            </div>
            
};
export default App;
