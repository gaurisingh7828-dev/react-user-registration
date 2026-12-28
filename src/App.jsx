
import React ,{useState}from 'react'
import Register from "./components/Register"
import UserCard from "./components/UserCard"
const App = () => {
   // const [Users,setUsers]=useState([])

    const [Users,setUsers]=useState(JSON.parse(localStorage.getItem("Users"))||[],)
  

   const [Edit,setEdit]=useState(null)

   let del=(idx)=>{
 let arr=Users.filter((val,index)=>{
  return index!=idx})
     setUsers(arr)
         localStorage.setItem("Users", JSON.stringify(arr));
}


let edit=(idx)=>{
setEdit(idx)
}


  return (
    <div className='bg-gray-900 min-h-screen p-20'>
      <Register setUsers={setUsers} Users={Users} edit={Edit} setEdit={setEdit}/>
    <div className='grid grid-cols-2  gap-2'>
       {Users.map((e,idx)=>( <UserCard  key={idx}  idx={idx} Users={e} del={del} edit={()=>edit(idx)} />))}
    </div>
    </div>
  )
}

export default App
