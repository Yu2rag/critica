// Critica v0.3 extension layer: deeper sections, extra terms, English quizzes
function ext(id,o){const c=CHAPTERS.find(x=>x.id===id);if(!c)return;
 const S=[];(o.s||[]).forEach(x=>{const k=x[0];
  if(k==='t')S.push({k:'text',h:x[1],p:x[2]});
  else if(k==='l')S.push({k:'points',h:x[1],items:x[2]});
  else if(k==='o')S.push({k:'steps',h:x[1],items:x[2]});
  else if(k==='n')S.push({k:'note',v:x[1]});
  else if(k==='tb')S.push({k:'table',h:x[1],head:x[2],rows:x[3]});
  else if(k==='c')S.push({k:'cards',items:x[1]});
  else if(k==='d')S.push(Object.assign({k:'topic'},x[1],x[2]?{L:x[2]}:{}));
  else if(k==='f')S.push({k:'flow',h:x[1],items:x[2]});
  else if(k==='g')S.push({k:'svg',v:x[1]});
  else if(k==='im')S.push({k:'img',src:x[1],en:x[2],cap:x[3],ref:x[4]});});
 const i=c.sections.findIndex(s=>s.k==='terms');
 if(i<0)c.sections.push(...S);else c.sections.splice(i,0,...S);
 (o.terms||[]).forEach(t=>{TERMS.push({ch:id,en:t[0],ar:t[1],ex:t[2]});const ts=c.sections.find(s=>s.k==='terms');if(ts)ts.keys.push(t[0]);});
 if(o.qa)o.qa.forEach(x=>c.quiz.push(x[0]==='m'?{t:'mcq',q:x[1],o:x[2],a:x[3],e:x[4]}:{t:'tf',q:x[1],a:x[2]?0:1,e:x[3]}));
 if(o.q)c.quiz=o.q.map(x=>x[0]==='m'?{t:'mcq',q:x[1],o:x[2],a:x[3],e:x[4]}:{t:'tf',q:x[1],a:x[2]?0:1,e:x[3]});
}
