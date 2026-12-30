/* ── MODAL DE TAGS / CARRERA ─────────────────────────── */
  const TAGS_DATA = {
    'Análisis Matemático': { icon: '∫', sub: 'Límites y continuidad', desc: 'Estudio riguroso del cálculo y sus fundamentos.', items: ['Sucesiones y series', 'Continuidad y derivadas', 'Integral de Riemann', 'Análisis en R^n'] },
    'Álgebra y Geometría': { icon: '🔢', sub: 'Estructuras y espacios', desc: 'Álgebra lineal, estructuras algebraicas y geometría.', items: ['Espacios vectoriales', 'Grupos, anillos y cuerpos', 'Geometría analítica y diferencial', 'Topología básica'] },
    'Física Clásica': { icon: '⚙️', sub: 'Mecánica y electromagnetismo', desc: 'Principios que describen el movimiento, la energía y los campos.', items: ['Mecánica newtoniana y lagrangiana', 'Termodinámica', 'Electromagnetismo', 'Ondas y óptica'] },
    'Física Moderna': { icon: '⚛️', sub: 'Relatividad y cuántica', desc: 'Los fundamentos de la física del siglo XX.', items: ['Relatividad especial', 'Mecánica cuántica', 'Física atómica y nuclear', 'Introducción a la materia condensada'] },
    'Probabilidad y Estadística': { icon: '📊', sub: 'Azar e inferencia', desc: 'Modelos probabilísticos y análisis de datos.', items: ['Variables aleatorias', 'Distribuciones y límites', 'Inferencia estadística', 'Regresión y modelos lineales'] },
    'Computación Científica': { icon: '💻', sub: 'Cálculo numérico', desc: 'Programación y métodos numéricos para resolver problemas científicos.', items: ['Python y Octave', 'Métodos numéricos', 'Simulación y visualización', 'Tipografía científica con LaTeX'] }
  };

  function abrirTagModal(nombre) {
    const d = TAGS_DATA[nombre];
    if (!d) return;
    document.getElementById('tagModalIcon').textContent  = d.icon;
    document.getElementById('tagModalTitulo').textContent = nombre;
    document.getElementById('tagModalSub').textContent   = d.sub;
    document.getElementById('tagModalDesc').textContent  = d.desc;
    const ul = document.getElementById('tagModalLista');
    ul.innerHTML = d.items.map(i => `<li>${i}</li>`).join('');
    document.getElementById('tagModal').classList.add('open');
  }

  function cerrarTagModal(e) {
    if (e.target === document.getElementById('tagModal'))
      document.getElementById('tagModal').classList.remove('open');
  }

  
document.querySelectorAll('[data-tag]').forEach(el => el.addEventListener('click', () => abrirTagModal(el.dataset.tag)));
const tagModal = document.getElementById('tagModal');
tagModal.addEventListener('click', cerrarTagModal);
tagModal.querySelectorAll('[data-cerrar]').forEach(b => b.addEventListener('click', () => tagModal.classList.remove('open')));
