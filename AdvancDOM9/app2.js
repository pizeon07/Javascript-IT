const input = document.getElementById("input");
const button = document.getElementById("btn");
const list = document.getElementById("list");

button.addEventListener("click", function () {
  if (input.value === "") {
    alert("Please enter something");
    return;
  }

  const li = document.createElement("li");
  li.innerText = input.value;

  list.appendChild(li);

  input.value = "";
});
