
  const BIB_WA = '51966956499'; // 👈 Número de WhatsApp de la directiva (con código de país)
  const BIB_CATS = ['Análisis','Álgebra y Geometría','Física','Probabilidad y Estadística','Computación','Exámenes','Libros','Otros'];
  (function(){
    const grid=document.getElementById('bibGrid'), fil=document.getElementById('bibFiltro'), q=document.getElementById('bibBuscar');
    const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    let cat='Todos';
    function pintaFiltro(){
      fil.innerHTML=['Todos',...BIB_CATS].map(c=>`<button type="button" class="filtro-btn${c===cat?' activo':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
    }
    function pinta(){
      const t=q.value.trim().toLowerCase();
      const v=PDFS.filter(p=>(cat==='Todos'||p.cat===cat)&&(!t||[p.titulo,p.curso,p.autor].join(' ').toLowerCase().includes(t)));
      grid.innerHTML=v.length?v.map(p=>`<article class="bib-card">
        <span class="bib-cat">📄 ${esc(p.cat)}${p.anio?' · '+esc(p.anio):''}</span>
        <h3>${esc(p.titulo)}</h3>
        <p>${esc(p.curso||'')}${p.autor?(p.curso?' · ':'')+esc(p.autor):''}</p>
        <div class="bib-acc"><a href="${esc(document.body.dataset.base + p.archivo)}" target="_blank" rel="noopener">Ver PDF →</a><a href="${esc(document.body.dataset.base + p.archivo)}" download>Descargar</a></div>
      </article>`).join(''):
      `<div class="bib-vacio">${PDFS.length?'No hay resultados para tu búsqueda.':'Aún no hay PDFs publicados. ¡Sé la primera persona en compartir uno!'}</div>`;
    }
    fil.addEventListener('click',e=>{const b=e.target.closest('.filtro-btn');if(!b)return;cat=b.dataset.c;pintaFiltro();pinta()});
    q.addEventListener('input',pinta);
    document.getElementById('bibTipo').innerHTML=BIB_CATS.map(c=>`<option>${esc(c)}</option>`).join('');
    pintaFiltro();pinta();
  })();
  function bibEnviar(e){
    e.preventDefault();
    const g=id=>document.getElementById(id).value.trim();
    const texto=`*CEFM: Quiero compartir un PDF*\n*Nombre:* ${g('bibNombre')}\n*Título:* ${g('bibTitulo')}\n*Curso/tema:* ${g('bibCurso')||'No especificado'}\n*Categoría:* ${g('bibTipo')}\n*Enlace:* ${g('bibEnlace')||'Lo adjunto en este chat'}`;
    window.open(`https://wa.me/${BIB_WA}?text=${encodeURIComponent(texto)}`,'_blank','noopener');
  }

document.getElementById('bibForm').addEventListener('submit', bibEnviar);
