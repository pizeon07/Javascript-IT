function toggleText() {
  let text = document.getElementById("text");
  let button = document.querySelector("button");

  if (text.style.display == "none") {
    text.style.display = "block";
    button.innerText = "Hide";
  } else {
    text.style.display = "none";
    button.innerText = "Show";
  }
}
