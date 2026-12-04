#!/usr/bin/env python3
"""Builds the Critica download page (docs/index.html): self-contained, RTL Arabic,
version read from www/ver.js, app screenshots and figures embedded inline."""
import base64,io,json,os,re,subprocess,tempfile
from PIL import Image

ROOT='/downloads/critica/'
D=ROOT+'docs/'
ver=re.search(r"CRITICA_VERSION='([^']+)'",open(ROOT+'www/ver.js',encoding='utf-8').read()).group(1)
APK='https://github.com/Yu2rag/critica/releases/download/v%s/Critica.apk'%ver
REPO='https://github.com/Yu2rag/critica'

def png(path,w,h,colors=128):
    im=Image.open(path).convert('RGB')
    tw,th=w,h
    s=max(tw/im.width,th/im.height)
    im=im.resize((max(tw,round(im.width*s)),max(th,round(im.height*s))),Image.LANCZOS)
    x=(im.width-tw)//2; im=im.crop((x,0,x+tw,th))
    q=im.quantize(colors=colors,method=Image.MEDIANCUT)
    b=io.BytesIO(); q.save(b,'PNG',optimize=True)
    return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()

ICON=png(ROOT+'docs/icon.png',192,192,64)
SHOT={}
for k,p in [('home','/tmp/pf3/z_home.png'),('gloss','/tmp/pf3/z_gloss.png'),('quiz','/tmp/pf3/z_qp.png'),
            ('vent','/tmp/pf3/q2_vent_ar.png'),('abg','/tmp/pf3/q2_abg_ar.png'),
            ('ocean','/tmp/pf3/z_t_ocean.png'),('oled','/tmp/pf3/z_t_oled.png'),
            ('clin','/tmp/pf3/z_t_clin.png'),('sand','/tmp/pf3/z_t_sand.png')]:
    SHOT[k]=png(p,390,844,110)

anims=json.load(open('/tmp/anims.json',encoding='utf-8'))
FIG={k:anims[k] for k in ('vent','ecg','sites')}

