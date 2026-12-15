
import React, { useState, useEffect, useCallback } from "react";
import useThrottleHook from "./hook/useThrottle";

const ThrottlingScrollComponent = () => {

    const [scrollPosition, setScrollPosition] = useState(0);

    const updateScroll = useCallback(() => {
        setScrollPosition(window.scrollY);
    }, []);

    const handleScroll = useThrottleHook(updateScroll, 500);

    useEffect(() => {

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, [handleScroll]);

    return (
        <div style={{ height: "2000px", padding: "20px" }}>
            <h2>Scroll Throttling Example</h2>

            <h3>Scroll Position: {scrollPosition}px</h3>

            <p>Scroll the page to see throttling in action.</p>
        </div>
    );
};

export default ThrottlingScrollComponent;
