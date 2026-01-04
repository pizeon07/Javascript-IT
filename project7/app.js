document.getElementById("Loginform").addEventListener("click", function (e) {
  e.preventDefault();
  let input = document.getElementById("name").value;
  let pw = document.getElementById("password").value;
  let output = document.getElementById("output");

  if (input === "") {
    output.innerText = "Please enter your name..";
    output.style.color = "red";
  } else if (pw.length < 7) {
    output.innerText = "Password should contains atleast 7 digits";
    output.style.color = "red";
  } else {
    output.innerText = "Login successful";
    output.style.color = "green";
  }
});
