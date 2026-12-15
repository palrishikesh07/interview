import React, { useState } from 'react'
import useThrottle from './useThrottle';

const ThrottleComponent = () => {

    const [position, setPosition] = useState({
        x: 0,
        y: 0
    });

    const throttledPosition = useThrottle(position, 2000);

    const handleMouseMove = (event) => {
        setPosition({
            x: event.clientX,
            y: event.clientY
        })

    }
    return (
        <div>
            <h2>Mouse Throttle Example</h2>

            <div
                onMouseMove={handleMouseMove}
                style={{
                    width: '100%',
                    height: '300px',
                    border: '2px solid black',
                    background: '#f5f5f5'
                }}
            >
                Move your mouse inside this box
            </div>
            <h3>Actual Mouse Position</h3>
            <p>X: {position.x}, Y: {position.y}</p>

            <h3>Throttled Mouse Position</h3>
            <p>
                X: {throttledPosition.x},
                Y: {throttledPosition.y}
            </p>

        </div>
    )
}

export default ThrottleComponent