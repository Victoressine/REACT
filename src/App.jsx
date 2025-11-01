let item = "codetrian"
let url = "https://www.codetrian.com"
import React from 'react'

const App = () => {
  return (
    <div>
      <h1 style = {{color: "red"}}>My codetrian class</h1>
      <p className='text-red-700 text-6xl'>Welcome to {url}!</p>
    </div>
  )
}

export default App