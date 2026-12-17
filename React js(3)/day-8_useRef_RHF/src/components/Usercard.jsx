import React from 'react'

const Usercard = ({users, index, setUsers, setEditingIndex, setToggle}) => {
  return (
    <div className='usercard-container w-80 h-100  text-white border-2 bg-black  border-gray-300 p-2 rounded-md flex flex-col items-center '>
      <div className='user-avatar border-2 border-amber-800 w-60 h-60 '>
        <img 
        className='w-full h-full rounded-sm'
        src={users.image} alt="User Avatar" />
      </div>
      <div className='user-info  mt-4'>
        <h2 className='text-xl font-bold'>{users.name}</h2>
        <p>{users.email}</p>
        <p>{users.mobile}</p>
      </div>
      <div>
        <button onClick={() => { setEditingIndex(index); setToggle(false); }} className='p-2 bg-amber-600 rounded-xl w-30 m-2'>Update</button>
        <button onClick={() => { setUsers(prev => prev.filter((_, currentIndex) => currentIndex !== index)); setEditingIndex(null); }} className='p-2 bg-red-600 rounded-xl w-30 m-2'>Delete</button>
      </div>
    </div>
  )
}

export default Usercard
