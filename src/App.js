import React from 'react'
import Image from './Image'
import Name from './Name'
import Price from './Price'
import Description from './Description'
import Card from 'react-bootstrap/Card'

const firstName = 'Safiatou'

export default function App() {
  return (
    <div className="app-wrapper">
      <Card className="product-card" style={{ width: '18rem' }}>
        <Image />
        <Card.Body>
          <Card.Title><Name /></Card.Title>
          <Card.Text>
            <Price />
            <Description />
          </Card.Text>
        </Card.Body>
      </Card>
      <h2 className="greeting">
        {firstName ? `Hello, ${firstName}!` : 'Hello, there!'}
      </h2>
      {firstName && (
        <img
          src="https://i.pravatar.cc/100"
          alt={firstName}
          className="avatar"
        />
      )}
    </div>
  )
}