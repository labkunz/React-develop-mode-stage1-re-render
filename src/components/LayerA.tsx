import { useState } from 'react'
import './Layer.css'

function LayerA() {
    const [count, setCount] = useState(0)

    console.log('LayerA rendered!')

    return (
        <div className="layer">
            <div className="display-block">
                <p>Layer: <span className="red">A</span></p>
                <div className="card">
                    <button onClick={() => setCount((count) => count + 1)}>
                        count is {count}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default LayerA