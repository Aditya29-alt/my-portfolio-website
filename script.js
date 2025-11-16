// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});

// Navbar scroll effect
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("shadow-lg", "bg-white/95");
    } else {
        navbar.classList.remove("shadow-lg", "bg-white/95");
    }
});

// Contact form (basic)
document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Message Sent!");
});
