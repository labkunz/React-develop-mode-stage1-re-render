import { useState } from 'react'
import './Layer.css'

function LayerC() {
    const [count, setCount] = useState(0)

    console.log('LayerC rendered!')

    return (
        <div className="layer">
            <div className="display-block">
                <p>Layer: <span className="green">C</span></p>
                <div className="card">
                    <button onClick={() => setCount((count) => count + 1)}>
                        count is {count}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default LayerC