import React from 'react'
import { NavLink } from 'react-router'
const Navbar = () => {
  return (
    <div>
      <div className="navbar h-10 w-full bg-slate-400 flex justify-between items-center px-10">
        <h1 className="text-xl font-bold">Logo</h1>
        <div className="flex gap-5">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
        </div>
        <button>Check Cart</button>
      </div>
    </div>
  )
}

export default Navbar
