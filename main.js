// ====== SET CURRENT YEAR IN FOOTER ======
const yearSpan = document.getElementById("year");
if (yearSpan) {
  const currentYear = new Date().getFullYear();
  yearSpan.textContent = currentYear;
}

// ====== SMOOTH SCROLL FOR NAV LINKS ======
const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    // prevent normal jump
    event.preventDefault();

    const targetId = link.getAttribute("href").substring(1); // remove "#"
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 70, // adjust for header height
        behavior: "smooth",
      });
    }
  });
});

// ====== SIMPLE CONTACT FORM HANDLING ======
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault(); // prevent page from refreshing

    // Get values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Very basic validation
    if (!name || !email || !message) {
      alert("Please fill out all fields before submitting.");
      return;
    }

    // For now, just show a success message
    alert("Thank you, " + name + "! Your message has been received.");

    // Clear the form
    contactForm.reset();
  });
}
