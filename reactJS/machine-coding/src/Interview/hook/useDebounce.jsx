import React, { useEffect, useState } from 'react'

function useDebounceHook(value, delay = 1000) {
    const [debounceValue, setDebounceValue] = useState(value)


    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounceValue(value);
        }, delay);


        return () => {
            clearTimeout(timer)
        }

    }, [value, delay])


    return debounceValue;
}

export default useDebounceHook