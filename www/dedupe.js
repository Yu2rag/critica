// Content de-duplication, runs after all content is registered.
(function(){
const norm=s=>String(s||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim();
const stats={terms:0,sections:0,quiz:0};
// terms: global, keep first, but take the longer explanation
const seen=new Map(),out=[];
TERMS.forEach(t=>{const k=norm(t.en);const p=seen.get(k);if(!p){seen.set(k,t);out.push(t)}else{stats.terms++;if((t.ex||'').length>(p.ex||'').length)p.ex=t.ex;if(!p.ar&&t.ar)p.ar=t.ar}});
TERMS.length=0;out.forEach(t=>TERMS.push(t));
CHAPTERS.forEach(c=>{
 // term section keys: exactly this chapter's unique terms
 (c.sections||[]).forEach(s=>{if(s.k==='terms')s.keys=TERMS.filter(t=>t.ch===c.id).map(t=>t.en)});
 // sections with the same heading or same topic name
 const hs=new Set(),ts=new Set();
 c.sections=(c.sections||[]).filter(s=>{
  if(s.k==='terms'||s.k==='svg')return true;
  const h=norm(s.h||s.t||s.title);const e=s.k==='topic'?norm(s.en):'';
  if((h&&hs.has(h))||(e&&ts.has(e))){stats.sections++;return false}
  if(h)hs.add(h);if(e)ts.add(e);return true});
 // svg figures used twice in a chapter
 const fg=new Set();c.sections=c.sections.filter(s=>{if(s.k!=='svg')return true;if(fg.has(s.v)){stats.sections++;return false}fg.add(s.v);return true});
 // quiz questions
 const qs=new Set();c.quiz=(c.quiz||[]).filter(q=>{const k=norm(q.q);if(qs.has(k)){stats.quiz++;return false}qs.add(k);return true});
});
window.DEDUPE_STATS=stats;
})();
