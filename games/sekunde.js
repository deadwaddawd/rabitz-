// Eine Sekunde: Ein Bild blitzt auf, dann kommt eine Frage dazu. Alle antworten gleichzeitig mit den Fingern
(()=>{
const R=window.Rabatz,{esc,sound,fx,buzz,store,shuffle}=R,INK='#0a2a33';
const FARBE={rot:'#e0182d',blau:'#1d5fe0',gelb:'#ffd60a',grün:'#17a05d',lila:'#8b3fd1',orange:'#ff8a1f',rosa:'#ff8fc0',weiß:'#ffffff'};
// Jedes Ding: Artikel, Name, Zeichnung im Feld 100 x 100. F ist die Farbe
const DING={
 ball:['der','Ball',`<circle cx="50" cy="54" r="38" fill="F"/><path d="M50 16q-26 36 0 76M50 16q26 36 0 76M13 48q37 14 74 0" fill="none"/>`],
 auto:['das','Auto',`<path d="M6 70V52l16-4 12-20h34l14 20 12 6v16z" fill="F"/><path d="M38 34h12v14H30zM56 34h9l8 14H56z" fill="#dff4ff"/><circle cx="28" cy="72" r="11" fill="#333"/><circle cx="74" cy="72" r="11" fill="#333"/>`],
 fisch:['der','Fisch',`<path d="M66 50l26-20v40z" fill="F"/><path d="M8 50q30-38 62 0-32 38-62 0z" fill="F"/><path d="M26 45v2M40 36q9 14 0 28" fill="none"/>`],
 katze:['die','Katze',`<path d="M22 92q-4-44 28-44t28 44z" fill="F"/><path d="M24 44L22 10l18 12h20l18-12-2 34q-4 20-26 20T24 44z" fill="F"/><path d="M40 38v2M60 38v2M46 50h8M50 50v4" fill="none"/>`],
 haus:['das','Haus',`<path d="M16 46h68v46H16z" fill="#fff"/><path d="M6 50L50 10l44 40z" fill="F"/><path d="M42 92V66h16v26z" fill="#a8683c"/>`],
 blume:['die','Blume',`<path d="M50 52v42M50 78q-16-14-24 0 14 8 24 0z" fill="#17a05d"/><g fill="F"><circle cx="50" cy="18" r="13"/><circle cx="29" cy="34" r="13"/><circle cx="71" cy="34" r="13"/><circle cx="37" cy="56" r="13"/><circle cx="63" cy="56" r="13"/></g><circle cx="50" cy="38" r="11" fill="#7a4526"/>`],
 ballon:['der','Luftballon',`<path d="M50 70q-8 10 2 16t-2 12" fill="none"/><path d="M50 6q30 0 30 32 0 22-30 34-30-12-30-34Q20 6 50 6z" fill="F"/><path d="M34 26q2-8 10-10" fill="none" stroke="#fff"/>`],
 tasse:['die','Tasse',`<path d="M72 44q22-2 20 16t-24 16" fill="none"/><path d="M14 34h60v34q0 22-22 22H36q-22 0-22-22z" fill="F"/><path d="M34 24q-6-8 0-16M52 24q-6-8 0-16" fill="none"/>`],
 hut:['der','Hut',`<path d="M26 70L32 22h36l6 48z" fill="F"/><path d="M27 58h46l1 12H26z" fill="#0a2a33"/><path d="M8 78q42-18 84 0-42 16-84 0z" fill="F"/>`],
 schirm:['der','Regenschirm',`<path d="M50 46v38q0 10-10 10t-10-9" fill="none" stroke-width="7"/><path d="M6 52Q12 12 50 12t44 40q-10-10-22 0-10-12-22 0-12-12-22 0-12-10-22 0z" fill="F"/>`],
 stiefel:['der','Stiefel',`<path d="M30 8h32v48l24 12q8 6 6 22H30z" fill="F"/><path d="M30 22h32M30 82h62" fill="none"/>`],
 buch:['das','Buch',`<path d="M18 12h58q8 0 8 8v68H26q-8 0-8-8z" fill="F"/><path d="M84 74H26q-8 0-8 7t8 7h58z" fill="#fff"/><path d="M34 28h34M34 42h24" fill="none" stroke="#fff"/>`],
 geschenk:['das','Geschenk',`<path d="M14 44h72v48H14z" fill="F"/><path d="M8 30h84v16H8z" fill="F"/><path d="M42 30h16v62H42z" fill="#fff"/><path d="M50 30Q24 26 30 12q12-6 20 18 8-24 20-18 6 14-20 18z" fill="#fff"/>`],
 boot:['das','Segelboot',`<path d="M50 70V10" stroke-width="6"/><path d="M54 12q34 22 30 50H54z" fill="F"/><path d="M46 24v38H18z" fill="F"/><path d="M8 70h84q-6 22-24 22H30Q14 92 8 70z" fill="#a8683c"/>`],
 rakete:['die','Rakete',`<path d="M40 78l10 20 10-20z" fill="#ffd60a"/><path d="M32 56L14 80l20-4zM68 56l18 24-20-4z" fill="F"/><path d="M50 4q26 28 18 76H32Q24 32 50 4z" fill="F"/><circle cx="50" cy="42" r="10" fill="#dff4ff"/>`],
 eis:['das','Eis',`<path d="M28 52l22 44 22-44z" fill="#e8a75a"/><path d="M38 62l22 14M62 62L42 78" fill="none"/><path d="M20 52q-4-16 10-20 2-22 20-22t20 22q14 4 10 20z" fill="F"/>`],
 lampe:['die','Lampe',`<path d="M50 50v34M28 92q22-14 44 0z" fill="#0a2a33" stroke-width="6"/><path d="M32 10h36l18 42H14z" fill="F"/>`],
 apfel:['der','Apfel',`<path d="M50 30q-34-16-38 18 2 42 28 44 10-4 20 0 26-2 28-44-4-34-38-18z" fill="F"/><path d="M50 30q0-14 8-20" fill="none"/><path d="M54 18q14-12 24 0-14 10-24 0z" fill="#17a05d"/>`],
 pilz:['der','Pilz',`<path d="M36 54h28l5 36q-19 8-38 0z" fill="#fff3dc"/><path d="M8 56Q10 12 50 12t42 44q-42 12-84 0z" fill="F"/><circle cx="34" cy="36" r="6" fill="#fff"/><circle cx="60" cy="28" r="6" fill="#fff"/><circle cx="70" cy="46" r="5" fill="#fff"/>`],
 koffer:['der','Koffer',`<path d="M36 28V14h28v14" fill="none" stroke-width="7"/><path d="M10 28h80v60H10z" fill="F"/><path d="M26 28v60M74 28v60" fill="none"/>`],
 socke:['die','Socke',`<path d="M34 8h32v44l-6 26Q50 96 28 90 10 82 20 68l14-12z" fill="F"/><path d="M34 22h32" fill="none" stroke="#fff" stroke-width="8"/>`],
 stuhl:['der','Stuhl',`<path d="M26 56v38M74 56v38" stroke-width="8"/><path d="M26 8h48v40H26z" fill="F"/><path d="M18 50h64v14H18z" fill="F"/>`],
 kerze:['die','Kerze',`<path d="M50 6q16 18 0 28-16-10 0-28z" fill="#ffd60a"/><path d="M50 32v10"/><path d="M34 42h32v46H34z" fill="F"/><path d="M18 88h64v8H18z" fill="#0a2a33"/>`],
 gitarre:['die','Gitarre',`<path d="M45 44V6h10v38z" fill="#a8683c"/><path d="M50 38q22-2 18 16 16 6 12 22-6 20-30 20T20 76q-4-16 12-22-4-18 18-16z" fill="F"/><circle cx="50" cy="66" r="9" fill="#0a2a33"/>`],
 herz:['das','Herz',`<path d="M50 90Q6 58 10 34q6-24 28-18 8 2 12 12 4-10 12-12 22-6 28 18 4 24-40 56z" fill="F"/>`],
 krone:['die','Krone',`<path d="M12 84L6 26l24 20L50 12l20 34 24-20-6 58z" fill="F"/><path d="M14 70h72" fill="none"/>`],
 ente:['die','Ente',`<path d="M14 62q24-4 34-14-14-34 12-38 26 0 22 28-2 10-8 16 14 34-22 38-34 0-38-30z" fill="F"/><path d="M80 24l16 6-15 6z" fill="#ff8a1f"/><path d="M66 24v2" fill="none"/>`],
 tuer:['die','Tür',`<path d="M22 6h56v88H22z" fill="F"/><path d="M32 18h36v26H32zM32 54h36v28H32z" fill="none"/><circle cx="70" cy="50" r="3" fill="#0a2a33"/>`]};
const VIEL={wolke:['Wolken',`<path d="M12 70q-8-22 14-24 4-22 26-18 18-8 24 14 18 2 14 20-2 10-14 10H24q-10 0-12-2z" fill="#fff"/>`],stern:['Sterne',`<path d="M50 8l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 39l30-3z" fill="#ffd60a"/>`],vogel:['Vögel',`<path d="M8 46q22-24 42 8 20-32 42-8-22-8-42 24Q30 38 8 46z" fill="#0a2a33"/>`],smet:['Schmetterlinge',`<path d="M50 46Q30 8 12 24q-6 24 36 28-30 6-24 24 18 10 26-22 8 32 26 22 6-18-24-24 42-4 36-28-18-16-38 22z" fill="#ff8fc0"/><path d="M50 40v32"/>`]};
const ORTE=[['#8fd8ff','#79c257',76],['#ffd9b0','#c98a5b',72],['#bfe9ff','#f4dc9a',66],['#cdbdff','#8d78d8',74],['#ffc3d6','#e88aa8',74]];
const zu=n=>Math.floor(Math.random()*n),zieh=(l,n)=>shuffle([...l]).slice(0,n);
// Szene: Raster 4 x 3 mit etwas Zufall, dazu eine Sache mehrfach am Himmel
function szene(menge){const farben=Object.keys(FARBE),plaetze=shuffle([...Array(8).keys()]).slice(0,menge).sort((a,b)=>a-b),d=zieh(Object.keys(DING),menge).map((id,i)=>({id,f:farben[zu(farben.length)],p:plaetze[i],x:zu(11)-5,y:zu(9)-4,w:zu(17)-8})),v=Object.keys(VIEL)[zu(4)];return{o:zu(ORTE.length),d,v,n:1+zu(3)+zu(4),vx:[...Array(6)].map(()=>[zu(9)-4,zu(9)-4]),nr:1+zu(6)+zu(4)}}
const ort=e=>[48+(e.p%4)*88+e.x,e.p<4?112+e.y:206+e.y];
const malen=(z,nur)=>{const[h,b,y]=ORTE[z.o],lx=[34,92,150,208,266,324];return`<svg class="bild" viewBox="0 0 360 260" aria-hidden="true"><path d="M0 0h360v260H0z" fill="${h}"/><path d="M0 ${y*2}q90-14 180 0t180 0v120H0z" fill="${b}"/><g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${Array.from({length:z.n},(_,i)=>`<g ${nur&&nur!=='viel'?'opacity=".35"':''} transform="translate(${lx[i]+z.vx[i][0]-19} ${10+z.vx[i][1]}) scale(.38)" stroke-width="7">${VIEL[z.v][1]}</g>`).join('')}
${z.d.map((e,i)=>{const[x,yy]=ort(e);return`<g ${nur!=null&&nur!==i?'opacity=".35"':''} transform="translate(${x} ${yy}) rotate(${e.w}) scale(.76) translate(-50 -50)">${DING[e.id][2].replaceAll('"F"',`"${FARBE[e.f]}"`)}${e.id==='haus'?`<text x="50" y="62" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="17" stroke="none" fill="${INK}">${z.nr}</text>`:''}</g>`}).join('')}</g></svg>`};
const mitA=id=>DING[id][0]+' '+DING[id][1],nomen=id=>DING[id][1];
// Vier Zahlen am Stück. st = wie viele Anfänge es gibt; die Szene würfelt Anfang und Stelle, so ist jede Stelle gleich oft richtig
const zahlen=(n,st)=>{const lo=Math.max(0,n-st),hi=Math.min(3,n-1),p=lo+zu(hi-lo+1);return[0,1,2,3].map(i=>n-p+i)};
// Frage zur Szene: Text, vier Antworten, Nummer der richtigen, worauf das Bild danach zeigt
function frage(z,alt){const da=z.d.map(e=>e.id),weg=Object.keys(DING).filter(x=>!da.includes(x)),A={
 farbe(){const i=zu(z.d.length),e=z.d[i],l=shuffle([e.f,...zieh(Object.keys(FARBE).filter(f=>f!==e.f),3)]);return[`Welche Farbe hatte ${e.id==='haus'?'das Hausdach':mitA(e.id)}?`,l.map(x=>x[0].toUpperCase()+x.slice(1)),l.indexOf(e.f),i]},
 zahl(){const l=zahlen(z.n,3);return[`Wie viele ${VIEL[z.v][0]} waren zu sehen?`,l.map(String),l.indexOf(z.n),'viel']},
 fehlt(){const w=weg[zu(weg.length)],l=shuffle([w,...zieh(da,3)]);return['Was war nicht im Bild?',l.map(nomen),l.indexOf(w),null]},
 dabei(){const i=zu(da.length),l=shuffle([da[i],...zieh(weg,3)]);return['Was war im Bild?',l.map(nomen),l.indexOf(da[i]),i]},
 bunt(){const c={};z.d.forEach(e=>c[e.f]=(c[e.f]||0)+1);const f=Object.keys(FARBE).filter(x=>!c[x]),e=z.d[zu(z.d.length)];if(Object.keys(c).length<4||c[e.f]>1||e.id==='haus')return A.farbe();const i=z.d.indexOf(e),and=da.filter(x=>x!==e.id&&!(e.f==='weiß'&&['haus','geschenk'].includes(x)));if(and.length<3)return A.farbe();const l=shuffle([e.id,...zieh(and,3)]);const wort={rot:'rot',blau:'blau',gelb:'gelb',grün:'grün',lila:'lila',orange:'orange',rosa:'rosa',weiß:'weiß'}[e.f];return[`Was war ${wort}?`,l.map(nomen),l.indexOf(e.id),i]},
 rand(){const re=zu(2),r=z.d.map((e,i)=>[ort(e)[0],i]).sort((a,b)=>re?b[0]-a[0]:a[0]-b[0]);if(Math.abs(r[0][0]-r[1][0])<40)return A.farbe();const i=r[0][1],l=shuffle([da[i],...zieh(da.filter(x=>x!==da[i]),3)]);return[`Was war ganz ${re?'rechts':'links'}?`,l.map(nomen),l.indexOf(da[i]),i]},
 neben(){const p=shuffle(z.d.flatMap((e,i)=>z.d.map((g,j)=>g.p===e.p+4?[i,j]:null)).filter(Boolean))[0];if(!p)return A.dabei();const l=shuffle([da[p[1]],...[...zieh(da.filter((x,i)=>i!==p[1]&&i!==p[0]),3),...weg].slice(0,3)]);return[`Was war direkt unter ${{der:'dem',die:'der',das:'dem'}[DING[da[p[0]]][0]]} ${nomen(da[p[0]])}?`,l.map(nomen),l.indexOf(da[p[1]]),p[1]]},
 nummer(){const i=da.indexOf('haus');if(i<0)return A.zahl();const l=zahlen(z.nr,6);return['Welche Nummer stand am Haus?',l.map(String),l.indexOf(z.nr),i]}};
 const k=Object.keys(A).filter(x=>x!==alt&&(x!=='nummer'||da.includes('haus'))),t=k[zu(k.length)],[q,a,r,o]=A[t]();return{t,q,a,r,o}}
const ART=`<svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><g class="m" style="--a:m-licht;--l:.2;--d:1s;--o:100px 100px" fill="none" stroke="#ffd60a" stroke-width="9"><path d="M100 14v20M42 32l12 18M158 32l-12 18M100 186v-18M42 170l12-18M158 170l-12-18"/></g><g class="m" style="--a:m-kurz;--t:scaleY(.12);--d:4s;--o:100px 102px"><path d="M12 102q88-88 176 0-88 86-176 0z" fill="#fff"/><circle cx="100" cy="100" r="36" fill="#ff8a1f"/><circle cx="100" cy="100" r="22" fill="${INK}"/><text x="100" y="113" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="36" stroke="none" fill="#fff">1</text></g></g></svg>`;
const css=()=>{if(document.querySelector('style[data-g=sekunde]'))return;const s=document.createElement('style');s.dataset.g='sekunde';s.textContent=`
@media(max-height:600px){.g-sekunde .klein:has(~.acht){width:min(100%,calc(27vh*1.38))}}
.g-sekunde .fig{height:min(180px,26vh)}.g-sekunde .fig svg{height:100%;display:block;margin:auto}.g-sekunde .bild{display:block;width:100%;border:5px solid ${INK};border-radius:18px;background:#fff}.g-sekunde .klein{width:min(100%,calc(34vh*1.38));margin:0 auto}
.g-sekunde .rahmen{aspect-ratio:360/260;border-radius:18px;background:${INK};display:grid;place-items:center;overflow:hidden}.g-sekunde .rahmen b{font:400 min(34vw,150px)/1 Anton,Impact,sans-serif;color:#ffd60a}.g-sekunde .rahmen .bild{width:100%;height:100%}
.g-sekunde .an{display:grid;grid-template-columns:1fr 1fr;gap:10px}.g-sekunde .an div{background:#fff;color:${INK};border-radius:14px;min-height:74px;padding:8px 12px;display:flex;align-items:center;gap:12px;font:400 clamp(19px,5.6vw,25px)/1.1 Anton,Impact,sans-serif;overflow-wrap:anywhere;hyphens:auto}.g-sekunde .an i{flex:none;width:42px;height:42px;border-radius:50%;background:${INK};color:#ffd60a;display:grid;place-items:center;font-style:normal;font-size:25px}
.g-sekunde .wer{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.g-sekunde .wer.viel{grid-template-columns:repeat(3,minmax(0,1fr))}.g-sekunde .wer.acht{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.g-sekunde .wer.acht button{font-size:17px;padding:8px 4px}.g-sekunde .wer button{background:#fff;color:${INK};border:4px solid var(--c);min-height:54px;font:400 21px Anton,Impact,sans-serif;overflow:hidden;text-overflow:ellipsis}.g-sekunde .wer [aria-pressed=true]{background:var(--c);color:#fff;box-shadow:0 0 0 3px #fff}
.g-sekunde .lsg{text-align:center}.g-sekunde .lsg b{background:#ffd60a;color:${INK};border-radius:10px;padding:3px 14px;font:400 27px/1.3 Anton,Impact,sans-serif;display:inline-block}`;document.head.append(s)};
R.register({id:'sekunde',title:'Eine Sekunde',tag:'Kurz geblinzelt? Pech. Was war auf dem Bild?',min:2,max:10,color:'#0f7488',ink:'#ffffff',accent:'#ffd60a',on:INK,words:'bild merken gedächtnis beobachten blitz augen memory konzentration quiz',art:ART,
rules:['Legt das Handy in die Mitte. Nach dem Countdown blitzt ein Bild auf, ganz kurz.','Dann kommt eine Frage dazu mit vier Antworten.','Zählt bis drei und zeigt alle gleichzeitig 1 bis 4 Finger.','Beim Auflösen tippt ihr an, wer richtig lag. Das gibt je 1 Punkt, wer als Einziges richtig lag, bekommt 2.'],
start(ctx){css();const el=ctx.root,P=ctx.players,N=P.length,cfg=store.get('sekunde.cfg',{});let S=ctx.saved?.v===1?ctx.saved:{v:1,ph:'setup',n:cfg.n??8,m:cfg.m??6,s:cfg.s??1},T=null,wahl=new Set;
 const save=()=>ctx.save(S),nm=i=>esc(P[i].name),pts=n=>n===1?'1 Punkt':n+' Punkte',$=s=>el.querySelector(s),kopf=()=>`<p class="center"><b>Bild ${S.k+1} von ${S.n}</b></p>`,b=(k,v,t)=>`<button data-set="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${t}</button>`;
 const neu=()=>{S.z=szene(S.m);S.f=frage(S.z,S.f?.t);S.ph='bereit'};
 const V={
 setup(){el.innerHTML=`<div class="fig">${ART}</div><h2 class="center">Gute Augen?</h2><div class="seg"><span>Bilder</span>${[5,8,12].map(v=>b('n',v,v)).join('')}</div><div class="seg"><span>Dinge</span>${[4,6,8].map(v=>b('m',v,v)).join('')}</div><div class="seg"><span>Zu sehen</span>${[[1,'1 s'],[2,'2 s'],[3,'3 s']].map(([v,t])=>b('s',v,t)).join('')}</div><div style="flex:1"></div><button class="btn" data-a="begin">Augen auf</button>`},
 bereit(){el.innerHTML=`${kopf()}<div class="fill"><div class="rahmen"><b>?</b></div><p class="center">Alle schauen aufs Handy. Nicht blinzeln!</p></div><button class="btn" data-a="blitz">Alle bereit</button>`},
 blitz(){el.innerHTML=`${kopf()}<div class="fill"><div class="rahmen" aria-live="assertive"><b>3</b></div><p class="center">Alle schauen aufs Handy. Nicht blinzeln!</p></div><button class="btn" style="visibility:hidden">Alle bereit</button>`;const r=$('.rahmen');sound.tick();
  T=ctx.timer(3,s=>{const x=r.querySelector('b');if(s===3||!s||!x)return;x.textContent=s;fx.pop(x);sound.tick()},()=>{if(!r.isConnected)return;r.innerHTML=malen(S.z);sound.pop();buzz(60);T=ctx.timer(S.s,null,()=>{T=null;S.ph='frage';show()})})},
 frage(){const f=S.f;el.innerHTML=`${kopf()}<div class="fill"><h2 class="center">${esc(f.q)}</h2><div class="an" lang="de">${f.a.map((x,i)=>`<div><i>${i+1}</i><span>${esc(x)}</span></div>`).join('')}</div><p class="center">Zählt bis drei und zeigt alle gleichzeitig 1 bis 4 Finger.</p></div><button class="btn" data-a="auf">Auflösen</button>`},
 auf(){wahl=new Set(S.wahl||[]);const f=S.f;el.innerHTML=`<div class="lsg"><p>${esc(f.q)}</p><b>${f.r+1}: ${esc(f.a[f.r])}</b></div><div class="klein">${malen(S.z,f.o)}</div><h3 class="center">Wer lag richtig?</h3><div class="wer ${N>6?'viel acht':N>4?'viel':''}">${P.map((p,i)=>`<button data-i="${i}" style="--c:${p.color}" aria-pressed="${wahl.has(i)}">${nm(i)}</button>`).join('')}</div><div style="flex:1"></div><button class="btn" data-a="weiter"></button>`;knopf()},
 ende(){const m=Math.max(...S.sc);ctx.ergebnis(m?[...S.sc]:null);ctx.siegerehrung({werte:S.sc,text:i=>pts(S.sc[i]),titel:m?null:'Alle geblinzelt'})}};
 const knopf=()=>{const n=wahl.size,l=S.k+1>=S.n;$('[data-a=weiter]').textContent=(n?n===1&&N>2?'2 Punkte und ':'Punkte und ':'Niemand, ')+(l?'zur Siegerehrung':'weiter')};
 let seit=0;const show=()=>{T?.stop();T=null;seit=performance.now();save();V[S.ph]();scrollTo(0,0)};
 const A={begin(){store.set('sekunde.cfg',{n:S.n,m:S.m,s:S.s});S.k=0;S.sc=P.map(()=>0);S.f=null;neu();show()},blitz(){S.ph='blitz';show()},auf(){S.wahl=[];S.ph='auf';sound.good();show()},
  weiter(){wahl.forEach(i=>S.sc[i]+=wahl.size===1&&N>2?2:1);S.k++;S.wahl=[];if(S.k>=S.n)S.ph='ende';else neu();show()}};
 el.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;if(d.set){S[d.set]=+d.v;return show()}
  if(d.i){const i=+d.i;wahl.has(i)?wahl.delete(i):wahl.add(i);t.setAttribute('aria-pressed',wahl.has(i));S.wahl=[...wahl];save();sound.tick();return knopf()}
  if(d.a){if(d.a!=='begin'&&performance.now()-seit<400)return;A[d.a]?.()}});
 // Wer mitten im Blitz neu lädt, bekommt ein neues Bild
 if(S.ph==='blitz')neu();show()}});
})();
