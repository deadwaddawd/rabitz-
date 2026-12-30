// Blindflug: Eine Person fliegt mit geschlossenen Augen durch einen Irrgarten, die andere lotst nur mit Worten
(()=>{
const R=window.Rabatz,{esc,shuffle,sound,fx,buzz,beep,store}=R,INK='#0b2b26';
const GR={0:['Klein',4,5],1:['Mittel',5,6],2:['Groß',6,8]};
// Gemeinheiten, für beide Flüge einer Runde gleich
const GEM={ohne:['Freier Flug','Keine Gemeinheit in dieser Runde.'],spiegel:['Seitenverkehrt','Links ist rechts und rechts ist links. Oben und unten stimmen.'],kopf:['Kopfüber','Oben ist unten und unten ist oben. Links und rechts stimmen.'],dunkel:['Stromausfall','Zu sehen ist nur ein kleiner Kreis um die Fledermaus.'],stumm:['Kein Links, kein Rechts','Die Wörter „links“ und „rechts“ sind verboten. Denkt euch was aus.'],tier:['Tierisch','Nur Tierlaute. Was welcher Laut heißt, merkt ihr unterwegs.']};
const MAXS=90,STRAFE=3;
const maus=(auf='')=>`<g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><g class="m" style="--t:scaleY(.72);--d:1.1s;--o:100px 92px"><path d="M66 96Q36 58 6 70q10 14 8 32 14-6 20 8 10-8 18 4 8-8 20 2zM134 96q30-38 60-26-10 14-8 32-14-6-20 8-10-8-18 4-8-8-20 2z" fill="#6b4ae0"/></g><path d="M72 62L66 30l24 18zM128 62l6-32-24 18z" fill="#6b4ae0"/><ellipse cx="100" cy="96" rx="40" ry="46" fill="#8a6cf5"/><path d="M58 80q42-16 84 0v20q-42-12-84 0z" fill="#ff5d8f"/><path d="M70 92q8 6 16 0M114 92q8 6 16 0" fill="none"/><path d="M84 116q16 12 32 0" fill="none"/><path d="M92 121l3 8 4-7M102 122l4 7 3-8" fill="#fff" stroke-width="3"/><path d="M88 140v10M112 140v10" fill="none"/></g>${auf}`;
const ART=`<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" opacity=".28"><path d="M8 26h52v-18M96 8v14h50M176 8v44M8 168h40v24M92 192v-22h44M170 192v-40h22M8 118v20"/></g><g class="m" style="--t:translate(5px,-9px) rotate(4deg);--d:2.6s;--o:100px 100px">${maus()}</g><path class="m" style="--t:scale(1.2) rotate(16deg);--d:2.2s;--o:166px 128px" d="M166 112l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffd60a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg>`;
const css=()=>{if(document.querySelector('style[data-g=blind]'))return;const s=document.createElement('style');s.dataset.g='blind';s.textContent=`
.g-blind .bl{position:fixed;inset:0;z-index:40;background:var(--bg);touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;display:flex;flex-direction:column;align-items:center;padding:calc(10px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px))}
.g-blind .bl header{display:flex;width:100%;max-width:560px;align-items:center;gap:12px;font-weight:700;min-height:46px}.g-blind .bl header b{font:400 34px Anton,Impact,sans-serif;min-width:76px}.g-blind .bl header span{flex:1;line-height:1.2}.g-blind .bl header button{background:#fff;color:${INK}}
.g-blind canvas{display:block;border-radius:14px;background:#fff}.g-blind .pad{flex:1;width:100%;max-width:560px;margin-top:12px;border-radius:18px;border:4px dashed ${INK};display:grid;place-items:center;text-align:center;font:400 24px/1.15 Anton,Impact,sans-serif;padding:8px;min-height:90px}.g-blind .pad.an{border-style:solid;background:rgba(255,255,255,.55)}
.g-blind .fig{height:150px;display:block;margin:0 auto}.g-blind .duo{display:grid;grid-template-columns:1fr 1fr;gap:10px}.g-blind .duo>div{background:var(--c);color:#fff;border-radius:16px;padding:14px 10px;text-align:center;overflow-wrap:anywhere}.g-blind .duo h2{font-size:clamp(24px,8vw,38px);margin:4px 0}
.g-blind .gem{background:${INK};color:#fff;border-radius:16px;padding:14px 16px}.g-blind .gem b{color:#ffd60a;font:400 22px Anton,Impact,sans-serif;display:block;margin-bottom:4px}
.g-blind .li p{display:flex;gap:10px;align-items:center;padding:7px 0}.g-blind .li i{width:18px;height:18px;border-radius:50%;background:var(--c);flex:none}.g-blind .li span{flex:1}
.g-blind .bl .zahl{position:absolute;inset:0;display:grid;place-items:center;font:400 min(46vw,220px) Anton,Impact,sans-serif;background:var(--bg);z-index:2}`;document.head.append(s)};
// Irrgarten: o[feld] = offene Seiten (1 rechts, 2 unten, 4 links, 8 oben). Start und Ziel liegen am weitesten auseinander
function garten(c,r){const n=c*r,o=Array(n).fill(0),gut=new Set([Math.floor(Math.random()*n)]),st=[...gut],nach=(i,d)=>{const x=i%c,y=(i-x)/c;return d===1?x<c-1?i+1:-1:d===2?y<r-1?i+c:-1:d===4?x?i-1:-1:y?i-c:-1},geg={1:4,2:8,4:1,8:2};
 while(st.length){const i=st.at(-1),l=[1,2,4,8].filter(d=>{const j=nach(i,d);return j>=0&&!gut.has(j)});if(!l.length){st.pop();continue}const d=l[Math.floor(Math.random()*l.length)],j=nach(i,d);o[i]|=d;o[j]|=geg[d];gut.add(j);st.push(j)}
 const weit=a=>{const w=Array(n).fill(-1);w[a]=0;const q=[a];for(const i of q)for(const d of[1,2,4,8])if(o[i]&d){const j=nach(i,d);if(w[j]<0){w[j]=w[i]+1;q.push(j)}}return[q.at(-1),w[q.at(-1)]]};
 const[a]=weit(0),[b,l]=weit(a);return{c,r,o,a,b,l}}
const neuerGarten=(c,r)=>{let g;for(let i=0;i<30;i++){g=garten(c,r);if(g.l>=c*r*.42&&g.l<=c*r*.66)break}return g};
// Gespiegelt für den zweiten Flug, damit sich niemand den Weg merkt
const kipp=(g,sx,sy)=>{const m=i=>{const x=i%g.c,y=(i-x)/g.c;return(sy?g.r-1-y:y)*g.c+(sx?g.c-1-x:x)},o=[];g.o.forEach((v,i)=>{let w=v;if(sx)w=w&10|(w&1?4:0)|(w&4?1:0);if(sy)w=w&5|(w&2?8:0)|(w&8?2:0);o[m(i)]=w});return{...g,o,a:m(g.a),b:m(g.b)}};
R.register({id:'blind',title:'Blindflug',tag:'Augen zu, Finger drauf. Die andere Person lotst dich durch.',min:2,max:8,color:'#a8efd8',ink:INK,accent:'#6b4ae0',on:'#ffffff',words:'irrgarten labyrinth blind lotsen fledermaus navigieren',art:ART,
rules:['Eine Person macht die Augen zu und legt den Finger unten aufs Feld. Die Fledermaus bewegt sich genau wie der Finger.','Die andere Person sieht den Irrgarten und lotst nur mit Worten zum Stern.','Jede Wand kostet 3 Sekunden. Absetzen und neu ansetzen ist erlaubt.','Danach tauscht ihr, der Irrgarten wird gespiegelt.','Weniger Zeit gewinnt. Ab drei Leuten zählen eure Zeiten beim Fliegen und beim Lotsen.'],
start(ctx){css();const el=ctx.root,P=ctx.players,N=P.length,cfg=store.get('blind.cfg',{});
 let S=ctx.saved?.v===1?ctx.saved:{v:1,ph:'setup',gr:cfg.gr??1,gem:cfg.gem??1,n:cfg.n??(N===2?2:1)},raf=0;
 const save=()=>ctx.save(S),nm=i=>esc(P[i].name),sek=x=>(Math.round(x*10)/10).toLocaleString('de-DE',{minimumFractionDigits:1})+' s',flug=()=>S.k%N,lotse=()=>(S.k+1)%N,runde=()=>Math.floor(S.k/N);
 const b=(k,v,t)=>`<button data-set="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${t}</button>`;
 const summe=()=>P.map((_,i)=>S.z.reduce((a,z,k)=>a+(k%N===i||N>2&&(k+1)%N===i?z.t:0),0));
 const wahl=()=>{const l=shuffle(Object.keys(GEM).filter(k=>k!=='ohne'));S.g=neuerGarten(GR[S.gr][1],GR[S.gr][2]);S.m=S.gem&&(S.gem===2||runde()>0||S.n===1&&Math.random()<.5)?R.draw('blind.gem',l):'ohne'};
 const V={
 setup(){el.innerHTML=`<svg class="fig" viewBox="0 20 200 140" aria-hidden="true">${maus()}</svg><h2 class="center">Traut ihr euch blind?</h2><div class="seg"><span>Irrgarten</span>${[0,1,2].map(v=>b('gr',v,GR[v][0])).join('')}</div><div class="seg"><span>Flüge pro Person</span>${[1,2,3].map(v=>b('n',v,v)).join('')}</div><div class="seg"><span>Gemeinheiten</span>${b('gem',0,'Aus')}${b('gem',1,'Mal so')}${b('gem',2,'Immer')}</div><div style="flex:1"></div><button class="btn" data-a="begin">Abflug</button>`},
 bereit(){const f=flug(),l=lotse();el.innerHTML=`<p class="center"><b>Flug ${S.k+1} von ${S.n*N}</b></p><div class="fill"><div class="duo"><div style="--c:${P[f].color}"><p>Augen zu</p><h2>${nm(f)}</h2><p>fliegt</p></div><div style="--c:${P[l].color}"><p>Nur reden</p><h2>${nm(l)}</h2><p>lotst</p></div></div>${S.m==='ohne'?`<p class="center">Legt das Handy so hin, dass ${nm(f)} mit dem Finger drankommt und ${nm(l)} alles sieht.</p>`:`<div class="gem"><b>${GEM[S.m][0]}</b>${GEM[S.m][1]}</div>`}${S.k%N?`<p class="center hint">Zu schlagen: ${sek(Math.min(...S.z.slice(runde()*N).map(z=>z.t)))}</p>`:''}</div><button class="btn" data-a="los">Augen sind zu, los!</button>`},
 flug,
 fertig(){const z=S.z.at(-1),letzt=S.k+1>=S.n*N;el.innerHTML=`<div class="fill center"><svg class="fig" viewBox="0 20 200 140" aria-hidden="true">${maus()}</svg><h2>${z.aus?'Verflogen!':z.w?z.w>5?'Mit Beulen am Ziel':'Gelandet!':'Makellos gelandet!'}</h2><p class="big" style="font-size:64px" data-z>${sek(z.t)}</p><p>${sek(z.r)} geflogen${z.w?`, ${z.w} ${z.w===1?'Wand':'Wände'} macht ${z.w*STRAFE} Sekunden dazu`:', keine einzige Wand'}.</p></div>${S.z.length>1?`<div class="panel li">${stand()}</div>`:''}<button class="btn" data-a="weiter">${letzt?'Zur Siegerehrung':S.k%N===N-1?'Neuer Irrgarten':'Tauschen'}</button>`},
 ende(){const s=summe();ctx.ergebnis(s.map(x=>-x));ctx.siegerehrung({werte:s.map(x=>-Math.round(x*10)),text:i=>sek(s[i]),unter:N>2?'Fliegen und Lotsen zusammengezählt':'Wer blind am schnellsten war'})}};
 const stand=()=>{const s=summe();return P.map((_,i)=>i).filter(i=>s[i]).sort((a,b)=>s[a]-s[b]).map(i=>`<p style="--c:${P[i].color}"><i></i><span>${nm(i)}</span><b>${sek(s[i])}</b></p>`).join('')};
 const show=()=>{cancelAnimationFrame(raf);save();if(S.ph==='flug')S.ph='bereit';V[S.ph]();scrollTo(0,0)};
 function fliegen(){const g=kipp(S.g,S.k%N%2===1,S.k%N%4>1),spiegel=S.m==='spiegel'?-1:1,kopf=S.m==='kopf'?-1:1;S.ph='flug';save();
  el.innerHTML=`<div class="bl"><header><b data-t>0</b><span>${S.m==='ohne'?`${nm(lotse())} lotst`:GEM[S.m][0]}<br><small data-w>Noch keine Wand</small></span><button data-a="stopp">Aufgeben</button></header><canvas></canvas><div class="pad"><span>Finger hier auflegen und schieben</span></div><div class="zahl">3</div></div>`;
  const q=s=>el.querySelector(s),bl=q('.bl'),cv=q('canvas'),pad=q('.pad'),x=cv.getContext('2d'),dpr=Math.min(3,devicePixelRatio||1),W=Math.min(560,bl.clientWidth-24),H=bl.clientHeight-46-12-Math.max(110,bl.clientHeight*.2)-34,Q=Math.floor(Math.min(W/g.c,H/g.r)),r=Q*.25;
  cv.style.width=Q*g.c+'px';cv.style.height=Q*g.r+'px';cv.width=Q*g.c*dpr;cv.height=Q*g.r*dpr;
  const mitte=i=>[(i%g.c+.5)*Q,(Math.floor(i/g.c)+.5)*Q],ziel=mitte(g.b),spur=[mitte(g.a)];let[px,py]=mitte(g.a),fid=null,lx=0,ly=0,w=0,an=false,wand=0,blitz=0,feld=g.a,T,schluss=false,schub=0;
  // Wände als Strecken, zusammengefasst aus den Zellen
  const L=[];g.o.forEach((v,i)=>{const a=i%g.c,z=Math.floor(i/g.c);if(!(v&1))L.push([(a+1)*Q,z*Q,(a+1)*Q,(z+1)*Q]);if(!(v&2))L.push([a*Q,(z+1)*Q,(a+1)*Q,(z+1)*Q]);if(!a)L.push([0,z*Q,0,(z+1)*Q]);if(!z)L.push([a*Q,0,(a+1)*Q,0])});
  const frei=(X,Y)=>L.every(([a,c,d,e])=>{const nx=Math.max(a,Math.min(d,X)),ny=Math.max(c,Math.min(e,Y));return(X-nx)**2+(Y-ny)**2>=(r+2)**2});
  const schieb=(dx,dy)=>{const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/2)||1;let stoss=0;for(let i=0;i<n;i++){const a=dx/n,c=dy/n;if(frei(px+a,py))px+=a;else stoss+=Math.abs(a);if(frei(px,py+c))py+=c;else stoss+=Math.abs(c)}
   // Erst deutliches Drücken zählt als Wand, danach kurz Schonzeit
   if(stoss>.5){schub+=stoss;if(schub>7&&performance.now()-wand>900){wand=blitz=performance.now();schub=0;w++;beep(110,260,'sawtooth',.3);buzz(120);q('[data-w]').textContent=`${w} ${w===1?'Wand':'Wände'}, plus ${w*STRAFE} s`;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)cv.animate([0,-8,7,-4,0].map(v=>({transform:`translateX(${v}px)`})),240)}}else schub=0;
   const f=Math.floor(py/Q)*g.c+Math.floor(px/Q);if(f!==feld){feld=f;beep(520,35,'sine',.08)}
   const s=spur.at(-1);if(Math.hypot(s[0]-px,s[1]-py)>6)spur.push([px,py]);
   if(Math.hypot(px-ziel[0],py-ziel[1])<Q*.3)landen(false)};
  const landen=aus=>{if(schluss)return;schluss=true;const roh=aus?MAXS:MAXS-T.left;T.stop();S.z.push({r:roh,w,t:roh+w*STRAFE,aus});S.ph='fertig';aus?sound.bad():(sound.win(),buzz([60,40,60]));setTimeout(()=>{if(!ctx.dead)show()},aus?300:650)};
  const down=e=>{if(e.target.closest('button'))return;e.preventDefault();if(fid!==null)return;fid=e.pointerId;lx=e.clientX;ly=e.clientY;pad.classList.add('an');pad.textContent='';try{bl.setPointerCapture(fid)}catch{}},
   move=e=>{if(e.pointerId!==fid)return;const dx=(e.clientX-lx)*spiegel,dy=(e.clientY-ly)*kopf;lx=e.clientX;ly=e.clientY;if(an&&!schluss)schieb(dx,dy)},
   up=e=>{if(e.pointerId!==fid)return;fid=null;pad.classList.remove('an');pad.textContent='Finger wieder auflegen, es geht hier weiter'};
  bl.addEventListener('pointerdown',down);bl.addEventListener('pointermove',move);for(const t of['pointerup','pointercancel'])bl.addEventListener(t,up);
  // Für Tastatur und Tests: Pfeiltasten schieben auch
  const key=e=>{const d={ArrowLeft:[-6,0],ArrowRight:[6,0],ArrowUp:[0,-6],ArrowDown:[0,6]}[e.key];if(d&&an&&!schluss&&bl.isConnected){e.preventDefault();schieb(d[0]*spiegel,d[1]*kopf)}};document.addEventListener('keydown',key);ctx.onEnd(()=>{document.removeEventListener('keydown',key);cancelAnimationFrame(raf)});
  const bild=t=>{if(!cv.isConnected)return document.removeEventListener('keydown',key);raf=requestAnimationFrame(bild);x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle='#fff';x.fillRect(0,0,Q*g.c,Q*g.r);
   x.lineCap=x.lineJoin='round';x.strokeStyle='rgba(107,74,224,.28)';x.lineWidth=6;x.beginPath();spur.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();
   // Ziel
   x.save();x.translate(...ziel);x.rotate(Math.sin(t/500)*.2);x.beginPath();for(let i=0;i<10;i++){const R=(i%2?.14:.31)*Q*(1+.08*Math.sin(t/260)),a=i*Math.PI/5-Math.PI/2;x.lineTo(Math.cos(a)*R,Math.sin(a)*R)}x.closePath();x.fillStyle='#ffd60a';x.fill();x.strokeStyle=INK;x.lineWidth=3;x.stroke();x.restore();
   x.strokeStyle=t-blitz<260?'#e0182d':INK;x.lineWidth=6;x.beginPath();for(const[a,c,d,e]of L){x.moveTo(a,c);x.lineTo(d,e)}x.stroke();
   // Fledermaus
   const f=Math.sin(t/90)*r*.55;x.save();x.translate(px,py);x.fillStyle='#6b4ae0';x.strokeStyle=INK;x.lineWidth=2.5;for(const s of[-1,1]){x.beginPath();x.moveTo(s*r*.5,-r*.2);x.quadraticCurveTo(s*r*1.1,-r*.9-f,s*r*1.75,-f*.9);x.quadraticCurveTo(s*r*1.15,r*.1,s*r*.5,r*.5);x.fill();x.stroke()}
   for(const s of[-1,1]){x.beginPath();x.moveTo(s*r*.65,-r*.45);x.lineTo(s*r*.62,-r*1.25);x.lineTo(s*r*.12,-r*.8);x.fill();x.stroke()}x.fillStyle='#8a6cf5';x.beginPath();x.arc(0,0,r*.85,0,7);x.fill();x.stroke();x.fillStyle='#ff5d8f';x.fillRect(-r*.82,-r*.38,r*1.64,r*.42);x.strokeRect(-r*.82,-r*.38,r*1.64,r*.42);x.restore();
   if(S.m==='dunkel'&&!schluss){x.save();x.beginPath();x.rect(0,0,Q*g.c,Q*g.r);x.arc(px,py,Q*1.25,0,7,true);x.fillStyle=INK;x.fill();x.restore()}};raf=requestAnimationFrame(bild);
  const zahl=q('.zahl');ctx.timer(3,s=>{if(s){zahl.textContent=s;beep(520,140,'square',.12)}},()=>{zahl.remove();an=true;beep(1040,320,'square',.14);T=ctx.timer(MAXS,s=>{q('[data-t]').textContent=MAXS-s;if(s<=10&&s)sound.tick()},()=>landen(true))});
  A.stopp=b=>{if(R.sure(b))T?landen(true):(S.ph='bereit',show())}}
 const A={begin(){store.set('blind.cfg',{gr:S.gr,gem:S.gem,n:S.n});S.k=0;S.z=[];wahl();S.ph='bereit';show()},los:fliegen,weiter(){S.k++;if(S.k>=S.n*N)S.ph='ende';else{if(S.k%N===0)wahl();S.ph='bereit'}show()}};
 el.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;if(d.set){S[d.set]=+d.v;return show()}if(d.a)A[d.a]?.(t)});
 show()}});
})();
