import react from '../assets/react.svg'
import "./box.css"

export default function StudentBox(props) {
    const {data, deleteStudent} = props
    return (
        <>

        {data.map( (item) => (            
            <div key={item.id} className='container'>
                <p>{item.id}</p>
                <p>{item.name}</p>
                <p>{item.gender}</p>
                <button className='button' onClick={()=>deleteStudent(item.id)}>Delete</button>
            </div>
        ))}

        </>
    )
}