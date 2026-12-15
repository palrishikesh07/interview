// Definition:

// Provider Pattern allows us to share data across multiple components without passing props manually at every level.
// Real-life scenario: E-commerce application
// Imagine you have:
// - Header
// - Product List
// - Cart
// - Checkout
// All components need access to cart information.

// Instead of passing cart data through multiple component levels, use Context Provider.


import React from 'react'

const ProviderPattern = () => {
  return (
    <div>ProviderPattern</div>
  )
}

export default ProviderPattern