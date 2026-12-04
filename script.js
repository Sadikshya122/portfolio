// Mobile Navigation Menu

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.textContent = isOpen ? "Close" : "Menu";

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// for theme toggle
// Theme Toggle

const themeToggle = document.querySelector(".theme-toggle");

// Check the saved theme when the page loads
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
}

if (themeToggle) {
    // Update button text based on the current theme
    themeToggle.textContent =
        document.body.classList.contains("dark-theme")
        ? "Light Mode"
        : "Dark Mode";

    themeToggle.setAttribute(
        "aria-pressed",
        document.body.classList.contains("dark-theme")
    );

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-theme");

        const isDarkTheme =
            document.body.classList.contains("dark-theme");

        // Save the selected theme
        localStorage.setItem("theme", isDarkTheme ? "dark" : "light");

        themeToggle.textContent =
            isDarkTheme ? "Light Mode" : "Dark Mode";

        themeToggle.setAttribute("aria-pressed", isDarkTheme);
    });
}

// Contact Form Validation

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const subject = document.querySelector("#subject").value.trim();
        const message = document.querySelector("#message").value.trim();

        if (!name || !email || !subject || !message) {
            formFeedback.textContent = "Please fill in all fields.";
            return;
        }

        formFeedback.textContent = "Thank you! Your message is ready.";

        contactForm.reset();
    });
}
