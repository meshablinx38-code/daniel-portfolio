// contact.js — Contact form handler using EmailJS

document.addEventListener("DOMContentLoaded", () => {
  // Initialize EmailJS with your public key
  emailjs.init("Yu0mNLE27tB0Tyq2x");

  const form = document.getElementById("contactForm");
  const status = document.getElementById("form-status");
  const btn = form.querySelector("button[type='submit']");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name    = document.getElementById("name").value.trim();
    const email   = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      status.textContent = "⚠ Please fill in all required fields.";
      status.style.color = "#f06";
      return;
    }

    // Disable button while sending
    btn.disabled = true;
    btn.textContent = "Sending...";
    status.textContent = "";

    const templateParams = {
      name:    name,
      email:   email,
      subject: subject || "Portfolio Contact Form",
      message: message
    };

    try {
      await emailjs.send(
        "service_qgf0o9j",
        "template_rsqfsjo",
        templateParams
      );
      status.textContent = "✓ Message sent! I'll get back to you soon.";
      status.style.color = "var(--accent)";
      form.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      status.textContent = "✗ Something went wrong. Please email me directly.";
      status.style.color = "#f06";
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    }
  });
});