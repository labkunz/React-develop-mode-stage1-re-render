import React from 'react'
import './Layer.css'

const LayerD = React.memo(function LayerD({
    onConsole 
}: { 
    onConsole: () => void
}) {
    console.log('LayerD rendered!')
    console.log('onConsole: ', onConsole)

    return (
        <>
            <div className="display-block">
                <p>Layer: <span className="purple">D</span></p>
                <div className="card">
                    <button onClick={() => onConsole()}>
                        trigger Console
                    </button>
                </div>
            </div>
        </>
    )
})

export default LayerD