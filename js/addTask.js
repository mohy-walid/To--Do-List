
document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.querySelector(".add-btn");
  const cancelBtn = document.querySelector(".cancel-btn");
  const taskForm = document.getElementById("taskForm");

  addBtn.addEventListener("click", function (e) {
    e.preventDefault();

   
    const title = document.getElementById("Title").value.trim();
    const description = document.querySelector("textarea").value.trim();
    const dueDate = document.querySelector('input[type="date"]').value;
    const priorityEl = document.querySelector(".form-select-options .active");
    const priority = priorityEl ? priorityEl.textContent : "Medium";
    const tags = document.getElementById("Tags").value.trim();
    const status = document.querySelector(".status").value;
    const category = document.getElementById("Category").value;

    
    if (title === "") {
      alert("من فضلك أدخل عنوان المهمة 📝");
      return;
    }


    const newTask = {
      id: Date.now(),
      title,
      description,
      dueDate,
      priority,
      tags,
      status,
      category,
      isStarred: false,
      isCompleted: false,
    };


    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));


    alert("✅ تم إضافة المهمة بنجاح!");


    setTimeout(() => {
      window.location.href = "../index.html";
    }, 400);
  });


  cancelBtn.addEventListener("click", () => {
    taskForm.classList.add("hide");
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 300);
  });

  document.querySelectorAll(".priority-option").forEach(option => {
    option.addEventListener("click", () => {
      document.querySelectorAll(".priority-option").forEach(o => o.classList.remove("active"));
      option.classList.add("active");
    });
  });
});
