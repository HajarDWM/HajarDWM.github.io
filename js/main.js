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
const copyStatus = document.getElementById("copy-status");

if (copyEmailBtn) {
  const copyLabel = copyEmailBtn.querySelector(".btn-label");
  const iconCopy = copyEmailBtn.querySelector(".icon-copy");
  const iconCheck = copyEmailBtn.querySelector(".icon-check");
  const originalLabel = copyLabel ? copyLabel.textContent : "";
  let copyResetTimer;

  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.getAttribute("data-email");
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      clearTimeout(copyResetTimer);
      copyEmailBtn.classList.add("copied");
      if (copyLabel) copyLabel.textContent = "Copié";
      if (iconCopy) iconCopy.hidden = true;
      if (iconCheck) iconCheck.hidden = false;
      if (copyStatus) {
        copyStatus.textContent = "Adresse e-mail copiée dans le presse-papiers";
      }
      copyResetTimer = setTimeout(() => {
        copyEmailBtn.classList.remove("copied");
        if (copyLabel) copyLabel.textContent = originalLabel;
        if (iconCopy) iconCopy.hidden = false;
        if (iconCheck) iconCheck.hidden = true;
        if (copyStatus) copyStatus.textContent = "";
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

// ==========================================================================
// Modal Contact Universel (FormSubmit)
// ==========================================================================
const contactModal = document.getElementById("contact-modal");
const openContactBtn = document.getElementById("open-contact-modal");
const closeContactBtn = document.getElementById("close-contact-modal");
const cancelContactBtn = document.getElementById("cancel-contact-modal");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitContactBtn = document.getElementById("submit-contact-btn");

function setModalOpen(isOpen) {
  if (!contactModal) return;
  contactModal.classList.toggle("open", isOpen);
  contactModal.setAttribute("aria-hidden", String(!isOpen));
  if (isOpen) {
    document.getElementById("sender-name")?.focus();
  }
}

openContactBtn?.addEventListener("click", () => setModalOpen(true));
closeContactBtn?.addEventListener("click", () => setModalOpen(false));
cancelContactBtn?.addEventListener("click", () => setModalOpen(false));

contactModal?.addEventListener("click", (e) => {
  if (e.target === contactModal) setModalOpen(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && contactModal?.classList.contains("open")) {
    setModalOpen(false);
  }
});

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!submitContactBtn || !formStatus) return;

    submitContactBtn.disabled = true;
    submitContactBtn.textContent = "Envoi en cours...";
    formStatus.textContent = "";
    formStatus.className = "form-status";

    const formData = new FormData(contactForm);

    try {
      const res = await fetch("https://formsubmit.co/ajax/hajar.dwm@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (res.ok) {
        formStatus.textContent = "Message envoyé avec succès !";
        formStatus.classList.add("success");
        contactForm.reset();
        setTimeout(() => {
          setModalOpen(false);
          formStatus.textContent = "";
        }, 1800);
      } else {
        throw new Error("Erreur serveur");
      }
    } catch {
      formStatus.textContent =
        "Impossible d'envoyer pour le moment. Utilisez hajar.dwm@gmail.com.";
      formStatus.classList.add("error");
    } finally {
      submitContactBtn.disabled = false;
      submitContactBtn.textContent = "Envoyer le message";
    }
  });
}
