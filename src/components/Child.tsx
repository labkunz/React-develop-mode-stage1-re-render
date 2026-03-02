import React from 'react'
import './Child.css'

const Child = React.memo(function Child({ id, title }: { id: number, title: string }) {
    console.log('Child rendered')

    return (
        <div className='frame'>
            <p>Child Components</p>
            <p>id: {id}</p>
            <p>{title}</p>
        </div>
    ) 
})

export default Child