// js/planned.js


const addTask = document.getElementById('add-task');
addTask.addEventListener('click', () => {
    window.location.href = '../page/addTask.html';
});


function displayPlannedTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const plannedTasks = tasks.filter(task => task.dueDate);

  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];


  const startOfWeek = getStartOfWeek(new Date());
  const endOfWeek = getEndOfWeek(new Date());

 
  const overdue = plannedTasks.filter(task => task.dueDate < today && !task.isCompleted);
  const todayTasks = plannedTasks.filter(task => task.dueDate === today);
  const tomorrowTasks = plannedTasks.filter(task => task.dueDate === tomorrow);
  const thisWeekTasks = plannedTasks.filter(task => {
    const taskDate = new Date(task.dueDate);
    return taskDate >= startOfWeek && taskDate <= endOfWeek;
  });

 
  displayTaskSection("Overdue", overdue, "red");
  displayTaskSection("Today", todayTasks, "blue");
  displayTaskSection("Tomorrow", tomorrowTasks);
  displayTaskSection("This Week", thisWeekTasks);

  updatePlannedCount();
}


function displayTaskSection(title, tasks, colorClass = "") {
  if (tasks.length === 0) return;

  let sectionHTML = `<h1 id="h1" class="${colorClass}">${title}</h1>`;

  tasks.forEach(task => {
    sectionHTML += `
      <div class="tasks-list">
        <div class="chec-main">
          <input type="checkbox" ${task.isCompleted ? "checked" : ""} onchange="toggleComplete(${task.id})">
          <div class="calender-task">
            <p>${task.title}</p>
            <div class="calender-icon">
              <i class="fa-regular fa-calendar"></i>
              <span>${formatDate(task.dueDate)}</span>
            </div>
          </div>
        </div>
        <i class="fa-solid fa-star star-icon ${task.isStarred ? "active" : ""}" onclick="toggleStar(${task.id})"></i>
      </div>
    `;
  });

  document.querySelector(".main-task").innerHTML += sectionHTML;
}


function updatePlannedCount() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const plannedTasks = tasks.filter(task => task.dueDate);
  const completed = plannedTasks.filter(task => task.isCompleted).length;

  document.querySelector(".total").textContent = plannedTasks.length + " total";
  document.querySelector(".completed").textContent = completed + " completed";
}


function getStartOfWeek(date) {
  const newDate = new Date(date);
  const day = newDate.getDay(); 
  const diff = (day === 6) ? 0 : (day + 1); 
  newDate.setDate(newDate.getDate() - diff);
  newDate.setHours(0, 0, 0, 0);
  return newDate;
}


function getEndOfWeek(date) {
  const start = getStartOfWeek(date);
  const end = new Date(start);
  end.setDate(start.getDate() + 6); 
  end.setHours(23, 59, 59, 999);
  return end;
}


function toggleComplete(taskId) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(task => {
    if (task.id === taskId) {
      task.isCompleted = !task.isCompleted;
    }
    return task;
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  location.reload();
}

function toggleStar(taskId) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(task => {
    if (task.id === taskId) {
      task.isStarred = !task.isStarred;
    }
    return task;
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  location.reload();
}


function formatDate(dateString) {
  if (!dateString) return "No date";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}


document.addEventListener("DOMContentLoaded", displayPlannedTasks);
