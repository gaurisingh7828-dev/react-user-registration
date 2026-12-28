

import React, { useState,useEffect } from 'react'

const Register = ({setUsers,Users,edit,setEdit}) => {
useEffect(() => {
  if (edit !== null) {
    setFromData(Users[edit])
  }
}, [edit])

  const [FromData, setFromData] = useState({
     name:"",
        email:"",
        password:"",
        image:""
  })
 
  console.log(Users)

  const handlechange = (e) => {
    let { name, value } = e.target

    setFromData({
      ...FromData,
      [name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // console.log(FromData)
    if(edit !== null){
        let arr=[...Users]
        arr[edit]=FromData
        setUsers(arr)
        setEdit(null)
         localStorage.setItem("Users", JSON.stringify(arr));
    }
    
   else{
     setUsers([...Users,FromData])
        localStorage.setItem("Users", JSON.stringify(arr));
   }
    setFromData({
        name:"",
        email:"",
        password:"",
        image:""
    })
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-900">

      <div className="bg-white p-8 rounded-2xl shadow-2xl w-[350px]">

        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Register
        </h1>

        <form
        onSubmit={handleSubmit}
        >

          <input
            onChange={handlechange}
            name="name"
            type="text"
            placeholder="Enter Name"
            required
            value={FromData.name}
           
            className="w-full p-3 mb-4 border border-gray-300 rounded-lg"
          />

          <input
            onChange={handlechange}
            name="email"
            type="email"
            value={FromData.email}
            placeholder="Enter Email"
            required
            className="w-full p-3 mb-4 border border-gray-300 rounded-lg"
          />

          <input
            onChange={handlechange}
            name="password"
            type="password"
            placeholder="Enter Password"
            required
             value={FromData.password}
            className="w-full p-3 mb-5 border border-gray-300 rounded-lg"
          />
          
          <input
            onChange={handlechange}
            name="image"
            type="url"
            placeholder="image"
            required
             value={FromData.image}
            className="w-full p-3 mb-5 border border-gray-300 rounded-lg"
          />


          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-600 transition duration-300"
          >
            Register
          </button>

          <p className="text-center text-gray-500 mt-5 text-sm">
            Already have an account?
            <span className="text-indigo-600 font-semibold cursor-pointer ml-1">
              Login
            </span>
          </p>

        </form>

      </div>
    </div>
  )
}

export default Register
