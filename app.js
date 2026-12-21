(function(){
'use strict';
var A='assets/';
/* ============================================================
   RECUERDOS — para agregar más, añade una línea al final de la
   tanda que corresponda (o crea una nueva tanda abajo).
   Campos: t ('photo'|'video'), src, poster (solo video), date
   ('Mes AAAA', en español), cap. Los archivos van en /assets/.
   Los videos necesitan su poster. El orden se acomoda solo
   por fecha (de cuando eran chiquitos hasta hoy).
   ============================================================ */
var TANDA_1=[
 {t:'photo',src:A+'foto-01.jpg',date:'Mayo 2026',cap:'Luces rojas y nosotros dos'},
 {t:'photo',src:A+'foto-02.jpg',date:'Mayo 2026',cap:'Tú y tus muecas, siempre ganando'},
 {t:'photo',src:A+'foto-03.jpg',date:'Junio 2026',cap:'Una noche, una copa y buena compañía'},
 {t:'photo',src:A+'foto-04.jpg',date:'Mayo 2026',cap:'Esa sonrisa que lo arregla todo'},
 {t:'photo',src:A+'foto-05.jpg',date:'Mayo 2026',cap:'Buena mesa, buen momento'},
 {t:'photo',src:A+'foto-06.jpg',date:'Julio 2026',cap:'Juntos en la mesa, sin apuro'},
 {t:'photo',src:A+'foto-07.jpg',date:'Julio 2026',cap:'El mismo momento, otro ángulo'},
 {t:'photo',src:A+'foto-08.jpg',date:'Agosto 2024',cap:'Entre buganvillas, mi favorita'},
 {t:'photo',src:A+'foto-09.jpg',date:'Septiembre 2025',cap:'Cerquita, como me gusta'},
 {t:'photo',src:A+'foto-10.jpg',date:'Abril 2026',cap:'Celebrando juntos, con torta y globos'},
 {t:'video',src:A+'video-11.mp4',poster:A+'video-11-poster.jpg',date:'Julio 2026',cap:'Un momentito para guardar'},
 {t:'video',src:A+'video-12.mp4',poster:A+'video-12-poster.jpg',date:'Noviembre 2026',cap:'Un día que vale la pena recordar'},
 {t:'video',src:A+'video-13.mp4',poster:A+'video-13-poster.jpg',date:'Noviembre 2024',cap:'Y yo siempre estoy'}
];
/* Tanda 2 (2013–2018, cuando éramos chiquitos): agregar aquí */
var TANDA_2=[
 {t:'photo',src:A+'foto-14.jpg',date:'Octubre 2013',cap:'Cuando éramos chiquitos'},
 {t:'photo',src:A+'foto-15.jpg',date:'Diciembre 2013',cap:'Selfie de chiquitos, juntos desde entonces'},
 {t:'photo',src:A+'foto-16.jpg',date:'Enero 2014',cap:'Entre corazones, ya se notaba'},
 {t:'photo',src:A+'foto-17.jpg',date:'Diciembre 2016',cap:'Mariel de blanco, brillando como siempre'},
 {t:'photo',src:A+'foto-18.jpg',date:'Junio 2017',cap:'Creciendo juntos'},
 {t:'photo',src:A+'foto-19.jpg',date:'Julio 2017',cap:'Una tarde cualquiera que hoy vale oro'},
 {t:'photo',src:A+'foto-20.jpg',date:'Noviembre 2017',cap:'Pasan los años y seguimos aquí'},
 {t:'photo',src:A+'foto-21.jpg',date:'Febrero 2018',cap:'Un febrero para guardar'},
 {t:'photo',src:A+'foto-22.jpg',date:'Febrero 2018',cap:'Un corazón al atardecer'},
 {t:'photo',src:A+'foto-23.jpg',date:'Marzo 2018',cap:'Cada foto cuenta un pedacito de nosotros'},
 {t:'photo',src:A+'foto-24.jpg',date:'Abril 2018',cap:'Juntos, de jovencitos'},
 {t:'photo',src:A+'foto-25.jpg',date:'Abril 2018',cap:'Muecas juntos, desde siempre'},
 {t:'photo',src:A+'foto-26.jpg',date:'Julio 2018',cap:'De viaje, rumbo a otro recuerdo'},
 {t:'photo',src:A+'foto-27.jpg',date:'Agosto 2018',cap:'Un recuerdo de agosto'},
 {t:'photo',src:A+'foto-28.jpg',date:'Octubre 2018',cap:'Octubre de 2018, con cariño'},
 {t:'video',src:A+'video-29.mp4',poster:A+'video-29-poster.jpg',date:'Julio 2018',cap:'Un viaje para recordar'},
 {t:'video',src:A+'video-30.mp4',poster:A+'video-30-poster.jpg',date:'Agosto 2018',cap:'Risas de aquellos años'},
 {t:'video',src:A+'video-31.mp4',poster:A+'video-31-poster.jpg',date:'Septiembre 2018',cap:'Un ratito, un gran recuerdo'},
 {t:'video',src:A+'video-32.mp4',poster:A+'video-32-poster.jpg',date:'Octubre 2018',cap:'Cerrando 2018 juntos'}
];
/* Tanda 3 (graciosas: dormidas, disfraces, memes y videollamadas) */
var TANDA_3=[
 {t:'photo',src:A+'foto-33.jpg',date:'Julio 2018',cap:'Dormiditos, y yo de testigo',funny:true},
 {t:'photo',src:A+'foto-34.jpg',date:'Julio 2018',cap:'Sueño profundo: prohibido despertar',funny:true},
 {t:'photo',src:A+'foto-35.jpg',date:'Julio 2018',cap:'Ni un terremoto la despierta',funny:true},
 {t:'photo',src:A+'foto-36.jpg',date:'Agosto 2018',cap:'Videollamada en pausa: ¡se congeló Mariel!',funny:true},
 {t:'photo',src:A+'foto-37.jpg',date:'Octubre 2018',cap:'Probándose vestidos como toda una modelo',funny:true},
 {t:'photo',src:A+'foto-38.jpg',date:'Enero 2021',cap:'Dormida, y aun así se ve linda',funny:true},
 {t:'photo',src:A+'foto-39.jpg',date:'Abril 2021',cap:'Selfie en blanco y negro, modo artista',funny:true},
 {t:'photo',src:A+'foto-40.jpg',date:'Abril 2021',cap:'Otra pose de modelo, versión B/N',funny:true},
 {t:'photo',src:A+'foto-41.jpg',date:'Agosto 2022',cap:'Muecas con mascarilla, tiempos de pandemia',funny:true},
 {t:'photo',src:A+'foto-42.jpg',date:'Julio 2017',cap:'Baile, disfraz y toda la actitud',funny:true},
 {t:'photo',src:A+'foto-43.jpg',date:'Octubre 2024',cap:'Halloween: faraón y Cleopatra llegaron a la fiesta',funny:true},
 {t:'photo',src:A+'foto-44.jpg',date:'Octubre 2024',cap:'Cleopatra manda, el faraón obedece',funny:true},
 {t:'photo',src:A+'foto-45.jpg',date:'Octubre 2024',cap:'El faraón sacó la lengua',funny:true},
 {t:'photo',src:A+'foto-46.jpg',date:'Octubre 2024',cap:'Una más para la dinastía',funny:true},
 {t:'photo',src:A+'foto-47.jpg',date:'Marzo 2021',cap:'Videollamada con cariño en la pantalla',funny:true},
 {t:'photo',src:A+'foto-48.jpg',date:'Octubre 2023',cap:'Momentos en los que dije «Mariel, WTF»',funny:true},
 {t:'photo',src:A+'foto-49.jpg',date:'Diciembre 2018',cap:'Quédate con alguien que te mire así',funny:true},
 {t:'photo',src:A+'foto-50.jpg',date:'Marzo 2020',cap:'Risa sin filtro, la mejor',funny:true},
 {t:'photo',src:A+'foto-51.jpg',date:'Abril 2018',cap:'Doble selfie, versión historia',funny:true},
 {t:'photo',src:A+'foto-52.jpg',date:'Mayo 2018',cap:'«Linda mi muñeca»: estrella de la historia',funny:true},
 {t:'photo',src:A+'foto-53.jpg',date:'Agosto 2018',cap:'Otra videollamada pausada, cara incluida',funny:true},
 {t:'photo',src:A+'foto-54.jpg',date:'Septiembre 2018',cap:'Cuando la pantalla nos juntaba',funny:true},
 {t:'photo',src:A+'foto-55.jpg',date:'Abril 2020',cap:'Collage de cuarentena y buen humor',funny:true},
 {t:'photo',src:A+'foto-56.jpg',date:'Junio 2020',cap:'Risa en videollamada, contagiosa',funny:true},
 {t:'photo',src:A+'foto-57.jpg',date:'Junio 2020',cap:'Videollamada de madrugada, sin sueño',funny:true},
 {t:'photo',src:A+'foto-58.jpg',date:'Septiembre 2021',cap:'Lengua afuera, como siempre',funny:true},
 {t:'photo',src:A+'foto-59.jpg',date:'Agosto 2018',cap:'«Francisco y Mariel», así dice el recuerdo',funny:true}
];
var MONTHS={enero:1,febrero:2,marzo:3,abril:4,mayo:5,junio:6,julio:7,agosto:8,septiembre:9,octubre:10,noviembre:11,diciembre:12};
function parse(m,i){var p=m.date.toLowerCase().split(' ');m.year=+p[1]||0;m.k=m.year*100+(MONTHS[p[0]]||0);m.o=i;return m}
var ALL=TANDA_1.concat(TANDA_2,TANDA_3).map(parse).sort(function(a,b){return a.k-b.k||a.o-b.o});
var COUPONS=[
 {n:1,code:'POTO-01',title:'Cena finolis',desc:'Una cena especial y bien rica donde tú elijas, para engreírnos sin apuros.',wa:'¡Acabo de canjear mi poto cupón #1: Cena finolis! Código: POTO-01'},
 {n:2,code:'POTO-02',title:'Un día fuera de la sociedad',desc:'Desconectados del mundo entero: un día solo para nosotros dos, sin pendientes ni distracciones.',wa:'¡Acabo de canjear mi poto cupón #2: Un día fuera de la sociedad! Código: POTO-02'},
 {n:3,code:'POTO-03',title:'Un momento escape: tú solo di sí',desc:'Un mensaje comodín para sacarte de cualquier situación al instante. Tú solo escríbeme y yo te rescato.',wa:'¡SOS! Canjeo mi poto cupón #3 (Un momento escape: tú solo di sí): sácame de aquí ahora mismo. Código: POTO-03'}
];
var WA='51989426696';
var KEY='mariel-cumple-cupones-v2';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function pad(n){return n<10?'0'+n:''+n}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}

/* ---------- Revelado al hacer scroll ---------- */
var rvs=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  rvs.forEach(function(el){io.observe(el)});
}else{rvs.forEach(function(el){el.classList.add('in')})}

