import React from 'react'

const UserCard = ({ idx,Users,del, edit}) => {
  
  return (
    <div className=' justify-center items-center border-2 flex flex-col gap-2 border-gray-400 rounded bg-white w-80 p-5 shrink-0'>
      <div className='w-50 h-60 rounded-2xl  overflow-hidden'>
        <img className='h-full w-full'
        src={Users.image} alt="" />
      </div>
      <div className=''>
        <h1>name-{Users.name}</h1>
        <h1>email-{Users.email}</h1>

      </div>
      <div className='flex gap-40'>
          <button className="bg-yellow-600 rounded p-1"
      onClick={edit}
      >
      edit</button>
<button className='bg-red-400 rounded p-1'
      onClick={()=>{del(idx)}}
      >delete</button>
    
      </div>
    </div>
  )
}
export default UserCard












