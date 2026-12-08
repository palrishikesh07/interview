//Create a counter with Start, Stop, and Reset buttons.

import React, { useEffect, useRef, useState } from 'react'

const CounterStartStopReset = () => {
    const [count, setCount] = useState(0);

    const timeRef = useRef(null)


    const handleStart = () => {
        // Prevent multiple intervals
        if (timeRef.current !== null) return

        timeRef.current = setInterval(() => {
            setCount((prev) =>{
                if(prev == 10){
                    return prev;
                }
                return  prev + 1
            })
        }, 1000)
    }

    const handleStop = () => {
        clearInterval(timeRef.current);
        timeRef.current = null
    }
    const handleReset = () => {

        handleStop()
        setCount(0)
    }


    // Cleanup when component unmounts
    useEffect(() => {
        return () => {
            clearInterval(timeRef.current)
        }
    }, [])


    return (
        <div>
            <p> Count: {count}</p>
            <button onClick={handleStart}>Start</button><br />
            <button onClick={handleStop}>Stop</button><br />
            <button onClick={handleReset}>Reset</button><br />

        </div>
    )
}

export default CounterStartStopReset