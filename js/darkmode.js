const html = document.querySelector("html");
const btn = document.querySelector("#darkmode");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  html.classList.add("dark");
  btn.textContent = "Light mode";
} else {
  html.classList.remove("dark");
  btn.textContent = "Dark mode";
}

function toggleTheme() {
  html.classList.toggle("dark");

  if (html.classList.contains("dark")) {
    btn.textContent = "Light mode";
    localStorage.setItem("theme", "dark");
  } else {
    btn.textContent = "Dark mode";
    localStorage.setItem("theme", "light");
  }
}

btn.addEventListener("click", toggleTheme);
