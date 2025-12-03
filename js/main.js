// Modo oscuro / claro con localStorage
function applyStoredTheme() {
  const storedTheme = localStorage.getItem("theme") || "light";
  const body = document.body;
  const btnIcon = document.querySelector("#themeToggle i");

  if (storedTheme === "dark") {
    body.classList.remove("light-theme");
    body.classList.add("dark-theme");
    if (btnIcon) btnIcon.className = "fa-solid fa-sun";
  } else {
    body.classList.remove("dark-theme");
    body.classList.add("light-theme");
    if (btnIcon) btnIcon.className = "fa-solid fa-moon";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyStoredTheme();

  const themeToggle = document.getElementById("themeToggle");
  const btnIcon = themeToggle ? themeToggle.querySelector("i") : null;

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const body = document.body;
      const isDark = body.classList.contains("dark-theme");

      if (isDark) {
        body.classList.remove("dark-theme");
        body.classList.add("light-theme");
        localStorage.setItem("theme", "light");
        if (btnIcon) btnIcon.className = "fa-solid fa-moon";
      } else {
        body.classList.remove("light-theme");
        body.classList.add("dark-theme");
        localStorage.setItem("theme", "dark");
        if (btnIcon) btnIcon.className = "fa-solid fa-sun";
      }
    });
  }

  // Filtro de galería en portfolios.html
  const filterButtons = document.querySelectorAll(".gallery-filter-group .btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  if (filterButtons.length && galleryItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        galleryItems.forEach((item) => {
          const category = item.getAttribute("data-category");
          if (filter === "all" || category === filter) {
            item.classList.remove("d-none");
          } else {
            item.classList.add("d-none");
          }
        });
      });
    });
  }

  // Año en el footer
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Formulario de contacto (sólo ejemplo)
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert(
        "Gracias por tu mensaje. Este formulario es de ejemplo: conectalo a un servicio como Formspree para recibir los emails."
      );
      contactForm.reset();
    });
  }
});
