document.documentElement.classList.add('js');
const nav=document.getElementById('navlinks'),toggle=document.querySelector('.menu-toggle');
function setMenu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');}
toggle.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);toggle.focus();}});
const whatsapp=(msg)=>'https://wa.me/5493704548426?text='+encodeURIComponent(msg);
document.querySelectorAll('[data-service]').forEach(a=>{a.href=whatsapp('¡Hola B&J! Me gustaría consultar por '+a.dataset.service+'. ¿Me pueden enviar más información?');});
document.getElementById('quote-form').addEventListener('submit',e=>{
 e.preventDefault();
 const service=document.getElementById('service-select').value, message=document.getElementById('message').value.trim();
 window.location.href=whatsapp('¡Hola B&J! Quiero consultar por '+service+'.'+(message?'\nMi idea: '+message:''));
});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.09});
 document.querySelectorAll('.section-head,.service,.project,.lab-panel,.contact-form').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal');io.observe(el);}});
}

const projects=[...document.querySelectorAll('#project-grid .project')];
const videoCards=[...document.querySelectorAll('#video-grid .video-card')];
const projectGrid=document.getElementById('project-grid');
const mediaSection=document.getElementById('videos');
const filters=[...document.querySelectorAll('.portfolio-filter')];
function applyFilter(type){
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===type)));
 let projectCount=0,videoCount=0;
 projects.forEach(el=>{let visible=type==='all'||el.dataset.category.split(' ').includes(type);el.hidden=!visible;if(visible){projectCount++;el.classList.add('visible')}});
 videoCards.forEach(el=>{let visible=type==='all'||type==='video'||el.dataset.category.split(' ').includes(type);el.hidden=!visible;if(visible)videoCount++});
 projectGrid.hidden=projectCount===0;mediaSection.hidden=videoCount===0;
}
filters.forEach(b=>b.addEventListener('click',()=>applyFilter(b.dataset.filter)));
const videoDialog=document.getElementById('video-dialog'),mediaPlayer=document.getElementById('media-player');
let lastVideoButton;
document.querySelectorAll('.video-poster').forEach(btn=>btn.addEventListener('click',()=>{
 lastVideoButton=btn;
 document.getElementById('video-title').textContent=btn.dataset.title;
 mediaPlayer.poster=btn.dataset.poster;
 mediaPlayer.src=btn.dataset.src;
 videoDialog.showModal();
 mediaPlayer.play().catch(()=>{});
}));
document.getElementById('video-close').addEventListener('click',()=>videoDialog.close());
videoDialog.addEventListener('close',()=>{mediaPlayer.pause();mediaPlayer.removeAttribute('src');mediaPlayer.load();lastVideoButton?.focus()});
videoDialog.addEventListener('click',e=>{if(e.target===videoDialog){let rect=videoDialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)videoDialog.close()}});
