import './box.css'
import { useState } from 'react'

export default function AddStudent({addStudent}) {

    const [name, setName] = useState("")
    const [gender, setGender] = useState("boy")

    const saveData = (e) => {
        e.preventDefault() //Prevent it from refreshing page
        addStudent(name, gender)
        setName("")
        setGender("boy")
    }

    return (
        <div>
            <form className='container' style={{"justifyContent":"center"}} onSubmit={saveData}>
                <label style={{"color":"white", "padding":"10px"}}>Name:</label>
                <input type="text" value={name} onChange={(event)=>setName(event.target.value)}></input>
                <select value={gender} onChange={(event)=>setGender(event.target.value)}>
                    <option>boy</option>
                    <option>girl</option>
                </select>
                <button className="button" type="submit" disabled={name.trim() !== '' ? false:true}>Submit</button>

            </form>
        </div>
    )
}