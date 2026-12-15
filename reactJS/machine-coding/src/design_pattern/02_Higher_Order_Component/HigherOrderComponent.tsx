//A Higher Order Component is a function that takes a component as an argument and returns a new enhanced component.

// Suppose you have an admin dashboard.
// Only authenticated users should access it.
// Instead of writing authentication logic inside every page, we can create an HOC.

import React from 'react'
import WithAuth from './WithAuth'
import WithAuthJS from './WithAuthJS'

const HigherOrderComponent = () => {
  return (
    <>
    <h1>Dashboard Page</h1>

    </>
  )
}

export default WithAuthJS(HigherOrderComponent)