const newsletterForm = document.querySelector(".newsletter-form");
const newsletterEmail = newsletterForm.querySelector("#newsletter-email");
const newsletterStatus = newsletterForm.querySelector(".newsletter-status");

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  newsletterStatus.textContent = "Email format looks valid. Signup is unavailable and no email was sent.";
});

newsletterEmail.addEventListener("input", () => {
  newsletterStatus.textContent = "";
});

newsletterForm.querySelector("button").disabled = false;