/* ---------- Barra de progreso + parallax + dock ---------- */
var readBar=$('readBar'),ghost=$('ghost'),dock=$('dock'),ticking=false;
function onScroll(){
  if(ticking)return;ticking=true;
  requestAnimationFrame(function(){
    ticking=false;
    var y=window.pageYOffset||0,h=document.documentElement.scrollHeight-innerHeight;
    if(readBar)readBar.style.transform='scaleX('+(h>0?clamp(y/h,0,1):0)+')';
    if(ghost&&!RM&&y<innerHeight*1.2)ghost.style.transform='translate3d(-50%,calc(-50% + '+(y*.22).toFixed(1)+'px),0)';
  });
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
var secs=['inicio','carta','recuerdos','cupones'],links={};
dock.querySelectorAll('a').forEach(function(a){links[a.getAttribute('data-s')]=a});
function setOn(id){Object.keys(links).forEach(function(k){links[k].classList.toggle('on',k===id)})}
setOn('inicio');
if('IntersectionObserver' in window){
  var vis={};
  var so=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.id]=e.isIntersecting?e.intersectionRatio:0});
    var best=null,bv=0;secs.forEach(function(s){if((vis[s]||0)>bv){bv=vis[s];best=s}});if(best)setOn(best)},{threshold:[0,.15,.3,.5,.75]});
  secs.forEach(function(s){var el=$(s);if(el)so.observe(el)});
}
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  var da=dock.querySelectorAll('a');
  dock.addEventListener('pointermove',function(e){da.forEach(function(a){var r=a.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));a.style.setProperty('--s',(1+Math.max(0,1-d/110)*.22).toFixed(3))})});
  dock.addEventListener('pointerleave',function(){da.forEach(function(a){a.style.setProperty('--s',1)})});
}

