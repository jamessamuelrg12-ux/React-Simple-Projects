import React, { useState } from 'react'

const CounterApp = () => {
    const [count, setCount] = useState(0)

    const IncreaseNum = () =>{
        setCount(count + 1)
    }
    const DecreaseNum = () => {
        setCount(count - 1)
    }
  return (
    <>
    <h1>Counter App</h1>
    <h3>count : {count}</h3>
    <button onClick={IncreaseNum}>Incerase</button>
    <button onClick={DecreaseNum}>Decrese</button>
    <button onClick={() =>{setCount(0)}}>Reset</button>
    </>
  )
}

export default CounterApp