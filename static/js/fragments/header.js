// Cabecera compartida por todas las páginas (edita el menú solo aquí)
(function () {
  const base = document.body.dataset.base || '';
  const html = `<nav id="navbar">
  <a href="__B__index.html#hero" class="nav-brand" style="text-decoration:none;">
    <div class="nav-logo-circle">
      <img src="__B__static/img/logo.png" alt="Logo CEFM" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">
    </div>
    <div class="nav-brand-text">
      <strong>CEFM</strong>
      <span>Ciencias Físico Matemáticas</span>
    </div>
  </a>

  <ul class="nav-menu">
    <li><a href="__B__index.html#sobre">Nosotros</a></li>
    <li><a href="__B__templates/actualidad/actualidad.html#noticias">Noticias</a></li>
    <li><a href="__B__templates/actualidad/actualidad.html#eventos">Eventos</a></li>
    <li><a href="__B__templates/logros/logros.html#logros">Logros</a></li>
    <li><a href="__B__templates/asesorias/asesorias.html#asesorias">Asesorías</a></li>
    <li><a href="__B__templates/materiales/materiales.html#biblioteca">Biblioteca</a></li>
    <li><a href="__B__templates/logros/logros.html#galeria">Galería</a></li>
    <li><a href="__B__templates/nosotros/nosotros.html#directiva">Directiva</a></li>
    <li><a href="__B__templates/nosotros/nosotros.html#carrera">La Carrera</a></li>
    <li><a href="__B__templates/actualidad/actualidad.html#comunicados">Docs</a></li>
    <li><a href="__B__templates/contacto/contacto.html#contacto" class="nav-cta">Contacto</a></li>
  </ul>

  <button class="hamburger" id="hamburger" aria-label="Menú">
    <span></span><span></span><span></span>
  </button>
</nav>


<div class="mobile-menu" id="mobileMenu">
  <a href="__B__index.html#sobre">Nosotros</a>
  <a href="__B__templates/actualidad/actualidad.html#noticias">Noticias</a>
  <a href="__B__templates/actualidad/actualidad.html#eventos">Eventos</a>
  <a href="__B__templates/logros/logros.html#logros">Logros</a>
  <a href="__B__templates/asesorias/asesorias.html#asesorias">Asesorías</a>
  <a href="__B__templates/materiales/materiales.html#biblioteca">Biblioteca</a>
  <a href="__B__templates/logros/logros.html#galeria">Galería</a>
  <a href="__B__templates/nosotros/nosotros.html#directiva">Directiva</a>
  <a href="__B__templates/nosotros/nosotros.html#carrera">La Carrera</a>
  <a href="__B__templates/actualidad/actualidad.html#comunicados">Documentos</a>
  <a href="__B__templates/contacto/contacto.html#contacto">Contacto</a>
</div>



`;
  document.body.insertAdjacentHTML('afterbegin', html.replaceAll('__B__', base));
})();
