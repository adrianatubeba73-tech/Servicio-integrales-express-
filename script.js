document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contact-form');
const note = document.getElementById('form-note');

function encodeWhatsAppMessage(name, phone, message) {
  let text = `Solicitud de limpieza\n`;
  if (name) text += `Nombre: ${name}\n`;
  if (phone) text += `Teléfono: ${phone}\n`;
  if (message) text += `Mensaje: ${message}\n`;
  text += `\nSolicito información y/o reserva.`;
  return encodeURIComponent(text);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();

  // Basic validation
  if (!name || !phone) {
    alert('Por favor completa tu nombre y teléfono.');
    return;
  }

  const msg = encodeWhatsAppMessage(name, phone, message);
  const waUrl = `https://wa.link/1kx1fu?text=${msg}`;

  // Show note then open WhatsApp
  note.hidden = false;
  // Open WhatsApp in a new tab
  window.open(waUrl, '_blank');
});