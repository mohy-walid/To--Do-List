// js/myday.js

// ——— Helpers ———
function formatDateHuman(dateString) {
  if (!dateString) return "No date";
  const d = new Date(dateString);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function todayISO() {
  return new Date().toISOString().split("T")[0]; // YYYY-MM-DD
}


document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.getElementById("add-task");
  const tasksContainer = document.querySelector(".tasks-container");
  const weekdayEl = document.querySelector(".weekday");
  const todayDateEl = document.querySelector(".today-date");

  
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      window.location.href = "../page/addTask.html";
    });
  }

 
  const now = new Date();
  const weekday = now.toLocaleDateString("en-US", { weekday: "long" });
  const longDate = now.toLocaleDateString("en-US", { month: "long", day: "numeric" });
  if (weekdayEl) weekdayEl.textContent = weekday;
  if (todayDateEl) todayDateEl.textContent = longDate;

  displayTodayTasks();
});


function displayTodayTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const today = todayISO();
  const todayTasks = tasks.filter(t => t.dueDate === today);

  const container = document.querySelector(".tasks-container");
  container.innerHTML = ""; 

  if (todayTasks.length === 0) {
    container.innerHTML = `<p class="no-tasks">No tasks for today 🎉</p>`;
    updateTodayProgress();
    return;
  }
  

  todayTasks.forEach(task => {
   
    const div = document.createElement("div");
    div.className = "tasks-list";
    div.innerHTML = `
      <div class="chec-main">
        <input type="checkbox" ${task.isCompleted ? "checked" : ""} data-id="${task.id}" class="task-complete-checkbox">
        <div class="calender-task">
          <p class="task-title">${task.title}</p>
          <div class="calender-icon">
            <i class="fa-regular fa-calendar"></i>
            <span>Today</span>
          </div>
        </div>
      </div>
      <i class="fa-solid fa-star star-icon ${task.isStarred ? "active" : ""}" data-id="${task.id}"></i>
    `;
    container.appendChild(div);
  });


  container.querySelectorAll(".task-complete-checkbox").forEach(input => {
    input.addEventListener("change", (e) => {
      const id = Number(e.target.dataset.id);
      toggleComplete(id);
    });
  });

  container.querySelectorAll(".star-icon").forEach(icon => {
    icon.addEventListener("click", (e) => {
      const id = Number(e.currentTarget.dataset.id);
      toggleStar(id);
    });
  });

  updateTodayProgress();
}


function updateTodayProgress() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const today = todayISO();
  const todayTasks = tasks.filter(t => t.dueDate === today);
  const completed = todayTasks.filter(t => t.isCompleted).length;
  const total = todayTasks.length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const progressText = document.querySelector(".progress-text");
  const progressEl = document.getElementById("todayProgress");

  if (progressText) progressText.textContent = `${completed} of ${total} completed`;
  if (progressEl) progressEl.value = percent;
}


function toggleComplete(taskId) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(task => {
    if (task.id === taskId) task.isCompleted = !task.isCompleted;
    return task;
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTodayTasks();
}

function toggleStar(taskId) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(task => {
    if (task.id === taskId) task.isStarred = !task.isStarred;
    return task;
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTodayTasks();
}
