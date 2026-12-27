// Menú hamburguesa
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
    });
  });
}

// Reemplazá cada TOKEN_* por el hash de FormSubmit cuando tengan los datos definitivos
const ENDPOINTS = {
  abogado1: 'https://formsubmit.co/ajax/5342974cc227ff5c41105b1a2da11327',
  abogado2: 'https://formsubmit.co/ajax/TOKEN_ABOGADO_2',
  abogado3: 'https://formsubmit.co/ajax/TOKEN_ABOGADO_3'
};

const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const formLoadedAt = Date.now();

if (contactForm && formMessage) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const honey = contactForm.querySelector('input[name="_honey"]')?.value.trim();
    const elapsedMs = Date.now() - formLoadedAt;
    formMessage.classList.remove('hidden');

    if (honey || elapsedMs < 2500) {
      formMessage.textContent = '¡Consulta enviada con éxito! Nos comunicaremos a la brevedad.';
      formMessage.style.color = '#15803d';
      contactForm.reset();
      return;
    }

    const selectedAbogado = contactForm.querySelector('#destinatario')?.value;
    const directEndpoint = contactForm.dataset.endpoint?.trim();
    let urlDestino = '';

    if (directEndpoint && ENDPOINTS[directEndpoint]) {
      urlDestino = ENDPOINTS[directEndpoint];
    } else if (directEndpoint && directEndpoint.startsWith('https://formsubmit.co/ajax/')) {
      urlDestino = directEndpoint;
    } else if (selectedAbogado && ENDPOINTS[selectedAbogado]) {
      urlDestino = ENDPOINTS[selectedAbogado];
    }

    if (!urlDestino || urlDestino.includes('TOKEN_')) {
      formMessage.textContent = 'Consulta en modo demo para este profesional: configurá su token de FormSubmit para envío real.';
      formMessage.style.color = '#8c6a10';
      return;
    }

    formMessage.textContent = 'Enviando consulta...';
    formMessage.style.color = '#8c6a10';

    try {
      const formData = new FormData(contactForm);
      const response = await fetch(urlDestino, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === true || data.success === 'true')) {
        formMessage.textContent = '¡Consulta enviada con éxito! Nos comunicaremos a la brevedad.';
        formMessage.style.color = '#15803d';
        contactForm.reset();
      } else {
        formMessage.textContent = data.message || 'No se pudo enviar la consulta. Probá por WhatsApp.';
        formMessage.style.color = '#b91c1c';
      }
    } catch {
      formMessage.textContent = 'Error de conexión. Verificá tu internet o escribinos por WhatsApp.';
      formMessage.style.color = '#b91c1c';
    }
  });
}