import React from "react";
import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const Increment = () => {
    setCount(prevCount => prevCount + 1);
  };

  const Decrement = () => {
    setCount(prevCount => prevCount - 1);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      {

      }
      <h1>Counter: {count}</h1>

      {
        
      }
      <button onClick={handleIncrement} style={{ marginRight: '10px', padding: '10px 20px', fontSize: '16px' }}>
        Increment
      </button>
      <button onClick={handleDecrement} style={{ padding: '10px 20px', fontSize: '16px' }}>
        Decrement
      </button>
    </div>
  );
};

export default Counter;
