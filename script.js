const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");
const themeToggle = document.getElementById("themeToggle");
const pendingCount = document.getElementById("pendingCount");
const doneCount = document.getElementById("doneCount");

// Cargar tareas y tema al inicio
document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  loadTheme();
  updateCounter();
});

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

clearBtn.addEventListener("click", () => {
  taskList.innerHTML = "";
  saveTasks();
  updateCounter();
});

themeToggle.addEventListener("click", toggleTheme);

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.textContent = text;

  const del = document.createElement("button");
  del.textContent = "✖";
  li.appendChild(del);

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
    updateCounter();
  });

  del.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    saveTasks();
    updateCounter();
  });

  taskList.appendChild(li);
  taskInput.value = "";
  saveTasks();
  updateCounter();
}

function saveTasks() {
  const tasks = Array.from(taskList.querySelectorAll("li")).map(li => ({
    text: li.firstChild.textContent,
    completed: li.classList.contains("completed")
  }));
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t.text;
    if (t.completed) li.classList.add("completed");

    const del = document.createElement("button");
    del.textContent = "✖";
    li.appendChild(del);

    li.addEventListener("click", () => {
      li.classList.toggle("completed");
      saveTasks();
      updateCounter();
    });

    del.addEventListener("click", (e) => {
      e.stopPropagation();
      li.remove();
      saveTasks();
      updateCounter();
    });

    taskList.appendChild(li);
  });
}

// ----- Contador -----
function updateCounter() {
  const all = taskList.querySelectorAll("li");
  const done = taskList.querySelectorAll("li.completed");
  pendingCount.textContent = all.length - done.length;
  doneCount.textContent = done.length;
}

// ----- Tema oscuro / claro -----
function toggleTheme() {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

function loadTheme() {
  const theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }
}
