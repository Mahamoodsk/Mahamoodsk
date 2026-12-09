const roles = ["data & code", "machine learning", "useful applications", "analytical solutions"];
const roleEl = document.getElementById("typedRole");
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole() {
  if (!roleEl) return;
  const word = roles[roleIndex];
  roleEl.textContent = word.slice(0, charIndex);
  let delay = deleting ? 45 : 85;
  if (!deleting && charIndex < word.length) charIndex++;
  else if (deleting && charIndex > 0) charIndex--;
  else if (!deleting) { deleting = true; delay = 1250; }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 280; }
  window.setTimeout(typeRole, delay);
}
typeRole();

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("sm-theme");
if (savedTheme === "light") document.body.classList.add("light");
if (themeToggle) {
  themeToggle.querySelector(".theme-icon").textContent = document.body.classList.contains("light") ? "☾" : "☼";
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const light = document.body.classList.contains("light");
    localStorage.setItem("sm-theme", light ? "light" : "dark");
    themeToggle.querySelector(".theme-icon").textContent = light ? "☾" : "☼";
  });
}
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navLinks.classList.remove("open")));
}