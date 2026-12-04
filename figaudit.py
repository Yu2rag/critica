#!/usr/bin/env python3
# Figure audit: renders every figure SVG in the real app, hashes exact + template signature (text/title stripped). Fails on duplicates.
import os,sys,re,json,subprocess,shutil,tempfile,hashlib
W='/downloads/critica/www'
tmp=tempfile.mkdtemp(prefix='fa')
shutil.copytree(W,tmp+'/w')
s=open(tmp+'/w/index.html').read()
inj='''<script>window.addEventListener("load",()=>setTimeout(()=>{const out=[];
CHAPTERS.forEach(c=>c.sections.forEach((s,i)=>{let nm=null;if(s.k==='img'&&String(s.src).startsWith('svg:'))nm=s.src.slice(4);else if(s.k==='svg')nm=s.v;else if(s.v&&SVG[s.v])nm=s.v;
 if(!nm||!SVG[nm])return;let svg='';try{svg=SVG[nm]()}catch(e){svg='ERR'}out.push({c:c.id,i,nm,h:s.h||s.t||s.en||'',svg})}));
const d=document.createElement("pre");d.id="OUT";d.textContent=JSON.stringify({figs:out,secs:CHAPTERS.map(c=>({c:c.id,n:c.sections.filter(x=>['text','points','steps','table','topic','cards','flow'].includes(x.k)).length}))});document.body.appendChild(d)},3000))</script>'''
open(tmp+'/w/_f.html','w').write(s.replace('<head>','<head>'+inj,1))
r=subprocess.run(['timeout','60','google-chrome','--headless','--no-sandbox','--disable-gpu','--virtual-time-budget=15000','--dump-dom','file://'+tmp+'/w/_f.html'],capture_output=True,text=True)
m=re.search(r'<pre id="OUT">(.*?)</pre>',r.stdout,re.S)
import html
D=json.loads(html.unescape(m.group(1)))
H=lambda x:hashlib.md5(x.encode()).hexdigest()[:10]
def sig(x):
    x=re.sub(r'<text[^>]*>.*?</text>','<text/>',x,flags=re.S);x=re.sub(r'<title>.*?</title>','',x);x=re.sub(r'>[^<]+<','><',x);return re.sub(r'\s+',' ',x)
seenF={};seenT={};bad=0;anim=0;rows=[]
for f in D['figs']:
    sv=f['svg'];a=bool(re.search(r'<animate|animateTransform|@keyframes|<style',sv))
    anim+=a;fh,sh=H(sv),H(sig(sv));f['fh']=fh;f['sh']=sh;f['anim']=a
    k=f['c']+':'+f['nm']
    if fh in seenF and seenF[fh]!=k: bad+=1;print('DUPFIG exact',k,'==',seenF[fh],f['h'][:40])
    elif sh in seenT and seenT[sh]!=k and fh not in seenF: bad+=1;print('DUPFIG template',k,'~',seenT[sh],f['h'][:40])
    seenF.setdefault(fh,k);seenT.setdefault(sh,k)
uf=len(set(f['fh'] for f in D['figs']));ut=len(set(f['sh'] for f in D['figs']))
print(f"FIGURES placed {len(D['figs'])}, unique exact {uf}, unique template {ut}, animated {anim}, duplicate findings {bad}")
if '--list' in sys.argv:
    for f in D['figs']:print(f['c'],f['i'],f['nm'],f['fh'],f['sh'],'A' if f['anim'] else '-',f['h'][:50])
json.dump(D,open('/tmp/figaudit.json','w'))
sys.exit(1 if bad else 0)
