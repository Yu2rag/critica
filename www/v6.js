// Neonest v6: new baby art, flip term cards, tabbed topic cards, flashcard deck, motion
(function(){
const g=(id,a,b,v)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
function baby(p){ // p: prefix for ids
return `<g class="nb-float">
<ellipse cx="0" cy="86" rx="92" ry="12" fill="#000" opacity=".16"/>
<path d="M-98 40C-98 92 -50 110 0 110S98 92 98 40C60 62 -60 62 -98 40Z" fill="url(#${p}n1)"/>
<path d="M-98 40C-60 62 60 62 98 40 98 30 90 22 80 22H-80C-90 22-98 30-98 40Z" fill="url(#${p}n2)"/>
<g class="nb-breath"><path d="M-62 36C-62 8-30 -4 0 -4S62 8 62 36C30 54-30 54-62 36Z" fill="url(#${p}bl)"/><path d="M-46 30Q0 52 46 30M-52 18Q0 42 52 18" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<circle cx="-50" cy="-34" r="12" fill="#ffc9a3"/><circle cx="50" cy="-34" r="12" fill="#ffc9a3"/><circle cx="-50" cy="-34" r="6" fill="#f7a98a"/><circle cx="50" cy="-34" r="6" fill="#f7a98a"/>
<circle cx="0" cy="-44" r="52" fill="url(#${p}sk)"/>
<path d="M-8 -96c-10 -8 -2 -20 8 -14 6 4 0 12 -6 10" fill="none" stroke="#b9722f" stroke-width="5" stroke-linecap="round"/>
<path d="M-46 -58C-34 -84 34 -84 46 -58 30 -70 -30 -70 -46 -58Z" fill="#c98a4b" opacity=".35"/>
<circle cx="-30" cy="-30" r="10" fill="#ff9aa8" opacity=".55"/><circle cx="30" cy="-30" r="10" fill="#ff9aa8" opacity=".55"/>
<g class="nb-blink"><path d="M-30 -46q10 10 20 0M10 -46q10 10 20 0" stroke="#3a2a2a" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M-30 -46l-4 -5M-20 -42l0 -6M20 -42l0 -6M30 -46l4 -5" stroke="#3a2a2a" stroke-width="2.4" stroke-linecap="round"/></g>
<path d="M-9 -24q9 8 18 0" stroke="#d5586a" stroke-width="4" fill="none" stroke-linecap="round"/>
<ellipse cx="0" cy="-33" rx="3.4" ry="2.4" fill="#f0a083"/>
</g>`}
function defs(p){return g(p+'n1','#fbd5a0','#e7a864',1)+g(p+'n2','#ffe6bf','#f4c286',1)+g(p+'bl','#8fe3d6','#2bb7a5',1)+`<radialGradient id="${p}sk" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffe3cb"/><stop offset="1" stop-color="#ffbf98"/></radialGradient>`}
SVG.home=function(){const p=uid();
let stars='';for(let i=0;i<26;i++){const x=(Math.sin(i*12.9)+1)/2*360,y=(Math.sin(i*7.7+2)+1)/2*120,r=.8+((i*37)%10)/8;stars+=`<circle class="tw" style="animation-delay:${(i%7)*.4}s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#fff"/>`}
return `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" class="nbhero"><defs>${g(p+'bg','#1a1f6b','#0b6e8a',1)}${defs(p)}<radialGradient id="${p}mo" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#fff7d6"/><stop offset="1" stop-color="#f6d98a"/></radialGradient>${['o1|#7c5cff','o2|#12d6b5','o3|#ff7eb6'].map(x=>{const [k,c]=x.split('|');return `<radialGradient id="${p}${k}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`}).join('')}</defs>
<rect width="360" height="230" fill="url(#${p}bg)"/>
<g><circle class="nb-orb o1" cx="70" cy="60" r="90" fill="url(#${p}o1)"/><circle class="nb-orb o2" cx="300" cy="180" r="100" fill="url(#${p}o2)"/><circle class="nb-orb o3" cx="250" cy="40" r="60" fill="url(#${p}o3)"/></g>
${stars}
<g class="nb-moon"><circle cx="302" cy="52" r="26" fill="url(#${p}mo)"/><circle cx="312" cy="46" r="22" fill="#10307a" opacity=".35"/></g>
<g class="nb-mobile"><path d="M40 0v34" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path d="M96 0v22" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
<g class="sw1"><path d="M40 34l7 14 15 2-11 11 3 15-14-8-14 8 3-15-11-11 15-2z" fill="#ffd166" transform="translate(0 -6) scale(.8) translate(10 6)"/></g>
<g class="sw2"><circle cx="96" cy="36" r="11" fill="#ff8fb1"/><circle cx="96" cy="36" r="5" fill="#fff" opacity=".6"/></g></g>
<path class="nb-ecg" d="M10 196h60l10-24 14 46 12-30 8 8h246" fill="none" stroke="#5ff2d5" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>
<g transform="translate(180 122) scale(.8)">${baby(p)}</g>
<g class="nb-h h1">${'<path d="M0 8C-14-4-14-16-6-16 0-16 0-10 0-10s0-6 6-6c8 0 8 12-6 24z" fill="#ff7fa6"/>'}</g>
<g class="nb-h h2"><path d="M0 8C-14-4-14-16-6-16 0-16 0-10 0-10s0-6 6-6c8 0 8 12-6 24z" fill="#ffb3c8"/></g>
</svg>`};
SVG.logo=function(){const p=uid();return `<svg viewBox="0 0 120 120"><defs>${g(p+'bg','#6a5cff','#12d6b5')}${defs(p)}</defs><rect width="120" height="120" rx="28" fill="url(#${p}bg)"/><circle cx="96" cy="26" r="9" fill="#fff7d6"/><circle cx="101" cy="23" r="8" fill="#6a5cff" opacity=".35"/><g transform="translate(60 62) scale(.5)">${baby(p)}</g></svg>`};

// ---------- enhance DOM ----------
let busy=false;
function enhance(){
 if(busy)return;busy=true;
 document.querySelectorAll('#app .tm .t:not([data-v6])').forEach(t=>{t.dataset.v6=1;
  const e=t.querySelector('.e'),a=t.querySelector('.a'),x=t.querySelector('.x');if(!e)return;
  t.innerHTML=`<div class="ff"><div class="e">${e.innerHTML}</div><div class="hint"><span>اضغط لمعرفة المعنى</span></div></div><div class="fb"><div class="a">${a?a.innerHTML:''}</div><div class="x">${x?x.innerHTML:''}</div></div>`;
  t.onclick=()=>t.classList.toggle('fl')});
 document.querySelectorAll('#app .card.tp:not([data-v6])').forEach(c=>{c.dataset.v6=1;
  const rs=[...c.querySelectorAll(':scope > .r')];if(!rs.length)return;
  const tabs=document.createElement('div');tabs.className='tabs';
  const panel=document.createElement('div');panel.className='tpanel';
  const ic=['◎','↯','◉','✚'];
  rs.forEach((r,i)=>{const lab=r.querySelector('i').textContent;const b=document.createElement('button');b.className=i?'':'on';b.innerHTML=`<span>${ic[i%4]}</span>${lab}`;
   b.onclick=ev=>{ev.stopPropagation();tabs.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');panel.classList.remove('sw');void panel.offsetWidth;panel.innerHTML=rs[i].innerHTML.replace(/^<i>.*?<\/i>/,'');panel.classList.add('sw')};tabs.appendChild(b)});
  panel.innerHTML=rs[0].innerHTML.replace(/^<i>.*?<\/i>/,'');panel.classList.add('sw');
  rs.forEach(r=>r.remove());c.appendChild(tabs);c.appendChild(panel)});
 document.querySelectorAll('#app .view > .card.cd:not([data-v6])').forEach((c,i)=>{c.dataset.v6=1;const b=c.querySelector('b');if(b)b.insertAdjacentHTML('afterbegin',`<em class="dot"></em>`)});
 document.querySelectorAll('#app .chp:not([data-v6])').forEach(c=>{c.dataset.v6=1;c.insertAdjacentHTML('beforeend','<i class="chev"></i>')});
 // add flashcard entry in glossary and chapter pages
 if(location.hash==='#glossary'&&!document.querySelector('.fcgo')){const s=document.querySelector('.srch');if(s)s.insertAdjacentHTML('beforebegin',`<button class="fcgo" onclick="location.hash='#fc/all'"><span class="fi">${IC.rev()}</span><span><b>Flashcards</b><small>اقلب البطاقة وقيّم نفسك</small></span></button>`)}
 const ch=location.hash.match(/^#c\/(.+)/);
 if(ch&&!document.querySelector('.fcgo')){const b=[...document.querySelectorAll('.btn.gr')].pop();if(b&&TERMS.some(t=>t.ch===ch[1]))b.insertAdjacentHTML('beforebegin',`<button class="fcgo" onclick="location.hash='#fc/${ch[1]}'"><span class="fi">${IC.rev()}</span><span><b>Chapter Flashcards</b><small>${TERMS.filter(t=>t.ch===ch[1]).length} بطاقة للمراجعة</small></span></button>`)}
 busy=false}
new MutationObserver(()=>requestAnimationFrame(enhance)).observe(document.getElementById('app'),{childList:true,subtree:true});

// ---------- flashcard deck ----------
window.flash=function(id){
 mode('sub');$('#ttl').textContent='Flashcards';
 let list=TERMS.filter(t=>id==='all'||t.ch===id);list=shuffle(list).slice(0,id==='all'?30:60);
 let n=0,known=0,miss=[];
 const draw=()=>{
  if(n>=list.length){const pct=Math.round(known/list.length*100);app.innerHTML=`<div class="view"><div class="card rsl"><div class="big">${ring(0,['var(--bd)','var(--gr)'],170,14)}<span id="pc">${pct}%</span></div><h2 style="justify-content:center">Deck Complete</h2><div>عرفت ${known} من ${list.length}</div></div><div class="row">${miss.length?'<button class="btn sec" id="fm">راجع اللي نسيته ('+miss.length+')</button>':''}<button class="btn" id="fa">جولة جديدة</button></div></div>`;
   setTimeout(()=>{const rg=document.querySelector('.big .rg');if(rg){const C=+rg.getAttribute('stroke-dasharray');rg.style.strokeDashoffset=C*(1-pct/100)}},60);
   if(miss.length)$('#fm').onclick=()=>{list=miss;miss=[];n=0;known=0;draw()};$('#fa').onclick=()=>flash(id);return}
  const t=list[n],c=CHAPTERS.find(x=>x.id===t.ch);
  app.innerHTML=`<div class="view fcv"><div class="fcp"><div class="pbar"><i style="width:${n/list.length*100}%"></i></div><span>${n+1}/${list.length}</span></div>
  <div class="deck"><div class="dk d2"></div><div class="dk d1"></div><div class="fcard" id="fcd"><div class="fside front"><small>${c?c.en:''}</small><div class="e">${t.en}</div><div class="tap">Tap to flip</div></div><div class="fside back"><div class="a">${t.ar}</div><div class="x">${t.ex}</div></div></div></div>
  <div class="fbtn" id="fb" style="opacity:0;pointer-events:none"><button class="no">${IC.x()}<span>لسه</span></button><button class="yes">${IC.check()}<span>عرفتها</span></button></div></div>`;
  const cd=$('#fcd');cd.onclick=()=>{cd.classList.toggle('flip');const fb=$('#fb');fb.style.opacity=1;fb.style.pointerEvents='auto'};
  const go=k=>{cd.classList.add(k?'outr':'outl');if(k)known++;else miss.push(t);setTimeout(()=>{n++;draw()},260)};
  document.querySelector('#fb .yes').onclick=()=>go(1);document.querySelector('#fb .no').onclick=()=>go(0);
  let sx=null;cd.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});cd.addEventListener('touchend',e=>{if(sx==null)return;const d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>70&&cd.classList.contains('flip'))go(d>0?1:0)});
 };draw();scrollTo(0,0)};
setTimeout(enhance,50);
})();
if(/[?&]ns/.test(location.search)){const s=document.getElementById('splash');if(s)s.style.display='none'}
if(/[?&]tp/.test(location.search))setTimeout(()=>{const e=document.querySelector('.tp');if(e){e.scrollIntoView();const b=e.querySelectorAll('.tabs button')[2];if(b)b.click()}},900);
if(/[?&]fl/.test(location.search))setTimeout(()=>{const e=document.querySelector('.tm .t');if(e){e.scrollIntoView({block:'center'});document.querySelectorAll('.tm .t').forEach((t,i)=>{if(i%2==0)t.click()})}},900);
