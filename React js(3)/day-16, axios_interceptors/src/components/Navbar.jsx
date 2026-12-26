import React, { useContext } from "react";
import { Navigate, NavLink } from "react-router";
import { Auth } from "../context/AuthContext";

const Navbar = () => {

  let {setLoggedInUser} = useContext(Auth);


  const getLinkClasses = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition-all duration-200 border ${
      isActive
        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
        : "bg-white text-gray-700 border-gray-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200"
    }`;

  return (
    <div className="navbar w-72 min-h-screen from-slate-100 to-slate-200 p-6 shadow-xl border-r border-slate-300 flex flex-col justify-between">
      <div className="navbar-content flex flex-col ">
        <div className="navbar-logo mb-6">
          <h1 className="text-3xl font-bold tracking-wide text-slate-800">
            Gogo
          </h1>
          <p className="text-sm text-slate-500 mt-1">Dashboard Navigation</p>
        </div>
        <div className="navbar-links flex flex-col gap-3">
          <NavLink className={getLinkClasses} to="/main" end>
            Home
          </NavLink>
          <NavLink className={getLinkClasses} to="/main/products">
            Products
          </NavLink>
          <NavLink className={getLinkClasses} to="/main/users">
            Users
          </NavLink>
        </div>
      </div>
      <button 
      onClick={() => {
        localStorage.removeItem("loggedInUser");
        setLoggedInUser(null);
        
      }}
      className="w-60 mt-6 bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition">
        Log Out
      </button>
    </div>
  );
};

export default Navbar;
