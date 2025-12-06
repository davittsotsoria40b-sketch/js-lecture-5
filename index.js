

const textarea = document.getElementById("message");
const counter = document.getElementById("counter");
const max = 100;

textarea.addEventListener("input", function () {
  let text = textarea.value;

  if (text.length > max) {
    textarea.value = text.slice(0, max);
    text = textarea.value;
  }

  counter.textContent = `სიმბოლოები: ${text.length} / ${max}`;
  counter.style.color = text.length === max ? "red" : "black";
});



const body = document.body;
const btn = document.getElementById("color-Btn");

let isDark = false;

btn.addEventListener("click", function () {
  isDark = !isDark;

  if (isDark) {
    body.classList.add("dark-mode");
    body.classList.remove("light-mode");

    btn.classList.add("dark-mode");
    btn.classList.remove("light-mode");

    btn.textContent = "Light Mode ☀️";
  } else {
    body.classList.add("light-mode");
    body.classList.remove("dark-mode");

    btn.classList.add("light-mode");
    btn.classList.remove("dark-mode");

    btn.textContent = "Dark Mode 🌙";
  }
});

