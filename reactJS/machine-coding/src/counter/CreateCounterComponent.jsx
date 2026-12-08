// 1. Create a counter that automatically increments every second without clicking.
import React, { useEffect, useState } from 'react'

const CreateCounterComponent = () => {
    const [count, setCount] = useState(0);


    useEffect(()=>{
       let timerRef =  setInterval(()=>{
            setCount((prev)=>prev+1)
        },1000)

        return (()=>{
            clearInterval(timerRef)
            console.log("timerRef: ",timerRef)
        })
    },[])

    return (
        <div>
            Count: {count}
        </div>
    )
}

export default CreateCounterComponent