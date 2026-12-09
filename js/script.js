/* ==========================================
   STICKY HEADER SHADOW
========================================== */

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.10)";
        header.style.background = "rgba(255,255,255,.97)";

    } else {

        header.style.boxShadow = "none";
        header.style.background = "rgba(255,255,255,.95)";

    }

});

/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const href = this.getAttribute("href");

        // Ignore links like href="#"
        if (href === "#") {
            return;
        }

        e.preventDefault();

        const target = document.querySelector(href);

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

/* ==========================================
   ACTIVE NAVIGATION
========================================== */

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link=>{

    link.addEventListener("click",function(){

        navLinks.forEach(item=>item.classList.remove("active"));

        this.classList.add("active");

    });

});
/* ==========================================
   MOBILE MENU
========================================== */

// On phones the links collapse behind a menu button (see responsive.css).

const menuToggle = document.querySelector(".menu-toggle");

const navMenu = document.querySelector(".nav-menu");

function setMenuOpen(isOpen){

    navMenu.classList.toggle("open", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");

}

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        setMenuOpen(!navMenu.classList.contains("open"));

    });

    // Close after choosing a section, on Escape, or on a tap outside the header.

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => setMenuOpen(false));

    });

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape" && navMenu.classList.contains("open")) {

            setMenuOpen(false);

            menuToggle.focus();

        }

    });

    document.addEventListener("click", (e) => {

        if (!e.target.closest("header")) setMenuOpen(false);

    });

    // Reset if the screen grows past the phone layout while the menu is open.

    window.matchMedia("(min-width:577px)").addEventListener("change", (e) => {

        if (e.matches) setMenuOpen(false);

    });

}

/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const backToTop = document.createElement("a");

backToTop.href = "#";

backToTop.className = "back-to-top";

backToTop.setAttribute("aria-label", "Back to top");

backToTop.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        backToTop.classList.add("show");

    }

    else{

        backToTop.classList.remove("show");

    }

});

/* ==========================================
   SCROLL REVEAL ANIMATION
========================================== */

const revealElements = document.querySelectorAll(

"section,.service-card,.portfolio-card,.testimonial-card"

);

function reveal(){

    revealElements.forEach(element=>{

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        if(revealTop < windowHeight-100){

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();
/* ==========================================
   CURRENT YEAR
========================================== */

const year = new Date().getFullYear();

const footer = document.querySelector(".footer-bottom p");

if(footer){

footer.textContent=`© ${year} Hadia Hassan. Demo project, not the official DecodeLabs website.`;

}
/* ==========================================
   ANIMATED COUNTERS
========================================== */

const counters = document.querySelectorAll(".stat-box h2");

const animateCounter = (counter) => {

    const target = parseInt(counter.innerText);

    let count = 0;

    const increment = Math.ceil(target / 100);

    const updateCounter = () => {

        count += increment;

        if (count < target) {

            counter.innerText = count + "+";

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText = target + "+";

        }

    };

    updateCounter();

};

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            animateCounter(entry.target);

            counterObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => counterObserver.observe(counter));

/* ==========================================
   CONTACT FORM
========================================== */

// There is no backend, so the form is a demo. It says so plainly and keeps
// what the visitor typed, rather than pretending the message was sent.

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    const formStatus = contactForm.querySelector(".form-status");

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        formStatus.textContent =
            "Thanks for trying the form! This is a demo, so your message has not been sent.";

    });

}

/* ==========================================
   FADE IN THE PAGE
========================================== */

// This script runs at the end of <body>, so the content is ready now.
// Waiting for the "load" event would also wait for every image and font.

requestAnimationFrame(() => {

    document.body.classList.add("loaded");

});

console.log("DecodeLabs Project Loaded Successfully 🚀");