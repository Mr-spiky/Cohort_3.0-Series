import React from 'react'


const Navbar = ({ setToggle }) => {

 

  return (
    <div className='navbar w-screen h-13 flex justify-between items-center px-10 bg-gray-200'>
      <div>
        <img className='w-12 h-12 rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSuJxruKI4Dzpax96RDs4byyus5J7xpph9moTDEt5DoA&s=10" alt="" />
      </div>

      <div className='flex justify-around gap-4'>
        <p>Home</p>
        <p>Contact</p>
        <p>About</p>
      </div>
      <button  
      onClick={() => setToggle(prev => !prev)}
      className='border-2 border-blue-700 p-2 rounded-xl bg-blue-800 text-white'>Create User</button>
    </div>
  )
}

export default Navbar
