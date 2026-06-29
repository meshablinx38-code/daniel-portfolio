// skills.js — Animate skill bars when in view

document.addEventListener("DOMContentLoaded", () => {
  const skillItems = document.querySelectorAll(".skill-item");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const item = entry.target;
        const level = item.getAttribute("data-level");
        const fill = item.querySelector(".skill-fill");
        if (fill) {
          fill.style.width = level + "%";
        }
        observer.unobserve(item);
      }
    });
  }, { threshold: 0.3 });

  skillItems.forEach(item => observer.observe(item));
});