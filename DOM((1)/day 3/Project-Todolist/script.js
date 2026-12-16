const addBtn = document.querySelector(".add");

const inpt = document.querySelector("input");

const box = document.querySelector(".box");

const edit = document.querySelector(".edit");


addBtn.addEventListener("click" , ()=>{
    const CreateTodoList = document.createElement("div");
    const h2 = document.createElement("h2");
    const divBtn = document.createElement("div");
    const editBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");
    
    CreateTodoList.classList.add("todoList");
    h2.classList.add("todoTitle");
    divBtn.classList.add("todoActions");
    editBtn.classList.add("edit");
    editBtn.style.backgroundColor = "rgb(9, 215, 9)";
    deleteBtn.classList.add("delete");
    deleteBtn.style.backgroundColor = "red";
    
    const value = inpt.value;
    console.log(value)

    if(value.trim() === "") return ;

    box.append(CreateTodoList);
    CreateTodoList.append(h2, divBtn);
    divBtn.append(editBtn, deleteBtn);

    deleteBtn.textContent = "Delete";
    editBtn.textContent = "Edit";

    h2.textContent = value;
    

    inpt.value = "";

    editBtn.addEventListener("click", ()=>{
        const taskField = document.querySelector("input");
        const value =  h2.textContent;
        if(value !== null && value.trim() !== ""){
            taskField.value = value;
            CreateTodoList.remove();
        }
    })

    deleteBtn.addEventListener("click", ()=>{
        CreateTodoList.remove();
    })
    // box.innerHTML += ` <div class="todoList">
    //             <h2>${value}</h2>
    //             <div>
    //                 <button class="editbtn" style="background-color: rgb(9, 215, 9);">Edit</button>
    //                 <button class="deletebtn" style="background-color: red;">Delete</button>
    //             </div>
    //         </div>`;

})