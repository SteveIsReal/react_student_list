import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import ListStudent from './components/ListStudent.jsx'
import AddStudent from './components/AddStudent.jsx'

function App() {
  
  const [student, setStudent] = useState([
    {id:1, name:"Jemmy", gender:"boy"},
    {id:2, name:"Nick", gender:"girl"},
    {id:3, name:"Steven", gender:"boy"},
    {id:4, name:"Jack", gender:"girl"},
  ])

  const deleteStudent = (id) => {
    const result = student.filter( (stu) => stu.id !== id)
    setStudent(result)
  }

  const addStudent = (name, gender) => {
    setStudent([...student, {id:student.length + 1, name:name, gender:gender}])
  }
  

  return (
    <>

      <Header />
      <hr></hr>
      <AddStudent addStudent={addStudent}/>
      <ListStudent students={student} deleteStudent={deleteStudent}/>

    </>
  )
}

export default App
