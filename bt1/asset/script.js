const todos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa", done: false },
];

const todoList = document.querySelector("#todoList");

const renderTodos = (data) => {
  todoList.innerHTML = "";

  data.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("todo-item");

    const left = document.createElement("div");
    left.classList.add("todo-left");

    const icon = document.createElement("span");
    icon.classList.add("todo-icon");
    icon.textContent = "🌸";

    const task = document.createElement("span");
    task.textContent = item.task;

    const status = document.createElement("span");
    status.classList.add("todo-status");
    status.textContent = item.done ? "Đã làm" : "Chưa làm";

    left.appendChild(icon);
    left.appendChild(task);

    div.appendChild(left);
    div.appendChild(status);

    todoList.appendChild(div);
  });
};

window.addEventListener("load", () => {
  const saved = localStorage.getItem("myTodos");

  if (!saved) {
    renderTodos(todos);
    localStorage.setItem("myTodos", JSON.stringify(todos));
  } else {
    renderTodos(JSON.parse(saved));
  }
});
