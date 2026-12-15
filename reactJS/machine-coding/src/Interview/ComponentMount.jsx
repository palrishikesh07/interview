import React, { useEffect, useState } from 'react'

const ComponentMount = () => {

    const [count, setCount] = useState(0);

    useEffect(() => {

        let timer  = setInterval(()=>{
            setCount((prev)=>prev+1);
        },1000)

        return ()=>{
            clearInterval(timer)
        }

    }, [])

    return (
        <div>Count: {count}</div>
    )
}

export default ComponentMount