TPL=r'''<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Critica {{VER}} — مذاكرة تمريض العناية المركزة للكبار</title>
<meta name="description" content="Critica تطبيق أندرويد مجاني لمذاكرة تمريض العناية المركزة للكبار: شرح بالعامية المصرية، المصطلح الطبي بالإنجليزي، 210 رسمة، و564 سؤال. شغال بدون إنترنت.">
<meta name="theme-color" content="#0b0618">
<meta property="og:title" content="Critica {{VER}} — تمريض العناية المركزة للكبار">
<meta property="og:description" content="شرح بالعامية المصرية، المصطلح الطبي بالإنجليزي، 13 فصل و210 رسمة و564 سؤال. مجاني وبدون إنترنت.">
<meta property="og:type" content="website">
<style>
@font-face{font-family:Cairo;src:url({{FONT}}) format('woff');font-display:swap;font-weight:400 900}
:root{--g:#e2b865;--g2:#ffe9b8;--g3:#b7842a;--p:#8b6cf0;--p2:#5b3fb0;--bg:#0b0618;--bg2:#140a2b;--c:#1b1136;--c2:#221547;--t:#efe9ff;--d:#a99bd0;--ok:#3ff0c0}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{background:
 radial-gradient(1100px 620px at 78% -8%,#3a1d7a66,transparent 70%),
 radial-gradient(900px 500px at 10% 12%,#1a3f6b55,transparent 65%),
 var(--bg);
 color:var(--t);font-family:Cairo,"Segoe UI",Tahoma,system-ui,sans-serif;line-height:1.85;-webkit-font-smoothing:antialiased;overflow-x:hidden}
body:before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;background-image:linear-gradient(#ffffff06 1px,transparent 1px),linear-gradient(90deg,#ffffff06 1px,transparent 1px);background-size:64px 64px;mask-image:radial-gradient(70% 50% at 50% 0,#000,transparent)}
.w{max-width:1120px;margin:auto;padding:0 20px;position:relative;z-index:1}
a{color:inherit}
nav{position:sticky;top:0;z-index:20;backdrop-filter:blur(16px);background:#0b0618d9;border-bottom:1px solid #ffffff12}
nav .w{display:flex;align-items:center;justify-content:space-between;height:66px}
.br{display:flex;align-items:center;gap:11px;font-weight:900;font-size:21px;letter-spacing:.2px}
.br img{width:38px;height:38px;border-radius:11px;box-shadow:0 4px 16px #0008}
.br b{background:linear-gradient(120deg,var(--g2),var(--g));-webkit-background-clip:text;background-clip:text;color:transparent;direction:ltr}
.nv{display:flex;align-items:center;gap:22px}
.nv a{color:var(--d);text-decoration:none;font-size:14.5px;transition:color .2s}
.nv a:hover{color:var(--g)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:linear-gradient(135deg,var(--g2),var(--g) 55%,var(--g3));color:#2a1a02;font-weight:900;text-decoration:none;padding:15px 30px;border-radius:15px;font-size:17px;box-shadow:0 12px 38px #e2b86533;transition:transform .25s,box-shadow .25s;border:0;font-family:inherit;cursor:pointer}
.btn:hover{transform:translateY(-2px);box-shadow:0 16px 44px #e2b86555}
.btn.sm{padding:9px 18px;font-size:14px;border-radius:11px;box-shadow:none}
.btn.big{padding:19px 44px;font-size:20px;border-radius:19px;animation:pulse 3.4s ease-in-out infinite}
@keyframes pulse{50%{box-shadow:0 14px 58px #e2b86588}}
.btn.ghost{background:none;color:var(--t);border:1px solid #ffffff2e;box-shadow:none}
.btn.ghost:hover{border-color:#e2b86588;background:#e2b86512}
.hero{padding:58px 0 8px;text-align:center;position:relative}
.badge{display:inline-flex;align-items:center;gap:8px;border:1px solid #e2b86555;color:var(--g);background:#e2b86510;padding:6px 16px;border-radius:99px;font-size:13.5px;margin-bottom:20px}
.badge i{width:7px;height:7px;border-radius:50%;background:var(--ok);box-shadow:0 0 10px var(--ok);display:block}
h1{font-size:clamp(29px,4.3vw,50px);line-height:1.34;font-weight:900;max-width:940px;margin:0 auto;text-wrap:balance}
h1 em{font-style:normal;background:linear-gradient(120deg,var(--g2),var(--g) 60%,#9d6cf0);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{color:var(--d);font-size:clamp(16px,1.9vw,19px);max-width:660px;margin:18px auto 0}
.cta{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:28px}
.meta{display:flex;gap:8px 22px;justify-content:center;flex-wrap:wrap;margin-top:20px;color:var(--d);font-size:13.5px}
.meta span:before{content:"✓";color:var(--ok);margin-inline-end:6px;font-weight:900}
.mock{display:flex;justify-content:center;align-items:flex-start;gap:20px;margin-top:40px;position:relative}
.mock:before{content:"";position:absolute;inset:6% 12% 0;background:radial-gradient(circle,#8b6cf04d,transparent 68%);filter:blur(42px)}
.ph{position:relative;border-radius:34px;padding:8px;background:linear-gradient(160deg,#3b2a70,#120b26 60%);border:1px solid #ffffff1f;box-shadow:0 34px 80px #0009,0 0 0 1px #00000040 inset;transition:transform .5s}
.ph:after{content:"";position:absolute;top:14px;left:50%;transform:translateX(-50%);width:64px;height:5px;border-radius:9px;background:#ffffff2e}
.ph img{display:block;width:100%;border-radius:27px}
.mock .ph.a{width:212px}
.mock .ph.b{width:212px}
.mock:hover .ph{transform:translateY(-4px)}
.sec{padding:74px 0}
h2{font-size:clamp(25px,3.5vw,38px);font-weight:900;margin-bottom:8px}
.sub{color:var(--d);max-width:640px;margin-bottom:34px;font-size:16px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.stats div{background:linear-gradient(180deg,var(--c),var(--bg2));border:1px solid #ffffff12;border-radius:20px;padding:24px 14px;text-align:center;position:relative;overflow:hidden}
.stats div:before{content:"";position:absolute;inset:0 0 auto;height:2px;background:linear-gradient(90deg,transparent,var(--g),transparent);opacity:.6}
.stats b{display:block;font-size:36px;line-height:1.2;color:var(--g);direction:ltr;font-weight:900}
.stats span{color:var(--d);font-size:13.5px}
.fg{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.f{background:linear-gradient(180deg,var(--c),var(--bg2));border:1px solid #ffffff12;border-radius:22px;padding:26px;transition:transform .3s,border-color .3s,box-shadow .3s}
.f:hover{transform:translateY(-5px);border-color:#e2b86566;box-shadow:0 18px 46px #00000055}
.f .ic{width:50px;height:50px;border-radius:15px;display:grid;place-items:center;background:linear-gradient(150deg,#e2b86526,#8b6cf01f);border:1px solid #e2b86533;margin-bottom:16px}
.f .ic svg{width:25px;height:25px;stroke:var(--g);fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.f h3{font-size:18.5px;margin-bottom:7px;font-weight:800}
.f p{color:var(--d);font-size:14.8px;line-height:1.8}
.figs{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.fig{background:linear-gradient(180deg,#111c33,#0d1526);border:1px solid #ffffff14;border-radius:22px;padding:10px;transition:transform .3s,border-color .3s}
.fig:hover{transform:translateY(-4px);border-color:#e2b86555}
.fig svg{width:100%;height:auto;display:block;border-radius:14px}
.fig figcaption{color:var(--d);font-size:13px;text-align:center;padding:10px 6px 4px}
.tgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.tgrid figure{margin:0;text-align:center}
.tgrid .ph{width:100%;border-radius:26px;padding:6px}
.tgrid .ph img{border-radius:21px}
.tgrid .ph:after{display:none}
.tgrid figcaption{margin-top:10px;color:var(--d);font-size:13px}
@media(max-width:900px){.tgrid{grid-template-columns:1fr 1fr}}
.gal{display:flex;gap:16px;overflow-x:auto;padding:6px 2px 22px;scroll-snap-type:x mandatory;scrollbar-width:thin}
.gal figure{flex:0 0 210px;scroll-snap-align:center;margin:0;text-align:center}
.gal .ph{width:210px;margin:0 auto}
.gal .ph:after{display:none}
.gal figcaption{margin-top:12px;color:var(--d);font-size:13px}
.steps{counter-reset:s;display:grid;grid-template-columns:1fr 1fr;gap:14px;list-style:none;padding:0}
.steps li{counter-increment:s;position:relative;background:var(--c);border:1px solid #ffffff10;border-radius:20px;padding:22px 22px 22px;padding-inline-start:78px}
.steps li:before{content:counter(s);position:absolute;inset-inline-start:20px;top:20px;width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--g2),var(--g));color:#2a1a02;font-weight:900;display:grid;place-items:center;font-size:17px}
.steps b{display:block;margin-bottom:3px;font-size:16.5px}
.steps span{color:var(--d);font-size:14.5px}
.dl{position:relative;border-radius:30px;padding:2px;background:conic-gradient(from var(--a,0deg),var(--g),var(--p),#1b1136 45%,var(--g));animation:spin 9s linear infinite}
@property --a{syntax:"<angle>";inherits:false;initial-value:0deg}
@keyframes spin{to{--a:360deg}}
.dli{background:radial-gradient(620px 320px at 50% -10%,#33206b,#0e0820 72%);border-radius:28px;padding:52px 24px;text-align:center;position:relative;overflow:hidden}
.dli h2{margin-bottom:6px}
.dli p{color:var(--d);max-width:560px;margin:0 auto 24px}
.dli .row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px;color:var(--d);font-size:13px}
.dli .row code{direction:ltr;background:#ffffff0d;border:1px solid #ffffff14;border-radius:8px;padding:3px 9px;font-family:ui-monospace,monospace;font-size:12.5px}
.dot{position:absolute;width:6px;height:6px;border-radius:50%;background:var(--g);opacity:0;animation:float 8s ease-in-out infinite;z-index:0}
.d1{left:12%;top:72%}.d2{left:32%;top:82%;animation-delay:1.6s;background:var(--p)}.d3{left:58%;top:76%;animation-delay:3.2s}.d4{left:78%;top:86%;animation-delay:4.6s;background:var(--p)}.d5{left:90%;top:70%;animation-delay:2.4s}
@keyframes float{0%{transform:translateY(0);opacity:0}20%{opacity:.85}100%{transform:translateY(-240px);opacity:0}}
details{background:var(--c);border:1px solid #ffffff12;border-radius:16px;padding:16px 20px;margin-top:12px}
details[open]{border-color:#e2b86544}
summary{cursor:pointer;font-weight:800;font-size:15.5px;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:10px}
summary::-webkit-details-marker{display:none}
summary:after{content:"+";color:var(--g);font-weight:900;font-size:20px}
details[open] summary:after{content:"−"}
details p{color:var(--d);font-size:14.5px;margin-top:10px}
footer{border-top:1px solid #ffffff12;padding:36px 0 44px;color:var(--d);font-size:13.5px}
footer .w{text-align:center}
footer a{color:var(--g);text-decoration:none}
footer a:hover{text-decoration:underline}
.rv{opacity:0;transform:translateY(16px);transition:opacity .7s,transform .7s}
.rv.in{opacity:1;transform:none}
@media(max-width:900px){.fg,.figs{grid-template-columns:1fr 1fr}.stats{grid-template-columns:1fr 1fr}.steps{grid-template-columns:1fr}.nv a.h{display:none}.mock .ph{width:200px}}
@media(max-width:560px){.fg,.figs{grid-template-columns:1fr}.hero{padding-top:34px}.sec{padding:56px 0}.mock .ph{width:160px}.mock{gap:12px}.btn.big{padding:16px 28px;font-size:18px}.stats b{font-size:29px}.dli{padding:40px 16px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.rv{opacity:1;transform:none}}
</style></head><body>

<nav><div class="w">
 <div class="br"><img src="{{ICON}}" alt="Critica"><b>Critica</b></div>
 <div class="nv">
  <a class="h" href="#features">المميزات</a>
  <a class="h" href="#figs">الرسومات</a>
  <a class="h" href="#themes">الثيمات</a>
  <a class="h" href="#shots">لقطات</a>
  <a class="h" href="#how">إزاي تبدأ</a>
 </div>
</div></nav>

<header class="hero"><div class="w">
 <span class="badge"><i></i> أندرويد · مجاني · شغال بدون إنترنت</span>
 <h1>مذاكرة تمريض العناية المركزة للكبار<br><em>بالعامية المصرية</em><br>والمصطلح الطبي إنجليزي</h1>
 <p class="lead">13 فصل، و564 سؤال، و569 مصطلح، و210 رسمة. الشرح كله بالعامية زي ما بتتكلم في الوحدة، والمصطلح الطبي فاضل إنجليزي زي الشغل، وتقدر تضغط عليه في أي وقت يفتحلك معناه.</p>
 <div class="cta">
  <a class="btn big" href="{{APK}}">تحميل التطبيق {{VER}}</a>
 </div>
 <div class="meta"><span>الإصدار {{VER}}</span><span>APK مباشر</span><span>أندرويد 6.0 أو أحدث</span><span>مفيش حساب ومفيش تتبع</span><span>مفيش صلاحية إنترنت</span></div>
 <div class="mock">
  <div class="ph a"><img src="{{HOME}}" alt="شاشة البداية في Critica"></div>
  <div class="ph b"><img src="{{VENT}}" alt="فصل التنفس الصناعي في Critica"></div>
 </div>
</div></header>

<section class="sec" id="stats"><div class="w">
 <div class="stats rv">
  <div><b data-n="13">13</b><span>فصل كامل</span></div>
  <div><b data-n="564">564</b><span>سؤال بشرح الإجابة</span></div>
  <div><b data-n="569">569</b><span>مصطلح في القاموس</span></div>
  <div><b data-n="210">210</b><span>رسمة مرسومة من الصفر</span></div>
 </div>
</div></section>

<section class="sec" id="features"><div class="w">
 <h2 class="rv">إيه اللي جواه</h2>
 <p class="sub rv">مش ملزمة PDF. تطبيق مبني على المحتوى، كل حاجة فيه قابلة للضغط والمذاكرة.</p>
 <div class="fg">
  <div class="f rv"><div class="ic"><svg viewBox="0 0 24 24"><path d="M4 5h9a3 3 0 0 1 3 3v11a3 3 0 0 0-3-3H4z"/><path d="M20 5h-2a3 3 0 0 0-3 3v11a3 3 0 0 1 3-3h2z"/></svg></div>
   <h3>شرح بالعامية المصرية</h3><p>كل جملة مكتوبة زي ما بتشرح لحد في الوحدة، والمصطلح الطبي بس هو اللي فاضل إنجليزي عشان يبقى مطابق لورق الشغل.</p></div>
  <div class="f rv"><div class="ic"><svg viewBox="0 0 24 24"><path d="M9 4h6a2 2 0 0 1 2 2v1h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1V6a2 2 0 0 1 2-2z"/><path d="M8 12h8M8 16h5"/></svg></div>
   <h3>اضغط على أي مصطلح</h3><p>569 مصطلح طبي، كل واحد ليه تعريف منفصل يظهر تحت الكلمة بالضغط، وبطاقات مراجعة للقاموس كله.</p></div>
  <div class="f rv"><div class="ic"><svg viewBox="0 0 24 24"><path d="M3 17l4-6 3 3 4-7 4 10"/><circle cx="7" cy="6" r="1.4"/><circle cx="17" cy="6" r="1.4"/></svg></div>
   <h3>210 رسمة، منها 15 متحركة</h3><p>كل رسمة مرسومة من الصفر كـ SVG، بتكبر مع الشاشة وبتفضل واضحة. الـ 15 المتحركة بتمشي بخطوات مرقمة وتقدر توقفها وترجعها.</p></div>
  <div class="f rv"><div class="ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/></svg></div>
   <h3>عربي/إنجليزي و7 ألوان</h3><p>الواجهة كلها بتتحول إنجليزي، وفي 7 ثيمات من بينهم أسود OLED، ومقاس الخط والتباعد بيتظبط من الإعدادات.</p></div>
  <div class="f rv"><div class="ic"><svg viewBox="0 0 24 24"><path d="M4 19V7l8-3 8 3v12"/><path d="M4 19h16"/><path d="M9 19v-5h6v5"/></svg></div>
   <h3>مذاكرة منظّمة</h3><p>خطة يوم بهدف تحدده، تدريب 10 أسئلة، امتحان 20 سؤال موقوت، وسجل بالأخطاء ترجعله تاني.</p></div>
  <div class="f rv"><div class="ic"><svg viewBox="0 0 24 24"><path d="M4 7h16v12H4z"/><path d="M4 11h16"/><path d="M12 3v6"/><path d="M9 6.5L12 9.5l3-3"/></svg></div>
   <h3>شغال بدون إنترنت</h3><p>الملف واحد ومحمّل جوه التطبيق، مفيش صلاحية إنترنت في المانيفست، ومفيش حساب ولا تتبع ولا إعلانات.</p></div>
 </div>
</div></section>

<section class="sec" id="figs"><div class="w">
 <h2 class="rv">الرسومات بتتحرك قدامك</h2>
 <p class="sub rv">دي رسومات حقيقية من التطبيق، بتظهر هنا وهي بتتحرك. كل رسمة معمولة للمفهوم اللي جنبها، وكلها مرسومة من الصفر.</p>
 <div class="figs">
  <figure class="fig rv">{{FIG_VENT}}</figure>
  <figure class="fig rv">{{FIG_ECG}}</figure>
  <figure class="fig rv">{{FIG_SITES}}</figure>
 </div>
</div></section>

<section class="sec" id="themes"><div class="w">
 <h2 class="rv">7 ثيمات، وانت تختار</h2>
 <p class="sub rv">نفس الشاشة، 7 ألوان: OLED أسود، Ocean، Midnight، Royal، Clinical، Sand، Arctic. والألوان كلها متظبطة للقراءة.</p>
 <div class="tgrid rv">
  <figure><div class="ph"><img src="{{T_OLED}}" alt="ثيم OLED"></div><figcaption>OLED</figcaption></figure>
  <figure><div class="ph"><img src="{{T_OCEAN}}" alt="ثيم Ocean"></div><figcaption>Ocean</figcaption></figure>
  <figure><div class="ph"><img src="{{T_CLIN}}" alt="ثيم Clinical"></div><figcaption>Clinical</figcaption></figure>
  <figure><div class="ph"><img src="{{T_SAND}}" alt="ثيم Sand"></div><figcaption>Sand</figcaption></figure>
 </div>
</div></section>

<section class="sec" id="shots"><div class="w">
 <h2 class="rv">لقطات من التطبيق</h2>
 <p class="sub rv">اسحب لبرّه. دي شاشات حقيقية من النسخة {{VER}}، مش تصميم تخيّلي.</p>
 <div class="gal">
  <figure><div class="ph"><img src="{{HOME}}" alt="شاشة البداية"></div><figcaption>البداية وخطة اليوم</figcaption></figure>
  <figure><div class="ph"><img src="{{VENT}}" alt="فصل التنفس الصناعي"></div><figcaption>فصل التنفس الصناعي</figcaption></figure>
  <figure><div class="ph"><img src="{{QUIZ}}" alt="سؤال في التدريب"></div><figcaption>تدريب 10 أسئلة</figcaption></figure>
  <figure><div class="ph"><img src="{{GLOSS}}" alt="قاموس المصطلحات"></div><figcaption>قاموس المصطلحات</figcaption></figure>
  <figure><div class="ph"><img src="{{ABG}}" alt="فصل غازات الدم"></div><figcaption>غازات الدم ABG</figcaption></figure>
 </div>
</div></section>

<section class="sec" id="how"><div class="w">
 <h2 class="rv">إزاي تبدأ في دقيقتين</h2>
 <p class="sub rv">التطبيق مش على Play Store، فالتثبيت بيتم من ملف APK مباشرة.</p>
 <ol class="steps">
  <li class="rv"><b>نزّل الملف</b><span>اضغط زر التحميل، هينزل ملف اسمه Critica.apk على الموبايل.</span></li>
  <li class="rv"><b>اسمح بالتثبيت</b><span>لو الأندرويد رفض، فعّل «تثبيت من مصادر غير معروفة» للتطبيق اللي بتحمّل منه بس، مش للموبايل كله.</span></li>
  <li class="rv"><b>اختار لغتك وثيمك</b><span>من الإعدادات: عربي أو إنجليزي، والثيم اللي يريحك، ومقاس الخط.</span></li>
  <li class="rv"><b>ابدأ من خطة اليوم</b><span>خطة يوم صغيرة أو تدريب 10 أسئلة، والقاموس تحت إيدك في أي وقت.</span></li>
 </ol>
</div></section>

<section class="sec" id="faq"><div class="w">
 <h2 class="rv">أسئلة سريعة</h2>
 <details class="rv"><summary>هل التطبيق محتاج إنترنت؟</summary><p>لا. المحتوى كله جوه التطبيق، والمانيفست مافيهوش صلاحية إنترنت أصلاً، فالتطبيق مش قادر يتصل بأي حاجة حتى لو حب.</p></details>
 <details class="rv"><summary>بياخد بياناتي؟</summary><p>لا. مفيش حساب ولا تسجيل ولا تحليلات. تقدّمك ومفضلتك محفوظين على جهازك بس.</p></details>
 <details class="rv"><summary>الأندرويد رفض التثبيت</summary><p>ده طبيعي لأي تطبيق مش من Play Store. افتح الإعدادات واسمح «تثبيت التطبيقات غير المعروفة» للمتصفح أو مدير الملفات اللي بتفتح بيه الملف، وبعد التثبيت تقدر تقفل الصلاحية تاني.</p></details>
 <details class="rv"><summary>عايز أبعت ملاحظة</summary><p>ابعت على <a href="mailto:yusufabdelhamid489@gmail.com">yusufabdelhamid489@gmail.com</a> واكتب اسم الفصل.</p></details>
</div></section>

<footer><div class="w"><div>© {{YEAR}} Yusuf Abd El-hamid · كل الحقوق محفوظة</div></div></footer>

<script>
(function(){
 var red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var rv=document.querySelectorAll('.rv');
 if(red||!('IntersectionObserver' in window)){rv.forEach(function(e){e.classList.add('in')});}
 else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(e){io.observe(e)});}
 var nums=document.querySelectorAll('[data-n]');
 function count(e){var n=+e.dataset.n,t0=0,d=1500,s=performance.now();(function f(now){var p=Math.min(1,(now-s)/d);e.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(s)}
 if(red||!('IntersectionObserver' in window)){return}
 var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);io2.unobserve(e.target)}})},{threshold:.5});
 nums.forEach(function(e){io2.observe(e)});
})();
</script>
</body></html>'''

