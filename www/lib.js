// Chapter DSL + generic art
const ICN={
heart:'<path d="M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.600A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/>',
pill:'<rect x="3" y="9" width="18" height="7" rx="3.500" transform="rotate(-35 12 12)"/><path d="M9.500 8.500l6 6" />',
flask:'<path d="M9 3h6M10 3v6L5 19a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-10V3M8 15h8"/>',
xray:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 7v10M8 9c2 1 6 1 8 0M8 12c2 1 6 1 8 0M8 15c2 1 6 1 8 0"/>',
device:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M7 12h2l1.500-3 2 5 1.500-2h3M9 21h6M12 17v4"/>',
hand:'<path d="M8 12V6a1.500 1.500 0 0 1 3 0v5M11 11V4.500a1.500 1.500 0 0 1 3 0V11M14 11V6a1.500 1.500 0 0 1 3 0v8c0 4-2.500 6-5.500 6S7 18 6 15l-1.500-3a1.500 1.500 0 0 1 2.500-1.500L8 12"/>',
bug:'<ellipse cx="12" cy="13" rx="4.500" ry="6"/><path d="M12 7V5M9 5l1.500 2M15 5l-1.500 2M7.500 11H4M7.500 15H4M16.500 11H20M16.500 15H20M8 19l-2 2M16 19l2 2"/>',
baby:'<circle cx="12" cy="10" r="6"/><path d="M9.500 10h.01M14.500 10h.01M10 13c1 1 3 1 4 0M12 4c1-2 3-2 3-1M7 20c1-2 3-3 5-3s4 1 5 3"/>',
drop:'<path d="M12 3c4 5 6.500 8 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 11 8 8 12 3z"/>',
lungs:'<path d="M12 3v9M12 11c-2 1-3.500 2.500-4.500 5M12 11c2 1 3.500 2.500 4.500 5"/><path d="M9 7c-4 0-6 5-5.500 9 .5 2.500 3.500 2 5 1 1.500-1 2-3 2-5V8zM15 7c4 0 6 5 5.500 9-.5 2.500-3.500 2-5 1-1.500-1-2-3-2-5V8z"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M8.500 12l2.500 2.500L16 9.500"/>',
calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
drip:'<path d="M8 3h8v3H8zM12 6v6M9 12h6l-1 4h-4zM12 16v5"/><path d="M12 8.500h.01"/>',
thermo:'<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 9v7"/>',
syringe:'<path d="M18 2l4 4M17 7l-9 9M14 4l6 6-3 3-6-6zM8 16l-4 4M5 13l6 6"/>',
tube:'<path d="M8 3h8M9 3v15a3 3 0 0 0 6 0V3M9 12h6"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
bed:'<path d="M3 18V7M3 13h18v5M21 13v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="10" r="1.500"/>',
rdg:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13"/>',
dna:'<path d="M7 3c0 6 10 6 10 12s-10 6-10 6M17 3c0 6-10 6-10 12M8 6h8M8 18h8M7.500 12h9"/>',
brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 4 3 3 0 0 0 6 1V4a3 3 0 0 0-3 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 4 3 3 0 0 1-6 1"/>',
clip:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>'
};
const icn=(k,c='currentColor',w=1.8)=>`<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${ICN[k]||ICN.clip}</svg>`;
function artFor(c){const col=c.col||'#2cc5b1';let dots='';for(let i=0;i<14;i++){const x=(i*57)%400,y=20+(i*83)%160,d=3+(i%4);dots+=`<circle cx="${x}" cy="${y}" r="${d/2}" fill="#fff" opacity=".35"><animate attributeName="cy" values="${y};${y-14};${y}" dur="${3+i%5}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".15;.6;.15" dur="${2+i%3}s" repeatCount="indefinite"/></circle>`}
return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ag${c.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${col}"/><stop offset="1" stop-color="#0a1322"/></linearGradient></defs><rect width="400" height="200" fill="url(#ag${c.id})"/>${[40,70,100].map((r,i)=>`<circle cx="320" cy="70" r="${r}" fill="none" stroke="#fff" stroke-opacity=".18"><animate attributeName="r" values="${r};${r+14};${r}" dur="${4+i}s" repeatCount="indefinite"/></circle>`).join('')}${dots}<g transform="translate(284 34) scale(3)" color="#fff" opacity=".95"><g><animateTransform attributeName="transform" type="scale" values="1;1.08;1" dur="3s" additive="sum" repeatCount="indefinite"/><g fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${(ICN[c.ic]||ICN.clip)}</g></g></g></svg>`}
const CATS={};
const DL=['الاستخدام','طريقة الإعطاء والتحضير','تحذيرات وممنوعات','دورك التمريضي'];
function addCh(o){const S=[];o.s.forEach(x=>{const k=x[0];
 if(k==='t')S.push({k:'text',h:x[1],p:x[2]});
 else if(k==='l')S.push({k:'points',h:x[1],items:x[2]});
 else if(k==='o')S.push({k:'steps',h:x[1],items:x[2]});
 else if(k==='n')S.push({k:'note',v:x[1]});
 else if(k==='tb')S.push({k:'table',h:x[1],head:x[2],rows:x[3]});
 else if(k==='c')S.push({k:'cards',items:x[1]});
 else if(k==='d')S.push(Object.assign({k:'topic'},x[1],x[2]?{L:x[2]}:{}));
 else if(k==='f')S.push({k:'flow',h:x[1],items:x[2]});
 else if(k==='im')S.push({k:'img',src:x[1],en:x[2],cap:x[3],ref:x[4]});
 else if(k==='v')S.push({k:'cmp',h:x[1],cols:x[2]});
 else if(k==='g')S.push({k:'svg',v:x[1]});
 else if(k==='terms')S.push({k:'terms',h:x[1]||'المصطلحات الطبية',ch:o.id,keys:o.terms.map(t=>t[0])});
});
 o.terms.forEach(t=>TERMS.push({ch:o.id,en:t[0],ar:t[1],ex:t[2]}));
 const quiz=o.q.map(x=>x[0]==='m'?{t:'mcq',q:x[1],o:x[2],a:x[3],e:x[4]}:{t:'tf',q:x[1],a:x[2]?0:1,e:x[3]});
 CHAPTERS.push({id:o.id,en:o.en,ic:o.ic,col:o.col,part:o.part,title:o.title,sub:o.sub,sections:S,quiz});}
