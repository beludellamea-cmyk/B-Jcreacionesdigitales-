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
