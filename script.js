
const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("theme");
const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
const initialTheme = savedTheme === "light" || savedTheme === "dark"
  ? savedTheme
  : systemPrefersLight ? "light" : "dark";

document.documentElement.dataset.theme = initialTheme;

function updateThemeToggle(theme) {
  const isDark = theme === "dark";
  themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

updateThemeToggle(initialTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("theme", nextTheme);
  updateThemeToggle(nextTheme);
});

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 12);
}, { passive: true });

window.addEventListener("pointermove", (event) => {
  document.body.style.setProperty("--mouse-x", `${event.clientX}px`);
  document.body.style.setProperty("--mouse-y", `${event.clientY}px`);
}, { passive: true });

const revealElements = document.querySelectorAll(
  "section .section-title, section p, .home h1, .home h2, .home .btn, .skills .card, .project-container .project-card"
);

revealElements.forEach((element) => element.classList.add("reveal"));
document.body.classList.add("reveal-ready");

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: "0px 0px -40px"
});

revealElements.forEach((element) => revealObserver.observe(element));

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, {
  rootMargin: "-35% 0px -55% 0px"
});

sections.forEach((section) => sectionObserver.observe(section));

document.querySelectorAll(".project-button").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");
    const details = card.querySelector(".project-details");
    const isOpen = card.classList.toggle("open");

    button.setAttribute("aria-expanded", String(isOpen));
    button.textContent = isOpen ? "Hide Details" : "View Details";
    details.setAttribute("aria-hidden", String(!isOpen));
  });
});