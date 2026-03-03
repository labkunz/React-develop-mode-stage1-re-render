import { useCallback, useMemo, useState } from 'react'
import './Layer.css'
import LayerB from './LayerB'

function LayerA() {
    const [count, setCount] = useState(0)

    const data = useMemo(() => {
        return {
            fistname: 'Kent',
            lastname: 'Chen',
            index: 583,
        }
    }, [])

    const handleConsole = useCallback(() => alert('trigger function'), [])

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
            <LayerB config={data} onConsole={handleConsole} />
        </div>
    )
}

export default LayerA