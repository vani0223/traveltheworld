const button = document.getElementById("themeToggle");

button.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  button.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});
