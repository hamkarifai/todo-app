let todos = JSON.parse(localStorage.getItem("todos")) || [];
let filterToday = false;

const form = document.getElementById("todo-form");
const input = document.getElementById("task-input");
const priority = document.getElementById("priority");
const todoList = document.getElementById("todo-list");
const doneList = document.getElementById("done-list");
const deleteAllBtn = document.getElementById("delete-all");
const timeEl = document.getElementById("time");

const usernameInput = document.getElementById("username-input");
const usernameDisplay = document.getElementById("username-display");

// USER
const savedUser = localStorage.getItem("username");
if (savedUser) {
  usernameDisplay.innerText = savedUser;
  usernameInput.style.display = "none";
}

usernameInput.addEventListener("change", () => {
  const name = usernameInput.value.trim();
  if (!name) return;
  localStorage.setItem("username", name);
  usernameDisplay.innerText = name;
  usernameInput.style.display = "none";
});

// TIME
function updateTime() {
  const now = new Date();
  timeEl.innerText = now.toLocaleString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
updateTime();

// ADD TASK
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const text = input.value.trim();
  if (!text) {
    alert("Task tidak boleh kosong!");
    return;
  }

  const now = new Date();

  const task = {
    id: Date.now(),
    text,
    priority: priority.value,
    date: now.toLocaleDateString(),
    day: now.toLocaleString("id-ID", { weekday: "long" }),
    createdAt: now.getTime(),
    done: false,
  };

  todos.push(task);
  save();
  input.value = "";
  renderTodos();
});

// SAVE
function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// RENDER
function renderTodos() {
  todoList.innerHTML = "";
  doneList.innerHTML = "";

  const today = new Date().toLocaleDateString();

  todos.forEach((todo) => {
    if (filterToday && todo.date !== today) return;

    const li = document.createElement("li");
    li.classList.add(todo.priority);

    // overdue = lebih dari 1 hari
    if (!todo.done && Date.now() - todo.createdAt > 86400000) {
      li.classList.add("overdue");
    }

    const left = document.createElement("div");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;

    checkbox.addEventListener("change", () => {
      todo.done = !todo.done;
      save();
      renderTodos();
    });

    const text = document.createElement("span");
    text.innerText = `${todo.text} - ${todo.day}, ${todo.date}`;

    if (todo.done) text.classList.add("done");

    left.appendChild(checkbox);
    left.appendChild(text);

    const delBtn = document.createElement("button");
    delBtn.innerText = "X";

    delBtn.onclick = () => {
      todos = todos.filter((t) => t.id !== todo.id);
      save();
      renderTodos();
    };

    li.appendChild(left);
    li.appendChild(delBtn);

    if (todo.done) {
      doneList.appendChild(li);
    } else {
      todoList.appendChild(li);
    }
  });
}

// DELETE ALL
deleteAllBtn.addEventListener("click", () => {
  todos = [];
  save();
  renderTodos();
});

// FILTER
document.getElementById("filter-today").onclick = () => {
  filterToday = true;
  renderTodos();
};

document.getElementById("show-all").onclick = () => {
  filterToday = false;
  renderTodos();
};

// INIT
renderTodos();
