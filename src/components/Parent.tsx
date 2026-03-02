import { useState } from 'react'
import './Parent.css'

function Parent({ children }: { children: React.ReactNode }) {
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
            { children }
        </div>
    ) 
}

export default Parent