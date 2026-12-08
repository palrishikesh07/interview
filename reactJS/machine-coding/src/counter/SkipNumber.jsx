// Create a counter that increments every second but skips every third number.

import React, { useEffect, useState } from 'react'

const SkipNumber = () => {
    const [count, setCount] = useState(0)


    useEffect(()=>{
        let timerRef = setInterval(()=>{
            setCount((prev)=>{
 
                if((prev + 1) %3 == 0){
                    return prev+2;
                }
                return prev+1
            })
        },1000)
    },[])


  return (
    <div>
        Count : {count}
    </div>
  )
}

export default SkipNumber