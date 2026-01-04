let pw = document.getElementById("password");
let strength = document.getElementById("strength");
let button = document.querySelector("button");
console.log(pw.textContent.length);
function togglePassword() {
  if (pw.type == "password") {
    pw.type = "text";
    button.innerText = "Hide";
  } else {
    pw.type = "password";
    button.innerText = "Show";
  }

  if (pw.value.length === 0) {
    strength.innerText = "";
  } else if (pw.value.length < 5) {
    strength.innerText = "Weak password";
    strength.style.color = "Red";
  } else if (5 < pw.value.length && pw.value.length < 7) {
    strength.innerText = "Medium password";
    strength.style.color = "Yellow";
  } else if (pw.value.length > 7) {
    strength.innerText = "Strong password";
    strength.style.color = "Green";
  }
}
