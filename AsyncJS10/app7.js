const btn = document.getElementById("loadBtn");
const list = document.getElementById("userList");

btn.addEventListener("click", async function () {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();

    list.innerHTML = "";

    users.forEach((user) => {
      const li = document.createElement("li");
      li.innerText = user.name;
      list.appendChild(li);
    });
  } catch (error) {
    list.innerText = "Error loading users";
  }
});