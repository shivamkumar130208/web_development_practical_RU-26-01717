const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  formStatus.textContent = `Thanks, ${name}! Your message has been recorded locally.`;
  contactForm.reset();
});