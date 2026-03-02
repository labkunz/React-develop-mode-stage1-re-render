import React from 'react'
import './Child.css'

const Child = React.memo(function Child() {
    console.log('Child rendered')

    return (
        <div className='frame'>
            <p>Child Components</p>
        </div>
    ) 
})

export default Child