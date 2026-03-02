import { useState } from 'react'
import Child from './Child'
import './Parent.css'

function Parent() {
    const [count, setCount] = useState(0)
    console.log('Parent rendered')

    return (
        <div className='parent-frame'>
            <p>Parent Components</p>
            <div className="card">
                <button onClick={() => setCount((count) => count + 1)}>
                count is {count}
                </button>
            </div>
            <Child />
        </div>
    ) 
}

export default Parent