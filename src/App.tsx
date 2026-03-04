import './App.css'
import LayerA from './components/case4/LayerA'

function App() {

  console.log('App rendered')

  function handleConsole() {
    alert('trigger function')
  }

  return (
    <>
      <h1>App</h1>
      <div className="distance"></div>
      <LayerA onConsole={handleConsole} />
    </>
  )
}

export default App
