//Component Composition means creating complex UI by combining smaller, reusable components.

import React from 'react'
import Card from './Card'

const ComponentComposition = () => {
  return (
    <>
        <Card title='Product Details'>
            <p>Iphone 17 Pro</p>
            <button>Buy Now</button>
        </Card>

        <Card title="User Details">
            <p>Name: Rishi</p>
            <p>Role: Admin</p>
        </Card>
        <Card title='Testing'>
            <a href="">Abc.com</a>
        </Card>
    </>
  )
}

export default ComponentComposition