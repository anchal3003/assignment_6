function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") return;

  const taskList = document.getElementById("taskList");

  const taskDiv = document.createElement("div");
  taskDiv.className = "task";

  const span = document.createElement("span");
  span.innerText = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = () => taskDiv.remove();

  const doneBtn = document.createElement("button");
  doneBtn.innerText = "Done";
  doneBtn.className = "done-btn";
  doneBtn.onclick = () => {
    span.style.textDecoration = "line-through";
  };

  const btnContainer = document.createElement("div");
  btnContainer.appendChild(deleteBtn);
  btnContainer.appendChild(doneBtn);

  taskDiv.appendChild(span);
  taskDiv.appendChild(btnContainer);

  taskList.appendChild(taskDiv);

  input.value = "";
}

function clearAll() {
  document.getElementById("taskList").innerHTML = "";
}
