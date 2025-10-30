// index.js
document.addEventListener("DOMContentLoaded", () => {
  const addTaskBtn = document.getElementById("add-task");
  const filters = document.querySelectorAll(".filter");

  let currentFilter = "all";


  addTaskBtn.addEventListener("click", () => {
    window.location.href = "page/addTask.html";
  });


  displayTasks(currentFilter);


  filters.forEach(filter => {
    filter.addEventListener("click", () => {
      filters.forEach(f => f.classList.remove("active"));
      filter.classList.add("active");
      currentFilter = filter.dataset.filter;
      displayTasks(currentFilter);
    });
  });
});




function displayTasks(filter = "all", search = "") {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const container = document.querySelector(".tasks-container");
  container.innerHTML = ""; 

  const filtered = tasks.filter(task => {
    const matchFilter = filter === "all" || task.category === filter;
    const matchSearch = task.title.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p class="no-tasks">No tasks found 😴</p>`;
    updateTaskCount();
    return;
  }

  filtered.forEach(task => {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("tasks-list");
    taskDiv.innerHTML = `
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
      <i class="fa-solid fa-star star-icon  ${task.isStarred ? "active" : ""}" onclick="toggleStar(${task.id})"></i>
    `;
    container.appendChild(taskDiv);
  });

  updateTaskCount();
}


function updateTaskCount() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.isCompleted).length;

  document.querySelector(".total").textContent = `${totalTasks} total`;
  document.querySelector(".completed").textContent = `${completedTasks} completed`;
}


function toggleComplete(id) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(task => {
    if (task.id === id) task.isCompleted = !task.isCompleted;
    return task;
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}


function toggleStar(id) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(task => {
    if (task.id === id) task.isStarred = !task.isStarred;
    return task;
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}


function formatDate(dateString) {
  if (!dateString) return "No date";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
