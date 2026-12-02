// ==========================================================================
// Theme Toggle (Mode Clair / Mode Sombre)
// ==========================================================================
const rootElement = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");
const THEME_KEY = "portfolio-theme";

function applyTheme(theme) {
  rootElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
}

// Charger le thème sauvegardé ou la préférence système
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === "dark" || savedTheme === "light") {
  applyTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
  applyTheme("dark");
} else {
  applyTheme("light");
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
}

// ==========================================================================
// Menu Mobile
// ==========================================================================
const menuToggleBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggleBtn && navLinks) {
  menuToggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// ==========================================================================
// Copier l'e-mail
// ==========================================================================
const copyEmailBtn = document.getElementById("copy-email-btn");

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.getAttribute("data-email");
    if (!email) return;

    const originalHTML = copyEmailBtn.innerHTML;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.classList.add("copied");
      copyEmailBtn.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
      setTimeout(() => {
        copyEmailBtn.classList.remove("copied");
        copyEmailBtn.innerHTML = originalHTML;
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// ==========================================================================
// Lien actif dans la barre de navigation au défilement
// ==========================================================================
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

if (sections.length > 0 && navItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navItems.forEach((item) => {
            item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

// ==========================================================================
// Année dynamique dans le footer
// ==========================================================================
const yearSpan = document.getElementById("current-year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
