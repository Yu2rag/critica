#!/usr/bin/env python3
"""Build gate for numbers shown in the interface.

1. The app version must come from www/ver.js (written by build.sh) and must match
   AndroidManifest.xml. No version literal may appear in UI code.
2. A count of chapters, questions, terms, cards or figures may not be typed into a
   user-facing string: it has to be computed from the data at run time.
"""
import re,sys,glob,os
W='/downloads/critica/www'
MAN='/downloads/critica/AndroidManifest.xml'
UI=[f for f in sorted(glob.glob(W+'/*.js')) if not re.search(r'/(ch\d\d|x\d\d|figs\d*|ver)\.js$',f)]
WORDS=r'(فصل|فصول|سؤال|أسئلة|مصطلح|مصطلحات|بطاقة|بطاقات|chapters|questions|terms|cards|figures)'
bad=[]

def strip_comments(s):
    s=re.sub(r'/\*.*?\*/','',s,flags=re.S)
    s=re.sub(r'(^|[^:])//[^\n]*',r'\1',s)
    return s

def literals(code):
    out=[];i=0;n=len(code)
    while i<n:
        c=code[i]
        if c in '\'"`':
            q=c;j=i+1;buf=[]
            while j<n:
                if code[j]=='\\': buf.append(code[j:j+2]);j+=2;continue
                if code[j]==q: break
                buf.append(code[j]);j+=1
            out.append((''.join(buf),code[:i].count('\n')+1))
            i=j+1
        else: i+=1
    return out

for f in UI:
    src=open(f,encoding='utf-8').read()
    code=strip_comments(src)
    for m in re.finditer(r'(?<![\w.])(\d{1,2}\.\d{1,2}\.\d{1,2})(?![\w.])',code):
        line=code[:m.start()].count('\n')+1
        bad.append((os.path.basename(f),line,'hardcoded version '+m.group(1)))
    for s,line in literals(code):
        if '<' in s or 'viewBox' in s: continue
        for m in re.finditer(r'(?<![\w$])(\d{1,4})(?![\w$])\s*'+WORDS, s):
            bad.append((os.path.basename(f),line,'typed count in text: '+m.group(0)[:40]))

man=open(MAN,encoding='utf-8').read()
mv=re.search(r'versionName="([^"]+)"',man).group(1)
try: ver=open(W+'/ver.js',encoding='utf-8').read()
except FileNotFoundError: ver=''
vv=re.search(r"CRITICA_VERSION='([^']+)'",ver)
vv=vv.group(1) if vv else '(missing)'
if vv!=mv: bad.append(('AndroidManifest.xml vs www/ver.js',0,'version mismatch: manifest %s, app %s'%(mv,vv)))

for b in bad: print('UI-CHECK FAIL %s line %s - %s'%b)
print('UI numbers check: version %s, %d problem(s)'%(vv,len(bad)))
sys.exit(1 if bad else 0)
