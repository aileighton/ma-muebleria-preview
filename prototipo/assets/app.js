/* Header, footer y render de páginas del prototipo MA */
(function(){
var page=document.body.getAttribute('data-page'),root=document.documentElement;
var NAV=[['proyectos','proyectos.html','Proyectos'],['piezas','piezas.html','Piezas a medida'],['sillon','sillon-encordado.html','Sillón encordado'],['bitacora','bitacora.html','Desde el taller'],['acabados','acabados.html','Acabados'],['somos','somos-ma.html','Somos MA']];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function q(k){return new URLSearchParams(location.search).get(k)}
function $(s){return document.querySelector(s)}
function specs(rows){return rows.map(function(r){return '<div class="spec"><span>'+esc(r[0])+'</span><span>'+esc(r[1])+'</span></div>'}).join('')}
function dl(cls){return '<a class="btn '+(cls||'')+'" href="'+MA.catalogo.url+'" download>Descargar catálogo <span aria-hidden="true">↓</span><span class="sr-only"> ('+MA.catalogo.peso+')</span></a>'}

/* Header */
var hd=document.createElement('header');hd.className='hd';
hd.innerHTML='<a class="skip" href="#main">Saltar al contenido</a>'+
'<div class="proto">Prototipo v2<span class="proto-long"> · navegación y contenidos en revisión</span></div>'+
'<div class="wrap hd-row"><div class="hd-l"><a class="hd-link" href="'+MA.catalogo.url+'" download>Catálogo <span aria-hidden="true">↓</span><span class="sr-only"> PDF</span></a><a class="hd-link hd-ig" href="'+MA.instagram+'" target="_blank" rel="noopener">Instagram<span class="sr-only"> (abre en otra pestaña)</span></a></div>'+
'<a class="hd-logo" href="index.html" aria-label="MA Mueblería de autor, inicio"><img src="../img/logo_full_black.png" alt=""></a>'+
'<div class="hd-r"><a class="btn btn-primary hd-cot" href="cotizar.html"'+(page==='cotizar'?' aria-current="page"':'')+'>Cotizar</a>'+
'<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav"><span class="bars" aria-hidden="true"></span><span class="lbl">Menú</span></button></div></div>';
document.body.insertBefore(hd,document.body.firstChild);
var scrim=document.createElement('div');scrim.className='scrim';
var dr=document.createElement('nav');dr.id='nav';dr.className='drawer';dr.setAttribute('aria-label','Principal');dr.hidden=true;
dr.innerHTML='<button class="drawer-x" type="button" aria-label="Cerrar menú"><span aria-hidden="true"></span><span class="lbl">Cerrar</span></button>'+
'<ul><li><a href="index.html"'+(page==='home'?' aria-current="page"':'')+'>Inicio</a></li>'+NAV.map(function(n){return '<li><a href="'+n[1]+'"'+(page===n[0]?' aria-current="page"':'')+'>'+n[2]+'</a></li>'}).join('')+
'<li><a href="cotizar.html"'+(page==='cotizar'?' aria-current="page"':'')+'>Cotizar</a></li><li><a href="'+MA.catalogo.url+'" download>Descargar catálogo ↓</a></li></ul>'+
'<p class="drawer-ft"><a href="'+MA.instagram+'" target="_blank" rel="noopener">Instagram</a><a href="https://wa.me/'+MA.whatsapp.num+'" target="_blank" rel="noopener">WhatsApp</a></p>';
document.body.insertBefore(dr,hd.nextSibling);document.body.insertBefore(scrim,dr);
var mb=hd.querySelector('.menu-btn'),dx=dr.querySelector('.drawer-x'),tmr;
function menu(o){clearTimeout(tmr);if(o){dr.hidden=false;void dr.offsetWidth}
  root.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o);
  if(o){dx.focus()}else{tmr=setTimeout(function(){if(!root.classList.contains('menu-open'))dr.hidden=true},450);mb.focus()}}
mb.addEventListener('click',function(){menu(true)});
dx.addEventListener('click',function(){menu(false)});
scrim.addEventListener('click',function(){menu(false)});
dr.addEventListener('click',function(e){if(e.target.closest('a'))root.classList.remove('menu-open')});
document.addEventListener('keydown',function(e){if(!root.classList.contains('menu-open'))return;
  if(e.key==='Escape')menu(false);
  if(e.key==='Tab'){var fs=[].slice.call(dr.querySelectorAll('button,a')),a=fs[0],z=fs[fs.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});

/* Footer */
var ft=document.createElement('footer');ft.className='ft';
ft.innerHTML='<div class="wrap"><div class="ft-grid">'+
'<div><img class="ft-logo" src="../img/logo_full_black.png" alt="MA Mueblería de autor"><p class="muted" style="margin-top:20px;color:var(--on-dark-2);max-width:30ch">Taller de carpintería de autor en Maitencillo. Proyectos para todo Chile.</p></div>'+
'<nav aria-label="Mapa del sitio"><h2>Mapa del sitio</h2><ul><li><a href="index.html">Inicio</a></li>'+NAV.map(function(n){return '<li><a href="'+n[1]+'">'+n[2]+'</a></li>'}).join('')+'<li><a href="cotizar.html">Cotizar</a></li></ul></nav>'+
'<div><h2>Contacto</h2><ul><li><a href="mailto:'+MA.email+'">'+MA.email+'</a></li><li><a href="https://wa.me/'+MA.whatsapp.num+'">WhatsApp '+MA.whatsapp.ver+'</a></li><li><a href="'+MA.instagram+'">Instagram @ma.muebleriadeautor</a></li><li>Visitas al taller solo con agenda previa</li></ul></div>'+
'<div><h2>Portafolio 2026</h2><ul><li><a href="'+MA.catalogo.url+'" download>Descargar catálogo (PDF, 8 MB)</a></li><li><a href="cotizar.html">Cotizar un proyecto</a></li></ul></div>'+
'</div><div class="ft-bottom mono"><span>© 2026 MA Mueblería de autor</span><span>Maitencillo, Chile</span></div></div>';
document.body.appendChild(ft);

/* Tarjetas */
function cardProyecto(p){return '<a class="card" href="proyecto.html?p='+p.slug+'"><span class="ph"><img src="'+p.portada+'" alt="" loading="lazy"></span><div class="card-meta mono"><span>'+esc(MA.alcances[p.alcance])+'</span><span>'+esc(p.lugar)+'</span></div><h3 class="h3">'+esc(p.nombre)+'</h3><p>'+esc(p.resumen)+'</p></a>'}
function cardPieza(p){return '<a class="card" href="'+(p.url||'pieza.html?p='+p.slug)+'"><span class="ph"><img src="'+im(p.fotos[0][0])+'" alt="" loading="lazy">'+(p.url?'<b class="badge ph-badge">Pídelo en línea</b>':'')+'</span><div class="card-meta mono"><span>'+esc(MA.tipos[p.tipo])+'</span><span>Adaptable</span></div><h3 class="h3">'+esc(p.nombre)+'</h3><p>'+esc(p.origen)+'</p></a>'}

/* Filtros genéricos */
function filtros(el,opts,list,render,target,countEl,noun){
  el.innerHTML=opts.map(function(o,i){return '<button type="button" aria-pressed="'+(i===0)+'" data-k="'+o[0]+'">'+esc(o[1])+'</button>'}).join('');
  function run(k){var r=list.filter(function(x){return k==='all'||x._keys.indexOf(k)>-1});target.innerHTML=r.map(render).join('');countEl.textContent=r.length+' '+noun+(r.length===1?'':'s')}
  el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;el.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});run(b.dataset.k)});
  run('all');
}

