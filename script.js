const loader = document.querySelector(".loader");
window.addEventListener("load", () => setTimeout(() => loader.classList.add("done"), 550));

const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const langButton = document.querySelector(".lang-switch");
let language = "en";
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === "fa" ? "rtl" : "ltr";
  document.body.classList.toggle("fa", next === "fa");
  document.querySelectorAll("[data-en][data-fa]").forEach((el) => {
    const value = el.dataset[next];
    if (el.tagName === "H2" && el.closest(".contact-section")) el.innerHTML = value;
    else el.textContent = value;
  });
  langButton.innerHTML = next === "en" ? "EN <span>/</span> فارسی" : "فارسی <span>/</span> EN";
}
langButton.addEventListener("click", () => setLanguage(language === "en" ? "fa" : "en"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => nav.classList.remove("open")));

const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
}, { passive: true });
