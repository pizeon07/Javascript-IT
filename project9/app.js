const input = document.getElementById("input");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

addBtn.addEventListener("click", function () {
  if (input.value === "") {
    alert("Type something!!");
    return;
  }
  const li = document.createElement("li");
  const delBtn = document.createElement("button");
  li.textContent = input.value;
  li.id = "eid";

  delBtn.innerText = "Delete";
  delBtn.className = "delete";

  //   delBtn.addEventListener("click", function () {
  //     list.removeChild(li);
  //   });

  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.className = "edit";
  list.append(li);
  li.append(delBtn);
  li.append(editBtn);
  li.style.border = "2px solid red";

  input.value = "";
});
// Yo func galat tarika ley garaxu !!! solve it HW
function edit() {
  if (input.value === "") {
    alert("Type something!!");
    return;
  }
  const li = document.getElementById("eid");
  li.textContent = input.value;
  const delBtn = document.createElement("button");
  delBtn.innerText = "Delete";
  delBtn.className = "delete";

  //   delBtn.addEventListener("click", function () {
  //     list.removeChild(li);
  //   });

  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.className = "edit";
  const p = document.createElement("p");
  list.append(li);
  li.append(p);
  li.append(delBtn);
  li.append(editBtn);
  input.value = "";
}

list.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.remove();
  }
  if (e.target.classList.contains("edit")) {
    // e.target.parentElement.edit();
    edit();
  }
});
