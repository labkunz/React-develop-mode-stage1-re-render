import React from 'react'
import './Layer.css'

const LayerC = React.memo(function LayerC({
    onConsole 
}: { 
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
        </>
    )
})

export default LayerC