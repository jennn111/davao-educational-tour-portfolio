
// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navigationLinks = document.querySelectorAll(".nav-links a");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu after selecting a section

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// =====================================
// 2. ACTIVE NAVIGATION ON SCROLL
// =====================================

const sections = document.querySelectorAll("section[id]");

function updateNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateNavigation);

updateNavigation();


// =====================================
// 3. SCROLL REVEAL ANIMATIONS
// =====================================

const revealElements = document.querySelectorAll(
    ".about-heading, .about-description, .stat, .profile-card, .company-card, .journal-entry, .gallery-item, .closing"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}


// =====================================
// 4. IMAGE LIGHTBOX
// =====================================

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");

const closeButton = document.getElementById("lightboxClose");
const previousButton = document.getElementById("lightboxPrev");
const nextButton = document.getElementById("lightboxNext");

const galleryPhotos = Array.from(galleryItems).map(item => ({
    src: item.dataset.image,
    caption: item.dataset.caption
}));

let currentPhoto = 0;
let previousFocus = null;


// Display selected image

function showPhoto(index) {

    currentPhoto =
        (index + galleryPhotos.length) % galleryPhotos.length;

    const photo = galleryPhotos[currentPhoto];

    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.caption;

    lightboxCaption.textContent = photo.caption;

    lightboxCounter.textContent =
        `${currentPhoto + 1} / ${galleryPhotos.length}`;

}


// Open lightbox

function openLightbox(index) {

    previousFocus = document.activeElement;

    showPhoto(index);

    lightbox.classList.add("open");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("no-scroll");

    closeButton.focus();

}


// Close lightbox

function closeLightbox() {

    lightbox.classList.remove("open");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("no-scroll");

    if (previousFocus) {
        previousFocus.focus();
    }

}


// Gallery click events

galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        openLightbox(index);

    });

});


// Previous and next buttons

previousButton.addEventListener("click", () => {

    showPhoto(currentPhoto - 1);

});

nextButton.addEventListener("click", () => {

    showPhoto(currentPhoto + 1);

});

closeButton.addEventListener("click", closeLightbox);


// Close when clicking outside the photo

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// Keyboard controls

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("open")) return;

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        showPhoto(currentPhoto + 1);

    }

    if (event.key === "ArrowLeft") {

        showPhoto(currentPhoto - 1);

    }

});


// =====================================
// 5. FOOTER YEAR
// =====================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


// =====================================
// 6. MOBILE MENU ON RESIZE
// =====================================

window.addEventListener("resize", () => {

    if (window.innerWidth > 650) {

        navLinks.classList.remove("open");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


// =====================================
// 7. IMAGE ERROR HANDLING
// =====================================

document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {

        img.style.backgroundColor = "#E9E3D9";

        img.alt = "Image unavailable. Please check the image filename.";

    });

});
