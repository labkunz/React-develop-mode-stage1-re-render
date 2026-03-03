import React, { useMemo } from 'react'
import './Layer.css'
import LayerD from './LayerD'

const LayerC = React.memo(function LayerC({
    config, 
    onReset 
}: { 
    config: { 
        fistname: string, 
        lastname: string, 
        index: number 
    }, 
    onReset: () => void
}) {
    const memoConfig = useMemo(() => config, [config])
    console.log('LayerC rendered!')

    return (
        <>
            <div className="display-block">
                <p>Layer: <span className="green">C</span></p>
                <div className="card">
                    {memoConfig.fistname} {memoConfig.lastname} - {memoConfig.index}
                </div>
            </div>
            <LayerD onReset={onReset} />
        </>
    )
})

export default LayerC