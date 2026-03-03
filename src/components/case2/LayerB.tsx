import React from 'react'
import './Layer.css'
import LayerC from './LayerC'

const LayerB = React.memo(function LayerB({ 
    config, 
    onConsole 
}: { 
    config: { 
        fistname: string, 
        lastname: string, 
        index: number 
    }, 
    onConsole: () => void
}) {
    console.log('LayerB rendered!')

    return (
        <>
            <div className="display-block">
                <p>Layer: <span className="blue">B</span></p>
                <div className="card">
                    {config.fistname} {config.lastname} - {config.index}
                </div>
            </div>
            <LayerC onConsole={onConsole} />
        </>
    )
})


export default LayerB