/* Páginas */
if(page==='home'){
  $('#home-proyectos').innerHTML=MA.proyectos.slice(0,3).map(cardProyecto).join('');
  $('#home-piezas').innerHTML=MA.piezas.slice(0,3).map(cardPieza).join('');
}
if(page==='proyectos'){
  MA.proyectos.forEach(function(p){p._keys=[p.alcance].concat(p.conArq?['arq']:[])});
  filtros($('#filters'),[['all','Todos'],['casa-completa','Casa completa'],['mobiliario','Mobiliario a medida'],['pieza-unica','Pieza única'],['arq','Con arquitectos']],MA.proyectos,cardProyecto,$('#list'),$('#count'),'proyecto');
}
if(page==='piezas'){
  MA.piezas.forEach(function(p){p._keys=[p.tipo]});
  var o=[['all','Todas']];for(var k in MA.tipos)o.push([k,MA.tipos[k]]);
  filtros($('#filters'),o,MA.piezas,cardPieza,$('#list'),$('#count'),'pieza');
}
if(page==='proyecto'||page==='pieza'){
  var isP=page==='proyecto', list=isP?MA.proyectos:MA.piezas, it=MA.p(isP?'proyectos':'piezas',q('p'))||list[0], i=list.indexOf(it);
  document.title=it.nombre+' — MA Mueblería de autor';
  var prev=list[(i-1+list.length)%list.length], next=list[(i+1)%list.length];
  var base=isP?'proyecto.html?p=':'pieza.html?p=';
  var acab=!isP&&it.acabado?MA.p('acabados',it.acabado):null;
  var info=isP?
    '<span class="mono muted">'+esc(MA.alcances[it.alcance])+' · '+esc(it.lugar)+'</span><h1>'+esc(it.nombre)+'</h1><p class="lead">'+esc(it.texto)+'</p>'+
    '<div><h2 class="mono" style="margin-bottom:12px">Qué hicimos</h2><ul class="chips">'+it.muebles.map(function(m){return '<li>'+esc(m)+'</li>'}).join('')+'</ul></div>'+
    '<div>'+specs(it.ficha)+'</div>'+
    '<div class="adapt"><b class="h3">¿Un proyecto así para tu casa u oficina?</b><p class="muted">Cuéntanos de tu proyecto y te contactamos para conversar el diseño.</p><div class="btns"><a class="btn btn-primary" href="cotizar.html?ref='+it.slug+'">Cotizar un proyecto similar</a></div></div>'
  : '<span class="mono muted">'+esc(MA.tipos[it.tipo])+' · '+esc(it.origen)+'</span><h1>'+esc(it.nombre)+'</h1><p class="lead">'+esc(it.texto)+'</p><div>'+specs(it.ficha)+'</div>'+
    '<div class="adapt"><b class="h3">Pídela igual o adáptala</b><p>Podemos fabricar esta pieza tal cual o ajustarla a tu espacio:</p><ul><li><b>Medidas:</b> largo, ancho, alto, patas</li><li><b>Madera:</b> según disponibilidad y uso</li><li><b>Terminación:</b> natural, teñido, <a href="acabados.html">yakisugi, pátina…</a></li></ul><div class="btns"><a class="btn btn-primary" href="cotizar.html?ref='+it.slug+'">Cotizar esta pieza</a></div></div>'+
    (acab?'<p class="muted">Terminación: <a href="acabados.html#'+acab.slug+'">'+esc(acab.nombre)+'</a></p>':'');
  $('#crumbs').innerHTML='<ol><li><a href="index.html">Inicio</a></li><li><a href="'+(isP?'proyectos.html">Proyectos':'piezas.html">Piezas a medida')+'</a></li><li aria-current="page">'+esc(it.nombre)+'</li></ol>';
  $('#info').innerHTML=info;
  $('#gallery').innerHTML=it.fotos.map(function(f){return '<img src="'+im(f[0])+'" alt="'+esc(f[1])+'" loading="lazy">'}).join('');
  $('#pager').innerHTML='<a class="link" href="'+base+prev.slug+'">← '+esc(prev.nombre)+'</a><a class="link" href="'+base+next.slug+'">'+esc(next.nombre)+' →</a>';
}
if(page==='acabados'){
  $('#list').innerHTML=MA.acabados.map(function(a,n){
    var ps=MA.piezas.filter(function(p){return p.acabado===a.slug});
    var pr=a.proyectos.map(function(s){var p=MA.p('proyectos',s);return '<a href="proyecto.html?p='+s+'">'+esc(p.nombre)+'</a>'});
    return '<article id="'+a.slug+'" class="detail" style="padding-top:48px"><div class="detail-info"><span class="mono muted">Acabado 0'+(n+1)+'</span><h2 class="h2">'+esc(a.nombre)+'</h2><p class="lead">'+esc(a.texto)+'</p><div>'+specs(a.ficha)+'</div>'+
    ((ps.length||pr.length)?'<p class="muted">Lo usamos en: '+pr.concat(ps.map(function(p){return '<a href="pieza.html?p='+p.slug+'">'+esc(p.nombre)+'</a>'})).join(', ')+'</p>':'')+
    '<div class="btns"><a class="btn btn-primary" href="cotizar.html?acabado='+a.slug+'">Quiero este acabado</a></div></div><div class="gallery">'+a.fotos.map(function(f){return '<img src="'+im(f[0])+'" alt="'+esc(f[1])+'" loading="lazy">'}).join('')+'</div></article>';
  }).join('');
}
if(page==='cotizar'&&window.initCotizar)initCotizar();

