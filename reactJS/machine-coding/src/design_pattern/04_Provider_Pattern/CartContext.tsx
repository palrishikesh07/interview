import React, { createContext } from 'react'


interface CartContextType{
    count:number;
    addToCart:()=>void;
}

const CartContentContext  = createContext<CartContextType| null>(null);

export function CartContext(){
  return (
    <div>CartContext</div>
  )
}

export default CartContext