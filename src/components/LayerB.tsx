import { useState } from 'react'
import './Layer.css'

function LayerB() {
    const [count, setCount] = useState(0)

    console.log('LayerB rendered!')

    return (
        <div className="layer">
            <div className="display-block">
                <p>Layer: <span className="blue">B</span></p>
                <div className="card">
                    <button onClick={() => setCount((count) => count + 1)}>
                        count is {count}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default LayerB