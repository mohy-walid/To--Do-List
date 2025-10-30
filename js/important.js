const addTask = document.getElementById('add-task');
addTask.addEventListener('click', () => {
    window.location.href = '../page/addTask.html';
});

function displayImportantTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const importantTasks = tasks.filter(task => task.isStarred);
    const container = document.querySelector('.tasks-container');
    container.innerHTML = '';

    if (importantTasks.length === 0) {
        container.innerHTML = `<p class="empty-msg">No starred tasks yet ⭐</p>`;
    } else {
        importantTasks.forEach(task => {
            const taskHTML = document.createElement('div');
            taskHTML.classList.add('tasks-list');
            taskHTML.innerHTML = `
                <div class="chec-main">
                    <input type="checkbox" ${task.isCompleted ? 'checked' : ''} onchange="toggleComplete(${task.id})">
                    <div class="calender-task">
                        <p class="${task.isCompleted ? 'completed-text' : ''}">${task.title}</p>
                        <div class="calender-icon">
                            <i class="fa-regular fa-calendar"></i>
                            <span>${formatDate(task.dueDate)}</span>
                        </div>
                    </div>
                </div>
                <i class="fa-solid fa-star star-icon ${task.isStarred ? 'active' : ''}" onclick="toggleStar(${task.id})"></i>
            `;
            container.appendChild(taskHTML);
        });
    }

    updateImportantCount();
    updateProgressBar();
}

function updateImportantCount() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const importantTasks = tasks.filter(task => task.isStarred);
    const completed = importantTasks.filter(task => task.isCompleted).length;

    document.querySelector('.total').textContent = `${importantTasks.length} tasks`;
    document.querySelector('.completed').textContent = `${completed} completed`;
}

function updateProgressBar() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const importantTasks = tasks.filter(task => task.isStarred);
    const completed = importantTasks.filter(task => task.isCompleted).length;

    const percent = importantTasks.length > 0 ? (completed / importantTasks.length) * 100 : 0;

   
    const progressText = document.getElementById('progress-text');
    progressText.textContent = `${completed} of ${importantTasks.length} completed`;
}

function toggleComplete(taskId) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks = tasks.map(task => {
        if (task.id === taskId) task.isCompleted = !task.isCompleted;
        return task;
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
    displayImportantTasks();
}

function toggleStar(taskId) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks = tasks.map(task => {
        if (task.id === taskId) task.isStarred = !task.isStarred;
        return task;
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
    displayImportantTasks();
}

function formatDate(dateString) {
    if (!dateString) return 'No date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

document.addEventListener('DOMContentLoaded', displayImportantTasks);
