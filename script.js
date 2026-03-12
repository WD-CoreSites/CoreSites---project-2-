// Set the current year in the footer
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();

// Handle the contact form (fake submit for now)
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  status.textContent = "Thanks for reaching out! This form is a demo for my portfolio.";
  form.reset();
});