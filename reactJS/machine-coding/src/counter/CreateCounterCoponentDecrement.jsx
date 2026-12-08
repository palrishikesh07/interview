// Create a counter that decrements every second. Automatically stop when count reaches -10.

import React, { useEffect, useState } from 'react'

const CreateCounterCoponentDecrement = () => {
    const [count, setCount] = useState(0)

    let timerRef

    useEffect(() => {
        timerRef = setInterval(() => {
            setCount((prev) => {
                if (prev <= -10) {
                    return -10;
                }
                return prev - 1;
            });
        }, 1000)


        return () => {
            clearInterval(timerRef)
        }
    }, [])


    return (
        <div>
            Count: {count}
        </div>
    )
}

export default CreateCounterCoponentDecrement