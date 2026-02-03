import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Payments from './components/Payments'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
       <Payments/>
      </div>
      
    </>
  )
}

export default App
