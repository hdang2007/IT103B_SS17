const initialTodos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
  { id: 5, task: "Mua phong bao lì xì", done: false },
  { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];

const todoList = document.getElementById("todoList");
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");

let todos = [];

const saveToStorage = () => {
  localStorage.setItem("myTodos", JSON.stringify(todos));
};

const renderTodos = () => {
  todoList.innerHTML = "";

  todos.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("todo-item");
    div.style.display = "flex";
    div.style.justifyContent = "space-between";
    div.style.alignItems = "center";

    if (item.done) {
      div.classList.add("done");
    }

    const left = document.createElement("div");
    left.style.display = "flex";
    left.style.alignItems = "center";
    left.style.gap = "15px";

    const circle = document.createElement("div");
    circle.classList.add("circle");

    const text = document.createElement("span");
    text.textContent = item.task;

    left.appendChild(circle);
    left.appendChild(text);

    const actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.gap = "10px";

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.style.border = "none";
    editBtn.style.background = "transparent";
    editBtn.style.cursor = "pointer";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.style.border = "none";
    deleteBtn.style.background = "transparent";
    deleteBtn.style.cursor = "pointer";

    editBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      const input = document.createElement("input");
      input.type = "text";
      input.value = item.task;
      input.style.flex = "1";

      left.replaceChild(input, text);

      input.focus();
      input.select();

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const newValue = input.value.trim();
          if (!newValue) {
            alert("Tên công việc không được để trống");
            return;
          }
          item.task = newValue;
          saveToStorage();
          renderTodos();
        }

        if (e.key === "Escape") {
          renderTodos();
        }
      });
    });

    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      const isConfirm = window.confirm(
        "Bạn có chắc muốn xóa công việc này không?",
      );
      if (!isConfirm) return;

      todos = todos.filter((todo) => todo.id !== item.id);
      saveToStorage();
      renderTodos();
    });

    div.addEventListener("click", () => {
      item.done = !item.done;
      saveToStorage();
      renderTodos();
    });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    div.appendChild(left);
    div.appendChild(actions);

    todoList.appendChild(div);
  });
};

const addTodo = () => {
  const value = todoInput.value.trim();
  if (!value) return;

  const newTodo = {
    id: Date.now(),
    task: value,
    done: false,
  };

  todos.push(newTodo);
  saveToStorage();
  renderTodos();
  todoInput.value = "";
};

addBtn.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});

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
