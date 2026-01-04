const input = document.getElementById("input");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

addBtn.addEventListener("click", function () {
  if (input.value === "") {
    alert("Type something!!");
    return;
  }
  const li = document.createElement("li");
  li.innerText = input.value;

  const delBtn = document.createElement("button");
  delBtn.innerText = "Delete";

  delBtn.addEventListener("click", function () {
    list.removeChild(li);
  });

  li.appendChild(delBtn);
  list.append(li);

  input.value = "";
});
