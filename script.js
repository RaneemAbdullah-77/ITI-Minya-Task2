function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") return;

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = taskText;

  
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";
    editBtn.onclick = () => {
    const newText = prompt("Edit your task:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
    span.textContent = newText.trim();
    }
    };

    
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => li.remove();

    
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.className = "done-btn";
    doneBtn.onclick = () => {
    document.getElementById("finishedList").appendChild(li);
    doneBtn.remove(); 
    };    
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    li.appendChild(doneBtn);    
    document.getElementById("todoList").appendChild(li);
    taskInput.value = "";
}

