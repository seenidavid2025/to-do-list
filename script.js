const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let tasks = [];

// Add Task
function addTask() {
    const taskText = taskInput.value.trim();

    // Prevent empty task
    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }


    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    // Add to array
    tasks.push(task);


    taskInput.value = "";

    renderTasks();
}

// Render Tasks
function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");
        li.classList.add("task-item");

        li.innerHTML = `
            <div class="task-left">
                <input type="checkbox" ${task.completed ? "checked" : ""}>
                <span class="${task.completed ? "completed" : ""}">
                    ${task.text}
                </span>
            </div>

            <button class="delete-btn">
                Delete
            </button>
        `;

        // Checkbox
        const checkbox = li.querySelector("input");

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        // Delete Button
        const deleteBtn = li.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
        });

        taskList.appendChild(li);

    });

    updateTaskCount();

}

// Toggle Completion
function toggleTask(id) {

    tasks.forEach(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

    });

    renderTasks();

}

// Delete Task
function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();

}

// Update Counter
function updateTaskCount() {

    taskCount.textContent = tasks.length;

}

// Button Click
addTaskBtn.addEventListener("click", addTask);

// Press Enter
taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});