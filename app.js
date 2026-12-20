(function(){
'use strict';
var A='assets/';
/* ============================================================
   RECUERDOS — para agregar más, añade una línea al final de
   la tanda que corresponda (o crea una nueva tanda abajo).
   Campos: t ('photo'|'video'), src, poster (solo video), date, cap.
   Los archivos van en /assets/. Los videos necesitan su poster.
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
/* Tanda 2 (fotos antiguas de cuando eran chiquitos): agregar aquí */
var TANDA_2=[
];
var MEMORIES=TANDA_1.concat(TANDA_2);
var COUPONS=[
 {n:1,code:'POTO-01',title:'Cena especial donde tú elijas',desc:'Tú escoges el restaurante, el día y el postre. Yo me encargo de todo.'},
 {n:2,code:'POTO-02',title:'Día libre a tu manera',desc:'Un día entero donde tú decides todos los planes sin discusión ni apuros.'},
 {n:3,code:'POTO-03',title:'Noche VIP de masaje, pelis y tus antojos',desc:'Masaje relajante, tus snacks favoritos y la película o serie que tú elijas.'}
];
var WA='51999073163';
var KEY='mariel-cumple-cupones-v1';
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- Carrusel ---------- */
var track=$('track'),thumbs=$('thumbs'),counter=$('counter'),barFill=$('barFill'),viewport=$('viewport');
var list=MEMORIES.slice(),idx=0;
function render(){
  track.innerHTML='';thumbs.innerHTML='';
  list.forEach(function(m,i){
    var s=document.createElement('div');s.className='slide';
    var media=m.t==='video'
      ? '<video controls playsinline preload="metadata" poster="'+m.poster+'"><source src="'+m.src+'" type="video/mp4"></video>'
      : '<img src="'+m.src+'" alt="'+esc(m.cap)+'" '+(i>1?'loading="lazy"':'')+' data-i="'+i+'">';
    s.innerHTML='<div class="card"><div class="media">'+media+'</div><div class="caption"><span class="date">'+esc(m.date)+'</span><p>'+esc(m.cap)+'</p></div></div>';
    track.appendChild(s);
    var b=document.createElement('button');b.className='thumb'+(m.t==='video'?' is-video':'');b.setAttribute('aria-label','Ir al recuerdo '+(i+1));
    b.innerHTML='<img loading="lazy" src="'+(m.t==='video'?m.poster:m.src)+'" alt="">';
    b.addEventListener('click',function(){go(i)});
    thumbs.appendChild(b);
  });
  idx=0;go(0,true);
}
function pauseAll(){var v=track.querySelectorAll('video');for(var i=0;i<v.length;i++){try{v[i].pause()}catch(e){}}}
function go(i,silent){
  if(!list.length)return;
  pauseAll();
  idx=(i+list.length)%list.length;
  track.style.transform='translate3d('+(-idx*100)+'%,0,0)';
  counter.textContent=(idx+1)+' / '+list.length;
  barFill.style.width=((idx+1)/list.length*100)+'%';
  var ts=thumbs.children;
  for(var k=0;k<ts.length;k++)ts[k].classList.toggle('active',k===idx);
  var t=ts[idx];
  if(t&&!silent){thumbs.scrollTo({left:t.offsetLeft-thumbs.clientWidth/2+t.clientWidth/2,behavior:'smooth'})}
}
$('prev').addEventListener('click',function(){go(idx-1)});
$('next').addEventListener('click',function(){go(idx+1)});
document.addEventListener('keydown',function(e){
  if(!$('lightbox').hidden){if(e.key==='Escape')closeLb();return}
  if(e.key==='ArrowLeft')go(idx-1);else if(e.key==='ArrowRight')go(idx+1);
});
var chips=document.querySelectorAll('.chip');
chips.forEach(function(c){c.addEventListener('click',function(){
  pauseAll();
  chips.forEach(function(x){x.classList.remove('active');x.setAttribute('aria-selected','false')});
  c.classList.add('active');c.setAttribute('aria-selected','true');
  var f=c.getAttribute('data-filter');
  list=MEMORIES.filter(function(m){return f==='all'||m.t===f});
  render();
})});
/* swipe */
var sx=0,sy=0,dx=0,drag=false,lock=null;
viewport.addEventListener('touchstart',function(e){
  if(e.target.closest&&e.target.closest('video'))return;
  var t=e.touches[0];sx=t.clientX;sy=t.clientY;dx=0;drag=true;lock=null;track.style.transition='none';
},{passive:true});
viewport.addEventListener('touchmove',function(e){
  if(!drag)return;var t=e.touches[0];dx=t.clientX-sx;var dy=t.clientY-sy;
  if(lock===null&&(Math.abs(dx)>8||Math.abs(dy)>8))lock=Math.abs(dx)>Math.abs(dy)?'x':'y';
  if(lock==='x'){track.style.transform='translate3d(calc('+(-idx*100)+'% + '+dx+'px),0,0)'}
},{passive:true});
function endSwipe(){
  if(!drag)return;drag=false;track.style.transition='';
  var w=viewport.clientWidth;
  if(lock==='x'&&Math.abs(dx)>Math.min(60,w*.18)){go(dx<0?idx+1:idx-1)}else{go(idx,true)}
}
viewport.addEventListener('touchend',endSwipe);
viewport.addEventListener('touchcancel',endSwipe);
/* lightbox */
var lb=$('lightbox'),lbImg=$('lbImg'),lbCap=$('lbCap');
function openLb(src,cap){lbImg.src=src;lbImg.alt=cap;lbCap.textContent=cap;lb.hidden=false;document.body.style.overflow='hidden'}
function closeLb(){lb.hidden=true;lbImg.src='';document.body.style.overflow=''}
track.addEventListener('click',function(e){
  var im=e.target.closest&&e.target.closest('img[data-i]');
  if(im){var m=list[+im.getAttribute('data-i')];openLb(m.src,m.date+' · '+m.cap)}
});
$('lbClose').addEventListener('click',closeLb);
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});

