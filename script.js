// 1. Menú móvil: abrir y cerrar al hacer clic en el botón ☰
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Cerrar el menú móvil automáticamente al tocar cualquier enlace
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// 2. Año automático en el pie de página
const yearSpan = document.getElementById('year');
yearSpan.textContent = new Date().getFullYear();

// 3. Animación suave al hacer scroll (aparecer secciones)
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

sections.forEach((section) => {
  section.classList.add('fade-in');
  observer.observe(section);
});
