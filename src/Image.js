import React from 'react'
import product from './product'
export default function Image() {
  return (
    <div>
      <img src={product.imageUrl} alt={product.name} />
    </div>
  )
}
