import { useState } from 'react'
import './Layer.css'
import LayerD from './LayerD'

function LayerC() {
    const [count, setCount] = useState(0)

    console.log('LayerC rendered!')

    return (
        <>
            <div className="display-block">
                <p>Layer: <span className="green">C</span></p>
                <div className="card">
                    <button onClick={() => setCount((count) => count + 1)}>
                        count is {count}
                    </button>
                </div>
            </div>
            <LayerD />
        </>
    )
}

export default LayerC