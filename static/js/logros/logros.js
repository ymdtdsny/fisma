/* ════════════════════════════════════════════════════════════
     ⚙️ FUNCIONES AUTOMÁTICAS · NO ES NECESARIO MODIFICAR NADA AQUÍ
     Lo que sigue hace funcionar solo: el acomodo de la galería,
     el visor de fotos y los filtros por año de Logros y Galería.
     Para agregar contenido, edita las secciones del HTML
     (cada una tiene sus instrucciones al inicio).
     ════════════════════════════════════════════════════════════ */

  /* ── GALERÍA: PROPORCIÓN DE CADA FOTO Y CANTIDAD POR EVENTO ── */
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('#galeria .galeria-fotos img').forEach(foto => {
      const ajustar = () => {
        if (foto.naturalWidth && foto.naturalHeight)
          foto.style.setProperty('--r', foto.naturalWidth / foto.naturalHeight);
      };
      if (foto.complete) ajustar();
      foto.addEventListener('load', ajustar);
      foto.tabIndex = 0;
      foto.setAttribute('role', 'button');
    });

    document.querySelectorAll('#galeria .galeria-evento').forEach(evento => {
      const n = evento.querySelectorAll('.galeria-fotos img').length;
      const etiqueta = document.createElement('span');
      etiqueta.className = 'galeria-evento-cantidad';
      etiqueta.textContent = n + (n === 1 ? ' foto' : ' fotos');
      evento.querySelector('.galeria-evento-cabecera').appendChild(etiqueta);
    });
  });

  /* ── VISOR DE FOTOS DE LA GALERÍA ── */
  document.addEventListener('DOMContentLoaded', function () {
    const galeria = document.getElementById('galeria');
    const box     = document.getElementById('lightbox');
    const img     = document.getElementById('lightboxImg');
    const texto   = document.getElementById('lightboxTexto');
    const contador = document.getElementById('lightboxContador');
    let fotos = [];
    let actual = 0;

    // Solo recorre las fotos visibles (las del año filtrado)
    function abrirDesde(foto) {
      const visibles = Array.from(galeria.querySelectorAll('.galeria-evento:not(.oculto) .galeria-fotos img'));
      fotos = visibles.map(el => ({
        src: el.currentSrc || el.src,
        desc: el.alt || el.closest('.galeria-evento').querySelector('.galeria-evento-titulo').textContent.trim()
      }));
      abrir(visibles.indexOf(foto));
    }

    function mostrar(i) {
      actual = (i + fotos.length) % fotos.length;
      img.src = fotos[actual].src;
      img.alt = fotos[actual].desc;
      texto.textContent = fotos[actual].desc;
      contador.textContent = (actual + 1) + ' / ' + fotos.length;
    }

    function abrir(i) {
      mostrar(i);
      box.classList.add('open');
      box.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function cerrar() {
      box.classList.remove('open');
      box.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    galeria.addEventListener('click', e => {
      const foto = e.target.closest('.galeria-fotos img');
      if (foto) abrirDesde(foto);
    });
    galeria.addEventListener('keydown', e => {
      const foto = e.target.closest('.galeria-fotos img');
      if (foto && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abrirDesde(foto); }
    });
    document.getElementById('lightboxCerrar').addEventListener('click', cerrar);
    document.getElementById('lightboxPrev').addEventListener('click', () => mostrar(actual - 1));
    document.getElementById('lightboxNext').addEventListener('click', () => mostrar(actual + 1));
    box.addEventListener('click', e => { if (e.target === box) cerrar(); });

    document.addEventListener('keydown', e => {
      if (!box.classList.contains('open')) return;
      if (e.key === 'Escape')     cerrar();
      if (e.key === 'ArrowLeft')  mostrar(actual - 1);
      if (e.key === 'ArrowRight') mostrar(actual + 1);
    });

    // Deslizar con el dedo en celular
    let inicioX = null;
    box.addEventListener('touchstart', e => { inicioX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', e => {
      if (inicioX === null) return;
      const dx = e.changedTouches[0].clientX - inicioX;
      if (Math.abs(dx) > 50) mostrar(actual + (dx < 0 ? 1 : -1));
      inicioX = null;
    });
  });

  /* ── FILTRO POR AÑO (se usa en Logros y en Galería) ──
     Lee el año escrito en cada elemento y crea solo los botones:
     los 3 años más recientes, "Años anteriores ▾" y "Todos". */
  function crearFiltroPorAnio(filtro, cards, leerTexto) {
    if (!filtro || !cards.length) return;

    cards.forEach(card => {
      const m = (leerTexto(card) || '').match(/\b(19|20)\d{2}\b/);
      card.dataset.anio = m ? m[0] : '';
    });

    const anios = [...new Set(cards.map(c => c.dataset.anio).filter(Boolean))]
      .sort((a, b) => b - a);
    if (!anios.length) return;

    const RECIENTES = 3; // cuántos años se muestran como botón
    const recientes = anios.slice(0, RECIENTES);
    const anteriores = anios.slice(RECIENTES);
    let selector = null;

    function filtrar(anio, control) {
      filtro.querySelectorAll('.filtro-btn').forEach(b => {
        b.classList.toggle('activo', b === control);
        if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', b === control);
      });
      if (selector && control !== selector) selector.value = '';
      cards.forEach(card => {
        const mostrar = anio === 'todos' || card.dataset.anio === anio;
        card.classList.toggle('oculto', !mostrar);
        card.classList.remove('aparecer');
        if (mostrar) {
          card.classList.add('visible');
          void card.offsetWidth; // reinicia la animación
          card.classList.add('aparecer');
        }
      });
    }

    function crearBoton(anio, texto) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filtro-btn';
      btn.textContent = texto;
      btn.addEventListener('click', () => filtrar(anio, btn));
      filtro.appendChild(btn);
      return btn;
    }

    // Botones de los años más recientes
    const primerBoton = crearBoton(recientes[0], recientes[0]);
    recientes.slice(1).forEach(anio => crearBoton(anio, anio));

    // Años antiguos en un menú desplegable (solo si existen)
    if (anteriores.length) {
      selector = document.createElement('select');
      selector.className = 'filtro-btn filtro-select';
      selector.setAttribute('aria-label', 'Años anteriores');
      selector.innerHTML = '<option value="">Años anteriores ▾</option>' +
        anteriores.map(a => `<option value="${a}">${a}</option>`).join('');
      selector.addEventListener('change', () => {
        if (selector.value) filtrar(selector.value, selector);
      });
      filtro.appendChild(selector);
    }

    crearBoton('todos', 'Todos');

    // Al cargar se muestra el año más reciente
    filtrar(recientes[0], primerBoton);
  }

  document.addEventListener('DOMContentLoaded', function () {
    const texto = el => el ? el.textContent : '';

    crearFiltroPorAnio(
      document.getElementById('logrosFiltro'),
      Array.from(document.querySelectorAll('#logros .logro-card')),
      card => texto(card.querySelector('.logro-año'))
    );

    crearFiltroPorAnio(
      document.getElementById('galeriaFiltro'),
      Array.from(document.querySelectorAll('#galeria .galeria-evento')),
      evento => texto(evento.querySelector('.galeria-evento-titulo'))
    );
  });
