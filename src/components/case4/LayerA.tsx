import { useState } from 'react'
import './Layer.css'
import LayerC from './LayerC'

function LayerA() {
    const [count, setCount] = useState(0)

    const data = {
        fistname: 'Kent',
        lastname: 'Chen',
        index: 583,
    }

    function handleConsole() {
        alert('trigger function')
    }

    console.log('LayerA rendered!')

    return (
        <div className='layer'>
            <div className="display-block">
                <p>Provider <code>Object</code> and <code>Function</code></p>
                <div className="card">
                    <button onClick={() => setCount((count) => count + 1)}>
                        count is {count}
                    </button>
                </div>
            </div>
            <LayerC config={data} onConsole={handleConsole} />
        </div>
    )
}

export default LayerA