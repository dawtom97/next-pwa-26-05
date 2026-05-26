"use client"

import { useState } from 'react'

const Counter = () => {
    const [counter, setCounter] = useState(0)
    return (
        <div>
            <button onClick={() => setCounter(prev=>prev+1)}>Testowy</button>
            <h2>{counter}</h2>
        </div>
    )
}

export default Counter