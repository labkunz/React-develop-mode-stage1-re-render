// import { useState } from 'react'
import './App.css'
import Parent from './components/Parent'
import Child from './components/Child'

function App() {
  // const [count, setCount] = useState(0)
  console.log('App rendered')

  return (
    <>
      <h1>App</h1>
      {/* <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div> */}
      <Parent>
        <Child />
      </Parent>
    </>
  )
}

export default App
