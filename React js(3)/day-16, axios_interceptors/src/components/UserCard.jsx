import React from "react";

const UserCard = ({ user }) => {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-zinc-900 border border-zinc-800 shadow-xl p-6 hover:border-blue-500 transition-all duration-300">
      {/* Avatar */}
      <div className="flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg">
          {user.name.firstname[0].toUpperCase()}
          {user.name.lastname[0].toUpperCase()}
        </div>

        <h2 className="mt-4 text-2xl font-bold text-white capitalize">
          {user.name.firstname} {user.name.lastname}
        </h2>

        <p className="text-blue-400">@{user.username}</p>
      </div>

      {/* Divider */}
      <div className="border-t border-zinc-700 my-5"></div>

      {/* User Details */}
      <div className="space-y-4">
        <div>
          <p className="text-zinc-400 text-sm">Email</p>
          <p className="text-white">{user.email}</p>
        </div>

        <div>
          <p className="text-zinc-400 text-sm">Phone</p>
          <p className="text-white">{user.phone}</p>
        </div>

        <div>
          <p className="text-zinc-400 text-sm">Address</p>
          <p className="text-white">
            {user.address.number}, {user.address.street}
          </p>
          <p className="text-zinc-400">{user.address.city}</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-6">
        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
          View Profile
        </button>

        <button className="flex-1 border border-zinc-700 hover:border-red-500 hover:text-red-400 text-zinc-300 py-2 rounded-lg transition">
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserCard;