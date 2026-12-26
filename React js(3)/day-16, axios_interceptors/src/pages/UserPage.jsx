import React, { useEffect, useState } from 'react'
import UserCard from '../components/UserCard';
import axiosInstance from '../config/axiosInstance';

const UserPage = () => {

    const [userData, setUserData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);


    const getUserdata =async () => {
        // Implementation for fetching user data
        try {
            let res = await axiosInstance.get("/users");
            console.log(res.data);
            setUserData(res.data);
            setIsLoading(false);
            
        } catch (error) {
            console.log("error in user api" , error);
            
        }
    };

    useEffect(() => {
          getUserdata();

    }, [])

    if(isLoading) {
        return <div className='user-page text-2xl font-semibold m-5'>Loading...</div>;
    }

  return (
    <div className='user-page grid grid-cols-[1fr_1fr_1fr] gap-4'>
      {userData.map((val) => (
        <UserCard key={val.id} user={val} />
      ))}
    </div>
  )
}

export default UserPage
