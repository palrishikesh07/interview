import React, { useEffect, useState } from 'react'

export const useTabVisibility = () => {
    const [isTabActive, setIsTabActive] = useState(() => document.visibilityState === "visible");


    useEffect(() => {

        const handleVisiblityChange = () => {
            setIsTabActive(document.visibilityState === "visible");
        }


        document.addEventListener("visibilitychange", handleVisiblityChange);

        return () => {
            document.removeEventListener("visibilitychange", handleVisiblityChange);
        }

    }, []);

    console.log("isTabActive: ",isTabActive)

    return isTabActive;

}

