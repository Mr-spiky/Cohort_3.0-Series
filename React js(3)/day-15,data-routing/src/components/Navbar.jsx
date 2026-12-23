import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <div>
      <NavLink to="/" className="mr-4">Home</NavLink>
      <NavLink to="/about" className="mr-4">About</NavLink>
      <NavLink to="/services" className="mr-4">Services</NavLink> 
    </div>
  )
}

export default Navbar
