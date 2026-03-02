import { useState } from 'react'
import './Layer.css'
import LayerC from './LayerC'

function LayerB() {
    const [count, setCount] = useState(0)

    console.log('LayerB rendered!')

    return (
        <>
            <div className="display-block">
                <p>Layer: <span className="blue">B</span></p>
                <div className="card">
                    <button onClick={() => setCount((count) => count + 1)}>
                        count is {count}
                    </button>
                </div>
            </div>
            <LayerC />
        </>
    )
}

export default LayerB