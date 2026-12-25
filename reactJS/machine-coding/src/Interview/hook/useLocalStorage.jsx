import React, { useEffect, useState } from 'react'

function useLocalStorage(key, initalValue) {
    
    // 1. Lazy initialization: runs only once on mount
    const [value, setValue] = useState(() => {
        const storeValue = window.localStorage.getItem(key);

        return storeValue ? JSON.parse(storeValue) : initalValue;
    })

    // 2. Sync state changes to localStorage

    useEffect(() => {
        window.localStorage.setItem(key, JSON.stringify(value));
    }, [key, value])

    // 3. Return the same API as useState

    return [value, setValue];

}

export default useLocalStorage;
