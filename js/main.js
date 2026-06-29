// main.js — Navigation, scroll effects, project filter, fade-ins

document.addEventListener("DOMContentLoaded", () => {

  // ---- Navbar scroll effect ----
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });

  // ---- Mobile nav toggle ----
  const toggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  toggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  // Close on link click
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // ---- Active nav link on scroll ----
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a");

  const activateNav = () => {
    let current = "";
    sections.forEach(sec => {
      const top = sec.offsetTop - 80;
      if (window.scrollY >= top) current = sec.getAttribute("id");
    });
    navItems.forEach(a => {
      a.classList.remove("active");
      if (a.getAttribute("href") === "#" + current) a.classList.add("active");
    });
  };
  window.addEventListener("scroll", activateNav);
  activateNav();

  // ---- Fade-in on scroll ----
  const fadeEls = document.querySelectorAll(
    ".project-card, .skill-category, .timeline-item, .edu-card, .fact, .about-text"
  );
  fadeEls.forEach(el => el.classList.add("fade-in"));

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  fadeEls.forEach(el => fadeObserver.observe(el));

  // ---- Project filter ----
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const cats = card.getAttribute("data-category") || "";
        const show = filter === "all" || cats.includes(filter);
        card.style.opacity = show ? "1" : "0.2";
        card.style.pointerEvents = show ? "auto" : "none";
        card.style.transform = show ? "" : "scale(0.97)";
      });
    });
  });

  // ---- Footer year ----
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});

// Phase 3: Animate section titles on scroll
const titles = document.querySelectorAll(".section-title");
const titleObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      titleObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
titles.forEach(t => titleObserver.observe(t));