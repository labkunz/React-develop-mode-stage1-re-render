import './Parent.css'

function Parent({ children }: { children: React.ReactNode }) {
    console.log('Parent rendered')

    return (
        <div className='parent-frame'>
            <p>Parent Components</p>
            { children }
        </div>
    ) 
}

export default Parent