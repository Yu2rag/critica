// Neonest v7: section renderers, inline tappable terms, layout variety, motion
(function(){
const hashStr=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const P=s=>s;
window.SECX={
 def:x=>`<div class="def rvl"><div class="dh"><b class="en">${x.en}</b><span>${x.ar}</span></div><p>${x.p}</p></div>`,
 art:(x)=>`<div class="artx">${x.h?`<h2>${x.h}</h2>`:''}${x.ps.map(p=>`<p class="rvl">${p}</p>`).join('')}</div>`,
 tl:x=>`${x.h?`<h2>${x.h}</h2>`:''}<ol class="tlx">${x.items.map((i,n)=>`<li class="rvl" style="--i:${n}"><span class="tdot">${n+1}</span><div><b>${i[0]}</b><p>${i[1]}</p></div></li>`).join('')}</ol>`,
 sg:x=>`${x.h?`<h2>${x.h}</h2>`:''}<div class="sgl">${x.items.map(i=>`<div class="sgi rvl"><b>${i[0]}</b><span><i>السبب</i>${i[1]}</span></div>`).join('')}</div>`,
 case:x=>`<div class="case rvl"><div class="chd"><em></em>${x.t||'حالة'}</div><p>${x.story}</p><ul class="think">${x.think.map(t=>`<li>${t}</li>`).join('')}</ul><details><summary>اعرف الإجابة</summary><p>${x.ans}</p></details></div>`,
 qa:x=>`${x.h?`<h2>${x.h}</h2>`:''}<div class="qal">${x.items.map(i=>`<details class="qa rvl"><summary>${i[0]}</summary><p>${i[1]}</p></details>`).join('')}</div>`,
 warn:x=>`<div class="warnx rvl"><span>!</span><div>${x.v}</div></div>`
};

// ----- inline medical terms -----
let TM=null,TRE1=null,TRE2=null,seen={};
function build(){
 TM={};const full=[],abbr=[];
 TERMS.forEach((t,i)=>{
  const names=[t.en];const m=t.en.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if(m){names.push(m[1].trim());m[2].split('/').forEach(a=>names.push(a.trim()))}
  t.en.split(/\s*\/\s*/).forEach(a=>names.push(a.trim()));
  names.forEach(n=>{if(!n||n.length<3)return;const k=n.toLowerCase();if(TM[k]!==undefined)return;
   const ab=/^[A-Z0-9][A-Za-z0-9\- ]*$/.test(n)&&n===n.toUpperCase()&&n.length<=8;
   if(!ab&&n.length<5)return;
   TM[k]={i,ab};(ab?abbr:full).push(n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))})});
 full.sort((a,b)=>b.length-a.length);abbr.sort((a,b)=>b.length-a.length);
 TRE1=full.length?new RegExp('(?<![A-Za-z])('+full.join('|')+')(?![A-Za-z])','gi'):null;
 TRE2=abbr.length?new RegExp('(?<![A-Za-z])('+abbr.join('|')+')(?![A-Za-z])','g'):null;
}
const SKIP='H1,H2,.en,.tm,.tabs button,button,summary,.chd,.def .dh,.ti,.tag,bdi,.fside,.top,.chp,.hint,.tdot,svg,script,style';
function hl(root){
 if(!TM)build();
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{if(!/[A-Za-z]{3}/.test(n.nodeValue))return 2;const p=n.parentElement;if(!p||p.closest(SKIP))return 2;return 1}});
 const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(n=>{
  const txt=n.nodeValue;const hits=[];
  const scan=(re,ab)=>{if(!re)return;re.lastIndex=0;let m;while((m=re.exec(txt))){const e=TM[m[1].toLowerCase()];if(!e)continue;if(e.ab!==ab&&!ab&&false)continue;hits.push({s:m.index,e:m.index+m[0].length,i:e.i})}};
  scan(TRE1,false);scan(TRE2,true);
  if(!hits.length)return;
  hits.sort((a,b)=>a.s-b.s);
  const out=[];let last=0,any=false;
  for(const h of hits){if(h.s<last)continue;if(seen[h.i])continue;seen[h.i]=1;out.push(document.createTextNode(txt.slice(last,h.s)));const sp=document.createElement('span');sp.className='ti';sp.dataset.i=h.i;sp.textContent=txt.slice(h.s,h.e);out.push(sp);last=h.e;any=true}
  if(!any)return;out.push(document.createTextNode(txt.slice(last)));
  const f=document.createDocumentFragment();out.forEach(o=>f.appendChild(o));n.parentNode.replaceChild(f,n)});
}
window.hlTerms=hl;
function sheet(i){
 const t=TERMS[i];let s=document.getElementById('tsheet');
 if(!s){s=document.createElement('div');s.id='tsheet';document.body.appendChild(s);s.addEventListener('click',e=>{if(e.target===s||e.target.closest('.tclose'))s.classList.remove('on')})}
 const c=CHAPTERS.find(x=>x.id===t.ch);
 s.innerHTML=`<div class="tcard"><div class="grab"></div><div class="te en">${t.en}</div><div class="ta">${t.ar}</div><p>${t.ex}</p>${c?`<small>من فصل: ${c.title}</small>`:''}<button class="tclose">تمام</button></div>`;
 requestAnimationFrame(()=>s.classList.add('on'));
}
document.addEventListener('click',e=>{const t=e.target.closest('.ti');if(t){e.stopPropagation();sheet(+t.dataset.i)}},true);
addEventListener('hashchange',()=>{seen={};const s=document.getElementById('tsheet');if(s)s.classList.remove('on')});

// ----- scroll reveals + layout variety -----
let io=null;
function observe(){
 if(!('IntersectionObserver' in window)){document.querySelectorAll('.rvl').forEach(e=>e.classList.add('in'));return}
 if(!io)io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
 document.querySelectorAll('.rvl:not(.in):not([data-o])').forEach(e=>{e.dataset.o=1;io.observe(e)});
}
function layout(){
 const m=location.hash.match(/^#c\/(.+)/);if(!m)return;const id=m[1],v=document.querySelector('#app .view');if(!v||v.dataset.lay)return;
 v.dataset.lay=1;const hsh=hashStr(id);
 v.classList.add('lay'+(hsh%3));
 if(hsh%2){v.querySelectorAll('.tm').forEach(t=>t.classList.add('dlist'))}
 // convert topic cards to accordion in layout 1
 if(hsh%3===1){v.querySelectorAll('.card.tp:not([data-v7])').forEach(c=>{c.dataset.v7=1;c.classList.add('story')})}
 hl(v);observe();
}
const mo=new MutationObserver(()=>{requestAnimationFrame(()=>{layout();observe();const v=document.querySelector('#app .view');if(v&&/^#c\//.test(location.hash))hl(v)})});
mo.observe(document.getElementById('app'),{childList:true,subtree:true});
document.addEventListener('click',e=>{const b=e.target.closest('.tp .tabs button');if(b){setTimeout(()=>{const p=b.closest('.tp').querySelector('.tpanel');if(p)hl(p)},30)}});
})();
