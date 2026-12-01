
import {
  addTask,
  completeTask,
  deleteTask,
  filterByStatus,
  type Task,
  type TaskStatus
} from "./model.js";

let tasks: Task[] = [];
let activeFilter: TaskStatus | "all" = "all";

const taskInput = document.getElementById("taskInput") as HTMLInputElement;
const addTaskBtn = document.getElementById("addTaskBtn") as HTMLButtonElement;
const taskList = document.getElementById("taskList") as HTMLUListElement;

const filterButtons = document.querySelectorAll<HTMLButtonElement>("[data-filter]");

function renderTasks(): void {
  taskList.innerHTML = "";

  const visibleTasks =
    activeFilter === "all"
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

  if (title === "") return;

  tasks = addTask(tasks, title);
  taskInput.value = "";
  renderTasks();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    if (
      filter === "all" ||
      filter === "todo" ||
      filter === "in-progress" ||
      filter === "done"
    ) {
      activeFilter = filter;
      renderTasks();
    }
  });
});

renderTasks();
