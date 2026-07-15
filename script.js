// ===========================
// Landing Page JavaScript
// ===========================

// Sticky Navbar Shadow
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 6px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "0 3px 12px rgba(0,0,0,0.08)";
    }
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Fade-in Animation on Scroll
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

document.querySelectorAll(".about, .services, .contact, .card").forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});

// Hero Button Animation
const heroBtn = document.querySelector(".btn1");

heroBtn.addEventListener("mouseenter", () => {
    heroBtn.style.transform = "scale(1.05)";
});

heroBtn.addEventListener("mouseleave", () => {
    heroBtn.style.transform = "scale(1)";
});

// Welcome Message
window.addEventListener("load", () => {
    console.log("Welcome to Paramjyoti Padhiary's Landing Page!");
});

// Current Year in Footer
const footer = document.querySelector("footer p");

const year = new Date().getFullYear();

footer.innerHTML = `© ${year} Paramjyoti Padhiary | All Rights Reserved.`;