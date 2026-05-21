document.addEventListener('DOMContentLoaded', () => {
  iniciarNav();
  iniciarAnimaciones();
  iniciarFormulario();
});

function iniciarNav() {
  const nav    = document.querySelector('nav ul');
  const boton  = document.querySelector('.nav-toggle');

  if (!boton) return; // Si no existe el botón, no hace nada

  boton.addEventListener('click', () => {
    const abierto = nav.classList.toggle('abierto');

    // Accesibilidad: informa el estado al lector de pantalla
    boton.setAttribute('aria-expanded', abierto);
  });

  // Cierra el menú al hacer clic en un link
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('abierto');
      boton.setAttribute('aria-expanded', 'false');
    });
  });
}

function iniciarAnimaciones() {
  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observer.unobserve(entrada.target); // Anima solo una vez
      }
    });
  }, { threshold: 0.15 }); // Activa cuando el 15% es visible

  // Observa todas las tarjetas y secciones
  document.querySelectorAll('.card, section').forEach(el => {
    el.classList.add('animable');
    observer.observe(el);
  });
}

function iniciarFormulario() {
  const form = document.querySelector('#form-contacto');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = form.querySelector('#nombre').value.trim();
    const email  = form.querySelector('#email').value.trim();
    const mensaje = form.querySelector('#mensaje').value.trim();

    if (!validarCampos({ nombre, email, mensaje })) return;

    mostrarMensaje(form, '¡Mensaje enviado! Te respondemos pronto.', 'exito');
    form.reset();
  });
}

function validarCampos({ nombre, email, mensaje }) {
  if (!nombre || !email || !mensaje) {
    alert('Por favor completá todos los campos.');
    return false;
  }
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValido) {
    alert('El email no tiene un formato válido.');
    return false;
  }
  return true;
}

function mostrarMensaje(form, texto, tipo) {
  let aviso = form.querySelector('.aviso');
  if (!aviso) {
    aviso = document.createElement('p');
    aviso.classList.add('aviso');
    form.appendChild(aviso);
  }
  aviso.textContent = texto; // ✅ seguro
  aviso.className   = `aviso aviso--${tipo}`;
}

