// Menú móvil
const burger = document.getElementById('burgerBtn');
const navLinks = document.getElementById('navLinks');
if(burger){
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

// Revelado al hacer scroll
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));
// Salvaguarda: si por algún motivo el observer no dispara, mostrar todo de todas formas.
setTimeout(() => revealEls.forEach(el => el.classList.add('show')), 2500);

// Pestañas de categorías (usado en productos.html)
const catTabs = document.querySelectorAll('.cat-tab');
const catPanels = document.querySelectorAll('.cat-panel');
catTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    catTabs.forEach(t => t.classList.remove('active'));
    catPanels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('panel-' + tab.dataset.tab).classList.add('active');
  });
});

// Formularios (demo — conectar a un servicio real: WhatsApp, Formspree, EmailJS, etc.)
const genericForm = document.getElementById('contactForm') || document.getElementById('orderForm');
const genericMsg = document.getElementById('formMsg');
if(genericForm){
  genericForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if(genericMsg){ genericMsg.style.display = 'block'; }
    genericForm.reset();
  });
}

