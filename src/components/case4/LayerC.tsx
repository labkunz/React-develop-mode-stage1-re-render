import React from 'react'
import './Layer.css'
import LayerB from './LayerB'
import LayerD from './LayerD'

const LayerC = React.memo(function LayerC({
    config,
    onConsole 
}: { 
    config: {
        fistname: string
        lastname: string
        index: number
    }
    onConsole: () => void
}) {
    console.log('LayerC rendered!')

    const packFunction = {
        onConsole
    }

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