html=TPL
rep={'{{VER}}':ver,'{{APK}}':APK,'{{REPO}}':REPO,'{{ICON}}':ICON,'{{HOME}}':SHOT['home'],
     '{{VENT}}':SHOT['vent'],'{{QUIZ}}':SHOT['quiz'],'{{GLOSS}}':SHOT['gloss'],'{{ABG}}':SHOT['abg'],
     '{{T_OCEAN}}':SHOT['ocean'],'{{T_OLED}}':SHOT['oled'],'{{T_CLIN}}':SHOT['clin'],'{{T_SAND}}':SHOT['sand'],
     '{{FIG_VENT}}':FIG['vent'],'{{FIG_ECG}}':FIG['ecg'],'{{FIG_SITES}}':FIG['sites'],
     '{{YEAR}}':'2026'}
for k,v in rep.items(): html=html.replace(k,v)

# subset the Cairo font to the characters actually used on the page
plain=re.sub(r'<[^>]+>',' ',html)
chars=''.join(sorted(set(plain)))
tmp=tempfile.mkdtemp()
open(tmp+'/chars.txt','w',encoding='utf-8').write(chars+' 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.,:;!?()[]{}«»—–-%+/\\\'"ـ')
subprocess.run(['pyftsubset',ROOT+'www/fonts/Cairo.ttf','--text-file='+tmp+'/chars.txt',
  '--flavor=woff','--output-file='+tmp+'/cairo.woff','--layout-features=*','--no-hinting','--desubroutinize'],
  check=True,capture_output=True)
fbytes=open(tmp+'/cairo.woff','rb').read()
html=html.replace('{{FONT}}','data:font/woff;base64,'+base64.b64encode(fbytes).decode())

os.makedirs(D,exist_ok=True)
open(D+'index.html','w',encoding='utf-8').write(html)
print('docs/index.html',len(html),'bytes; font subset',len(fbytes),'bytes; version',ver)
