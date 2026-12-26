const loader = document.querySelector(".loader");
if (loader) {
  const hideLoader = () => {
    window.setTimeout(() => loader.classList.add("done"), 1350);
  };
  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader, { once: true });
  }
}

// The portfolio has no footer year element; keep this optional.
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const langButton = document.querySelector(".lang-switch");
let language = "en";

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === "fa" ? "rtl" : "ltr";
  document.body.classList.toggle("fa", next === "fa");

  document.querySelectorAll("[data-en][data-fa]").forEach((el) => {
    const value = el.dataset[next];
    if (el.tagName === "H2" && el.closest(".contact-section")) {
      el.innerHTML = value;
    } else {
      el.textContent = value;
    }
  });

  if (langButton) {
    langButton.innerHTML = next === "en" ? "EN <span>/</span> فارسی" : "فارسی <span>/</span> EN";
  }
}

if (langButton) {
  langButton.addEventListener("click", () => setLanguage(language === "en" ? "fa" : "en"));
}

// Reveal sections as they enter the viewport.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));
} else {
  document.querySelectorAll(".reveal").forEach((section) => section.classList.add("visible"));
}

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

const glow = document.querySelector(".cursor-glow");
if (glow) {
  window.addEventListener("pointermove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}
