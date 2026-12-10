/* =========================================================
   Portfolio · Valentina Araya Funes — main.js
   Animaciones, videos, carruseles y navegación.
   Para cambiar los videos: edita la lista VIDEOS de abajo.
   ========================================================= */
(function(){
  "use strict";
  var VIDEOS = [
    {video:"media/video-1.mp4", portada:"media/poster-1.jpg"},
    {video:"media/video-2.mp4", portada:"media/poster-2.jpg"},
    {video:"media/video-3.mp4", portada:"media/poster-3.jpg"}
  ];

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var html = document.documentElement;
  html.classList.add("anim"); if (reduce) html.classList.add("rm");
  var esCompu = matchMedia("(min-width: 900px)");
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return [].slice.call((r||document).querySelectorAll(s)); };

  /* ---------- fondos: cada sección carga su dibujo SVG ---------- */
  function cargarFondo(sec){
    if (sec.dataset.cargado) return Promise.resolve(); sec.dataset.cargado = 1;
    var url = sec.dataset.fondo;
    return fetch(url).then(function(r){ if(!r.ok) throw 0; return r.text(); }).then(function(svg){
      var t = document.createElement("template"); t.innerHTML = svg.trim();
      var el = t.content.firstElementChild; el.classList.add("fondo"); el.setAttribute("aria-hidden","true");
      el.removeAttribute("width"); el.removeAttribute("height");
      sec.insertBefore(el, sec.firstChild);
    }).catch(function(){ // al abrir el archivo sin servidor: se muestra como imagen
      var img = document.createElement("img"); img.className = "fondo"; img.alt = ""; img.src = url;
      sec.insertBefore(img, sec.firstChild);
    });
  }

  /* ---------- utilidades de animación ---------- */
  function palabras(el){ $$("span,strong", el).concat([el]).forEach(function(s){
    [].slice.call(s.childNodes).forEach(function(n){ if(n.nodeType!==3) return;
      var f=document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(function(p){ if(!p) return;
        if(/^\s+$/.test(p)) f.appendChild(document.createTextNode(p)); else { var w=document.createElement("span"); w.className="w"; w.textContent=p; f.appendChild(w); } });
      n.replaceWith(f); }); }); }
  function contar(el){ if(el.dataset.ok) return; el.dataset.ok=1; var orig=el.textContent; if(!/\d/.test(orig)) return;
    var t0=performance.now()+250; (function f(now){ var k=Math.max(0,Math.min(1,(now-t0)/1800)), e=1-Math.pow(1-k,3);
      el.textContent=orig.replace(/\d+/g,function(n){ return String(Math.round(+n*e)); }); if(k<1) requestAnimationFrame(f); else el.textContent=orig; })(performance.now()); }
  function teletipo(el){ var abc="ABCDEFGHIJKLMNOPQRSTUVWXYZ", orig=el.textContent, t0=performance.now();
    (function f(now){ var k=(now-t0)/1100, o=""; for(var i=0;i<orig.length;i++) o+=(k*orig.length>i+1)?orig[i]:(orig[i]===" "?" ":abc[Math.random()*26|0]);
      el.textContent=o; if(k<1.15) requestAnimationFrame(f); else el.textContent=orig; })(t0); }
  function trazo(r){ var W=+r.getAttribute("data-w"), t0=performance.now()+300; (function f(now){
    var k=Math.max(0,Math.min(1,(now-t0)/2600)), e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2; r.setAttribute("width",(W*e).toFixed(1)); if(k<1) requestAnimationFrame(f); })(performance.now()); }
  function entrar(sec){ if(sec.classList.contains("in")) return; sec.classList.add("in");
    $$(".count",sec).forEach(contar); $$(".wr",sec).forEach(trazo); }
  function deslizar(el, cb){ var x0=null,y0=0; el.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
    el.addEventListener("touchend",function(e){ if(x0===null) return; var dx=e.changedTouches[0].clientX-x0, dy=e.changedTouches[0].clientY-y0;
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)) cb(dx<0?1:-1); x0=null; }); }
  function marcarPuntos(sec,i){ $$(".puntos i",sec).forEach(function(d,k){ d.classList.toggle("on",k===i); }); }

  /* ---------- visor de video (computadora) ---------- */
  var visor=$("#visor"), vv=$("video",visor), vi=0;
  function abrir(i){ vi=(i+VIDEOS.length)%VIDEOS.length; vv.src=VIDEOS[vi].video; vv.poster=VIDEOS[vi].portada; visor.classList.add("abierto"); vv.muted=false; var p=vv.play(); if(p&&p.catch) p.catch(function(){}); }
  function cerrar(){ vv.pause(); visor.classList.remove("abierto"); }
  $(".cerrar",visor).onclick=cerrar; $(".ant",visor).onclick=function(){abrir(vi-1)}; $(".sig",visor).onclick=function(){abrir(vi+1)};
  visor.addEventListener("click",function(e){ if(e.target===visor) cerrar(); });
  addEventListener("keydown",function(e){ if(!visor.classList.contains("abierto")) return; if(e.key==="Escape") cerrar(); if(e.key==="ArrowRight") abrir(vi+1); if(e.key==="ArrowLeft") abrir(vi-1); });

  /* ---------- arranque de cada versión ---------- */
  var secs=[], io=null, listo=false, iniciadas={};
  function version(){ return esCompu.matches ? $(".version-compu") : $(".version-celu"); }
  function iniciar(){
    var v=version(); secs=$$(".pg",v); cerrar();
    secs.forEach(function(s){ cargarFondo(s); });
    if(io) io.disconnect();
    io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting&&(listo||e.target!==secs[0])) entrar(e.target); }); },{threshold:.14});
    secs.forEach(function(s){ io.observe(s); }); if(listo) entrar(secs[0]);
    if(iniciadas[v.className]) { alScroll(); return; } iniciadas[v.className]=1;
    secs.forEach(function(sec){ var t=$$(".tx",sec); t.sort(function(a,b){ return a.offsetTop-b.offsetTop; });
      t.forEach(function(x,i){ x.style.setProperty("--d",Math.min(i*.035,.9).toFixed(3)+"s"); }); });
    $$(".lit",v).forEach(palabras);
    $$(".play",v).forEach(function(b){ b.addEventListener("click",function(){ abrir(+b.dataset.v); }); });
    // carrusel de videos (celular)
    $$(".con-video",v).forEach(function(sec){ var vid=$("video",sec), snd=$(".snd",sec), i=0;
      function poner(n){ i=(n+VIDEOS.length)%VIDEOS.length; vid.style.opacity=0; setTimeout(function(){ vid.src=VIDEOS[i].video; vid.poster=VIDEOS[i].portada; vid.style.opacity=1; var p=vid.play(); if(p&&p.catch) p.catch(function(){}); },250); marcarPuntos(sec,i); }
      $$(".arr",sec).forEach(function(b){ b.addEventListener("click",function(){ poner(i + +b.dataset.d); }); });
      deslizar($(".pantalla",sec),function(d){ poner(i+d); });
      function sonidoUI(){ snd.textContent=vid.muted?"Activar sonido":"Silenciar"; }
      snd.addEventListener("click",function(e){ e.stopPropagation(); vid.muted=!vid.muted; var p=vid.play(); if(p&&p.catch) p.catch(function(){}); sonidoUI(); });
      vid.addEventListener("click",function(){ if(vid.paused) vid.play(); else vid.pause(); });
      new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ var p=vid.play(); if(p&&p.catch) p.catch(function(){}); } else { vid.pause(); vid.muted=true; sonidoUI(); } }); },{threshold:.5}).observe(vid); });
    // carrusel de imágenes (celular)
    $$(".con-carrusel",v).forEach(function(sec){ var pista=$(".pista",sec), n=pista.children.length, i=0;
      function ir(k){ i=(k+n)%n; pista.style.transform="translateX("+(-100*i)+"%)"; marcarPuntos(sec,i); }
      $$(".arr",sec).forEach(function(b){ b.addEventListener("click",function(){ ir(i + +b.dataset.d); }); }); deslizar($(".carrusel",sec),function(d){ ir(i+d); }); });
    // botones magnéticos
    if(matchMedia("(pointer:fine)").matches&&!reduce) $$(".mag",v).forEach(function(b){
      b.addEventListener("mousemove",function(e){ var r=b.getBoundingClientRect(); b.style.translate=((e.clientX-r.left-r.width/2)*.3)+"px "+((e.clientY-r.top-r.height/2)*.3)+"px"; });
      b.addEventListener("mouseleave",function(){ b.style.translate=""; }); });
    alScroll();
  }

  /* ---------- scroll: barra de progreso, barras, parallax, manifiesto ---------- */
  function arriba(sec){ var y=0; for(var i=0;i<secs.length&&secs[i]!==sec;i++) y+=secs[i].offsetHeight; return y; }
  document.addEventListener("click",function(e){ var a=e.target.closest('a[href^="#"]'); if(!a) return; var t=document.getElementById(a.getAttribute("href").slice(1));
    if(!t||!t.classList.contains("pg")) return; e.preventDefault(); window.scrollTo({top:arriba(t),behavior:reduce?"auto":"smooth"}); history.replaceState(null,"","#"+t.id); });
  var pend=false;
  function alScroll(){ if(pend) return; pend=true; requestAnimationFrame(function(){ pend=false; var vh=innerHeight, max=document.documentElement.scrollHeight-vh;
    $("#progreso").style.transform="scaleX("+(reduce?0:(max>0?scrollY/max:0))+")";
    secs.forEach(function(sec){ if(reduce) return; var r=sec.getBoundingClientRect(); if(r.bottom<-50||r.top>vh+50) return;
      sec.style.setProperty("--p",Math.max(0,Math.min(1,(vh-r.top)/(vh*.75))).toFixed(3));
      sec.style.setProperty("--q",Math.max(-1,Math.min(1,(r.top+r.height/2-vh/2)/vh)).toFixed(3)); });
    $$(".lit",version()).forEach(function(el){ var sec=el.closest(".pg"), r=sec.getBoundingClientRect(), p=(vh*.9-r.top)/(r.height*.75), ws=$$(".lit .w",sec), n=ws.length;
      ws.forEach(function(w,k){ w.style.opacity=(.15+.85*Math.max(0,Math.min(1,p*n*1.05-k))).toFixed(3); }); }); }); }
  addEventListener("scroll",alScroll,{passive:true}); addEventListener("resize",alScroll);
  esCompu.addEventListener("change",iniciar); iniciar();

  /* ---------- pantalla de carga y cursor ---------- */
  var carga=$("#carga");
  function empezar(){ listo=true; entrar(secs[0]); $$(".scr",secs[0]).forEach(teletipo); }
  if(reduce){ carga.remove(); empezar(); }
  else { var b=$("b",carga), t0=performance.now(); (function f(now){ var k=Math.min(1,(now-t0)/1200); b.textContent=Math.round(100*(1-Math.pow(1-k,2)));
    if(k<1) requestAnimationFrame(f); else { carga.classList.add("listo"); setTimeout(empezar,450); setTimeout(function(){ carga.remove(); },1500); } })(t0); }
  var c=$("#cursor");
  if(matchMedia("(pointer:fine)").matches&&!reduce){ var x=0,y=0,cx=0,cy=0; addEventListener("mousemove",function(e){ x=e.clientX; y=e.clientY; c.classList.toggle("grande",!!e.target.closest("a,button")); });
    (function f(){ cx+=(x-cx)*.2; cy+=(y-cy)*.2; c.style.transform="translate("+cx+"px,"+cy+"px)"; requestAnimationFrame(f); })(); } else c.remove();
})();
