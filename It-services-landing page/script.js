const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  formMsg.textContent = "Thank you! Your message has been sent.";
  form.reset();
});


/* Mobile menu toggle style */
document.addEventListener("DOMContentLoaded", () => {
  if (window.innerWidth < 768) {
    navLinks.style.display = "none";
  }
});

navLinks.classList.toggle = function () {
  this.style.display =
    this.style.display === "flex" || this.style.display === "block"
      ? "none"
      : "block";
};
