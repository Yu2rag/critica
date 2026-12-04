#!/usr/bin/env python3
# UI language coverage check: renders each screen in Arabic and English UI (headless Chrome),
# lists UI strings that did not follow the language switch. Prints counts. Exit 0 always (report only).
import os,sys,re,json,subprocess,shutil,tempfile
W='/downloads/critica/www'
tmp=tempfile.mkdtemp(prefix='uic')
shutil.copytree(W,tmp+'/w')
s=open(tmp+'/w/index.html').read()
inj='''<script>
(function(){const q=new URLSearchParams(location.search);const onb=q.get("onb");if(!onb)localStorage.setItem("cr_onb","1");else localStorage.setItem("cr_onb","");
localStorage.setItem("cr_state",JSON.stringify({theme:"royal",wrong:["assess:1","fluids:2"],best:{assess:60,vent:90}}));localStorage.setItem("cr_x",JSON.stringify({lang:q.get("l")||"ar",last:{id:"vent"},bm:["assess|Airway"],notes:{}}));
window.addEventListener("load",()=>{setTimeout(()=>{if(q.get("act")==="quiz"){let g=0;const step=()=>{const o=document.querySelector(".opt");const nx=document.getElementById("nx");if(o&&nx&&g<60){o.click();nx.click();g++;step()}};step()}
 setTimeout(()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue.trim();if(!t)continue;const p=n.parentElement;if(!p||p.closest("script,style,svg,#splash,.view .tm,figure,.fside,.en,.e,.qq,.opt,.rvw,.gtag,bdi,body [dir=ltr],#tsheet,.refs,.tpn,.cmp,.view h2,.view li,.view p.lead.en"))continue;out.push(t)}
document.querySelectorAll("[placeholder],[aria-label]").forEach(e=>{if(e.placeholder)out.push(e.placeholder);if(e.getAttribute("aria-label"))out.push(e.getAttribute("aria-label"))});
const d=document.createElement("pre");d.id="OUT";d.textContent=JSON.stringify({t:out,ch:CHAPTERS.map(c=>c.en),cht:CHAPTERS.map(c=>c.title)});document.body.appendChild(d)},1500)},2500)})})();
</script><style>*{transition:none!important}</style>'''
open(tmp+'/w/_a.html','w').write(s.replace('<head>','<head>'+inj,1))
routes=['','practice','progress','settings','glossary','about','search','saved','srs','plan','backup','fc/all','qp','qx','qw','qt']
res={'ar':{},'en':{}}
def run(r,l,extra=''):
    url='file://%s/w/_a.html?l=%s%s#%s'%(tmp,l,extra,r)
    try:o=subprocess.run(['google-chrome','--headless','--no-sandbox','--disable-gpu','--virtual-time-budget=9000','--dump-dom',url],capture_output=True,text=True,timeout=30).stdout
    except Exception: return None
    m=re.search(r'<pre id="OUT">([^<]*)',o)
    if not m:return None
    import html
    return json.loads(html.unescape(m.group(1)))
chs=set();cht=set()
jobs=[(r,'') for r in routes]+[('qp','&act=quiz')]+[('','&onb=1')]
for l in ('ar','en'):
    for r,ex in jobs:
        d=run(r,l,ex)
        key=(r or 'home')+('+quiz' if 'act' in ex else '')+('+onb' if 'onb' in ex else '')
        if d is None: res[l][key]=None;continue
        res[l][key]=d['t'];chs|=set(d['ch']);cht|=set(d['cht'])
arre=re.compile(r'[\u0600-\u06ff]')
okA=lambda t:(re.fullmatch(r'[\W\d_]*',t) or re.fullmatch(r'[A-Z]{1,8}',t) or t in chs or any(c.startswith(t) for c in chs) or t in ('Critica','English','Yusuf Abd El-hamid') or re.search(r'@|doi\.org|www\.|et al',t) or re.fullmatch(r'[A-D]',t))
badA={};badE={};fail=[]
for k,v in res['ar'].items():
    if v is None:fail.append('ar:'+k);continue
    for t in v:
        if not arre.search(t) and not okA(t): badA.setdefault(t,[]).append(k)
for k,v in res['en'].items():
    if v is None:fail.append('en:'+k);continue
    for t in v:
        if arre.search(t) and t not in cht: badE.setdefault(t,[]).append(k)
print('UI-LANG CHECK: screens rendered',sum(1 for l in res for k in res[l] if res[l][k] is not None),'of',len(jobs)*2,'; failed renders',fail)
print('Arabic UI: strings still English:',len(badA))
for t,k in sorted(badA.items()):print('   AR-MODE EN |',t[:90],'|',','.join(sorted(set(k))[:3]))
print('English UI: strings still Arabic:',len(badE))
for t,k in sorted(badE.items()):print('   EN-MODE AR |',t[:90],'|',','.join(sorted(set(k))[:3]))
print('UNCOVERED UI STRINGS TOTAL:',len(badA)+len(badE))
shutil.rmtree(tmp,ignore_errors=True)
