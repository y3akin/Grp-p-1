let btn = document.getElementById("btn");
let task = document.getElementById("task");
let yea_list = document.getElementById("list");

btn.addEventListener("click", () => {
  if (task.value.trim() == "") {
    alert("Input required!");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `${task.value} <button class="delBtn">X</button>`;
  yea_list.appendChild(li);

  saveTask(task.value);

  li.querySelector(".delBtn").addEventListener("click", () => {
    li.remove();
  });

  task.value = "";
});

// === Save task to localStorage ===
function saveTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
