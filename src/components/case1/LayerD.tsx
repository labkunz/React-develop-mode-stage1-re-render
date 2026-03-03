import React from 'react'
import './Layer.css'

const LayerD = React.memo(function LayerD({ 
    onReset 
}: { 
    onReset: () => void
}
) {
    console.log('LayerD rendered!')

    return (
        <div className="display-block">
            <p>Layer: <span className="purple">D</span></p>
            <div className="card">
                <button onClick={() => onReset()}>
                    Reset
                </button>
            </div>
        </div>
    )
})

export default LayerD