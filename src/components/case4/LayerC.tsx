import React from 'react'
import './Layer.css'
import LayerB from './LayerB'
import LayerD from './LayerD'

const LayerC = React.memo(function LayerC({
    config,
    packFunction, 
}: { 
    config: {
        fistname: string
        lastname: string
        index: number
    }
    packFunction: {
        onConsole: () => void
    }
}) {
    console.log('LayerC rendered!')

    return (
        <>
            <div className="display-block">
                <p>Layer: <span className="green">C</span></p>
                <div className="card">
                    Middle Layer
                </div>
            </div>
            <LayerB {...config} />
            <LayerD {...packFunction} />
        </>
    )
})

export default LayerC