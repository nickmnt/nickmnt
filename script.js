const email = "nick.moeintaghavi@gmail.com";
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = [...document.querySelectorAll("main section[id]")];
const year = document.querySelector("[data-year]");
const copyEmailButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector("[data-copy-status]");
year.textContent = new Date().getFullYear();

if (window.matchMedia && window.matchMedia("(max-width: 560px)").matches) {
  document.querySelectorAll(".skills-group").forEach((group) => group.removeAttribute("open"));
}

function setNavOpen(isOpen) {
  if (!header || !navToggle) return;

  header.classList.toggle("nav-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
}

if (header && navToggle) {
  navToggle.addEventListener("click", () => {
    const opening = !header.classList.contains("nav-open");
    setNavOpen(opening);
    if (opening) navLinks[0].focus();
  });

  header.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setNavOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("nav-open")) {
      setNavOpen(false);
      navToggle.focus();
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (header.classList.contains("nav-open") && !header.contains(event.target)) {
      setNavOpen(false);
    }
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setNavOpen(false);
    setActiveNavLink(link);
  });
});

/* ---------- Active nav highlighting ---------- */

function setActiveNavLink(link) {
  navLinks.forEach((candidate) => {
    candidate.classList.toggle("is-active", candidate === link);
  });
}

if (copyEmailButton) {
  copyEmailButton.addEventListener("click", async (event) => {
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(email);
      button.textContent = document.documentElement.lang === "fr" ? "Copié" : "Copied";
      button.classList.add("is-copied");
      if (copyStatus) {
        copyStatus.textContent = document.documentElement.lang === "fr" ? "Adresse courriel copiée." : "Email copied to clipboard.";
        copyStatus.classList.add("is-shown");
      }
    } catch {
      button.textContent = email;
      if (copyStatus) {
        copyStatus.textContent = email;
        copyStatus.classList.add("is-shown");
      }
    }

    window.setTimeout(() => {
      button.textContent = document.documentElement.lang === "fr" ? "Copier le courriel" : "Copy email";
      button.classList.remove("is-copied");
      if (copyStatus) {
        copyStatus.classList.remove("is-shown");
        /* Clear the text only after the fade-out finishes. */
        window.setTimeout(() => {
          copyStatus.textContent = "";
        }, 300);
      }
    }, 1800);
  });
}

function syncActiveSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const current = atEnd ? sections.at(-1) : sections.findLast(
    section => section.getBoundingClientRect().top <= header.offsetHeight + 48
  );
  setActiveNavLink(navLinks.find(link => link.hash === "#" + current?.id));
}

window.addEventListener("scroll", syncActiveSection, { passive: true });
window.addEventListener("resize", syncActiveSection);
syncActiveSection();
