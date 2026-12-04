const fs=require('fs'),vm=require('vm'),path=require('path');
const W=path.join(__dirname,'www');
const noop=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':noop,apply:()=>noop,set:()=>true});
const ctx={console,document:noop,window:null,localStorage:{getItem:()=>null,setItem(){}},navigator:{},location:{hash:''},setTimeout(){},addEventListener(){},requestAnimationFrame(){},matchMedia:()=>({matches:false}),Math,JSON,Date};
ctx.window=ctx;ctx.self=ctx;vm.createContext(ctx);
const files=['core.js','lib.js',...fs.readdirSync(W).filter(f=>/^ch\d\d\.js$/.test(f)).sort(),'figs10.js','figs11.js','groups.js','ext.js',...fs.readdirSync(W).filter(f=>/^x\d\d\.js$/.test(f)).sort(),'dedupe.js'];
for(const f of files){try{vm.runInContext(fs.readFileSync(path.join(W,f),'utf8'),ctx,{filename:f})}catch(e){console.log('LOAD-ERR',f,(e.stack||'').split('\n').slice(0,4).join(' | '))}}
const crypto=require('crypto');
const CHs=vm.runInContext('CHAPTERS',ctx);const SV=vm.runInContext('SVG',ctx);
const H=s=>crypto.createHash('md5').update(s).digest('hex').slice(0,10);
const sig=s=>s.replace(/<text[^>]*>[^<]*<\/text>/g,'<text/>').replace(/<title>[^<]*<\/title>/g,'').replace(/>[^<]+</g,'><').replace(/\s+/g,' ');
const full={},st={};let n=0,bad=0,nof=0,anim=0;const rows=[];
CHs.forEach(c=>c.sections.forEach(s=>{
 let svg=null,nm=null;
 if(s.k==='img'&&String(s.src).startsWith('svg:'))nm=s.src.slice(4);else if(s.k==='svg')nm=s.v;else if(s.v&&SV[s.v])nm=s.v;
 if(!nm)return;
 try{svg=SV[nm]()}catch(e){console.log('FIG-ERR',c.id,nm,e.message);return}
 n++;if(/<animate|animateTransform|@keyframes|<style/.test(svg))anim++;
 const f=H(svg),g=H(sig(svg));rows.push([c.id,nm,f,g,s.h||s.en||'']);
 if(full[f]){bad++;console.log('DUPFIG exact',c.id,nm,'==',full[f])}else full[f]=c.id+':'+nm;
 if(st[g]&&st[g].nm!==nm&&!full[f+'x']){bad++;console.log('DUPFIG template',c.id,nm,'~',st[g].where)}else if(!st[g])st[g]={nm,where:c.id+':'+nm};
}));
const uniq=new Set(rows.map(r=>r[2])).size;
console.log(`FIGURES placed ${n}, unique ${uniq}, animated ${anim}, duplicate findings ${bad}`);
if(process.env.ROWS)rows.forEach(r=>console.log(r.join(' | ')));
if(bad&&!process.env.NOFAIL)process.exit(1);
