import React from 'react'

interface CardProps {
  title: string,
  children: React.ReactNode
}


const Card = ({ title, children }: CardProps) => {
  return (
    <div className='card' style={{ border: '1px solid red' }}>
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  )
}

export default Card