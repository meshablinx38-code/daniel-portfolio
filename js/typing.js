// typing.js — Typewriter effect for hero roles

const roles = [
  "Cybersecurity Student",
  "Penetration Tester",
  "Full-Stack Developer",
  "Network Security Enthusiast",
  "Freelance Tech & Creative"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const el = document.getElementById("typed-roles");

function type() {
  if (!el) return;

  const current = roles[roleIndex];

  if (isDeleting) {
    el.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    el.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    delay = 1800; // pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(type, delay);
}

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(type, 800);
});