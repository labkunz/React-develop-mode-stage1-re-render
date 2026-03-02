// import { useState } from 'react'
import Child from './Child'
import './Parent.css'

function Parent() {
    const testObj: { id: number, title: string } = {
        id: 7,
        title: 'ref from Parent'
    }

    // const [count, setCount] = useState(0)
    // const [text, setText] = useState('test')
    // console.log('Parent rendered')

    return (
        <div className='parent-frame'>
            <p>Parent Components</p>
            <div className="card">
                {/* <button onClick={() => setCount((count) => count + 1)}>
                    count is {count}
                </button> */}
                {/* <button onClick={() => setText('trigger click')}>
                    {text}
                </button> */}
            </div>
            <Child data={testObj} />
        </div>
    ) 
}

export default Parent