/* ---------- Polvo dorado (hero) ---------- */
(function(){
  var cv=$('dust');if(!cv||RM)return;var g=cv.getContext('2d'),W=0,H=0,dpr=1,ps=[],on=true,raf=0,last=0;
  var sps=['255,168,212','253,230,138','255,190,150','251,113,133'].map(function(c){var k=document.createElement('canvas');k.width=k.height=32;var q=k.getContext('2d'),gr=q.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba('+c+',1)');gr.addColorStop(.5,'rgba('+c+',.55)');gr.addColorStop(1,'rgba('+c+',0)');q.fillStyle=gr;q.fillRect(0,0,32,32);return k});
  function size(){var r=cv.getBoundingClientRect();if(Math.abs(r.width-W)<2&&H)return;W=r.width;H=r.height;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);
    var n=W<700?34:62;ps=[];for(var i=0;i<n;i++)ps.push(mk(true))}
  function mk(init){return {x:Math.random()*W,y:init?Math.random()*H:H+10,r:5+Math.random()*12,c:Math.floor(Math.random()*4),v:6+Math.random()*16,ph:Math.random()*6.28,sw:6+Math.random()*14,tw:.6+Math.random()*1.6}}
  function frame(t){
    raf=requestAnimationFrame(frame);if(!on)return;
    var dt=Math.min((t-last)/1000||0,.05);last=t;g.clearRect(0,0,W,H);
    for(var i=0;i<ps.length;i++){var p=ps[i];p.y-=p.v*dt;p.ph+=dt*p.tw;
      if(p.y<-12){ps[i]=mk(false);continue}
      var a=(.4+.5*(.5+.5*Math.sin(p.ph)))*Math.min(1,(H-p.y)/90)*Math.min(1,(p.y+12)/90);
      g.globalAlpha=Math.max(0,a);var s=p.r*2;g.drawImage(sps[p.c],p.x+Math.sin(p.ph*.7)*p.sw-p.r,p.y-p.r,s,s)}
    g.globalAlpha=1;
  }
  size();addEventListener('resize',size);
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){on=es[0].isIntersecting}).observe(cv)}
  document.addEventListener('visibilitychange',function(){on=!document.hidden});
  raf=requestAnimationFrame(frame);
})();

/* ---------- Confeti ---------- */
var cvf=$('confetti'),cx=cvf.getContext('2d'),parts=[],raf=null;
function csize(){var r=Math.min(devicePixelRatio||1,2);cvf.width=innerWidth*r;cvf.height=innerHeight*r;cx.setTransform(r,0,0,r,0,0)}
csize();addEventListener('resize',csize);
function boom(x,y,n){
  if(RM)return;
  var cols=['#E88AA8','#F5C2D3','#F9E79F','#F6D36B','#F2B8A0','#ffffff','#F5C2D3','#C9DDBF'];n=n||110;
  for(var i=0;i<n;i++){
    var a=Math.random()*Math.PI*2,v=4+Math.random()*9;
    parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-5,w:5+Math.random()*6,h:3+Math.random()*5,r:Math.random()*6,vr:(Math.random()-.5)*.35,c:cols[i%cols.length],life:110+Math.random()*60});
  }
  if(!raf)raf=requestAnimationFrame(tick);
}
function tick(){
  cx.clearRect(0,0,innerWidth,innerHeight);
  parts=parts.filter(function(p){return p.life>0&&p.y<innerHeight+30});
  parts.forEach(function(p){
    p.vy+=.28;p.vx*=.992;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.life--;
    cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=Math.min(1,p.life/40);cx.fillStyle=p.c;cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);if(p.c==='#ffffff'||p.c==='#F5C2D3'){cx.strokeStyle='rgba(232,138,168,.7)';cx.lineWidth=1;cx.strokeRect(-p.w/2,-p.h/2,p.w,p.h)}cx.restore();
  });
  if(parts.length){raf=requestAnimationFrame(tick)}else{raf=null;cx.clearRect(0,0,innerWidth,innerHeight)}
}

