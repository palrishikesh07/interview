import React from 'react'
import useLocalStorage from './hook/useLocalStorage'


const LocalStorage = () => {

    const [name,setName] = useLocalStorage("user_name","Rishi");
  return (
    <div>
        <h2>Hello {name}</h2>
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter you Name'/>
    </div>
  )
}

export default LocalStorage