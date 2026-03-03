import React from 'react'
import './Layer.css'

function LayerB({ 
    children,
    config
 }: { 
    children: React.ReactNode,
    config: { 
        fistname: string, 
        lastname: string, 
        index: number 
    }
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
            { children }
        </>
    )
}

export default LayerB