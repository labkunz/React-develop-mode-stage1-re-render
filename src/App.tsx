import { useState } from 'react'
import './App.css'
import Parent from './components/Parent'
import LayerA from './components/LayerA'

function App() {
  const [count, setCount] = useState(0)
  console.log('App rendered')

  return (
    <>
      <h1>App</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
      <Parent />
      <div className="distance"></div>
      <LayerA />
    </>
  )
}

export default App