/* Cursor: dibujo del sillón encordado (solo mouse/trackpad) */
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(matchMedia('(hover: hover) and (pointer: fine)').matches){
  var d=document.documentElement,c=document.createElement('img');c.id='cursor';c.src='../img/cursor.png';c.alt='';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
  d.classList.add('cur');
  var x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
  addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;c.classList.add('on')});
  document.addEventListener('mouseleave',function(){c.classList.remove('on')});
  document.addEventListener('mouseover',function(e){var t=e.target;c.classList.toggle('big',!!t.closest('a,button,label,.hot'));c.classList.toggle('off',!!t.closest('input:not([type=radio]):not([type=checkbox]),textarea,select'))});
  (function loop(){cx+=(x-cx)*(reduce?1:0.22);cy+=(y-cy)*(reduce?1:0.22);c.style.transform='translate('+(cx-c.offsetWidth/2)+'px,'+(cy-c.offsetHeight/2)+'px)';requestAnimationFrame(loop)})();
}
/* ===== v2.3: movimiento, móvil y firma del sillón ===== */
var anim=!reduce&&'IntersectionObserver' in window;

/* Carruseles en móvil: listas que se deslizan */
[].forEach.call(document.querySelectorAll('.rail'),function(r){r.setAttribute('tabindex','0');r.setAttribute('role','region');if(!r.getAttribute('aria-label'))r.setAttribute('aria-label',(r.dataset.label||'Lista')+', desliza para ver más')});

