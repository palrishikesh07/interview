import React, { useState } from 'react'

const Ouput1 = () => {
    const [count, setCount] = useState(0);

    const handleClick = () => {
        setCount(count + 1);
        setCount(count + 1);

        setTimeout(() => {
            setCount(count + 1);
            console.log("Timeout:", count);
        }, 1000);

        console.log("Click:", count);
    };

    console.log("Render:", count);

    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={handleClick}>Click</button>
        </div>
    );
}

export default Ouput1