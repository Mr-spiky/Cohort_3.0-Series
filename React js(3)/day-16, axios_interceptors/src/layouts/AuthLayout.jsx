import React from 'react'
import { Outlet } from 'react-router'

const AuthLayout = () => {
  console.log("AuthLayout page rendering...");

  return (
    <div>
      <Outlet />
    </div>
  )
}

export default AuthLayout
