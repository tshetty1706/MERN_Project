const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
const navigationLinks = document.querySelectorAll(".primary-nav a");
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const yearElement = document.querySelector("#current-year");

const closeMenu = () => {
  menuButton?.setAttribute("aria-expanded", "false");
  navigation?.classList.remove("is-open");
  document.body.classList.remove("menu-open");
};

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation?.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    closeMenu();
  }
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (contactForm.checkValidity()) {
    formStatus.textContent = "Input is valid. Connect a backend or form service to deliver messages.";
  } else {
    contactForm.reportValidity();
  }
});

if (yearElement) {
  yearElement.textContent = `${new Date().getFullYear()}`;
}
