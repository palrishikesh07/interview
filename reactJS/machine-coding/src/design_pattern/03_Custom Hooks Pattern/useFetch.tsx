import React, { useEffect, useState } from 'react'

function useFetch<T>(url:string){
    const [data,setData ] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError]  = useState<string | null>(null);
    console.log(url)

    useEffect(()=>{
        const controller  = new AbortController();
        
        async function fetchData() {

            try{
                setLoading(true)
                setError(null)

                const response  = await fetch(url,{signal:controller.signal})

                if(!response.ok){
                    throw new Error("API Failed")
                }

                const result = await response.json()
                setData(result)
            }
            catch(err){
                if(!controller.signal.aborted){
                    setError((err as Error).message);
                }
            }
            finally{
                if(!controller.signal.aborted){
                    setLoading(false)
                }
            }
        }

        fetchData()
        
        return ()=>controller.abort()
    },[url])
  
    return {data,loading, error}
}

export default useFetch