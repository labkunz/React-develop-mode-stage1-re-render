import { useState } from 'react'
import './Layer.css'

function LayerA({ children }: { children: React.ReactNode }) {
    const [count, setCount] = useState(0)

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
            { children }
        </div>
    )
}

export default LayerA