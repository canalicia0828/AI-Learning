/**
 * To Do List — add, complete, delete tasks with localStorage persistence.
 */

const STORAGE_KEY = "todo-list-tasks";

const addForm = document.getElementById("addForm");
const addInput = document.getElementById("addInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const footerActions = document.getElementById("footerActions");
const clearCompleted = document.getElementById("clearCompleted");
const taskCount = document.getElementById("taskCount");

let tasks = loadTasks();

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " done" : "");
    li.setAttribute("data-id", task.id);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark as " + (task.done ? "incomplete" : "complete"));
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const label = document.createElement("span");
    label.className = "task-label";
    label.textContent = task.text;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "task-remove";
    removeBtn.setAttribute("aria-label", "Remove task");
    removeBtn.textContent = "×";
    removeBtn.addEventListener("click", () => removeTask(task.id));

    li.append(checkbox, label, removeBtn);
    taskList.appendChild(li);
  });

  updateFooter();
}

function updateFooter() {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;

  if (total === 0) {
    footerActions.hidden = true;
    return;
  }

  footerActions.hidden = false;
  taskCount.textContent =
    completed === 0
      ? `${total} task${total === 1 ? "" : "s"}`
      : `${total - completed} of ${total} left`;
  clearCompleted.style.visibility = completed > 0 ? "visible" : "hidden";
}

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  tasks.push({
    id: crypto.randomUUID(),
    text: trimmed,
    done: false,
  });
  saveTasks();
  renderTasks();
  addInput.value = "";
  addInput.focus();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.done = !task.done;
    saveTasks();
    renderTasks();
  }
}

function removeTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

function clearCompletedTasks() {
  tasks = tasks.filter((t) => !t.done);
  saveTasks();
  renderTasks();
}

addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(addInput.value);
});

clearCompleted.addEventListener("click", clearCompletedTasks);

// Initial render
renderTasks();
