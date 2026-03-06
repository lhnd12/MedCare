/* ===============================
   HEADER SCROLL EFFECT
=================================*/
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


/* ===============================
   COUNTER ANIMATION
=================================*/
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    counter.innerText = "0";

    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = target / 200;

        if (current < target) {
            counter.innerText = `${Math.ceil(current + increment)}`;
            setTimeout(updateCounter, 10);
        } else {
            counter.innerText = target.toLocaleString();
        }
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.6 });

    observer.observe(counter);
});


/* ===============================
   MOBILE MENU TOGGLE
=================================*/
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle?.addEventListener("click", () => {
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
});

/* ===============================
   SCROLL REVEAL ANIMATION
=================================*/
const cards = document.querySelectorAll(".department-card");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.2 });

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.8s ease";
    revealObserver.observe(card);
});

/* ===============================
   DOCTOR CARD REVEAL
=================================*/
const doctorCards = document.querySelectorAll(".doctor-card");

doctorCards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.8s ease";
});

const doctorObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.2 });

doctorCards.forEach(card => {
    doctorObserver.observe(card);
});

/* ===============================
   FEATURES SCROLL REVEAL
=================================*/
const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.8s ease";
});

const featureObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.2 });

featureCards.forEach(card => {
    featureObserver.observe(card);
});

/* ===============================
   FACILITIES SCROLL REVEAL
=================================*/
const facilityCards = document.querySelectorAll(".facility-card");

facilityCards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.8s ease";
});

const facilityObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.2 });

facilityCards.forEach(card => {
    facilityObserver.observe(card);
});

/* ===============================
   ELITE FORM FUNCTIONALITY
=================================*/
const form = document.getElementById("eliteForm");
const modal = document.getElementById("eliteModal");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    modal.style.display = "flex";
    form.reset();
});

function closeModal() {
    modal.style.display = "none";
}

/* ===============================
   GLOBAL SCROLL REVEAL
=================================*/
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);