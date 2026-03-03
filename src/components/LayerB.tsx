import React, { useMemo } from 'react'
import './Layer.css'
import LayerC from './LayerC'

const LayerB = React.memo(function LayerB({ 
    count, 
    config, 
    onReset 
}: { 
    count: number, 
    config: { 
        fistname: string, 
        lastname: string, 
        index: number 
    }, 
    onReset: () => void
}) {
    const memoConfig = useMemo(() => config, [config])
    console.log('LayerB rendered!')

    return (
        <>
            <div className="display-block">
                <p>Layer: <span className="blue">B</span></p>
                <div className="card">
                    count is {count}
                </div>
            </div>
            <LayerC config={memoConfig} onReset={onReset} />
        </>
    )
})


export default LayerB