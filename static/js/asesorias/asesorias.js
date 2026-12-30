/* ── ASESORÍAS: FILTRO DE CURSOS ──────────────────────── */
  function filtrarCursos(cat, tabEl) {
    // Actualizar tab activo
    document.querySelectorAll('.curso-tab').forEach(t => t.classList.remove('active'));
    tabEl.classList.add('active');

    // Mostrar/ocultar tarjetas
    document.querySelectorAll('.curso-card').forEach(card => {
      if (cat === 'todos' || card.dataset.cat === cat) {
        card.classList.add('visible');
      } else {
        card.classList.remove('visible');
      }
    });
  }

  /* ── ASESORÍAS: MODAL ─────────────────────────────────── */
  let _cursoActual = '';

  function abrirModalAsesoria(nombre) {
    _cursoActual  = nombre;
    document.getElementById('modalCursoNombre').textContent = nombre;
    document.getElementById('asesoriaModal').classList.add('open');
    document.getElementById('asesoriaForm').reset();
  }

  function cerrarModalAsesoria(e) {
    if (e.target === document.getElementById('asesoriaModal')) {
      document.getElementById('asesoriaModal').classList.remove('open');
    }
  }

  function enviarSolicitudAsesoria(e) {
    e.preventDefault();

    // ── Número WhatsApp del CEFM (cámbialo si es necesario)
    const NUMERO_WA = '51966956499'; // 👈 Cambia por el número real

    const nombre    = document.getElementById('asfNombre').value.trim();
    const telefono  = document.getElementById('asfTelefono').value.trim();
    const carrera   = document.getElementById('asfCarrera').value.trim() || 'No especificada';
    const modalidad = document.getElementById('asfModalidad').value;
    const tipo      = document.getElementById('asfTipo').value;

    const texto =
  `*CEFM: Solicitud de Asesoría*
  *Universidad Nacional de San Cristóbal de Huamanga*

  *Curso solicitado:* ${_cursoActual}

  *Datos del estudiante*
  Nombre:     ${nombre}
  WhatsApp:   ${telefono}
  Carrera:    ${carrera}
  Modalidad:  ${modalidad}
  Tipo:       ${tipo}

  _Mensaje enviado desde el sitio web oficial del CEFM._`;

    window.open(`https://wa.me/${NUMERO_WA}?text=${encodeURIComponent(texto)}`, '_blank');
    document.getElementById('asesoriaModal').classList.remove('open');
  }

  
document.querySelectorAll('[data-filtro]').forEach(el => el.addEventListener('click', () => filtrarCursos(el.dataset.filtro, el)));
document.querySelectorAll('[data-asesoria]').forEach(el => el.addEventListener('click', () => abrirModalAsesoria(el.dataset.asesoria)));
const modal = document.getElementById('asesoriaModal');
modal.addEventListener('click', cerrarModalAsesoria);
modal.querySelectorAll('[data-cerrar]').forEach(b => b.addEventListener('click', () => modal.classList.remove('open')));
document.getElementById('asesoriaForm').addEventListener('submit', enviarSolicitudAsesoria);
