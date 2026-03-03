import './App.css'
import LayerA from './components/case2/LayerA'
// import LayerB from './components/case3/LayerB'
// import LayerC from './components/case3/LayerC'

function App() {
  // const data = {
  //   fistname: 'Kent',
  //   lastname: 'Chen',
  //   index: 583,
  // }

  // function handleConsole() {
  //   alert('trigger function')
  // }

  console.log('App rendered')

  return (
    <>
      <h1>App</h1>
      <div className="distance"></div>
      <LayerA />
      {/* <LayerA>
        <LayerB config={data} >
          <LayerC onConsole={handleConsole} />
        </LayerB>
      </LayerA> */}
    </>
  )
}

export default App
