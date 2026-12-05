document.getElementById("news")?.addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("news-msg").textContent = "Thanks for subscribing! (demo only, not stored)";
  e.target.reset();
});
document.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => {
  document.getElementById("menu").checked = false;
}));
