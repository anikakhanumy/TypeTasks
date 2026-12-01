import { addTask, completeTask, deleteTask, filterByStatus } from "./model.js";
let tasks = [];
let activeFilter = "all";
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll("[data-filter]");
function renderTasks() {
    taskList.innerHTML = "";
    const visibleTasks = activeFilter === "all"
        ? tasks
        : filterByStatus(tasks, activeFilter);
    visibleTasks.forEach((task) => {
        const li = document.createElement("li");
        const title = document.createElement("span");
        title.textContent = `${task.title} (${task.status})`;
        const completeBtn = document.createElement("button");
        completeBtn.textContent = "Complete";
        completeBtn.addEventListener("click", () => {
            tasks = completeTask(tasks, task.id);
            renderTasks();
        });
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            tasks = deleteTask(tasks, task.id);
            renderTasks();
        });
        li.append(title, completeBtn, deleteBtn);
        taskList.appendChild(li);
    });
}
addTaskBtn.addEventListener("click", () => {
    const title = taskInput.value.trim();
    if (title === "")
        return;
    tasks = addTask(tasks, title);
    taskInput.value = "";
    renderTasks();
});
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        if (filter === "all" ||
            filter === "todo" ||
            filter === "in-progress" ||
            filter === "done") {
            activeFilter = filter;
            renderTasks();
        }
    });
});
renderTasks();
//# sourceMappingURL=app.js.map