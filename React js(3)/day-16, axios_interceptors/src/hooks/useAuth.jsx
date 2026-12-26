import { useContext } from "react";
import { Auth } from "../context/AuthContext";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";

export const useAuth = () => {

    let {register, handleSubmit , reset , formState: {errors}} = useForm();
    let {registeredUsers, setRegisteredUsers , loggedInUser, setLoggedInUser} =useContext(Auth);
let navigate = useNavigate();

let loginFormSubmit = (data) => {
    console.log(data);
    let user = registeredUsers.find(user => user.email === data.email && user.password === data.password);
    if(!user){
        alert("Invalid email or password");
        reset();
        return;
    }else{
        setLoggedInUser(user);
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        alert("Login successful!");
    }
    reset();
}

let registerFormSubmit = (data) => {
    let arr = [...registeredUsers, data];
    setRegisteredUsers(arr);
    alert("Registration successful! You can now log in.");
    localStorage.setItem("registeredUsers", JSON.stringify(arr));
    reset();
};

return {registeredUsers, setRegisteredUsers , loggedInUser, setLoggedInUser , loginFormSubmit , registerFormSubmit, reset, navigate ,handleSubmit, register, formState: {errors}};
};
