// Botones "Leer más" de las noticias
document.querySelectorAll('[data-leer]').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const extra = document.getElementById('extra-noticia' + btn.dataset.leer);
    const cerrado = extra.style.display === 'none';
    extra.style.display = cerrado ? 'block' : 'none';
    btn.textContent = cerrado ? 'Leer menos ↑' : 'Leer más →';
  });
});