/* ---------- Mazo de recuerdos (stacked deck) ---------- */
var deck=$('deck'),list=[],cards=[],idx=0,busy=false,filter='all';
var capBox=document.querySelector('.cap-box'),capDate=$('capDate'),capText=$('capText'),counter=$('counter'),barFill=$('barFill'),autoBtn=$('auto');
var autoOn=!RM,autoT=0,deckVisible=false,lastTouch=0;
function eraOf(m){return m.year&&m.year<=2018?'kids':(m.year>=2024?'now':'mid')}
function tilt(i){var u=(((i+1)*2654435761)>>>0)/4294967296;return (u*2-1)*7}
function pose(depth,i){var d=Math.min(depth,3);return {y:-d*18,s:1-d*.055,r:depth===0?0:tilt(i),sh:d*.14,o:depth>3?0:1}}
function put(el,p,x){el.style.transform='translate3d('+(x||0)+'px,'+p.y+'px,0) rotate('+p.r+'deg) scale('+p.s+')'}
function hydrate(el,m){
  if(el._h)return;el._h=1;var img=el.querySelector('.fg');
  if(m.t==='video'){img.poster=m.poster}else{img.decoding='async';img.src=m.src}
}
function dehydrate(el){
  if(!el._h)return;el._h=0;var f=el.querySelector('.fg');if(!f)return;
  if(f.tagName==='VIDEO'){try{f.pause()}catch(e){}f.removeAttribute('src');f.removeAttribute('poster');try{f.load()}catch(e){}el.classList.remove('playing','paused')}
  else{f.removeAttribute('src')}
}
var MON=['','ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
function stampOf(m){return MON[m.k%100]+' \''+String(m.year).slice(2)}
function build(){
  cards.forEach(dehydrate);deck.innerHTML='';cards=[];
  list.forEach(function(m,i){
    var el=document.createElement('div');el.className='dcard';el.setAttribute('role','group');el.setAttribute('aria-label',(i+1)+' de '+list.length+': '+m.cap);
    var media=m.t==='video'
      ? '<video class="fg" playsinline webkit-playsinline preload="none" aria-label="'+esc(m.cap)+'"></video><div class="vctl"><button class="vplay" type="button" aria-label="Reproducir video"><svg viewBox="0 0 24 24" width="28" height="28" fill="#fff"><path d="M8 5v14l11-7z"/></svg></button></div><div class="vbtns"><button class="vbtn vpp" type="button" aria-label="Pausar"><svg class="ip" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg></button><button class="vbtn vmute" type="button" aria-label="Silenciar"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="wv" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg></button></div><div class="vbar"><i></i></div>'
      : '<img class="fg" alt="'+esc(m.cap)+'" draggable="false">';
    el.setAttribute('data-pin',i%2?'1':'0');
    el.innerHTML='<div class="media">'+media+'<span class="abar"><i></i></span>'+(m.t==='video'?'<span class="tag">Video</span>':'')+'<span class="dstamp">'+stampOf(m)+'</span></div><div class="pfoot"><span class="pc">'+esc(m.cap)+'</span></div><div class="shade"></div>';
    el._m=m;el._i=i;deck.appendChild(el);cards.push(el);
    if(m.t==='video')wireVideo(el,m);
  });
  idx=0;busy=false;poses(0);meta(true);
}
function poses(p,skip){
  var n=cards.length;
  cards.forEach(function(el,i){
    var depth=(i-idx+n)%n;
    /* ventana de memoria: solo 0,+1,+2 y el anterior tienen imagen; el resto se libera */
    if(n<=4||depth<=2||depth===n-1)hydrate(el,el._m);else dehydrate(el);
    el.classList.toggle('off',n>6&&depth>4&&depth!==n-1);
    el.style.zIndex=n-depth;
    var cur=pose(depth,i);
    if(p&&depth>0){var nx=pose(depth-1,i);cur={y:cur.y+(nx.y-cur.y)*p,s:cur.s+(nx.s-cur.s)*p,r:cur.r+(nx.r-cur.r)*p,sh:cur.sh+(nx.sh-cur.sh)*p,o:cur.o}}
    el.querySelector('.shade').style.opacity=cur.sh;
    el.style.opacity=cur.o;
    el.setAttribute('aria-hidden',depth===0?'false':'true');
    if(el===skip)return;
    put(el,cur,0);
  });
}
function meta(initial){
  var m=list[idx];if(!m)return;
  var upd=function(){capDate.textContent=m.date;capText.textContent=m.cap;capBox.classList.remove('swap')};
  if(initial||RM){upd()}else{capBox.classList.add('swap');setTimeout(upd,170)}
  counter.textContent=pad(idx+1)+' / '+pad(list.length);
  barFill.style.transform='scaleX('+((idx+1)/list.length)+')';
  $('deckHint').textContent=m.t==='video'?'Toca ▶ para ver el video · se pausa el autoplay mientras suena':'Desliza, o toca la foto para verla en grande';
  pauseAll();schedule();
}
function pauseAll(){cards.forEach(function(c){var v=c.querySelector('video');if(v&&!v.paused){c._q=true;try{v.pause()}catch(e){}}c.classList.remove('playing','paused')})}
var flip=1;
function fling(dir,fromX){
  if(busy||cards.length<2)return;busy=true;disarm();
  var el=cards[idx],W=innerWidth;
  el.classList.remove('drag');
  el.style.transition='transform .42s cubic-bezier(.5,0,.9,.6),opacity .42s';
  el.style.transform='translate3d('+(dir*W*1.1)+'px,-30px,0) rotate('+(dir*24)+'deg) scale(1)';
  el.style.opacity=0;
  setTimeout(function(){
    idx=(idx+1)%cards.length;
    el.style.transition='none';
    poses(0);
    void el.offsetWidth;el.style.transition='';
    busy=false;meta();
  },430);
}
function pull(){
  if(busy||cards.length<2)return;busy=true;
  var n=cards.length,pi=(idx-1+n)%n,el=cards[pi];
  el.style.transition='none';el.style.opacity=1;el.style.zIndex=n+2;
  el.style.transform='translate3d('+(-innerWidth*1.05)+'px,-30px,0) rotate(-24deg)';
  void el.offsetWidth;
  el.style.transition='transform .55s cubic-bezier(.22,1,.36,1)';
  idx=pi;poses(0);
  el.style.zIndex=n+2;
  setTimeout(function(){el.style.transition='';el.style.zIndex=n;busy=false;poses(0);meta()},560);
}
function next(){flip=-flip;fling(flip)}
$('next').addEventListener('click',function(){touched();next()});
$('prev').addEventListener('click',function(){touched();pull()});
/* arrastre */
var drag=null,pend=0;
deck.addEventListener('pointerdown',function(e){
  if(busy||!cards.length)return;
  if(e.target.closest('.vplay,.vbtn'))return;
  var el=cards[idx];if(!el.contains(e.target))return;
  drag={el:el,x0:e.clientX,y0:e.clientY,dx:0,t0:performance.now(),moved:false,id:e.pointerId,vx:0,lx:e.clientX,lt:performance.now()};
  touched();
});
deck.addEventListener('pointermove',function(e){
  if(!drag||e.pointerId!==drag.id)return;
  var dx=e.clientX-drag.x0;
  if(!drag.moved){if(Math.abs(dx)<7)return;drag.moved=true;drag.el.classList.add('drag');try{deck.setPointerCapture(e.pointerId)}catch(_){}}
  var now=performance.now(),dt=now-drag.lt;if(dt>0){drag.vx=(e.clientX-drag.lx)/dt}drag.lx=e.clientX;drag.lt=now;
  drag.dx=dx;
  if(!pend)pend=requestAnimationFrame(function(){
    pend=0;if(!drag)return;
    var w=drag.el.offsetWidth,p=clamp(Math.abs(drag.dx)/(w*.6),0,1);
    drag.el.style.transform='translate3d('+drag.dx+'px,'+(-Math.abs(drag.dx)*.05)+'px,0) rotate('+(drag.dx*.06)+'deg)';
    poses(p,drag.el);
  });
});
function endDrag(e,cancel){
  if(!drag||(e&&e.pointerId!==drag.id))return;
  var d=drag;drag=null;if(pend){cancelAnimationFrame(pend);pend=0}
  d.el.classList.remove('drag');
  if(!d.moved){if(!cancel)tap(d.el);arm();return}
  var w=d.el.offsetWidth,thr=Math.abs(d.dx)>w*.28||(Math.abs(d.vx)>.55&&Math.abs(d.dx)>24);
  if(thr&&!cancel){fling(d.dx>0?1:-1)}else{poses(0);arm()}
}
deck.addEventListener('pointerup',function(e){endDrag(e,false)});
deck.addEventListener('pointercancel',function(e){endDrag(e,true)});
function tap(el){var m=el._m;if(m.t==='photo')openLb(m)}
document.addEventListener('keydown',function(e){
  if(!lb.hidden){if(e.key==='Escape')closeLb();else if(e.key==='ArrowRight')lbGo(1);else if(e.key==='ArrowLeft')lbGo(-1);return}
  if(!deckVisible||/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))return;
  if(e.key==='ArrowRight'){touched();next()}else if(e.key==='ArrowLeft'){touched();pull()}
});
/* videos */
function wireVideo(el,m){
  var v=el.querySelector('video'),bar=el.querySelector('.vbar i'),pp=el.querySelector('.vpp'),mu=el.querySelector('.vmute');
  function start(){
    if(!v.getAttribute('src')){v.src=m.src;v.preload='auto'}
    v.muted=false;var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;v.play().catch(function(){})});
  }
  el.querySelector('.vplay').addEventListener('click',function(ev){ev.stopPropagation();start()});
  pp.addEventListener('click',function(ev){ev.stopPropagation();if(v.paused)start();else v.pause()});
  mu.addEventListener('click',function(ev){ev.stopPropagation();v.muted=!v.muted;mu.classList.toggle('off',v.muted);mu.setAttribute('aria-label',v.muted?'Activar sonido':'Silenciar')});
  v.addEventListener('play',function(){el.classList.add('playing');el.classList.remove('paused');pp.setAttribute('aria-label','Pausar');pp.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';disarm()});
  v.addEventListener('pause',function(){if(v.ended)return;if(el._q){el._q=false;return}el.classList.remove('playing');el.classList.add('paused');pp.setAttribute('aria-label','Reproducir');pp.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';if(cards[idx]===el)arm()});
  v.addEventListener('ended',function(){el.classList.remove('playing','paused');bar.style.transform='scaleX(0)';schedule()});
  v.addEventListener('timeupdate',function(){if(v.duration)bar.style.transform='scaleX('+(v.currentTime/v.duration)+')'});
}
/* autoplay del carrusel: arranca solo, 3.5 s por recuerdo */
var AUTO_MS=3500;
function disarm(){clearTimeout(autoT);autoT=0;var c=cards[idx];if(c)c.classList.remove('run')}
function canAuto(){
  if(!autoOn||!deckVisible||document.hidden||!lb.hidden||cards.length<2||busy||drag)return false;
  var v=cards[idx].querySelector('video');if(v&&!v.paused&&!v.ended)return false;
  return true;
}
function arm(){
  disarm();if(!canAuto())return;
  var c=cards[idx];void c.offsetWidth;c.classList.add('run');
  autoT=setTimeout(function(){autoT=0;if(canAuto())next();else disarm()},AUTO_MS);
}
function schedule(){arm()}
function touched(){disarm()}
autoBtn.addEventListener('click',function(){
  autoOn=!autoOn;autoBtn.setAttribute('aria-pressed',autoOn?'true':'false');
  autoBtn.setAttribute('aria-label',autoOn?'Pausar reproducción automática':'Reproducir automáticamente');
  disarm();if(autoOn)arm();
});
if(RM){autoBtn.setAttribute('aria-pressed','false');autoBtn.setAttribute('aria-label','Reproducir automáticamente')}
if('IntersectionObserver' in window){new IntersectionObserver(function(es){deckVisible=es[0].isIntersecting;if(deckVisible)arm();else{disarm();pauseAll()}},{threshold:.35}).observe(deck)}
document.addEventListener('visibilitychange',function(){if(document.hidden){disarm();pauseAll()}else arm()});
/* filtros / línea de tiempo */
var FILTERS=[['all','Todos'],['funny','Graciosas'],['kids','Chiquitos 2013–2018'],['now','Ahora 2024–2026'],['video','Videos']];
function count(f){return ALL.filter(function(m){return match(m,f)}).length}
function match(m,f){return f==='all'||(f==='video'?m.t==='video':f==='funny'?!!m.funny:eraOf(m)===f)}
var fbox=document.querySelector('.filters');
fbox.innerHTML=FILTERS.map(function(f,i){return '<button class="chip'+(i?'':' active')+'" data-filter="'+f[0]+'" role="tab" aria-selected="'+(i?'false':'true')+'">'+f[1]+' <small>'+count(f[0])+'</small></button>'}).join('');
fbox.addEventListener('click',function(e){
  var c=e.target.closest&&e.target.closest('.chip');if(!c||c.getAttribute('data-filter')===filter)return;
  pauseAll();
  fbox.querySelectorAll('.chip').forEach(function(x){x.classList.remove('active');x.setAttribute('aria-selected','false')});
  c.classList.add('active');c.setAttribute('aria-selected','true');
  filter=c.getAttribute('data-filter');
  list=ALL.filter(function(m){return match(m,filter)});
  deck.style.opacity=0;deck.style.transition='opacity .25s';
  setTimeout(function(){build();deck.style.opacity=1;setTimeout(function(){deck.style.transition=''},300)},220);
});
list=ALL.slice();build();

/* ---------- Lightbox con zoom ---------- */
var lb=$('lightbox'),lbImg=$('lbImg'),lbCap=$('lbCap'),stage=$('lbStage');
var photos=[],pi=0,Z={s:1,x:0,y:0},ptrs={},pinch0=0,s0=1,panS=null,lastTap=0,swipe=null;
function applyZ(){lbImg.style.transform='translate3d('+Z.x+'px,'+Z.y+'px,0) scale('+Z.s+')'}
function resetZ(){Z={s:1,x:0,y:0};lbImg.style.transition='transform .3s var(--ease)';applyZ();setTimeout(function(){lbImg.style.transition=''},320)}
function showPhoto(){var m=photos[pi];Z={s:1,x:0,y:0};applyZ();lbImg.src=m.src;lbImg.alt=m.cap;lbCap.textContent=m.date+' · '+m.cap}
function openLb(m){
  photos=list.filter(function(x){return x.t==='photo'});pi=Math.max(0,photos.indexOf(m));
  showPhoto();lb.hidden=false;void lb.offsetWidth;lb.classList.add('open');document.body.style.overflow='hidden';dock.classList.add('hide');
  disarm();
}
function closeLb(){
  lb.classList.remove('open');dock.classList.remove('hide');document.body.style.overflow='';
  setTimeout(function(){lb.hidden=true;lbImg.removeAttribute('src');arm()},250);
}
function lbGo(d){pi=(pi+d+photos.length)%photos.length;showPhoto()}
$('lbClose').addEventListener('click',closeLb);
$('lbPrev').addEventListener('click',function(){lbGo(-1)});
$('lbNext').addEventListener('click',function(){lbGo(1)});
function maxPan(){var w=stage.clientWidth,h=stage.clientHeight;return {x:Math.max(0,(lbImg.clientWidth*Z.s-w)/2),y:Math.max(0,(lbImg.clientHeight*Z.s-h)/2)}}
stage.addEventListener('pointerdown',function(e){
  ptrs[e.pointerId]={x:e.clientX,y:e.clientY};try{stage.setPointerCapture(e.pointerId)}catch(_){}
  var ids=Object.keys(ptrs);
  if(ids.length===2){var a=ptrs[ids[0]],b=ptrs[ids[1]];pinch0=Math.hypot(a.x-b.x,a.y-b.y);s0=Z.s;panS=null;swipe=null}
  else if(ids.length===1){
    var now=Date.now();
    if(now-lastTap<300){Z.s>1?Z={s:1,x:0,y:0}:Z={s:2.6,x:0,y:0};lbImg.style.transition='transform .3s var(--ease)';applyZ();setTimeout(function(){lbImg.style.transition=''},320);lastTap=0;return}
    lastTap=now;
    if(Z.s>1)panS={x:e.clientX,y:e.clientY,ox:Z.x,oy:Z.y};else swipe={x:e.clientX,y:e.clientY,dx:0,dy:0};
  }
});
stage.addEventListener('pointermove',function(e){
  if(!ptrs[e.pointerId])return;ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
  var ids=Object.keys(ptrs);
  if(ids.length===2&&pinch0){var a=ptrs[ids[0]],b=ptrs[ids[1]];Z.s=clamp(s0*Math.hypot(a.x-b.x,a.y-b.y)/pinch0,1,5);var m=maxPan();Z.x=clamp(Z.x,-m.x,m.x);Z.y=clamp(Z.y,-m.y,m.y);applyZ()}
  else if(panS){var m2=maxPan();Z.x=clamp(panS.ox+e.clientX-panS.x,-m2.x,m2.x);Z.y=clamp(panS.oy+e.clientY-panS.y,-m2.y,m2.y);applyZ()}
  else if(swipe){swipe.dx=e.clientX-swipe.x;swipe.dy=e.clientY-swipe.y;if(Math.abs(swipe.dy)>Math.abs(swipe.dx)){lbImg.style.transform='translate3d(0,'+swipe.dy+'px,0) scale('+(1-Math.min(Math.abs(swipe.dy)/900,.2))+')';lb.style.opacity=1-Math.min(Math.abs(swipe.dy)/420,.6)}else{lbImg.style.transform='translate3d('+swipe.dx+'px,0,0)'}}
});
function lbUp(e){
  delete ptrs[e.pointerId];
  if(Object.keys(ptrs).length<2)pinch0=0;
  if(swipe){var s=swipe;swipe=null;lb.style.opacity='';
    if(Math.abs(s.dy)>110&&Math.abs(s.dy)>Math.abs(s.dx))closeLb();
    else if(Math.abs(s.dx)>60&&Math.abs(s.dx)>Math.abs(s.dy))lbGo(s.dx<0?1:-1);
    else resetZ()}
  panS=null;if(Z.s<1.02&&!swipe)resetZ();
}
stage.addEventListener('pointerup',lbUp);stage.addEventListener('pointercancel',lbUp);
stage.addEventListener('click',function(e){if(e.target===stage&&Z.s===1)closeLb()});
stage.addEventListener('wheel',function(e){e.preventDefault();Z.s=clamp(Z.s*(e.deltaY<0?1.15:.87),1,5);var m=maxPan();Z.x=clamp(Z.x,-m.x,m.x);Z.y=clamp(Z.y,-m.y,m.y);applyZ()},{passive:false});

/* ---------- Carta: cada palabra con su propia irregularidad ---------- */
(function(){
  var sheet=document.querySelector('.letter .sheet');if(!sheet)return;
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  function walk(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){
        var parts=n.nodeValue.split(/(\s+)/),f=document.createDocumentFragment();
        parts.forEach(function(t){
          if(!t)return;
          if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}
          var sp=document.createElement('span');sp.className='hw';sp.textContent=t;
          sp.style.transform='translateY('+((rnd()-.5)*3).toFixed(1)+'px) rotate('+((rnd()-.5)*3.2).toFixed(2)+'deg)';
          sp.style.opacity=(.84+rnd()*.16).toFixed(2);
          f.appendChild(sp);
        });
        n.parentNode.replaceChild(f,n);
      }else if(n.nodeType===1&&!/svg|BR/i.test(n.nodeName)){walk(n)}
    });
  }
  sheet.querySelectorAll('p').forEach(walk);
})();

