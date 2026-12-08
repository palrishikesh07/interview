import React, { useEffect, useRef, useState } from 'react'
import { useTabVisibility } from './hook/useTabVisibility'


const PausesTab = () => {
    const [count, setCount] = useState(0)
    const isTabVisible = useTabVisibility();

    let timerRef = useRef(null);


    useEffect(() => {
        if (timerRef.current != null) return;

        if (!isTabVisible) {
            clearInterval(timerRef.current);
            timerRef.current = null
            return;
        }

        timerRef.current = setInterval(() => {
            setCount((prev) => prev + 1)
        }, 1000);


        return () => {
            clearInterval(timerRef.current);
            timerRef.current = null
        }

    }, [isTabVisible])
    return (
        <div>
            Count : {count}
        </div>
    )
}

export default PausesTab