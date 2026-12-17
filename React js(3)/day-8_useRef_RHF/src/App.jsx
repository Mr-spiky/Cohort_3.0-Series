import { useState } from "react";
import Navbar from "./components/Navbar";
import Usercard from "./components/Usercard";
import Form from "./components/Form";

function App() {
    const [toggle, setToggle] = useState(false );
    const [users, setUsers] = useState([]);
    const [editingIndex, setEditingIndex] = useState(null);


  return (
    <>
      <div className="App bg-gray-600 min-h-screen">
        <Navbar setToggle={setToggle}/>

        {
          toggle?<div className="flex gap-5 h-[80vh] mt-10   border-2 border-red-600">
            {users.map((elem,index)=>{
              return <Usercard key={index} users={elem} index={index} setUsers={setUsers} setEditingIndex={setEditingIndex} setToggle={setToggle} />
            })}
          </div>
            :<div className=" h-[80vh] mt-10   border-2 border-red-600">
          <Form
            setUsers={setUsers}
            setToggle={setToggle}
            editingIndex={editingIndex}
            setEditingIndex={setEditingIndex}
            users={users}
          />
        </div>

        }
      </div>
    </>
  );
}

export default App;
