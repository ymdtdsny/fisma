# Web del CEFM UNSCH

## Estructura
- index.html: página de inicio
- templates/<sección>/: las demás páginas
- static/css/<sección>/: estilos (base.css y responsive.css son comunes)
- static/js/<sección>/: scripts; static/js/fragments/ tiene la cabecera y el pie
- static/img/: logo y fotos
- static/data/materiales.js: lista de materiales
- static/materiales/: los PDF

## Publicar en GitHub Pages
1. Crea un repositorio público y sube el CONTENIDO de esta carpeta (index.html debe quedar en la raíz).
2. Settings > Pages > Source: Deploy from a branch > main / (root) > Save.

## Subir un material
1. Add file > Upload files dentro de static/materiales/.
2. Edita static/data/materiales.js, añade la línea y haz Commit.

## Seguridad
Todo lo que está en GitHub Pages es público. No subas contraseñas, claves ni datos personales de estudiantes.
Activa la verificación en dos pasos en tu cuenta de GitHub.
