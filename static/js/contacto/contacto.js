
  function cxEnviar(e) {
    e.preventDefault();

    // ── NÚMERO DEL PRESIDENTE (con código de país, sin + ni espacios)
    const NUMERO_WA = '51966956499'; // 👈 Cambia por el número real

    // ── Capturar los datos del formulario
    const campos   = e.target.querySelectorAll('input, textarea, select');
    const nombre   = campos[0].value.trim();
    const apellido = campos[1].value.trim();
    const correo   = campos[2].value.trim();
    const motivo   = campos[3].value || 'No especificado';
    const mensaje  = campos[4].value.trim();

    // ── Fecha y hora peruana
    const ahora = new Date().toLocaleString('es-PE', {
      weekday: 'long',
      year:    'numeric',
      month:   'long',
      day:     'numeric',
      hour:    '2-digit',
      minute:  '2-digit'
    });

    // ── Mensaje profesional
    const texto =
  `*CEFM: Centro de Estudiantes de Ciencias Físico Matemáticas*
  *Universidad Nacional de San Cristóbal de Huamanga*
  *Ayacucho, Perú*

  *Nuevo mensaje recibido desde el sitio web oficial.*

  *Remitente*
  Nombre:   ${nombre} ${apellido}
  Correo:   ${correo}
  Motivo:   ${motivo}

  *Contenido del mensaje*
  ${mensaje}

  *Fecha de envío:* ${ahora}
  *Canal:* Formulario web oficial`;

    // ── Feedback visual
    const btn = document.getElementById('cxBtn');
    btn.textContent = 'Abriendo WhatsApp...';
    btn.disabled = true;

    setTimeout(() => {
      document.getElementById('cx-form-body').style.display = 'none';
      document.getElementById('cx-success').style.display   = 'block';

      const url = `https://wa.me/${NUMERO_WA}?text=${encodeURIComponent(texto)}`;
      window.open(url, '_blank');
    }, 1000);
  }

document.getElementById('cxForm').addEventListener('submit', cxEnviar);
