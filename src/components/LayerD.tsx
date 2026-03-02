import { useState } from 'react'
import './Layer.css'

function LayerD() {
    const [count, setCount] = useState(0)

    console.log('LayerD rendered!')

    return (
        <div className="layer">
            <div className="display-block">
                <p>Layer: <span className="purple">D</span></p>
                <div className="card">
                    <button onClick={() => setCount((count) => count + 1)}>
                        count is {count}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default LayerD