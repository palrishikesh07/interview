import React, { useEffect, useState } from 'react'

const jsonAPI = import.meta.env.VITE_JSON_API_URL;



export const useFetch = (url) => {
    const [data, setData] = useState()
    const [isLoading, setLoading] = useState(false)
    const [error, setError] = useState(null);
    console.log("jsonAPI",jsonAPI)

    const getAPIData = async (url, signal) => {
        try {
            setLoading(true)
            setError(null);

            const result = await fetch(`${jsonAPI}/${url}`, { signal })
            if (!result.ok) {
                throw new Error(`Http error ${result.status}`)
            }

            const jsonData = await result.json()
            setTimeout(() => {

            }, 1000)

            setData(jsonData)

        } catch (error) {
            setError(error)
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {

        const controller = new AbortController()

        getAPIData(url, controller.signal);

        return () => {
            controller.abort()
        }

    }, [url])


    return { data, isLoading, error }
}

