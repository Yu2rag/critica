// Neonest v8: calm brand visuals (gold N + heartbeat), no baby art
(function(){
let n=0;const u=()=>'v8'+(n++);
const mark=(o={})=>{const a=u(),b=u(),c=u();return `<svg ${o.at||""} viewBox="0 0 120 120"><defs><linearGradient id="${a}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#e9b94f"/><stop offset="1" stop-color="#8a5a12"/></linearGradient><radialGradient id="${b}" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#14554a"/><stop offset="1" stop-color="#04130f"/></radialGradient></defs>${o.bg===false?'':`<rect width="120" height="120" rx="28" fill="url(#${b})"/>`}<circle cx="60" cy="60" r="53" fill="none" stroke="#e9b94f" stroke-opacity=".55" stroke-width="1.2"/><path class="v8n" d="M35 90V30h11l30 38V30h11v60H76L46 52v38z" fill="url(#${a})"/><path class="v8e" d="M16 66h22l7-16 9 27 7-15 4 4h39" fill="none" stroke="#3ff0c0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`};
SVG.logo=()=>mark();
const scene=(warm)=>{const g=u(),a=warm?'#e9b94f':'#3ff0c0';return `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d3b33"/><stop offset="1" stop-color="#04130f"/></linearGradient></defs><rect width="360" height="210" rx="24" fill="url(#${g})"/>
<g fill="none" stroke="${a}" stroke-width="1.2"><circle class="v8r r1" cx="180" cy="105" r="40"/><circle class="v8r r2" cx="180" cy="105" r="40"/><circle class="v8r r3" cx="180" cy="105" r="40"/></g>
<g fill="${a}"><circle class="v8d" cx="52" cy="48" r="2.2"/><circle class="v8d d2" cx="306" cy="70" r="2"/><circle class="v8d d3" cx="78" cy="160" r="1.8"/><circle class="v8d d4" cx="290" cy="162" r="2.4"/></g>
${mark({bg:false,at:'x="115" y="35" width="130" height="130"'})}</svg>`};
SVG.home=()=>scene(false);SVG.hero2=()=>scene(true);
// remove old effects
document.querySelectorAll('.aurora,#fx').forEach(e=>e.remove());
new MutationObserver(()=>document.querySelectorAll('.aurora,#fx').forEach(e=>e.remove())).observe(document.body,{childList:true});
// calm reveal: stagger direct children of the view as they enter
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v8in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'}):null;
function reveal(){const v=document.querySelector('#app .view');if(!v)return;let i=0;v.querySelectorAll(':scope>*:not(.v8s)').forEach(el=>{el.classList.add('v8s');if(!io){el.classList.add('v8in');return}el.style.setProperty('--d',Math.min(i++,6)*60+'ms');io.observe(el)})}
new MutationObserver(()=>requestAnimationFrame(reveal)).observe(document.getElementById('app'),{childList:true});
reveal();
})();
document.querySelector('#splash .lg').innerHTML=SVG.logo();
// mark terms as tapped; one-time tip in first chapter
document.addEventListener('click',e=>{const t=e.target.closest('.ti');if(t){document.querySelectorAll('.ti:not(.tapped)').forEach(x=>x.classList.add('tapped'));try{store.set('nn_tip',1)}catch(_){}}},true);
function tip(){
 if(!/^#c\//.test(location.hash))return;let done=0;try{done=store.get('nn_tip',0)}catch(_){}if(done)return;
 const v=document.querySelector('#app .view');if(!v||S().notip||v.querySelector('.tipbar')||!v.querySelector('.ti'))return;
 const b=document.createElement('div');b.className='tipbar';b.innerHTML='<span>الكلمات <span class="tiv">المميّزة</span> مصطلحات طبية: اضغط عليها يظهر معناها.</span><button>تمام</button>';
 b.querySelector('button').onclick=()=>{try{store.set('nn_tip',1)}catch(_){};b.remove()};
 const d=v.querySelector('.def')||v.querySelector('.lead');if(d)d.before(b)}
new MutationObserver(()=>requestAnimationFrame(tip)).observe(document.getElementById('app'),{childList:true,subtree:true});
