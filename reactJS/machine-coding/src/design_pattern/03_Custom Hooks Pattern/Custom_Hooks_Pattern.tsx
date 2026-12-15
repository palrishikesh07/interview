// Custom Hooks allow us to reuse stateful logic between multiple functional components.
// Real-life scenario: API fetching
// Suppose your application has:
// - User List
// - Product List
// - Order List
// All three components need API fetching, loading and error handling.
// Instead of duplicating logic, create a custom hook.

import React from 'react'
import useFetch from './useFetch';

interface User{
  id:number;
  name:string;
}
const Custom_Hooks_Pattern = () => {
  const { data, loading, error } = useFetch<User[]>("https://jsonplaceholder.typicode.com/users");

  if(loading) return <p>Loading..</p>
  if(error) return <p>{error}</p>

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {
          data?.map(user=>(
            <li key={user.id}>{user.name}</li>
          ))
        }
      </ul>
    </div>
  )
}

export default Custom_Hooks_Pattern