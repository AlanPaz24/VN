// ========= HERO SLIDER ==========
const heroImage = document.getElementById("hero-image");
const prevSlideBtn = document.getElementById("prev-slide");
const nextSlideBtn = document.getElementById("next-slide");
const dotsContainer = document.getElementById("slider-dots");

const slides = [
  {
    src: "images/hero-1.webp",
    alt: "Pareja abrazándose al atardecer"
  },
  {
    src: "images/hero-2.webp",
    alt: "Invitados disfrutando un evento"
  },
  {
    src: "images/hero-3.webp",
    alt: "Retrato en exterior con luz dorada"
  }
];

let currentSlide = 0;
let sliderInterval;

function renderDots() {
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.classList.add("slider-dot");
    if (index === currentSlide) dot.classList.add("is-active");

    dot.addEventListener("click", () => {
      goToSlide(index);
      restartAutoplay();
    });

    dotsContainer.appendChild(dot);
  });
}

function updateDots() {
  const dots = dotsContainer.querySelectorAll(".slider-dot");
  dots.forEach((dot, index) => {
    dot.classList.toggle("is-active", index === currentSlide);
  });
}

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  heroImage.src = slides[currentSlide].src;
  heroImage.alt = slides[currentSlide].alt;
  updateDots();
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function prevSlide() {
  goToSlide(currentSlide - 1);
}

function startAutoplay() {
  sliderInterval = setInterval(nextSlide, 6000);
}

function stopAutoplay() {
  clearInterval(sliderInterval);
}

function restartAutoplay() {
  stopAutoplay();
  startAutoplay();
}

if (heroImage && slides.length) {
  renderDots();
  goToSlide(0);
  startAutoplay();

  nextSlideBtn.addEventListener("click", () => {
    nextSlide();
    restartAutoplay();
  });

  prevSlideBtn.addEventListener("click", () => {
    prevSlide();
    restartAutoplay();
  });

  heroImage.addEventListener("mouseenter", stopAutoplay);
  heroImage.addEventListener("mouseleave", startAutoplay);
}

// ========= MENÚ HAMBURGUESA ==========
const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");
const navLinks = document.querySelectorAll(".nav-link");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
    });
  });
}

// ========= AÑO FOOTER ==========
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ========= FORMULARIO (demo front) ==========
const contactForm = document.querySelector(".contact-form");
const formSuccess = document.getElementById("form-success");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // acá podrías enviar con fetch a un backend o servicio tipo Formspree
    contactForm.reset();
    if (formSuccess) {
      formSuccess.hidden = false;
      setTimeout(() => {
        formSuccess.hidden = true;
      }, 4000);
    }
  });
}

// ========= MODO CLARO / OSCURO ==========
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;
const THEME_KEY = "portfolio-theme";

function applyTheme(theme) {
  if (theme === "dark") {
    body.classList.add("theme-dark");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    body.classList.remove("theme-dark");
    themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
}

// leer tema guardado
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme) {
  applyTheme(savedTheme);
} else {
  // respetar preferencia del sistema
  const prefersDark = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(prefersDark ? "dark" : "light");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = body.classList.contains("theme-dark");
    const newTheme = isDark ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
  });
}
