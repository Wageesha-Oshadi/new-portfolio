
// Mobile Menu
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector("#navbar");

menuIcon.addEventListener("click", () => {
    navbar.classList.toggle("active");

    menuIcon.classList.toggle("bx-x");
});

// Close menu after clicking a link
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuIcon.classList.remove("bx-x");
    });
});

// Active navigation while scrolling
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

// Automatic Copyright Year
document.getElementById("year").textContent =
    new Date().getFullYear();


// Contact Form - Formspree Integration

const contactForm = document.getElementById("contact-form");
const sendBtn = document.getElementById("send-btn");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";

    formStatus.textContent = "";

    try {

        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {

            formStatus.textContent =
                "Thank you! Your message has been sent successfully.";

            formStatus.style.color = "#00abf0";

            contactForm.reset();

        } else {

            formStatus.textContent =
                "Oops! Something went wrong. Please try again.";

            formStatus.style.color = "#ff6b6b";
        }

    } catch (error) {

        formStatus.textContent =
            "Network error! Please check your internet connection.";

        formStatus.style.color = "#ff6b6b";
    }

    sendBtn.disabled = false;
    sendBtn.textContent = "Send Message";

});




// Skills Cards Reveal Animation

document.body.classList.add("js-enabled");

const skillCards = document.querySelectorAll(".skill-category");

const skillObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            skillObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

skillCards.forEach(card => {
    skillObserver.observe(card);
});
