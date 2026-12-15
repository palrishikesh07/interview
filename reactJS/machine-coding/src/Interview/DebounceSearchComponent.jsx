import React, { useEffect, useState } from 'react'
import useDebounceHook from './hook/useDebounce';

const DebounceSearchComponent = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const debounceSearch = useDebounceHook(searchTerm, 1500)


    useEffect(() => {
        if (debounceSearch) {
            console.log("API Called:", debounceSearch);

        }
    }, [debounceSearch])


    return (
        <div>
            <h2>DebounceSearchComponent</h2>
            <input
                type='text'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
    )
}

export default DebounceSearchComponent