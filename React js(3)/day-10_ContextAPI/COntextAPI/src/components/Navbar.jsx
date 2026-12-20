import React from 'react'


const Navbar = ({setIsCartOpen}) => {
  return (
    <div className='flex justify-between items-center p-4 bg-gray-200'>
      <div>
        <h1>logo</h1>
      </div>
      <div className='flex gap-4'>
        <p onClick={() => setIsCartOpen(false)} className='font-bold'>Home</p>
        <p onClick={() => setIsCartOpen(true)} className='font-bold cursor-pointer'>Cart</p>
      </div>
      <button  className='bg-blue-500 text-white px-4 py-2 rounded'>Login</button>
    </div>
  )
}

export default Navbar;
