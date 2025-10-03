import { useState } from 'react'

import './App.css'
import Blog from './components/Blog'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-black">My Blog</h1>
    <Blog/>
    </div>
    </>
  )
}

export default App
