import React from 'react'
import './Child.css'

const Child = React.memo(function Child({ data } : {data: { id: number, title: string }}) {
    // console.log('Child rendered')

    return (
        <div className='frame'>
            <p>Child Components</p>
            <p>id: {data.id}</p>
            <p>{data.title}</p>
        </div>
    ) 
})

export default Child