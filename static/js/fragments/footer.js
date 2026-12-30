// Pie de página compartido
(function () {
  const base = document.body.dataset.base || '';
  const html = `<footer>
  <div class="footer-top">
    <div class="footer-brand">
      <div class="footer-brand-name">CEFM UNSCH</div>
      <!--
      📝 TEXTO DEL FOOTER
      Edita la descripción del footer.
      -->
      <p>
        Centro de Estudiantes de Ciencias Físico Matemáticas de la Universidad Nacional
        de San Cristóbal de Huamanga. Ayacucho, Perú.
        Formando mentes críticas para la ciencia y la sociedad.
      </p>
    </div>

    <div class="footer-col">
      <h4>Navegación</h4>
      <ul>
        <li><a href="__B__index.html#sobre">Nosotros</a></li>
        <li><a href="__B__templates/actualidad/actualidad.html#noticias">Noticias</a></li>
        <li><a href="__B__templates/actualidad/actualidad.html#eventos">Eventos</a></li>
        <li><a href="__B__templates/logros/logros.html#logros">Logros</a></li>
        <li><a href="__B__templates/asesorias/asesorias.html#asesorias">Asesorías</a></li>
        <li><a href="__B__templates/materiales/materiales.html#biblioteca">Biblioteca</a></li>
        <li><a href="__B__templates/logros/logros.html#galeria">Galería</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h4>Información</h4>
      <ul>
        <li><a href="__B__templates/nosotros/nosotros.html#directiva">Directiva 2026-2027</a></li>
        <li><a href="__B__templates/nosotros/nosotros.html#carrera">La Carrera</a></li>
        <li><a href="__B__templates/nosotros/nosotros.html#universidad">UNSCH</a></li>
        <li><a href="__B__templates/actualidad/actualidad.html#comunicados">Documentos</a></li>
        <li><a href="__B__templates/contacto/contacto.html#contacto">Contacto</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h4>Redes Sociales</h4>
      <ul>
        <a rel="noopener noreferrer" href="https://www.facebook.com/CienciasFisicoMatematicas/" class="red-btn" target="_blank">
            <i class="fab fa-facebook-f"></i> Facebook
        </a>
        <a rel="noopener noreferrer" href="https://wa.me/51966956499" class="red-btn" target="_blank">
            <i class="fab fa-whatsapp"></i> WhatsApp
        </a>
      </ul>
    </div>
  </div>

  <div class="footer-bottom">
    <p>© 2026 <span>CEFM UNSCH</span>. Todos los derechos reservados.</p>
    <p>Hecho con ❤️ por los estudiantes de <span>Ciencias Físico Matemáticas</span></p>
  </div>
</footer>
<button id="scroll-top" title="Volver arriba">↑</button>`;
  document.currentScript.insertAdjacentHTML('beforebegin', html.replaceAll('__B__', base));
})();
