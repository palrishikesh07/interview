import React, { useEffect, useState,useRef, useCallback } from 'react'

const DropDownSelect = () => {
    const fruits = ["apple", "banana", "grapes", "orange", "custard apple"]
    const [search, setSearch] = useState("");
    const [list, setListed] = useState(fruits);

    const timerRef = useRef(null);



    useEffect(()=>{},[]) // component did mount

    useEffect(()=>{},[search,list]) // component did update

    useEffect(()=>{
        return ()=>{

        }
    },[])  // component will  unmount 






    const debounceFn = useCallback((value) => {

        if (timerRef.current) clearTimeout(timerRef.current);

        timerRef.current = setTimeout(() => {
             console.log("searh 2: ",value)
            const selectdFruit = fruits.filter(fruit => fruit.includes(value));
            setListed(selectdFruit);
        }, 1000)
    }, [])




    const handleSearch = (e) => {
        const inputValue = e.target.value;
        console.log("searh 1: ",inputValue)
        debounceFn(inputValue)

        
    }

    return (
        <div>
            <h1>Drop Down</h1>
            <input
                onChange={handleSearch}
                type='text'
            /><br />


            <ul>
                {list.length ? list.map((fruit) => <li key={fruit}>{fruit}</li>) : <div>Fruits not found </div>}
            </ul>
        </div>
    )
}

export default DropDownSelect
//DropDown
// Input box