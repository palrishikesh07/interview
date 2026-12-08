// Create a timer using setTimeout instead of setInterval.

import React, { useEffect, useState } from 'react'

const TimerSetTimeout = () => {

    const [count, setCount] = useState(0);

    useEffect(()=>{
        setTimeout(()=>{
            setCount((prev)=>prev+1);
        },1000)
    },[count])

  return (
    <div>
        Count: {count}
    </div>
  )
}

export default TimerSetTimeout