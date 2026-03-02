import Child from './Child'
import './Parent.css'

function Parent() {
    // const [count, setCount] = useState(0)
    console.log('Parent rendered')

    return (
        <div className='parent-frame'>
            <p>Parent Components</p>
            <Child />
        </div>
    ) 
}

export default Parent