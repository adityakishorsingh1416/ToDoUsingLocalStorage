const input = document.getElementById('input')
const addBtn = document.getElementById('addBtn')
const taskList = document.getElementById('taskList')

// Page load hone pr sara localStorage la data
window.addEventListener('load', () => {
  const savedTask = JSON.parse(localStorage.getItem("tasks")) || []
  savedTask.forEach(task => addTaskToList(task));
})


addBtn.addEventListener('click', () => {
  const taskText = input.value.trim();
  if (taskText === "") {
    alert("Please Enter a Task.....")
    return
  }
  addTaskToList(taskText)
  saveTask(taskText)
  input.value = ""
})


// Add and display the task 
function addTaskToList(taskText) {
  const li = document.createElement("li")
  li.textContent = taskText
  taskList.appendChild(li)

  // Add a delete button in front of every task
  const deleteBtn = document.createElement("button")
  deleteBtn.textContent = "❌"
  deleteBtn.style.marginLeft = "10px"
  deleteBtn.style.marginTop = "10px"
  li.appendChild(deleteBtn)

  // Working of delete button

  deleteBtn.addEventListener('click', () => {
    li.remove() // Delete the task from the screen
    deleteTask(taskText)
  })
}

// Save Every Task in the localStorage
function saveTask(taskText) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || []
  tasks.push(taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks))
  console.log(tasks); // <----

}

// Delete the task from the database also
function deleteTask(taskText) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || []
  const UpdatedTask = tasks.filter(tasks => tasks !== taskText)
  localStorage.setItem("tasks", JSON.stringify(UpdatedTask))
  console.log(UpdatedTask);
}