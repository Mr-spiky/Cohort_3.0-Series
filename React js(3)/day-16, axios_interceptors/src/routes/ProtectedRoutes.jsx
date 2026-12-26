import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import { Auth } from '../context/AuthContext';

const ProtectedRoutes = () => {
  console.log("ProtectedRoutes page rendering...");

    const {loggedInUser} = useContext(Auth);

    if(!loggedInUser){
        return <Navigate to="/" />
    }
  return <Outlet />
}

export default ProtectedRoutes;