/* Aparición suave al hacer scroll */
if(anim){
  root.classList.add('anim');
  var sel='main .sec-head, main .hero h1, main .hero .lead, main .hero .btns, main .card, main .path, main .steps li, main .post, main .craft, main .cat-band > *, main .anat, main .names, main .article > *, main .gallery img, main .crafts, main .detail-info > *, main .star-buy > *, main .ft-grid > *';
  var els=[].slice.call(document.querySelectorAll(sel));
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  function watch(el){if(el.classList.contains('rv'))return;var sib=el.parentNode?[].indexOf.call(el.parentNode.children,el):0;el.classList.add('rv');el.style.setProperty('--d',Math.min(sib,4)*70+'ms');io.observe(el)}
  els.forEach(watch);
  // contenido que se vuelve a pintar (filtros)
  [].forEach.call(document.querySelectorAll('#list'),function(l){new MutationObserver(function(){[].forEach.call(l.children,function(c){c.classList.add('rv','in')})}).observe(l,{childList:true})});
}

/* Transición entre páginas: la foto de la tarjeta "viaja" a la página de detalle */
document.addEventListener('click',function(e){var a=e.target.closest('a.card,a.post');if(!a)return;var i=a.querySelector('img');if(i)i.style.viewTransitionName='foto'});
var hero=document.querySelector('#gallery img, #cfg-img, .article .wide img');
if(hero&&(page==='proyecto'||page==='pieza'||page==='sillon'||!!document.querySelector('.article')))hero.style.viewTransitionName='foto';

/* Header: se esconde al bajar y vuelve al subir */
var lastY=scrollY,ticking=false;
function onScroll(){var y=scrollY,open=root.classList.contains('menu-open')||hd.contains(document.activeElement);
  hd.classList.toggle('hide',!open&&y>320&&y>lastY);hd.classList.toggle('scrolled',y>8);lastY=y;
  if(mbar){var h=root.scrollHeight-innerHeight,p=h>0?y/h:0;mbar.style.setProperty('--p',p.toFixed(4));mbar.classList.toggle('show',!nearFt)}
  ticking=false}
