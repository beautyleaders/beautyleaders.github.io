const menu=document.getElementById('menu');const nav=document.getElementById('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});

/* Cloudflare Web Analytics: public site only; no cookies or advertising integration. */
(()=>{
 'use strict';
 if(location.protocol!=='https:'||location.hostname!=='beautyleadersmedia.com')return;
 const robots=document.querySelector('meta[name="robots"]');
 if(robots&&/\bnoindex\b/i.test(robots.content))return;
 if(document.querySelector('script[data-cf-beacon]'))return;
 const beacon=document.createElement('script');
 beacon.type='module';
 beacon.async=true;
 beacon.src='https://static.cloudflareinsights.com/beacon.min.js';
 beacon.setAttribute('data-cf-beacon','{"token": "02780b9620ce4b879041caf279969718"}');
 document.body.appendChild(beacon);
})();
