import './Child.css'

function Child() {
    console.log('Child rendered')

    return (
        <div className='frame'>
            <p>Child Components</p>
        </div>
    ) 
}

export default Child