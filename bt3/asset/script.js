const initialTodos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
  { id: 5, task: "Mua phong bao lì xì", done: false },
  { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];

const todoList = document.getElementById("todoList");

let todos = [];

const saveToStorage = () => {
  localStorage.setItem("myTodos", JSON.stringify(todos));
};

const renderTodos = () => {
  todoList.innerHTML = "";

  todos.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("todo-item");

    if (item.done) {
      div.classList.add("done");
    }

    const circle = document.createElement("div");
    circle.classList.add("circle");

    const text = document.createElement("span");
    text.textContent = item.task;

    div.appendChild(circle);
    div.appendChild(text);

    div.addEventListener("click", () => {
      item.done = !item.done;
      saveToStorage();
      renderTodos();
    });

    todoList.appendChild(div);
  });
};

window.addEventListener("load", () => {
  const saved = localStorage.getItem("myTodos");

  if (saved) {
    todos = JSON.parse(saved);
  } else {
    todos = initialTodos;
    saveToStorage();
  }

  renderTodos();
});
