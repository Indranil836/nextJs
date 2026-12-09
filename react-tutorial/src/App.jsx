import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header'

function App() {
  let [count, setCount] = useState(0);

  return (
    <>
      <Header title="this is dynamic"/>
      <div>Count: {count}</div>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <Header title="this is footer"/>

    </>
  )
}

export default App