addEventListener('scroll',function(){if(!ticking){requestAnimationFrame(onScroll);ticking=true}},{passive:true});

/* Barra de acciones en móvil, con el sillón recorriendo la página */
var mbar=null,nearFt=false;
if(page!=='cotizar'){
  mbar=document.createElement('nav');mbar.className='mbar';mbar.setAttribute('aria-label','Acciones rápidas');
  var star=page==='sillon';
  mbar.innerHTML='<div class="mbar-track" aria-hidden="true"><img src="../img/cursor.png" alt=""></div><div class="mbar-btns">'+
    (star?'<a class="btn btn-primary" href="#cfg">Armar y pedir</a><a class="btn" id="mbar-wa" href="https://wa.me/'+MA.whatsapp.num+'?text='+encodeURIComponent('Hola MA, me interesa el sillón encordado')+'">WhatsApp</a>'
         :'<a class="btn btn-primary" href="cotizar.html">Cotizar</a><a class="btn" href="https://wa.me/'+MA.whatsapp.num+'?text='+encodeURIComponent('Hola MA, vengo de la web y tengo una consulta')+'">WhatsApp</a>')+'</div>';
  document.body.appendChild(mbar);
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){nearFt=es[0].isIntersecting;onScroll()}).observe(ft);
}
onScroll();
hd.addEventListener('focusin',function(){hd.classList.remove('hide')});

/* En pantallas táctiles, el sillón aparece donde tocas */
if(!reduce&&matchMedia('(hover: none), (pointer: coarse)').matches){
  addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')return;
    var s=document.createElement('img');s.src='../img/cursor.png';s.alt='';s.className='stamp';s.setAttribute('aria-hidden','true');
    s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.appendChild(s);setTimeout(function(){s.remove()},700)},{passive:true});
}
})();

/* Cinta colaboradores: pausa (WCAG 2.2.2) */
(function(){var b=document.querySelector('.mq-pause'),m=document.querySelector('.mq');if(!b||!m)return;
b.addEventListener('click',function(){var on=m.classList.toggle('paused');b.setAttribute('aria-pressed',on);b.textContent=on?'Reanudar':'Pausar'})})();

/* Hero: carrusel automático cada 5 s, con pausa (WCAG 2.2.2) */
(function(){var r=document.querySelector('.hero-sl');if(!r)return;
var sl=[].slice.call(r.querySelectorAll('.sl')),dots=[].slice.call(r.querySelectorAll('.sl-dot')),pb=r.querySelector('.sl-pause'),i=0,t=null,
rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,paused=false,hold=false;
function go(n){sl[i].classList.remove('on');sl[i].setAttribute('aria-hidden','true');dots[i].removeAttribute('aria-current');
  i=(n+sl.length)%sl.length;sl[i].classList.add('on');sl[i].removeAttribute('aria-hidden');dots[i].setAttribute('aria-current','true')}
function run(){clearInterval(t);t=null;if(!paused&&!hold&&!document.hidden)t=setInterval(function(){go(i+1)},5000)}
dots.forEach(function(d,k){d.addEventListener('click',function(){go(k);run()})});
function setP(p){paused=p;pb.setAttribute('aria-pressed',p);pb.textContent=p?'Reproducir':'Pausar';run()}
pb.addEventListener('click',function(){setP(!paused)});
r.addEventListener('focusin',function(){hold=true;run()});r.addEventListener('focusout',function(){hold=false;run()});
document.addEventListener('visibilitychange',run);
if(rm)setP(true);else run();
setTimeout(function(){sl.slice(1).forEach(function(s){var im=s.querySelector('img');if(im)im.loading='eager'})},1500);})();

