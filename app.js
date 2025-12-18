// Getting Variables.
const todoInput = document.querySelector(".todo-input");
const todoButton = document.querySelector(".todo-button");
const todoList = document.querySelector(".todo-list");
const todoFilter = document.querySelector(".filter-todo");

document.addEventListener("DOMContentLoaded", function (e) {
  getTodo();
});
todoButton.addEventListener("click", addTodo);
todoList.addEventListener("click", deleteCheck);
todoFilter.addEventListener("click", filterTodo);

// For Adding Todo.
function addTodo(e) {
  // Creating LI Element
  const todoDiv = document.createElement("div");
  todoDiv.className = "todo";
  const todos = document.createElement("li");
  todos.className = "todo-item";
  setTodos(todoInput.value);
  todos.appendChild(document.createTextNode(todoInput.value));
  todoDiv.appendChild(todos);
  todoInput.value = "";

  // Creating Complete-Button
  const completeBtn = document.createElement("button");
  completeBtn.className = "complete-btn";
  completeBtn.innerHTML = '<i class="fas fa-check"></i> ';
  todoDiv.appendChild(completeBtn);

  // Creating Trash-Button
  const trashBtn = document.createElement("button");
  trashBtn.className = "trash-btn";
  trashBtn.innerHTML = '<i class="fas fa-trash"></i> ';
  todoDiv.appendChild(trashBtn);
  todoList.appendChild(todoDiv);

  e.preventDefault();
}

// For Deleting Todo.
function deleteCheck(e) {
  // Delete Functionalities.
  const items = e.target;
  if (items.className == "trash-btn") {
    const todo = items.parentElement;
    todo.classList.add("fall");
    removeTodo(todo);
    // This Event Listener is used for Animations.
    todo.addEventListener("transitionend", function () {
      todo.remove();
    });
  }
  // Completed Gunctionality
  if (items.className == "complete-btn") {
    const todo = items.parentElement;
    todo.classList.toggle("completed");
  }

  e.preventDefault();
}

// For filtering Todo.
function filterTodo(e) {
  const todos = todoList.childNodes;
  // console.log(todos);
  todos.forEach(function (todo) {
    switch (e.target.value) {
      case "all":
        todo.style.display = "flex";
        break;
      case "completed":
        if (todo.classList.contains("completed")) {
          todo.style, (display = "flex");
        } else {
          todo.style.display = "none";
        }
        break;
      case "uncompleted":
        if (!todo.classList.contains("completed")) {
          todo.style, (display = "flex");
        } else {
          todo.style.display = "none";
        }
        break;
      default:
        console.log(e.target.value);
    }
  });

  e.preventDefault();
}

// To set Todos In Local Storage.
function setTodos(todo) {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }
  todos.push(todo);
  // Setting to LocalStorage.
  localStorage.setItem("todos", JSON.stringify(todos));
}

// To get from localStorage.
function getTodo() {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }
  todos.forEach(function (todo) {
    const todoDiv = document.createElement("div");
    todoDiv.className = "todo";
    const todos = document.createElement("li");
    todos.className = "todo-item";
    todos.appendChild(document.createTextNode(todo));
    todoDiv.appendChild(todos);
    todoInput.value = "";

    // Creating Complete-Button
    const completeBtn = document.createElement("button");
    completeBtn.className = "complete-btn";
    completeBtn.innerHTML = '<i class="fas fa-check"></i> ';
    todoDiv.appendChild(completeBtn);

    // Creating Trash-Button
    const trashBtn = document.createElement("button");
    trashBtn.className = "trash-btn";
    trashBtn.innerHTML = '<i class="fas fa-trash"></i> ';
    todoDiv.appendChild(trashBtn);
    todoList.appendChild(todoDiv);
  });
}

// For Removinf Todo From localStorage Which is Deleted in UI.
function removeTodo(todo) {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }
  const todoIndex = todo.children[0].innerText;
  todos.splice(todos.indexOf(todoIndex), 1);
  localStorage.setItem("todos", JSON.stringify(todos));
}
