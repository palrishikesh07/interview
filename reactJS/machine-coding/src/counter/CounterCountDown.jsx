//Create a countdown timer from 60 to 0.

import React, { useEffect, useState } from 'react'

const CounterCountDown = () => {

    const [count, setCount] = useState(60)

    useEffect(() => {
        let timerRef = setInterval(() => {
            setCount((prev) => {
                if (prev == 0) {
                    return prev
                }
                return prev - 1
            })
        }, 1000);

        return () => {
            clearInterval(timerRef)
        }
    }, [])

    return (
        <div>
            {count}
        </div>
    )
}

export default CounterCountDown