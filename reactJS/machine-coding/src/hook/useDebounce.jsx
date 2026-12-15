import React, { useEffect, useState } from 'react'

const useDebounce = (value, delay = 2000) => {

    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {

        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(timer)
        }

    }, [value, delay])


    // JS, Debounce
    // function setDebounce(fn,delay=2000){
    //     let timer
    //     return function(...args){
    //         clearTimeout(timer)

    //         timer = setTimeout(()=>{
    //             fn.apply(this,args)
    //         },delay)
    //     }
    // }


    return debouncedValue;
}


export default useDebounce;