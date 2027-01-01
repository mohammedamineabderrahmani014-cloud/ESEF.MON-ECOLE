const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const navigationLinks = navigation.querySelectorAll("a");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const name = contactForm.elements.nom.value.trim();
  formStatus.textContent = `Merci ${name}, votre message de démonstration est prêt. Il n’a pas été envoyé à l’école.`;
  contactForm.reset();
});
