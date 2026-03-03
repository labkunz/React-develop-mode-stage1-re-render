import React from 'react'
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

    console.log('LayerC rendered!')

    return (
        <>
            <div className="display-block">
                <p>Layer: <span className="green">C</span></p>
                <div className="card">
                    {config.fistname} {config.lastname} - {config.index}
                </div>
            </div>
            <LayerD onReset={onReset} />
        </>
    )
})

export default LayerC