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

// Formulario de pedido -> WhatsApp
const orderForm = document.getElementById('orderForm');
const orderMsg = document.getElementById('formMsg');

const WHATSAPP_NUMBER = "50687401660";

if (orderForm) {
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const items = document.getElementById('items').value.trim();
    const method = document.getElementById('method').value;
    const date = document.getElementById('date').value;

    let mensaje = `¡Hola! Quiero hacer un pedido en Corte Fresco.%0A%0A`;
    mensaje += `*Nombre:* ${name}%0A`;
    mensaje += `*Teléfono:* ${phone}%0A`;
    mensaje += `*Pedido:* ${items}%0A`;
    mensaje += `*Entrega:* ${method}%0A`;
    if (date) mensaje += `*Fecha deseada:* ${date}%0A`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`;

    window.open(url, '_blank');

    if (orderMsg) { orderMsg.style.display = 'block'; }
    orderForm.reset();
  });
}

// Formulario de contacto genérico (si tienes otro formulario con id="contactForm", queda igual que antes)
const genericForm = document.getElementById('contactForm');
const genericMsg = document.getElementById('formMsg');
if (genericForm) {
  genericForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (genericMsg) { genericMsg.style.display = 'block'; }
    genericForm.reset();
  });
}
