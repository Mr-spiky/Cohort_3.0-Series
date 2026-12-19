import React from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

const Form = ({setUsers ,setToggle, editingIndex, setEditingIndex, users}) => {
  
  let {
    handleSubmit,
    register,
    formState: { errors },
    reset
  } = useForm({
    mode:"onChange",
    defaultValues:{
      name:"",
      email:"",
      mobile:"",
      image:""
    }
  });

  useEffect(() => {
    if (editingIndex !== null && users[editingIndex]) {
      reset(users[editingIndex]);
    } else {
      reset({
        name: "",
        email: "",
        mobile: "",
        image: "",
      });
    }
  }, [editingIndex, users, reset]);

  let formSubmit = (data)=>{
        console.log(data);
        if (editingIndex !== null) {
          setUsers(prev => prev.map((user, index) => (index === editingIndex ? data : user)));
          localStorage.setItem("users", JSON.stringify(users));
          setEditingIndex(null);
        } else {
          let arr = [...users, data];
          setUsers(arr);
          localStorage.setItem("users", JSON.stringify(arr));

        }
        setToggle(prev=>!prev);
        reset();
      }

  return (
    <div className="form-container w-80 mx-auto mt-10  border-2 bg-black  border-gray-300 p-2 rounded-md ">
      <h1 className="text-white font-bold">{editingIndex !== null ? "Update User" : "Create User"}</h1>
      <form onSubmit={handleSubmit(formSubmit)} className="flex flex-col gap-4 w-60 mx-auto ">
        <input
          {...register("name", { required: "Name is required" })}
          type="text"
          placeholder="Enter your name"
          className="border bg-white border-gray-300 p-2 rounded-md"
        />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        <input
          {...register("email", { 
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
           })}
          type="email"
          placeholder="Enter your email"
          className="border bg-white border-gray-300 p-2 rounded-md"
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        <input
          {...register("mobile", { 
            required: "Mobile number is required",
            minLength:{
              value: 10,
              message:"Minimun 10 DIgits required"
            },
            maxLength:{
              value: 10,
              message:"Maximum 10 Digits allowed"
            }
           })}
          type="text"
          placeholder="Enter your Mobile Number"
          className="border bg-white border-gray-300 p-2 rounded-md"
        />
        {errors.mobile && <p className="text-red-500">{errors.mobile.message}</p>}
        <input
          {...register("image", { 
            required: "Image is required"})}
          type="text"
          placeholder="Upload Image"
          className="border bg-white border-gray-300 p-2 rounded-md"
        />
        {errors.image && <p className="text-red-500">{errors.image.message}</p>}

        <button type="submit" className="bg-blue-500 text-white p-2 rounded-md">
          {editingIndex !== null ? "Update user" : "Add user"}
        </button>
      </form>
    </div>
  );
};

export default Form;