/* ---------- Cupones ---------- */
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
var state=load();
function fmt(iso){
  var d=new Date(iso);
  try{return d.toLocaleString('es-PE',{day:'2-digit',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'})}catch(e){return d.toString()}
}
var box=$('coupons');
function renderCoupons(){
  box.innerHTML='';
  COUPONS.forEach(function(c){
    var st=state[c.code];
    var el=document.createElement('div');el.className='coupon'+(st?' open':'');el.id='c'+c.n;
    var msg='¡Acabo de canjear mi cupón sorpresa #'+c.n+': '+c.title+'! Código: '+c.code;
    el.innerHTML=
     '<div class="sealed"><div class="num">#'+c.n+'</div><div class="seal">&#10084;</div><p>Sorpresa sellada</p><button class="btn" type="button" data-n="'+c.n+'">Revelar y canjear</button></div>'+
     '<div class="ticket"><span class="tno">Cupón sorpresa #'+c.n+'</span><h3>'+esc(c.title)+'</h3><p class="desc">'+esc(c.desc)+'</p><div class="perf"></div>'+
     '<div class="meta"><span class="code">'+c.code+'</span><span>Canjeado: '+(st?esc(fmt(st)):'')+'</span></div><span class="stamp">Canjeado</span>'+
     '<a class="wa" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(msg)+'">Avisar a Francisco por WhatsApp</a></div>';
    box.appendChild(el);
  });
}
box.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('button[data-n]');if(!b)return;
  var c=COUPONS[+b.getAttribute('data-n')-1];
  if(!state[c.code]){state[c.code]=new Date().toISOString();save(state)}
  var r=b.getBoundingClientRect();
  renderCoupons();
  boom(r.left+r.width/2,r.top+r.height/2);
  var t=$('c'+c.n);if(t&&t.scrollIntoView)t.scrollIntoView({behavior:'smooth',block:'center'});
});
$('reset').addEventListener('click',function(){
  if(confirm('¿Reiniciar los cupones y volver a sellarlos?')){state={};save(state);renderCoupons()}
});

/* ---------- Confeti ---------- */
var cv=$('confetti'),cx=cv.getContext('2d'),parts=[],raf=null;
function size(){var r=window.devicePixelRatio||1;cv.width=innerWidth*r;cv.height=innerHeight*r;cx.setTransform(r,0,0,r,0,0)}
size();addEventListener('resize',size);
function boom(x,y){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var cols=['#7A243B','#C99A5B','#E6C48F','#B5476A','#FCF8F3'];
  for(var i=0;i<110;i++){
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
    cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=Math.min(1,p.life/40);cx.fillStyle=p.c;cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cx.restore();
  });
  if(parts.length){raf=requestAnimationFrame(tick)}else{raf=null;cx.clearRect(0,0,innerWidth,innerHeight)}
}

render();renderCoupons();
})();
