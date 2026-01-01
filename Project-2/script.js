// Get DOM Elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Task array
let tasks = [];

/* ==========================
   Load Tasks from LocalStorage
========================== */
function loadTasks() {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
        tasks.forEach(task => renderTask(task));
    }
}

/* ==========================
   Save Tasks to LocalStorage
========================== */
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ==========================
   Add New Task
========================== */
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);
    renderTask(task);
    saveTasks();

    taskInput.value = "";
}

/* ==========================
   Render Task
========================== */
function renderTask(task) {
    const li = document.createElement("li");
    li.className = "task-item";
    li.dataset.id = task.id;

    if (task.completed) {
        li.classList.add("completed");
    }

    li.innerHTML = `
        <div class="task-left">
            <input type="checkbox" 
                   ${task.completed ? "checked" : ""} 
                   onchange="toggleComplete(${task.id})">
            <span class="task-text">${task.text}</span>
        </div>
        <button class="delete-btn" onclick="deleteTask(${task.id})">✖</button>
    `;

    taskList.appendChild(li);
}

/* ==========================
   Toggle Complete
========================== */
function toggleComplete(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
        return task;
    });

    updateUI();
    saveTasks();
}

/* ==========================
   Delete Task
========================== */
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    updateUI();
    saveTasks();
}

/* ==========================
   Update UI
========================== */
function updateUI() {
    taskList.innerHTML = "";
    tasks.forEach(task => renderTask(task));
}

/* ==========================
   Event Listeners
========================== */
addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

/* ==========================
   Initialize App
========================== */
loadTasks();
