// English-first spelled-out abbreviations
(function(){
const D={'ESR':'Erythrocyte Sedimentation Rate','RDW':'Red Cell Distribution Width','EDTA':'Ethylene Diamine Tetraacetate','Auto-PEEP':'Auto Positive End-Expiratory Pressure','pH':'Potential of Hydrogen','CBC':'Complete Blood Count','AKI':'Acute Kidney Injury','BMI':'Body Mass Index','AVPU':'Alert, Voice, Pain, Unresponsive','PPE':'Personal Protective Equipment','EtCO2':'End-tidal Carbon Dioxide','BIS':'Bispectral Index','TPN':'Total Parenteral Nutrition','ABCDE':'Airway, Breathing, Circulation, Disability, Exposure','GCS':'Glasgow Coma Scale','MAP':'Mean Arterial Pressure','SpO2':'Peripheral Oxygen Saturation','RASS':'Richmond Agitation-Sedation Scale','CPOT':'Critical-Care Pain Observation Tool','SBAR':'Situation, Background, Assessment, Recommendation','CAM-ICU':'Confusion Assessment Method for the ICU','CVP':'Central Venous Pressure','CVC':'Central Venous Catheter','PICC':'Peripherally Inserted Central Catheter','CLABSI':'Central Line-Associated Bloodstream Infection','IO':'Intraosseous','OPA':'Oropharyngeal Airway','NPA':'Nasopharyngeal Airway','ETT':'Endotracheal Tube','FiO2':'Fraction of inspired Oxygen','HFNC':'High-Flow Nasal Cannula','NIV':'Non-Invasive Ventilation','CPAP':'Continuous Positive Airway Pressure','BiPAP':'Bilevel Positive Airway Pressure','VAP':'Ventilator-Associated Pneumonia','DOPE':'Displacement, Obstruction, Pneumothorax, Equipment','PEEP':'Positive End-Expiratory Pressure','PIP':'Peak Inspiratory Pressure','Pplat':'Plateau Pressure','ARDS':'Acute Respiratory Distress Syndrome','SIMV':'Synchronized Intermittent Mandatory Ventilation','PRVC':'Pressure-Regulated Volume Control','SBT':'Spontaneous Breathing Trial','RSBI':'Rapid Shallow Breathing Index','ECG':'Electrocardiogram','EKG':'Electrocardiogram','SVT':'Supraventricular Tachycardia','VT':'Ventricular Tachycardia','VF':'Ventricular Fibrillation','AF':'Atrial Fibrillation','ABG':'Arterial Blood Gas','PaCO2':'Partial Pressure of Arterial CO2','PaO2':'Partial Pressure of Arterial Oxygen','HCO3':'Bicarbonate','DKA':'Diabetic Ketoacidosis','INR':'International Normalized Ratio','aPTT':'Activated Partial Thromboplastin Time','CRP':'C-Reactive Protein','CXR':'Chest X-ray','CT':'Computed Tomography','NGT':'Nasogastric Tube','CAUTI':'Catheter-Associated Urinary Tract Infection','BLS':'Basic Life Support','ACLS':'Advanced Cardiac Life Support','CPR':'Cardiopulmonary Resuscitation','ROSC':'Return of Spontaneous Circulation','PEA':'Pulseless Electrical Activity','SOFA':'Sequential Organ Failure Assessment','APACHE':'Acute Physiology and Chronic Health Evaluation','NMB':'Neuromuscular Blocker','TOF':'Train of Four','ICU':'Intensive Care Unit','COPD':'Chronic Obstructive Pulmonary Disease','IV':'Intravenous'};
const keys=Object.keys(D).sort((a,b)=>b.length-a.length);
const re=new RegExp('(^|[^A-Za-z0-9])('+keys.join('|')+')(?![A-Za-z0-9])','g');
const skipSel='figcaption,.cv,.hero,svg,script,style,.opt,.q,.qtag,#ttl,.abx,.abxw,bdi.k,input,textarea,button.tclose';
function expandIn(root,seen){
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.trim()&&!(n.parentElement&&n.parentElement.closest(skipSel))?1:2});
 const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(n=>{
  const txt=n.nodeValue;re.lastIndex=0;let m,last=0,parts=null;
  while((m=re.exec(txt))){const ab=m[2];if(seen[ab])continue;
   if((window.NNLANG==='en'?root.textContent:txt).toLowerCase().includes(D[ab].toLowerCase()))continue;
   seen[ab]=1;parts=parts||[];const st=m.index+m[1].length;parts.push([st,ab])}
  if(!parts)return;
  const par=n.parentElement;const isTi=par&&par.classList.contains('ti');
  if(isTi){return}
  const frag=document.createDocumentFragment();let pos=0;
  parts.forEach(([st,ab])=>{frag.append(txt.slice(pos,st));const s=document.createElement('bdi');s.className='abxw';s.dir='ltr';s.dataset.ab=ab;s.append(ab);const x=document.createElement('span');x.className='abx';x.textContent=' ('+D[ab]+')';s.append(x);frag.append(s);pos=st+ab.length});
  frag.append(txt.slice(pos));n.replaceWith(frag)});
}
function run(){
 const app=document.getElementById('app');if(!app)return;
 // chapter / glossary views: first occurrence per view
 app.querySelectorAll('.view:not([data-abx])').forEach(v=>{v.dataset.abx=1;expandIn(v,{})});
 app.querySelectorAll('.rvw:not([data-abx])').forEach(v=>{v.dataset.abx=1;expandIn(v.querySelector('.a')||v,{})});
 // term cards, flashcards: always spell out when the key is an abbreviation
 app.querySelectorAll('.tm .e:not([data-abx]),.fside .e:not([data-abx]),.tg .e:not([data-abx])').forEach(e=>{e.dataset.abx=1;const t=e.textContent.trim();if(D[t]){const s=document.createElement('small');s.className='abx2';s.dir='ltr';s.textContent=D[t];e.after(s)}});
 const ts=document.querySelector('#tsheet .te:not([data-abx])');if(ts){ts.dataset.abx=1;const t=ts.textContent.trim();if(D[t]){const s=document.createElement('div');s.className='abx2';s.dir='ltr';s.textContent=D[t];ts.after(s)}}
}
document.addEventListener('click',e=>{const w=e.target.closest&&e.target.closest('.abxw');if(!w)return;e.stopPropagation();const x=w.querySelector('.abx');if(x)x.classList.toggle('on')},true);
let pend=0;const sched=()=>{if(pend)return;pend=requestAnimationFrame(()=>{pend=0;run()})};
new MutationObserver(sched).observe(document.body,{childList:true,subtree:true});
window.addEventListener('load',sched);
})();
