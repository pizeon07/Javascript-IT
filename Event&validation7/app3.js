let btn = document.getElementById("button");

btn.addEventListener("click", function () {
  let pw = document.getElementById("password").value;
  let output = document.getElementById("output");

  if (pw.length < 6) {
    output.innerText = "Use strong password";
    output.style.color = "red";
  } else {
    output.innerText = "Valid password";
    output.style.color = "green";
  }
});
