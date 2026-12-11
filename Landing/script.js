// Validación del correo al pulsar "Me apunto"
(() => {
  const input = document.getElementById('email');
  const button = document.getElementById('signup-btn');
  const msg = document.getElementById('form-msg');

  // Formato básico: texto@dominio.extensión (sin espacios)
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function show(text, type) {
    msg.textContent = text;
    msg.className = 'form-msg is-' + type;
    input.classList.toggle('is-error', type === 'error');
    input.setAttribute('aria-invalid', type === 'error');
  }

  function validate() {
    const email = input.value.trim();

    if (!EMAIL_RE.test(email)) {
      show('El correo electrónico no es válido. Revisa que tenga el formato nombre@dominio.com', 'error');
      input.focus();
      return;
    }

    show('Muchas gracias por apuntarte', 'ok');
    input.value = '';
    // Aquí puedes enviar el correo a tu servicio (fetch / API) si lo necesitas.
  }

  // Se valida al pulsar el botón "Me apunto"
  button.addEventListener('click', validate);

  // Enter dentro del campo hace lo mismo que pulsar el botón
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      validate();
    }
  });

  // Quita el error en cuanto la persona vuelve a escribir
  input.addEventListener('input', () => {
    if (input.classList.contains('is-error')) show('', 'none');
  });
})();
