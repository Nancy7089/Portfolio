
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    status.textContent = `Thanks, ${name}! Your message has been received.`;
    form.reset();
  });
}
