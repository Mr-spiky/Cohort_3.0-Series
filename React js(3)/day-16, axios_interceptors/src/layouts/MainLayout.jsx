import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'

const MainLayout = () => {
  return (
    <div className='main-layout h-screen grid grid-cols-[1fr_4fr]'>
      <Navbar />
      <div className='main-layout-content h-full overflow-auto '>
        <Outlet />
      </div>
    </div>
  )
}

export default MainLayout
