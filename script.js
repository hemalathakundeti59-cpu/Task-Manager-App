let tasks = [];
let deleteIndex = null;

// 🔹 Load tasks from localStorage
function loadTasks() {
    const data = localStorage.getItem("tasks");
    tasks = data ? JSON.parse(data) : [];
}

// 🔹 Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 🔹 Render tasks
function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        span.onclick = function () {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";

        // 🔥 Show popup with animation
        deleteBtn.onclick = function () {
            deleteIndex = index;
            const box = document.getElementById("confirmBox");
            box.classList.remove("hidden");
            setTimeout(() => box.classList.add("show"), 10);
        };

        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// 🔹 Add task
function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({ text: text, completed: false });

    saveTasks();
    renderTasks();

    input.value = "";
}

// 🔹 Confirm delete (with animation hide)
function confirmDelete() {
    const box = document.getElementById("confirmBox");

    if (deleteIndex !== null) {
        tasks.splice(deleteIndex, 1);
        saveTasks();
        renderTasks();
        deleteIndex = null;
    }

    box.classList.remove("show");
    setTimeout(() => box.classList.add("hidden"), 300);
}

// 🔹 Cancel delete (with animation hide)
function cancelDelete() {
    const box = document.getElementById("confirmBox");

    deleteIndex = null;

    box.classList.remove("show");
    setTimeout(() => box.classList.add("hidden"), 300);
}

// 🔹 On page load
window.onload = function () {
    loadTasks();
    renderTasks();
};