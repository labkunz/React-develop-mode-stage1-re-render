import { useCallback, useMemo, useState } from 'react'
import './Layer.css'
import LayerB from './LayerB'

function LayerA() {
    const [count, setCount] = useState(0)
    const memoCount = useMemo(() => count, [count])

    const data = useMemo(() => {
        return {
            fistname: 'Kent',
            lastname: 'Chen',
            index: 583,
        }
    }, [])
    // const data = {
    //     fistname: 'Kent',
    //     lastname: 'Chen',
    //     index: 583,
    // }

    const handleReset = useCallback(() => setCount(0), [])
    // function handleReset() {
    //     setCount(0)
    // }

    console.log('LayerA rendered!')

    return (
        <div className='layer'>
            <div className="display-block">
                <p>Layer: <span className="red">A</span></p>
                <div className="card">
                    <button onClick={() => setCount((count) => count + 1)}>
                        add count
                    </button>
                </div>
            </div>
            <LayerB count={memoCount} config={data} onReset={handleReset} />
        </div>
    )
}

export default LayerA