/* ---------- Cupones (raspa y gana) ---------- */
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
var state=load();
function cst(code){var s=state[code];if(typeof s==='string'){s={r:s,d:s};state[code]=s}return s||null}
function fmt(iso){var d=new Date(iso);try{return d.toLocaleString('es-PE',{day:'2-digit',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'})}catch(e){return d.toString()}}
var box=$('coupons');
function drawFoil(cv,n){
  var r=cv.parentNode.getBoundingClientRect(),w=Math.max(120,r.width),h=Math.max(100,r.height),dp=Math.min(devicePixelRatio||1,2);
  cv.width=w*dp;cv.height=h*dp;var g=cv.getContext('2d');g.setTransform(dp,0,0,dp,0,0);g.globalCompositeOperation='source-over';
  var gr=g.createLinearGradient(0,0,w,h);
  var pink=n===2?'#F4DE8A':'#EFA9BF',pale=n===2?'#FBF0B8':'#F8D3DF';
  gr.addColorStop(0,pink);gr.addColorStop(.5,pale);gr.addColorStop(1,n===3?'#F4DE8A':pink);
  g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(var i=0;i<900;i++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.35)':'rgba(120,70,80,.13)';var q=.8+Math.random()*1.8;g.fillRect(Math.random()*w,Math.random()*h,q,q)}
  g.strokeStyle='rgba(43,33,40,.18)';g.lineWidth=1;for(var y=8;y<h;y+=11){g.beginPath();g.moveTo(0,y+Math.random()*2);g.lineTo(w,y+Math.random()*2);g.stroke()}
  g.setLineDash([5,5]);g.strokeStyle='rgba(43,33,40,.4)';g.lineWidth=1.4;g.strokeRect(8,8,w-16,h-16);g.setLineDash([]);
  g.textAlign='center';g.textBaseline='middle';
  var fs=Math.round(Math.min(48,w/6.2));
  g.font=fs+'px "Reenie Beanie","Segoe Script",cursive';
  g.fillStyle='rgba(255,255,255,.7)';g.fillText('raspa aquí',w/2+1,h/2+2);
  g.fillStyle='#2B2128';g.fillText('raspa aquí',w/2,h/2);
  g.font='700 10.5px "DM Sans",system-ui,sans-serif';g.fillStyle='rgba(43,33,40,.7)';g.fillText('POTO CUPÓN Nº '+n+'  ·  25 AÑOS',w/2,h/2+fs*.85);
}
function setupFoil(el,c){
  var cv=el.querySelector('canvas'),g,down=false,lx=0,ly=0,last=0,done=false,touchedF=false;
  var sm=document.createElement('canvas');sm.width=40;sm.height=22;var sg=sm.getContext('2d');
  drawFoil(cv,c.n);
  if(document.fonts&&document.fonts.load)document.fonts.load('30px "Reenie Beanie"').then(function(){if(!touchedF&&!done)drawFoil(cv,c.n)}).catch(function(){});
  function pos(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*(cv.clientWidth?1:1),y:e.clientY-r.top}}
  function scratch(x,y){
    g=g||cv.getContext('2d');var dp=cv.width/cv.clientWidth;g.setTransform(dp,0,0,dp,0,0);
    g.globalCompositeOperation='destination-out';g.lineCap='round';g.lineJoin='round';g.lineWidth=40;
    g.beginPath();g.moveTo(lx,ly);g.lineTo(x,y);g.stroke();g.beginPath();g.arc(x,y,20,0,6.3);g.fill();lx=x;ly=y;
  }
  function check(){
    sg.clearRect(0,0,40,22);sg.drawImage(cv,0,0,40,22);var d=sg.getImageData(0,0,40,22).data,t=0;
    for(var i=3;i<d.length;i+=4)if(d[i]<40)t++;
    return t/(40*22);
  }
  cv.addEventListener('pointerdown',function(e){if(done)return;down=true;touchedF=true;var p=pos(e);lx=p.x;ly=p.y;try{cv.setPointerCapture(e.pointerId)}catch(_){}scratch(p.x,p.y);e.preventDefault()});
  cv.addEventListener('pointermove',function(e){
    if(!down||done)return;var p=pos(e);scratch(p.x,p.y);
    var n=performance.now();if(n-last>140){last=n;if(check()>.42){done=true;reveal(c,el)}}
  });
  function up(){down=false;if(!done&&touchedF&&check()>.42){done=true;reveal(c,el)}}
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',function(){down=false});
}
function reveal(c,el){
  var s=cst(c.code)||{};if(!s.r){s.r=new Date().toISOString();state[c.code]=s;save(state)}
  el.classList.add('revealed');
  var r=el.querySelector('.zone').getBoundingClientRect();boom(r.left+r.width/2,r.top+r.height/2,90);
  try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
}
function redeem(c,el){
  var s=cst(c.code)||{};if(!s.r)s.r=new Date().toISOString();if(!s.d)s.d=new Date().toISOString();state[c.code]=s;save(state);
  markRedeemed(el,s);var r=el.getBoundingClientRect();boom(r.left+r.width/2,r.top+r.height*.4,150);
  try{navigator.vibrate&&navigator.vibrate([15,40,25])}catch(e){}
}
function markRedeemed(el,s){el.classList.add('revealed','redeemed');el.querySelector('.meta').textContent='Canjeado: '+fmt(s.d)}
function renderCoupons(){
  box.innerHTML='';
  COUPONS.forEach(function(c){
    var s=cst(c.code),el=document.createElement('article');el.className='coupon v'+c.n;el.id='c'+c.n;
    var msg=c.wa||('¡Acabo de canjear mi poto cupón #'+c.n+': '+c.title+'! Código: '+c.code);
    el.innerHTML='<div class="cp"><div class="c-head"><span class="tno">Poto cupón Nº '+c.n+'</span><span class="code">'+c.code+'</span></div><div class="perf"></div>'+
      '<div class="zone"><div class="content"><h3>'+esc(c.title)+'</h3><p class="desc">'+esc(c.desc)+'</p></div><div class="foil"><canvas aria-label="Capa para raspar"></canvas></div></div>'+
      '<div class="c-foot"><span class="stamp">Canjeado</span><p class="tip">Raspa con el dedo para descubrir tu regalo</p><button class="skip" type="button">Revelar sin raspar</button>'+
      '<button class="btn btn-gold redeem" type="button">Canjear cupón</button>'+
      '<a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(msg)+'">Avisar a Alonso por WhatsApp</a><span class="meta"></span><i class="barcode" aria-hidden="true"></i></div></div>';
    box.appendChild(el);
    if(s&&s.d){markRedeemed(el,s)}else if(s&&s.r){el.classList.add('revealed')}
    else setupFoil(el,c);
    el.querySelector('.skip').addEventListener('click',function(){reveal(c,el)});
    el.querySelector('.redeem').addEventListener('click',function(){redeem(c,el)});
    if(matchMedia('(hover:hover) and (pointer:fine)').matches){
      el.addEventListener('pointermove',function(e){if(!el.classList.contains('revealed'))return;var r=el.getBoundingClientRect();el.classList.add('hot');
        el.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*9).toFixed(2)+'deg');el.style.setProperty('--rx',(-((e.clientY-r.top)/r.height-.5)*9).toFixed(2)+'deg')});
      el.addEventListener('pointerleave',function(){el.classList.remove('hot');el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')});
    }
  });
}
$('reset').addEventListener('click',function(){
  if(confirm('¿Reiniciar los cupones y volver a sellarlos?')){state={};save(state);renderCoupons()}
});
renderCoupons();
var rt=0,lw=innerWidth;addEventListener('resize',function(){if(innerWidth===lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(function(){document.querySelectorAll('.coupon:not(.revealed)').forEach(function(el){var cv=el.querySelector('canvas'),n=+el.id.slice(1);drawFoil(cv,n)})},250)});
/* ---------- Audio de la carta ---------- */
(function(){
  var a=$('voiceAudio'),box=$('voice'),btn=$('voiceBtn'),tr=$('voiceTrack'),fill=$('voiceFill'),knob=$('voiceKnob'),cur=$('voiceCur'),dur=$('voiceDur');
  if(!a||!btn)return;
  function fmt(s){s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2)}
  function paint(){var d=a.duration||0,p=d?a.currentTime/d:0;fill.style.width=(p*100)+'%';knob.style.left=(p*100)+'%';cur.textContent=fmt(a.currentTime);tr.setAttribute('aria-valuenow',Math.round(p*100))}
  function meta(){if(isFinite(a.duration)){dur.textContent=fmt(a.duration);if(pend!==null){a.currentTime=pend*a.duration;pend=null}}if(a.duration)paint()}
  a.addEventListener('loadedmetadata',meta);a.addEventListener('durationchange',meta);a.addEventListener('timeupdate',paint);
  function state(on){box.classList.toggle('on',on);btn.setAttribute('aria-label',on?'Pausar mensaje de audio':'Reproducir mensaje de audio')}
  a.addEventListener('play',function(){state(true);pauseAll()});
  a.addEventListener('pause',function(){state(false)});
  a.addEventListener('ended',function(){state(false);a.currentTime=0;paint()});
  btn.addEventListener('click',function(){if(a.paused){if(a.preload==='none')a.preload='metadata';var p=a.play();if(p&&p.catch)p.catch(function(){})}else a.pause()});
  var pend=null;
  function seek(x){var r=tr.getBoundingClientRect(),p=Math.min(1,Math.max(0,(x-r.left)/r.width));if(a.duration)a.currentTime=p*a.duration;else{pend=p;fill.style.width=(p*100)+'%';knob.style.left=(p*100)+'%';cur.textContent=fmt(p*360)}paint2()}
  function paint2(){if(a.duration)paint()}
  var drag=false;
  tr.addEventListener('pointerdown',function(e){drag=true;try{tr.setPointerCapture(e.pointerId)}catch(_){}seek(e.clientX);e.preventDefault()});
  tr.addEventListener('pointermove',function(e){if(drag)seek(e.clientX)});
  function up(){drag=false}tr.addEventListener('pointerup',up);tr.addEventListener('pointercancel',up);
  tr.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowRight'||k==='ArrowUp'){a.currentTime=Math.min(a.duration||0,a.currentTime+5);e.preventDefault()}else if(k==='ArrowLeft'||k==='ArrowDown'){a.currentTime=Math.max(0,a.currentTime-5);e.preventDefault()}});
  /* nunca se cruzan sonidos: si suena un video, se pausa el audio */
  document.addEventListener('play',function(e){if(e.target!==a&&e.target.tagName==='VIDEO'&&!a.paused)a.pause()},true);
  meta();
})();
})();
