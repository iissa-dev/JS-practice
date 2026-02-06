// ================== SELECT ELEMENTS ==================
let input = document.querySelector(".add-task input"),
  btnAdd = document.querySelector(".plus"),
  spanContent = document.querySelector(".tasks-content"),
  numberOfTasks = document.querySelector(".tasks-count span"),
  numberOfCompletedTask = document.querySelector(".tasks-completed span");

// ================== EVENTS ==================
btnAdd.onclick = addTask;
document.addEventListener("click", function (e) {
  // DELETE TASK
  if (e.target.classList.contains("delete")) {
    let id = e.target.parentNode.dataset.id;
    let tasks = getTasks().filter((t) => t.id != id);

    saveTasks(tasks);
    e.target.parentNode.remove();

    if (spanContent.childElementCount === 0) {
      createNoTaskToShow();
    }

    calculateTasks();
  }

  // TOGGLE COMPLETE
  if (e.target.classList.contains("text-box")) {
    let id = e.target.dataset.id;
    let tasks = getTasks();

    tasks.forEach((t) => {
      if (t.id == id) {
        t.completed = !t.completed;
      }
    });

    saveTasks(tasks);
    e.target.classList.toggle("is-completed");
    calculateTasks();
  }
});

// ================== FUNCTIONS ==================

function addTask() {
  if (input.value.trim() === "") return;

  let noTaskMsg = document.querySelector(".no-task-message");
  if (noTaskMsg) noTaskMsg.remove();

  let tasks = getTasks();

  let task = {
    id: Date.now(),
    message: input.value,
    completed: false,
  };

  tasks.push(task);
  saveTasks(tasks);
  createSpanTaskAndDeleteBtn(task);

  input.value = "";
  input.focus();
  calculateTasks();
}

function createSpanTaskAndDeleteBtn(task) {
  let spanContainer = document.createElement("span");
  let deleteSpan = document.createElement("span");

  spanContainer.className = "text-box";
  spanContainer.dataset.id = task.id;
  spanContainer.textContent = task.message;

  if (task.completed) {
    spanContainer.classList.add("is-completed");
  }

  deleteSpan.className = "delete";
  deleteSpan.textContent = "Delete";

  spanContainer.appendChild(deleteSpan);
  spanContent.appendChild(spanContainer);
}

function createNoTaskToShow() {
  let span = document.createElement("span");
  span.className = "no-task-message";
  span.textContent = "No Tasks To Show";
  spanContent.appendChild(span);
}

function calculateTasks() {
  numberOfTasks.textContent = document.querySelectorAll(
    ".tasks-content .text-box"
  ).length;

  numberOfCompletedTask.textContent = document.querySelectorAll(
    ".tasks-content .is-completed"
  ).length;
}

// ================== LOCAL STORAGE ==================

function getTasks() {
  return JSON.parse(localStorage.getItem("Tasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("Tasks", JSON.stringify(tasks));
}

// ================== LOAD ON REFRESH ==================

window.onload = function () {
  input.focus();

  let tasks = getTasks();

  if (tasks.length === 0) {
    createNoTaskToShow();
    return;
  }

  tasks.forEach((task) => createSpanTaskAndDeleteBtn(task));
  calculateTasks();
};
