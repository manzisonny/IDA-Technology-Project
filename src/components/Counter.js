import  React, { useState } from "react";
import state1 from "./state1";

function Counter() {
    const [count,setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };
    const decrement = () => {
        setCount(count - 1);
    }
    return (
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={increment}>increment</button>
            <button onClick={decrement}>decrement</button>
        </div>
    );
}

export default Counter;