/* Galería en grande (lightbox): tocar una foto la abre a pantalla completa y se avanza hacia el lado */
(function(){var root=document.documentElement,gals=[].slice.call(document.querySelectorAll('.gallery'));if(!gals.length)return;
var lb=document.createElement('div');lb.className='lb';lb.hidden=true;lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Fotos en grande');
lb.innerHTML='<div class="lb-top"><span class="lb-count mono" aria-live="polite"></span><button type="button" class="lb-x drawer-x" aria-label="Cerrar fotos"><span aria-hidden="true"></span><span class="lbl">Cerrar</span></button></div>'+
'<div class="lb-track" tabindex="-1"></div>'+
'<button type="button" class="lb-nav lb-prev" aria-label="Foto anterior"><span aria-hidden="true">←</span></button><button type="button" class="lb-nav lb-next" aria-label="Foto siguiente"><span aria-hidden="true">→</span></button>'+
'<p class="lb-cap"></p><div class="lb-thumbs" aria-hidden="true"></div>';
document.body.appendChild(lb);
var tr=lb.querySelector('.lb-track'),cnt=lb.querySelector('.lb-count'),cap=lb.querySelector('.lb-cap'),th=lb.querySelector('.lb-thumbs'),items=[],cur=0,back=null,
rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function pad(n){return (n<10?'0':'')+n}
function upd(i){cur=i;cnt.textContent=pad(i+1)+' / '+pad(items.length);cap.textContent=items[i].alt||'';
  [].forEach.call(th.children,function(t,k){t.classList.toggle('on',k===i)});
  lb.querySelector('.lb-prev').disabled=i===0;lb.querySelector('.lb-next').disabled=i===items.length-1}
function go(i,smooth){i=Math.max(0,Math.min(items.length-1,i));tr.scrollTo({left:i*tr.clientWidth,behavior:(smooth&&!rm)?'smooth':'auto'});upd(i)}
function open(g,i,from){items=[].slice.call(g.querySelectorAll('img'));back=from;
  tr.innerHTML=items.map(function(im){return '<figure class="lb-sl"><img src="'+im.getAttribute('src')+'" alt="'+(im.getAttribute('alt')||'').replace(/"/g,'&quot;')+'"></figure>'}).join('');
  th.innerHTML=items.map(function(im,k){return '<button type="button" tabindex="-1" data-i="'+k+'"><img src="'+im.getAttribute('src')+'" alt=""></button>'}).join('');
  lb.hidden=false;root.classList.add('lb-open');requestAnimationFrame(function(){lb.classList.add('in');go(i,false);lb.querySelector('.lb-x').focus()})}
function close(){lb.classList.remove('in');root.classList.remove('lb-open');setTimeout(function(){lb.hidden=true;tr.innerHTML=''},rm?0:300);if(back)back.focus()}
gals.forEach(function(g){var ims=[].slice.call(g.querySelectorAll('img'));
  var w=document.createElement('div');w.className='gal-wrap';g.parentNode.insertBefore(w,g);var hint=document.createElement('p');hint.className='gal-hint mono muted';hint.textContent='Toca una foto para verla en grande · '+ims.length+' fotos';w.appendChild(hint);w.appendChild(g);
  ims.forEach(function(im,i){im.setAttribute('tabindex','0');im.setAttribute('role','button');im.setAttribute('aria-label','Ver en grande: '+(im.getAttribute('alt')||'foto '+(i+1)));
    im.addEventListener('click',function(){open(g,i,im)});
    im.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(g,i,im)}})})});
lb.querySelector('.lb-x').addEventListener('click',close);
lb.querySelector('.lb-prev').addEventListener('click',function(){go(cur-1,true)});
lb.querySelector('.lb-next').addEventListener('click',function(){go(cur+1,true)});
th.addEventListener('click',function(e){var b=e.target.closest('button');if(b)go(+b.dataset.i,true)});
var st;tr.addEventListener('scroll',function(){clearTimeout(st);st=setTimeout(function(){var i=Math.round(tr.scrollLeft/tr.clientWidth);if(i!==cur)upd(i)},80)});
tr.addEventListener('click',function(e){if(e.target===tr||e.target.classList.contains('lb-sl'))close()});
addEventListener('resize',function(){if(!lb.hidden)go(cur,false)});
document.addEventListener('keydown',function(e){if(lb.hidden)return;
  if(e.key==='Escape')close();else if(e.key==='ArrowRight'){e.preventDefault();go(cur+1,true)}else if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1,true)}
  else if(e.key==='Tab'){var f=[].slice.call(lb.querySelectorAll('.lb-x,.lb-nav:not([disabled])')),a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}else if(f.indexOf(document.activeElement)<0){e.preventDefault();a.focus()}}});
})();
