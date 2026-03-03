
import React from 'react'
import './Layer.css'

const LayerB = React.memo(function LayerB({ 
    fistname,
    lastname,
    index
}: { 
    fistname: string, 
    lastname: string, 
    index: number 
}) {
    console.log('LayerB rendered!')

    return (
        <>
            <div className="display-block">
                <p>Layer: <span className="blue">B</span></p>
                <div className="card">
                    {fistname} {lastname} - {index}
                </div>
            </div>
        </>
    )
})

export default LayerB