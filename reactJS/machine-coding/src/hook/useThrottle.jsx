import React, { useEffect, useRef, useState } from 'react'

const useThrottle = (value, delay = 2000) => {
    const [throttledValue, setThrottledValue] = useState("");
    const lastExecution = useRef(0);

    useEffect(() => {


        const now = Date.now();

        const remainingTime = delay - (now - lastExecution.current);

        if (remainingTime <= 0) {
            setThrottledValue(value);
            lastExecution.current = now;
        }
        else {
            const timer = setTimeout(() => {
                setThrottledValue(value)
                lastExecution.current = Date.now()
            }, delay);

            return () => {
                clearTimeout(timer)
            }
        }



    }, [value, delay])

    return throttledValue

    // JS
    //   function throttleFn(fn,delay=1000){
    //     let lastExecution = 0

    //     return function(...args){
    //         const now = Date.now()

    //         if(now - lastExecution >= delay){

    //             lastExecution = now;
    //             return fn.apply(this,args)
    //         }
    //     }
    //   }
}

export default useThrottle