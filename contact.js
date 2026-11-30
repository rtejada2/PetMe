const contactName = document.getElementById("contact_nom");
const contactEmail = document.getElementById("contact_email");

function updateContactError(input, message) {
  document.getElementById(input.getAttribute("aria-describedby")).textContent = message;
  if (message) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

contactName.addEventListener("input", () => {
  const name = contactName.value.trim();
  const invalid = name !== "" && !/[\p{L}]/u.test(name);
  const message = invalid ? "Enter a name that includes a letter." : "";
  contactName.setCustomValidity(message);
  updateContactError(contactName, message);
});

contactEmail.addEventListener("input", () => {
  const message = contactEmail.validity.typeMismatch ? "Enter an email address such as name@example.com." : "";
  updateContactError(contactEmail, message);
});

const contactThemeToggle = document.getElementById("darkModeToggle");
const navigationThemeToggle = document.getElementById("switch");

function updateContactThemeToggle() {
  contactThemeToggle.setAttribute("aria-pressed", String(document.body.classList.contains("dark-theme")));
}

contactThemeToggle.addEventListener("click", () => navigationThemeToggle.click());
navigationThemeToggle.addEventListener("click", updateContactThemeToggle);
document.addEventListener("DOMContentLoaded", updateContactThemeToggle);
