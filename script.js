const taskInput = document.getElementById('taskInput')
const taskList = document.getElementById('taskList')

let tasks = JSON.parse(localStorage.getItem('tasks')) || []

function addTask() {
  const taskText = taskInput.value.trim()
  if (taskText !== '') {
    tasks.push({ text: taskText, completed: false })
    taskInput.value = ''
    saveAndRenderTasks()
  }
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed
  saveAndRenderTasks()
}

function deleteTask(index) {
  tasks.splice(index, 1)
  saveAndRenderTasks()
}

function saveAndRenderTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks))
  renderTasks()
}

function renderTasks() {
  taskList.innerHTML = ''

  tasks.forEach((task, index) => {
    const li = document.createElement('li')

    const taskLeft = document.createElement('div')
    taskLeft.className = 'task-left'
    taskLeft.onclick = () => toggleTask(index)

    const checkbox = document.createElement('div')
    checkbox.className = 'checkbox' + (task.completed ? ' checked' : '')

    const span = document.createElement('span')
    span.textContent = task.text
    if (task.completed) {
      span.classList.add('completed-text')
    }

    taskLeft.appendChild(checkbox)
    taskLeft.appendChild(span)

    const deleteBtn = document.createElement('button')
    deleteBtn.className = 'delete-btn'
    deleteBtn.innerHTML = '✖'
    deleteBtn.onclick = () => deleteTask(index)

    li.appendChild(taskLeft)
    li.appendChild(deleteBtn)
    taskList.appendChild(li)
  })
}

renderTasks()
