import React, { useState } from 'react'
import useDebounce from './useDebounce';

const DebounceComponent = () => {
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 1000);

    return (
        <div>
            <h2>Form</h2>
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <p>Actual Value: {search}</p>
            <p>Debounced Value: {debouncedSearch}</p>

        </div>
    )
}

export default DebounceComponent