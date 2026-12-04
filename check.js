// Build-time content checks: duplicates in terms, quiz questions, chapters, headings
const fs=require('fs'),vm=require('vm'),path=require('path');
const W=path.join(__dirname,'www');
const noop=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':noop,apply:()=>noop,set:()=>true});
const ctx={console,document:noop,window:null,localStorage:{getItem:()=>null,setItem(){}},navigator:{},location:{hash:''},setTimeout(){},addEventListener(){},requestAnimationFrame(){},matchMedia:()=>({matches:false}),Math,JSON,Date};
ctx.window=ctx;ctx.self=ctx;vm.createContext(ctx);
const files=['core.js','lib.js',...fs.readdirSync(W).filter(f=>/^ch\d\d\.js$/.test(f)).sort(),'figs10.js','figs11.js','groups.js','ext.js',...fs.readdirSync(W).filter(f=>/^x\d\d\.js$/.test(f)).sort(),'dedupe.js'];
for(const f of files){try{vm.runInContext(fs.readFileSync(path.join(W,f),'utf8'),ctx,{filename:f})}catch(e){console.log('LOAD-ERR',f,(e.stack||'').split('\n').slice(0,4).join(' | '))}}
const norm=s=>String(s).toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim();
let bad=0;const rep=(m)=>{bad++;console.log('DUP',m)};
const T=vm.runInContext('TERMS',ctx),CH=vm.runInContext('CHAPTERS',ctx);
const seen={};T.forEach(t=>{const k=norm(t.en);if(seen[k])rep(`term "${t.en}" in ${seen[k]} and ${t.ch}`);else seen[k]=t.ch;if(!t.ar||!String(t.ar).trim())console.log('NOAR',t.ch,t.en)});
CH.forEach(c=>{const ts=(c.sections||[]).filter(s=>s.k==='terms');ts.forEach(s=>{const ks=s.keys.map(norm);ks.forEach((k,i)=>{if(ks.indexOf(k)!==i)rep(`term key "${s.keys[i]}" repeated in ${c.id}`)})});
 const qs={};(c.quiz||[]).forEach(q=>{const k=norm(q.q||q.t||q.question||JSON.stringify(q).slice(0,80));if(qs[k])rep(`question in ${c.id}: ${k.slice(0,60)}`);qs[k]=1});
 const hs={};(c.sections||[]).forEach(s=>{const h=s.h||s.t||s.title;if(!h)return;const k=norm(h);if(hs[k])rep(`heading "${h}" repeated in ${c.id}`);hs[k]=1})});
const gq={};CH.forEach(c=>(c.quiz||[]).forEach(q=>{const k=norm(q.q||q.t||q.question||'');if(k&&gq[k]&&gq[k]!==c.id)rep(`question across ${gq[k]}/${c.id}: ${k.slice(0,60)}`);gq[k]=c.id}));

// acronym terms must have an English expansion
const abSrc=fs.readFileSync(path.join(W,'abbr.js'),'utf8');const D=new Set([...abSrc.matchAll(/'([^']+)':'/g)].map(m=>m[1].toLowerCase()));
let noexp=[];T.forEach(t=>{const e=t.en.replace(/\(.*?\)/g,'').trim();if(/\(.+\)/.test(t.en))return;if(/^[A-Za-z0-9\-\/]+$/.test(e)&&/[A-Z]{2,}|[a-z][A-Z]|\d/.test(e)&&!D.has(e.toLowerCase()))noexp.push(t.en)});
if(noexp.length){console.log('NO-EXPANSION acronyms:',noexp.join(', '));bad++}
if(process.env.LIST)T.forEach(t=>console.log(t.ch,'|',t.en,'|',t.ar));console.log('removed by dedupe.js:',JSON.stringify(vm.runInContext('window.DEDUPE_STATS',ctx)));console.log(`terms ${T.length}, chapters ${CH.length}, duplicates ${bad}`);
// term-definition coverage report (acronyms in text vs TERMS/abbr dictionary)
{const defs=new Set(T.map(t=>norm(t.en).split(' ')[0]));T.forEach(t=>{const m=String(t.en).match(/^([A-Za-z0-9\-\/]+)/);if(m)defs.add(m[1].toLowerCase())});
const corpus=[];CH.forEach(c=>c.sections.forEach(s=>{if(s.k==='img')return;corpus.push([s.h||'',s.p||'',(s.items||[]).join(' '),(s.rows||[]).map(r=>r.join(' ')).join(' ')].join(' '))}));
const toks=new Set();corpus.join(' ').replace(/\b[A-Z][A-Z0-9]{1,6}\b/g,m=>toks.add(m));
const IGN=new Set(['E3','V4','M5','CR','D1','B2','H2','K1','C5','C6','T5','HT3','S1Q3T3','LL','AB','KY','PQT']);const und=[...toks].filter(t=>!IGN.has(t)).filter(t=>!defs.has(t.toLowerCase())&&!D.has(t.toLowerCase()));
console.log(`acronym coverage: ${toks.size-und.length}/${toks.size} defined; undefined (${und.length}): ${und.join(' ')}`)}

// "What is it?" intro coverage (term match or WI map)
{const H=JSON.parse(fs.readFileSync(path.join(W,'hmap.js'),'utf8').split('\n')[0].replace(/^const HMAP=/,'').replace(/;$/,''));const WI=vm.runInContext('window.WI||{}',ctx);const WIl=Object.keys(WI).map(k=>k.toLowerCase());
const wi=h=>{const t=(h||'').toLowerCase();if(t.length<3)return false;if(WIl.includes(t))return true;for(const e of T){const full=String(e.en).toLowerCase();const short=full.replace(/\s*\(.*$/,'').trim();const ab=(full.match(/\(([^)]+)\)/)||[])[1];const keys=[short,ab&&ab.length<=8?ab.toLowerCase():null].filter(k=>k&&k.length>=3);if(keys.some(k=>new RegExp('(^|[^a-z0-9])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z0-9]|$)').test(t)))return true}return false};
let tot=0,hit=0,miss=[];CH.forEach(c=>c.sections.forEach(s=>{if(!s.h||s.k==='img'||s.k==='terms')return;tot++;const h=(H[s.h]||s.h).trim();if(wi(h))hit++;else miss.push(c.id+': '+h)}));
console.log(`what-is-it intro coverage: ${hit}/${tot}; missing ${miss.length}`+(miss.length?': '+miss.slice(0,15).join(' | '):''))}

// no book wording anywhere in built app files
let bk=0;fs.readdirSync(W).filter(f=>/\.(js|html|css)$/.test(f)&&f!=='_s.html').forEach(f=>{fs.readFileSync(path.join(W,f),'utf8').split('\n').forEach((l,i)=>{if(/كتاب(?!ة)|\bbooks?\b/i.test(l)&&!/^\s*\/\//.test(l)){bk++;if(bk<15)console.log('BOOK-WORD',f,i+1,l.trim().slice(0,90))}})});
console.log('book-word hits:',bk);bad+=bk;
process.exit(bad?1:0);
