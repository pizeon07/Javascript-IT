let btn = document.getElementById("button");

btn.addEventListener("click", function () {
  let input = document.getElementById("name").value;
  let output = document.getElementById("output");

  if (input === "") {
    output.innerText = "Please  enter your name";
    output.style.color = "red";
  } else {
    output.innerText = input;
    output.style.color = "Green";
  }
});
