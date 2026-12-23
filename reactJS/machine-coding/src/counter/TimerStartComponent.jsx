// Create a timer that starts only when the component is mounted.
import React, { useEffect, useMemo, useState } from 'react'

const TimerStartComponent = () => {
    const [seconds, setSeconds] = useState(0);


    useMemo(()=>{
        fetch("aoi")
    },[20])


    const timer=()=>{
        
        const hours = Math.floor(seconds/ 3600)
        const minutes = Math.floor((seconds/60) % 60)
        const secs = seconds % 60

        return [hours,minutes,secs].map(value => String(value).padStart(2,"0")).join(":")
    }

    useEffect(()=>{
       let timerRef = setInterval(()=>{
        setSeconds((prev)=>prev+1)
       },1000)

       return ()=>{
        clearInterval(timerRef)
       }
    },[])
    return (
        <div>
            Timer : {timer()}
        </div>
    )
}

export default TimerStartComponent