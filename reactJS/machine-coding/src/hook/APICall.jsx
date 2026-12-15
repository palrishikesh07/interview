import React from 'react'
import { useFetch } from './useFetch'


const APICall = () => {

    const { data, isLoading, error } = useFetch("posts/3");
    console.log(data)
    console.log(isLoading)

    if (isLoading) return <p>Loading...</p>
    if (error) return <p>Error: {error}</p>;

    return (
        <div>
            {
                data && <>
                    {data.id}: {data.title} <br />
                    {data.body}
                </>
            }
        </div>
    )
}

export default APICall