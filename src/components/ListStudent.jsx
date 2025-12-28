import StudentBox from "./StudentBox"
import "./box.css"

export default function ListStudent(props) {

    const {students, deleteStudent} = props

    console.log(students.map( (item) => item.name))

    return (
        <>
            <h2>Total students : {students.length}</h2>
            <button className="button">show</button>
            <div style={{"background":"#ff4747ff", "color":"white", "alignItems":"center", "justifyItems":"center", "margin":"20px", "padding":"20px"}}>
                <StudentBox data={students} deleteStudent={deleteStudent}/>
            </div>
        </>
    )
}