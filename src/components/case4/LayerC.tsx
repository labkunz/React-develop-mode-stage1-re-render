import React from 'react'
import './Layer.css'
import LayerB from './LayerB'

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

    return (
        <>
            <div className="display-block">
                <p>Layer: <span className="green">C</span></p>
                <div className="card">
                    <button onClick={() => onConsole()}>
                        trigger Console
                    </button>
                </div>
            </div>
            <LayerB {...config} />
        </>
    )
})

export default LayerC