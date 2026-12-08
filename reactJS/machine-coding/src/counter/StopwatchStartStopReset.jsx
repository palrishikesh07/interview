// Create a stopwatch with Start, Pause, and Reset.

import React, { useEffect, useRef, useState } from 'react'

const StopwatchStartStopReset = () => {
    const [seconds, setSeconds] = useState(0);
    let timerRef = useRef(null);



    const handleStart=()=>{
         // Prevent multiple intervals
         if(timerRef.current != null) return;

        timerRef.current = setInterval(()=>{
            setSeconds((prev)=>prev+1)
        },1000)

    }

    const handleStop=()=>{
        clearInterval(timerRef.current)
        timerRef.current = null
    }

    const handleReset= ()=>{
        handleStop()
        setSeconds(0);

    }

    useEffect(()=>{
        return ()=>{
            clearInterval(timerRef.current)
        }
    },[])

    // Convert seconds into HH:MM:SS

    const formatTime = ()=>{

        const hours = Math.floor(seconds/3600)
        const minutes = Math.floor((seconds / 60) % 60);
        const secs = seconds % 60;

        return [hours, minutes, secs].map(value => String(value).padStart(2,"0")).join(":");
    }

    return (
        <div>
            <p>{formatTime()}</p>
            <button onClick={handleStart}>Start</button><br/>
            <button onClick={handleStop}>Stop</button><br/>
            <button onClick={handleReset}>Reset</button><br/>
        </div>
    )
}

export default StopwatchStartStopReset