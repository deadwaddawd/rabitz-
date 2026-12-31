// Codeknacker: Logikduell für zwei. Codes legen, Tresor der anderen Person knacken.
(()=>{
const {esc,sound,beep,buzz,store}=Rabatz;
const SYM=[
 {n:'Herz',c:'#d3142e',i:'#fff',d:'<path d="M20 33C8 24 6 18 6 14.500A7 7 0 0 1 20 12a7 7 0 0 1 14 2.500C34 18 32 24 20 33z"/>'},
 {n:'Blitz',c:'#ffd21f',i:'#1c0a12',d:'<path d="M23 4L9 23h9l-3 13 16-20h-9l5-12z"/>'},
 {n:'Tropfen',c:'#1f62dd',i:'#fff',d:'<path d="M20 4c7 9 11 14 11 19.500a11 11 0 0 1-22 0C9 18 13 13 20 4z"/>'},
 {n:'Kleeblatt',c:'#08794a',i:'#fff',d:'<circle cx="20" cy="12.500" r="7.500"/><circle cx="12" cy="22" r="7.500"/><circle cx="28" cy="22" r="7.500"/><path d="M18 18h4l3 18H15z"/>'},
 {n:'Mond',c:'#fff',i:'#1c0a12',d:'<path d="M25 5a15.500 15.500 0 1 0 10 22A13 13 0 0 1 25 5z"/>'},
 {n:'Krone',c:'#ff8a1f',i:'#1c0a12',d:'<path d="M5 11l8 8 7-13 7 13 8-8-3 21H8z"/>'}];
const sym=(k,x='')=>k==null?`<i class="sy no ${x}"></i>`:`<svg class="sy ${x}" viewBox="0 0 40 40" role="img" aria-label="${SYM[k].n}"><rect width="40" height="40" rx="9" fill="${SYM[k].c}"/><g fill="${SYM[k].i}">${SYM[k].d}</g></svg>`;

// Hinweise zählen: a = richtig platziert, b = Symbol richtig, Platz falsch. Jedes Symbol zählt höchstens einmal.
const hints=(code,g)=>{let a=0,b=0;const rest=[0,0,0,0,0,0];
 code.forEach((c,i)=>{if(c===g[i])a++;else rest[c]++});
 g.forEach((x,i)=>{if(x!==code[i]&&rest[x]>0){rest[x]--;b++}});return{a,b}};

// Der Tresor. kind: 0 und 1 gehören den Spielern, 2 ist der gemeinsame
const SKIN=[['#4fc3b0','#2f9384'],['#ff9f6b','#cf6a38'],['#b9c3d6','#8290aa']];
const K='stroke="#120d26" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
function face(m){
 const eye=(x,p,r=8)=>`<circle cx="${x}" cy="74" r="17" fill="#fff" ${K}/><circle cx="${x+p}" cy="${m==='smug'?78:75}" r="${r}" fill="#120d26"/>`;
 const drop=(x,y)=>`<path class="sweat" d="M${x} ${y}q7 9 0 13q-7-4 0-13z" fill="#8fd8ff" stroke="#120d26" stroke-width="2.500"/>`;
 if(m==='smug')return eye(76,5)+eye(124,5)+`<path d="M58 70h36M106 70h36" ${K} stroke-width="7"/><path d="M80 126q22 14 42-6" fill="none" ${K}/>`;
 if(m==='nervous')return eye(76,0,6)+eye(124,0,6)+`<path d="M60 48l20-6M140 48l-20-6" ${K}/><path d="M76 128q6-8 12 0t12 0 12 0 12 0" fill="none" ${K}/>`+drop(150,56);
 if(m==='panic')return eye(76,0,4)+eye(124,0,4)+`<path d="M58 50l22-10M142 50l-22-10" ${K}/><ellipse cx="100" cy="128" rx="17" ry="11" fill="#7a0f22" ${K}/>`+drop(150,50)+drop(50,56)+drop(152,82);
 if(m==='jam')return[76,124].map(x=>`<circle cx="${x}" cy="74" r="17" fill="#fff" ${K}/><path d="M${x-9} 74a9 9 0 1 1 9 9a5 5 0 1 1 3-9" fill="none" stroke="#120d26" stroke-width="4" stroke-linecap="round"/>`).join('')+`<path d="M74 126l10-7 8 10 9-10 9 10 9-10 8 7" fill="none" ${K}/>`;
 if(m==='open')return`<path d="M66 64l20 20M86 64L66 84M114 64l20 20M134 64l-20 20" ${K} stroke-width="7"/><circle cx="100" cy="128" r="9" fill="#7a0f22" ${K}/>`;
 return eye(76,m==='peek'?-6:0)+eye(124,m==='peek'?-6:0)+`<path d="M82 126h36" ${K}/>`}
function vault(kind,m='calm',cls=''){const[c,d]=SKIN[kind],o=m==='open';
 const extra=kind===0?`<path d="M72 30q28-26 56 0z" fill="#d3142e" ${K}/><path d="M60 30h80" ${K} stroke-width="8"/>`:kind===1?`<path d="M100 26l-26-15v28zM100 26l26-15v28z" fill="#ffd21f" ${K}/><circle cx="100" cy="26" r="7" fill="#ffd21f" ${K}/>`:`<path d="M100 28V12" ${K}/><circle cx="100" cy="9" r="6" fill="#4df0a0" ${K} stroke-width="4"/>`;
 return`<svg class="vault ${cls}" viewBox="0 0 200 200" aria-hidden="true">
<path d="M46 162v18h26v-18M128 162v18h26v-18" fill="${d}" ${K}/>
<rect x="26" y="28" width="148" height="138" rx="20" fill="${c}" ${K}/>
<rect x="42" y="42" width="116" height="110" rx="12" fill="${o?'#120d26':d}" ${K}/>
${o?`<g ${K} stroke-width="3.500"><path d="M62 146l7-20h26l7 20z" fill="#ffd21f"/><path d="M104 146l7-20h26l7 20z" fill="#ffd21f"/><path d="M83 124l7-20h26l7 20z" fill="#ffe98a"/></g><g fill="#ffe98a"><path d="M100 54l5 13 13 5-13 5-5 13-5-13-13-5 13-5zM136 62l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/></g>`:''}
<g class="door${o?' ajar':''}"><rect x="42" y="42" width="116" height="110" rx="12" fill="${c}" ${K}/>
<g fill="#fff" fill-opacity=".45"><circle cx="52" cy="52" r="3"/><circle cx="148" cy="52" r="3"/><circle cx="52" cy="142" r="3"/><circle cx="148" cy="142" r="3"/></g>
<g class="wheel"><path d="M100 87v30M87 94.500l26 15M113 94.500l-26 15" ${K} stroke-width="6"/><circle cx="100" cy="102" r="7.500" fill="#ffd21f" ${K} stroke-width="4"/></g>${face(m)}</g>
<path d="M36 62v20M36 112v20" ${K} stroke-width="9"/>${extra}</svg>`}
const ART=`<svg viewBox="0 0 200 200" aria-hidden="true">
<path d="M28 112Q4 120 12 146M172 104q24-4 20-30" fill="none" ${K} stroke="#4df0a0" stroke-width="9"/><circle cx="13" cy="149" r="9" fill="#4df0a0" ${K} stroke-width="4"/><g class="m" style="--t:translate(-2px,-5px);--d:1.6s"><circle cx="191" cy="70" r="9" fill="#4df0a0" ${K} stroke-width="4"/></g>
<path d="M50 154v18h26v-18M124 154v18h26v-18" fill="#0f9d68" ${K}/><rect x="26" y="18" width="148" height="140" rx="22" fill="#4df0a0" ${K}/><rect x="40" y="32" width="120" height="112" rx="13" fill="#24c585" ${K}/>
<g ${K}><circle cx="75" cy="62" r="19" fill="#fff"/><circle cx="125" cy="62" r="19" fill="#fff"/></g><g class="m" style="--a:m-kurz;--t:translate(12px,2px);--d:4.8s"><circle cx="68" cy="65" r="9" fill="#120d26"/><circle cx="118" cy="65" r="9" fill="#120d26"/></g><g class="m" style="--a:m-kurz;--t:translateY(-3px);--d:4.8s"><path d="M56 38l28-4M144 44l-26-10" ${K} stroke-width="6"/></g>
<path d="M76 92q22 12 44-4" fill="none" ${K}/><path d="M34 58v20M34 104v20" ${K} stroke-width="9"/>
<g transform="translate(46 108)"><rect width="108" height="28" rx="7" fill="#120d26"/>${[0,1,2,5].map((k,i)=>`<g transform="translate(${4+i*25.300} 2) scale(.6)"><rect width="40" height="40" rx="9" fill="${SYM[k].c}"/><g class="m" style="--a:m-licht;--l:.25;--d:3.2s;--w:${i*.4}s" fill="${SYM[k].i}">${SYM[k].d}</g></g>`).join('')}</g></svg>`;
const SAY={
 calm:['Hm. Geht so.','Da klackert was. Oder auch nicht.','Netter Versuch, weiter so.','Mein Schloss gähnt noch.','Ich verrate nichts. Fast nichts.','Lauwarm, würde ich sagen.','Solide geraten, Sherlock.'],
 smug:['Nichts. Gar nichts. Herrlich!','Das war nicht mal die richtige Tür.','Komplett daneben. Danke dafür.','Ich halte so lange ein Nickerchen.','Null Treffer. Einrahmen!'],
 nervous:['Wer hat dir das gesagt?','Moment, das kitzelt.','Bitte nicht weiter in diese Richtung.','Ich schwitze Schmieröl.','Können wir über was anderes reden?'],
 panic:['Hilfe! Das war knapp!','Nicht das letzte Rädchen!','Mein Riegel zittert!','Ruf jemand den Schlosser!'],
 jam:['Krrrzz … Empfang gestört.','Piep. Rausch. Wie bitte?','Ich seh nur Schnee.'],
 open:['Na gut. Du hast gewonnen, nimm das Gold.','Autsch, meine Scharniere!','Ich hätte Sparschwein werden sollen.','Offen. Wie peinlich.'],
 idle:['Na los, dreh an mir.','Ich bin aus Stahl. Du auch?','Erst denken, dann drehen.','An mir beißt du dir die Zähne aus.','Kalte Finger? Wehe.']};
const pick=l=>l[Math.floor(Math.random()*l.length)];
const LIMIT={3:8,4:10,5:12};
const XI='<svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6.500"/><path d="M15 15l6 6M10 7v6M7 10h6"/></svg>',
 JI='<svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" aria-hidden="true"><path d="M12 12v9M8 21h8M7.500 7.500a6 6 0 0 0 0 8M16.500 7.500a6 6 0 0 1 0 8M4 4.500a11 11 0 0 0 0 14M20 4.500a11 11 0 0 1 0 14"/><circle cx="12" cy="11" r="1.500"/></svg>';

const css=`.g-code{padding-top:8px;gap:10px}
.g-code .seg [aria-pressed=true]{background:#4df0a0;color:#0c1a14}
.g-code .sy{display:block;width:100%;aspect-ratio:1}
.g-code i.no{border:2px dashed rgba(255,255,255,.45);border-radius:22%}
.g-code .set{display:grid;gap:14px}
.g-code .modes{display:grid;gap:10px}
.g-code .modes button{background:#3a3170;color:#fff;text-align:left;display:grid;grid-template-columns:58px 1fr;gap:12px;align-items:center;border:3px solid transparent;font-weight:500;font-size:16px;line-height:1.3}
.g-code .modes b{display:block;font-size:19px}.g-code .modes [aria-pressed=true]{border-color:#4df0a0}
.g-code .stage{display:grid;grid-template-columns:128px 1fr;gap:12px;align-items:center}
.g-code .vault{display:block;width:100%;height:auto;overflow:visible}
.g-code .stage h2{font-size:27px}
.g-code .bub{background:#fff;color:#1c0a12;border-radius:14px;padding:8px 12px;font-size:16px;line-height:1.3;font-weight:600;margin-top:8px;position:relative}
.g-code .bub:before{content:"";position:absolute;left:-9px;top:14px;border:6px solid transparent;border-right-color:#fff;border-left:0;border-right-width:10px}
.g-code .cols{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:start}.g-code .cols.one{grid-template-columns:1fr}
.g-code .col{background:#181233;border-radius:12px;padding:6px;border:2px solid transparent;min-height:112px}
.g-code .col.on{border-color:#4df0a0}
.g-code .col header{display:flex;gap:6px;font-weight:700;font-size:15px;padding:0 2px 5px;justify-content:space-between}
.g-code .col header span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.g-code .col header b{color:#4df0a0;white-space:nowrap}
.g-code .col>p{font-size:15px;color:#cfc8ee;padding:2px}
.g-code .try{display:flex;gap:2px;align-items:center;padding:2px 0}.g-code .try .sy{flex:1 1 0;max-width:34px}
.g-code .one .try{gap:4px;padding:3px 0}.g-code .one .try>em{flex:0 0 84px;font-style:normal;font-weight:700;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.g-code .one .try .h1{margin-left:auto}
.g-code .h1,.g-code .h2,.g-code .hs{flex:0 0 22px;height:22px;border-radius:6px;font:700 15px/22px Barlow,"Helvetica Neue",Arial,sans-serif;text-align:center}
.g-code .h1{background:#4df0a0;color:#0c1a14}.g-code .h2{box-shadow:inset 0 0 0 2px #ffd21f;color:#ffd21f;border-radius:50%}
.g-code .hs{flex-basis:46px;background:#fff;color:#1c0a12}.g-code .one .hs{margin-left:auto}
@media(max-height:600px){.g-code .fill .duo{max-width:170px}}
.g-code .new{animation:gcode-new .45s ease-out}
.g-code .dock{position:sticky;bottom:env(safe-area-inset-bottom,0px);margin:auto -16px -40px;padding:10px 16px 16px;background:#2a2350;border-top:2px solid #51479a;display:grid;gap:8px}
.g-code .slots,.g-code .pal{display:grid;gap:6px;justify-content:center}
.g-code .slots{grid-template-columns:repeat(var(--n),minmax(44px,54px));gap:8px}
.g-code .pal{grid-template-columns:repeat(6,minmax(44px,54px))}
.g-code .slots button,.g-code .pal button{padding:0;min-height:44px;display:block;position:relative;border-radius:12px}
.g-code .pal button:disabled{opacity:.25}.g-code .pal button:active{transform:scale(.9)}
.g-code .slots .at .no{border:3px solid #4df0a0;background:rgba(77,240,160,.16)}
.g-code .slots .xr:after{content:"";position:absolute;left:20%;right:20%;bottom:-5px;height:4px;border-radius:2px;background:#4df0a0}
.g-code .slots.aim button{outline:3px solid #ffd21f;outline-offset:1px;animation:gcode-aim .8s infinite alternate}
@media(max-height:720px){.g-code.eng .stage{grid-template-columns:46px 1fr;gap:10px}.g-code.eng .stage h2{font-size:22px}.g-code.eng .bub{display:none}.g-code.eng .col{min-height:0}}@media(max-height:600px){.g-code.eng .vault{display:none}.g-code.eng .stage{display:block;text-align:center}.g-code.eng .dock{gap:6px;padding-top:6px;padding-bottom:10px}.g-code.eng .dock .btn{min-height:50px}.g-code.eng .slots{grid-template-columns:repeat(var(--n),44px)}.g-code.eng .pal{grid-template-columns:repeat(6,44px)}.g-code.eng .dock .hint{font-size:14px}}
.g-code .tools{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.g-code .tools button{min-height:44px;font-size:16px;padding:4px 6px;background:#fff;color:#1c0a12;display:flex;gap:6px;align-items:center;justify-content:center}
.g-code .tools button:disabled{background:#3a3170;color:#b9b1de}.g-code .tools .off{text-decoration:line-through}.g-code .tools .arm{background:#ffd21f}
.g-code .dock .hint{text-align:center;font-weight:600;line-height:1.3}
.g-code .warn{color:#ffd21f}
.g-code .res{display:grid;gap:6px;background:#181233;border-radius:14px;padding:12px}
.g-code .res p{display:flex;align-items:center;gap:10px;font-weight:700}.g-code .res .h1,.g-code .res .h2,.g-code .res .hs{flex:0 0 38px;height:38px;font-size:23px;line-height:38px}
.g-code .lay{display:grid;gap:16px;justify-items:stretch}.g-code .lay .vault{width:150px;margin:auto}
.g-code .codes{display:grid;gap:10px}.g-code .codes p{font-weight:700}.g-code .codes>div{background:#181233;border-radius:14px;padding:10px 14px;display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center}
.g-code .codes span{display:grid;grid-auto-flow:column;grid-auto-columns:32px;gap:4px}
.g-code .duo{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:310px;margin:auto;width:100%}.g-code .duo.one{grid-template-columns:150px;justify-content:center}
.g-code .score{display:flex;justify-content:center;gap:14px;font:400 34px/1 Anton,Impact,sans-serif;align-items:center}.g-code .score span{font:700 17px/1.2 Barlow,"Helvetica Neue",Arial,sans-serif;flex:1;overflow-wrap:anywhere}.g-code .score span:first-child{text-align:right}
.g-code .door{transform-origin:42px 97px}.g-code .ajar{transform:scaleX(.2) skewY(-12deg);animation:gcode-door .7s cubic-bezier(.3,1.500,.6,1)}
.g-code .wheel{transform-origin:100px 102px}.g-code .hit .wheel{animation:gcode-wheel .6s ease-out}
.g-code .hit{animation:gcode-shake .4s}.g-code .panicky{animation:gcode-shake .4s 4}
.g-code .sweat{animation:gcode-sweat 1.200s infinite}
@keyframes gcode-new{from{transform:translateY(-14px);opacity:0}}
@keyframes gcode-aim{to{outline-color:#fff}}
@keyframes gcode-door{from{transform:none}}
@keyframes gcode-wheel{from{transform:rotate(-240deg)}}
@keyframes gcode-shake{25%{transform:translateX(-5px) rotate(-2deg)}75%{transform:translateX(5px) rotate(2deg)}}
@keyframes gcode-sweat{from{transform:none}to{transform:translateY(12px);opacity:.2}}`;

function start(ctx){
 if(!document.getElementById('css-code')){const s=document.createElement('style');s.id='css-code';s.textContent=css;document.head.append(s)}
 const el=ctx.root,P=ctx.players,N=i=>esc(P[i].name);
 let S=ctx.saved,act={},arm='',at=null,locked=0;
 const save=()=>ctx.save(S);
 el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||ctx.dead)return;act[b.dataset.a]?.(+b.dataset.v,b)});
 const show=(html,a)=>{act=a;el.classList.toggle('eng',!!S?.tries&&['turn','hint'].includes(S.ph)&&Math.max(S.all?.length||0,...S.tries.map(t=>t.length))>1);el.innerHTML=html;scrollTo(0,0)};
 const shared=()=>S.o.mode>0,coop=()=>S.o.mode===2,M=()=>S.wins.length;
 // An welchem Tresor arbeitet Person p, und welche Versuchsliste gehört dazu
 const target=p=>shared()?2:1-p,codeFor=p=>shared()?S.codes[0]:S.codes[1-p];
 const known=p=>S.o.len&&S.rev[p]?S.rev[p]:{};
 const blank=p=>Array.from({length:S.o.len},(_,i)=>known(p)[i]??null);
 const rnd=()=>{if(S.o.dup)return Array.from({length:S.o.len},()=>Math.floor(Math.random()*6));return Rabatz.shuffle([0,1,2,3,4,5]).slice(0,S.o.len)};
 const lim=()=>coop()?LIMIT[S.o.len]-1:LIMIT[S.o.len],solved=p=>S.tries[p].some(t=>t.ok);
 // Freies Feld für das nächste Symbol
 const slot=d=>at!=null&&d[at]==null?at:d.indexOf(null);
 const put=(d,k)=>{const i=slot(d);if(i<0||(!S.o.dup&&d.includes(k)))return false;d[i]=k;at=null;beep(520,60,'triangle',.1);return true};
 const slots=(d,x={},aim=false)=>`<div class="slots${aim?' aim':''}" style="--n:${S.o.len}">${d.map((k,i)=>`<button data-a="slot" data-v="${i}" class="${!aim&&i===slot(d)?'at ':''}${x[i]!=null?'xr':''}" aria-label="Stelle ${i+1}: ${k==null?'leer':SYM[k].n+', entfernen'}">${sym(k)}</button>`).join('')}</div>`;
 const pal=d=>`<div class="pal">${SYM.map((s,k)=>`<button data-a="sym" data-v="${k}" aria-label="${s.n}" ${!d.includes(null)||(!S.o.dup&&d.includes(k))?'disabled':''}>${sym(k)}</button>`).join('')}</div>`;

 function setup(){
  const o={mode:0,len:4,dup:false,bo:3,...store.get('code.o',{})};if(P.length>2)o.mode=2;S=null;ctx.save(null);
  const draw=()=>{const seg=(k,l)=>l.map(([v,t])=>`<button data-a="${k}" data-v="${v}" aria-pressed="${+o[k]===v}">${t}</button>`).join('');
   const y=scrollY;
   show(`<h2 class="center">${P.length>2?'Knackt ihr ihn zusammen?':'Welcher Tresor?'}</h2><div class="modes">${P.length>2?`<div class="center" style="width:150px;margin:auto">${vault(2,'smug')}</div><p class="center">Der Tresor hat einen geheimen Code. Ihr ratet reihum und beratet euch laut. Knackt ihn, bevor die Versuche ausgehen.</p></div>`:`
<button data-a="mode" data-v="0" aria-pressed="${o.mode===0}">${vault(0,'peek')}<span><b>Tresorduell</b>Jeder legt einen Code, jeder knackt den anderen. Mit Werkzeugen.</span></button>
<button data-a="mode" data-v="1" aria-pressed="${o.mode===1}">${vault(2,'peek')}<span><b>Gleicher Tresor</b>Schnell: Die App denkt sich den Code aus, wer ihn zuerst öffnet, gewinnt.</span></button>
<button data-a="mode" data-v="2" aria-pressed="${o.mode===2}">${vault(2,'nervous')}<span><b>Zusammen</b>Ihr beide gegen den Tresor, mit wenigen Versuchen.</span></button></div>`}
<div class="set"><div class="seg"><span>Codelänge</span>${seg('len',[[3,'3'],[4,'4'],[5,'5']])}</div>
<div class="seg"><span>Symbole doppelt</span>${seg('dup',[[0,'Nein'],[1,'Ja']])}</div>
<div class="seg"><span>${o.mode===2?'Tresore':'Best of'}</span>${seg('bo',[[1,'1'],[3,'3'],[5,'5']])}</div></div>
<div class="dock"><button class="btn" data-a="go">${o.mode?'Tresor hinstellen':'Codes legen'}</button></div>`,
   {mode:v=>{o.mode=v;draw()},len:v=>{o.len=v;draw()},dup:v=>{o.dup=!!v;draw()},bo:v=>{o.bo=v;draw()},
    go(){store.set('code.o',o);match(o,Math.floor(Math.random()*(o.mode===2?P.length:2)))}});scrollTo(0,y)};
  draw()}

 function match(o,first){ctx.neu();const n=o.mode===2?P.length:2,l=f=>Array.from({length:n},f);S={o,wins:l(()=>0),round:0,first,tools:l(()=>({x:1,j:1})),auf:0,vers:0};round()}
 function round(){
  S.round++;S.turn=S.starter=(S.first+S.round-1)%M();S.tries=S.wins.map(()=>[]);S.rev=S.wins.map(()=>({}));S.jam=S.wins.map(()=>false);S.all=[];S.res=null;S.say=pick(SAY.idle);S.mood='calm';
  if(shared()){S.codes=[rnd()];S.draft=blank();S.ph='turn'}else{S.codes=[null,null];S.ph='code'}
  save();go()}

 // Codes legen. Die Person, die gleich anfängt, legt als Zweite und behält das Handy
 function lay(){
  const p=S.codes[1-S.starter]?S.starter:1-S.starter;
  if(S.codes[p]){S.ph='turn';S.draft=blank(S.turn);save();return go()}
  ctx.pass(P[p].name,()=>{
   let d=Array(S.o.len).fill(null);at=null;
   const draw=()=>show(`<div class="fill lay">${vault(p,'peek')}<h2 class="center">Dein geheimer Code</h2><p class="center">${N(1-p)} muss ihn gleich knacken. ${S.o.dup?'Doppelte Symbole sind erlaubt.':'Jedes Symbol höchstens einmal.'}</p></div>
<div class="dock">${slots(d)}${pal(d)}<div class="tools"><button data-a="rnd">Zufall</button><button data-a="clr">Leeren</button></div><button class="btn" data-a="ok" ${d.includes(null)?'disabled':''}>Tür zu und verriegeln</button></div>`,
    {slot(i){d[i]=null;at=i;draw()},sym(k){if(put(d,k))draw()},rnd(){d=rnd();at=null;draw()},clr(){d=d.map(()=>null);at=null;draw()},
     ok(){S.codes[p]=d;at=null;sound.good();save();lay()}});draw()},
   `Leg deinen Tresorcode fest. ${P[1-p].name} schaut weg.`)}

 const row=(t,neu,who)=>`<div class="try${neu?' new':''}">${who??''}${t.g.map(k=>sym(k)).join('')}${t.jam?`<b class="hs" aria-label="Gestört, zusammen ${t.a+t.b}">? ${t.a+t.b}</b>`:`<b class="h1" aria-label="${t.a} richtig platziert">${t.a}</b><b class="h2" aria-label="${t.b} am falschen Platz">${t.b}</b>`}</div>`;
 function board(neu){
  if(shared()){const l=S.all.map(([p,i],n)=>[p,S.tries[p][i],n]).reverse();
   return`<div class="cols one"><div class="col"><header>${coop()?`<span>${S.o.bo>1?`Tresor ${S.round} von ${S.o.bo}`:'Eure Versuche'}</span><b>${S.auf} offen</b>`:[0,1].map(i=>`<span>${N(i)}${S.o.bo>1?` <b>${S.wins[i]}</b>`:''}</span>`).join('')}</header>${l.length?l.map(([p,t],n)=>row(t,neu&&!n,`<em>${N(p)}</em>`)).join(''):`<p>Alle Versuche stehen hier${coop()?'':', für euch beide'}.</p>`}</div></div>`}
  return`<div class="cols">${[0,1].map(p=>`<div class="col${S.turn===p?' on':''}"><header><span>${N(p)}</span>${S.o.bo>1?`<b aria-label="${S.wins[p]} Runden gewonnen">${S.wins[p]}</b>`:''}</header>${S.tries[p].length?S.tries[p].map((t,i)=>row(t,neu&&p===S.turn&&i===S.tries[p].length-1)).reverse().join(''):'<p>Noch kein Versuch</p>'}</div>`).join('')}</div>`}
 const left=p=>coop()?lim()-S.all.length:shared()?lim()*2-S.all.length:lim()-S.tries[p].length;
 const last=p=>!shared()&&solved(1-p);

 function turn(){
  const p=S.turn;arm='';at=null;S.draft??=blank(p);
  const n=left(p);
  show(`<div class="stage">${vault(target(p),S.mood==='open'?'calm':S.mood)}<div><h2>${N(p)} ist dran</h2><p class="bub">${esc(S.say)}</p></div></div>
${board()}<div class="dock"></div>`,{
   slot(i){if(arm==='x'){if(known(p)[i]!=null)return;return xray(i)}S.draft[i]=null;at=i;dock()},
   sym(k){if(put(S.draft,k)){save();dock()}},
   x(){arm=arm==='x'?'':'x';dock()},
   j(){if(coop())return;if(arm!=='j'){arm='j';return dock()}arm='';S.tools[p].j=0;S.jam[1-p]=true;save();beep(120,300,'sawtooth',.12);buzz(80);dock()},
   ok:guess});
  const dock=()=>{const d=S.draft,T=S.tools[p],noJam=last(p)||left(1-p)<=0;
   el.querySelector('.dock').innerHTML=`${coop()?S.tools[0].x?`<div class="tools" style="grid-template-columns:1fr"><button data-a="x" class="${arm==='x'?'arm':''}">${XI}Einmal röntgen</button></div>`:'':shared()?'':`<div class="tools"><button data-a="x" class="${arm==='x'?'arm':T.x?'':'off'}" ${T.x?'':'disabled'}>${XI}Röntgen</button><button data-a="j" class="${arm==='j'?'arm':T.j?'':'off'}" ${T.j&&!noJam?'':'disabled'}>${JI}${arm==='j'?'Einschalten?':'Störsender'}</button></div>`}
<p class="hint ${arm||S.jam[p]||last(p)?'warn':''}" role="status">${arm==='x'?'Welche Stelle willst du sehen? Tipp ein Feld an.':arm==='j'?`Nächster Hinweis für ${N(1-p)}: nur die Summe.`:last(p)?'Letzte Chance: Knack ihn jetzt für den Gleichstand!':S.jam[p]?'Störsender aktiv! Du bekommst gleich nur die Summe.':S.jam[1-p]?`Störsender läuft. ${N(1-p)} wird sich freuen.`:n===1?'Letzter Versuch in dieser Runde!':`Noch ${n} Versuche${shared()?coop()?'':' zusammen':''}`}</p>
${slots(d,known(p),arm==='x')}${pal(d)}<button class="btn" data-a="ok" ${d.includes(null)?'disabled':''}>Am Rad drehen</button>`};
  const xray=i=>{const k=codeFor(p)[i];arm='';at=null;if(coop()){S.tools.forEach(t=>t.x=0);S.rev.forEach(r=>r[i]=k)}else{S.tools[p].x=0;S.rev[p][i]=k}if(!S.o.dup)S.draft=S.draft.map(v=>v===k?null:v);S.draft[i]=k;save();sound.good();dock()};
  dock()}

 function guess(){
  const p=S.turn,g=S.draft;if(!g||g.includes(null))return;
  const{a,b}=hints(codeFor(p),g),ok=a===S.o.len,jam=!ok&&S.jam[p];
  S.tries[p].push({g,a,b,ok,jam});if(shared())S.all.push([p,S.tries[p].length-1]);S.jam[p]=false;S.draft=null;
  // Bei Störung darf auch das Gesicht nichts verraten
  S.mood=ok?'open':jam?'jam':a+b===0?'smug':a>=S.o.len-1?'panic':a+b>=S.o.len-1?'nervous':'calm';
  S.say=pick(SAY[S.mood]);S.ph='hint';save();
  if(ok){sound.good();buzz([60,40,120])}else if(jam)beep(140,350,'sawtooth',.12);else if(S.mood==='smug')sound.bad();else{sound.tick();setTimeout(()=>sound.tick(),130)}
  hint(true)}

 // Wer hat die Runde? null = läuft noch, 0/1 = Person, 2 = Gleichstand
 function verdict(){
  if(coop())return S.all.some(([p,i])=>S.tries[p][i].ok)?0:S.all.length>=lim()?2:null;
  if(shared())return solved(0)?0:solved(1)?1:S.all.length>=lim()*2?2:null;
  if(S.tries[0].length!==S.tries[1].length)return null;
  const a=solved(0),b=solved(1);if(a||b)return a&&b?2:a?0:1;
  return S.tries[0].length>=lim()?2:null}

 function hint(neu){
  const p=S.turn,t=S.tries[p].at(-1),v=verdict(),q=coop()?(p+1)%M():1-p;locked=neu?performance.now()+450:0;
  show(`<div class="stage">${vault(target(p),S.mood,neu?(S.mood==='panic'?'hit panicky':'hit'):'')}<div><h2>${t.ok?'Geknackt!':S.mood==='smug'?'Nix da!':S.mood==='panic'?'Fast!':t.jam?'Gestört!':'Klack, klack'}</h2><p class="bub">${esc(S.say)}</p></div></div>
${board(neu)}<div class="dock"><div class="slots" style="--n:${S.o.len}">${t.g.map(k=>sym(k)).join('')}</div><div class="res" role="status">${t.ok?`<p>${N(p)} hat den Tresor offen. ${v==null?`${N(q)} hat noch genau einen Versuch.`:''}</p>`:t.jam?`<p><b class="hs">${t.a+t.b}</b>${t.a+t.b===1?'Symbol stimmt':'Symbole stimmen'}. Mehr verrät der Störsender nicht.</p>`:`<p><b class="h1">${t.a}</b>richtig platziert</p><p><b class="h2">${t.b}</b>richtig, aber falscher Platz</p>`}</div>
<button class="btn" data-a="next">${v==null?`Weiter, ${N(q)} ist dran`:'Zur Auflösung'}</button></div>`,{next(){
   if(performance.now()<locked)return;
   const v=verdict();if(v==null){S.turn=q;S.ph='turn';S.draft=blank(q);const l=S.tries[q].at(-1);if(!shared()&&!l||S.mood==='open'){S.mood='calm'}else if(!shared())S.mood='calm';S.say=pick(SAY.idle);save();return go()}
   S.res=v;if(coop()){if(v===0)S.auf++;S.vers+=S.all.length}else if(v<2)S.wins[v]++;S.ph='end';save();if(v<2)sound.good();else beep(330,300,'triangle');go()}})}

 const over=()=>coop()?S.round>=S.o.bo:S.round>=S.o.bo||Math.abs(S.wins[0]-S.wins[1])>S.o.bo-S.round;
 function end(){
  if(coop())return endZusammen();
  const v=S.res,fin=over(),w=S.wins[0]===S.wins[1]?2:S.wins[0]>S.wins[1]?0:1,both=v===2&&solved(0);locked=performance.now()+350;if(fin)ctx.ergebnis([...S.wins]);
  const n=v<2?S.tries[v].length:0;
  const head=fin&&S.o.bo>1?(w===2?'Unentschieden!':`${N(w)} gewinnt!`):v===2?'Gleichstand!':`${N(v)} knackt ihn!`;
  const sub=v===2?(both?`Beide Tresore stehen nach ${S.tries[0].length} ${S.tries[0].length===1?'Versuch':'Versuchen'} offen.`:shared()?'Der Tresor hat euch beide überlebt.':'Beide Tresore haben dichtgehalten.'):`${S.o.bo>1&&fin?`Letzte Runde: ${N(v)} mit `:'Offen nach '}${n} ${n===1?'Versuch':'Versuchen'}. ${pick(['Das Gold ist weg.','Respekt vor diesen Fingern.','Da quietscht nicht mal die Tür.','Der Schlosser ist beeindruckt.'])}`;
  const V=shared()?`<div class="duo one">${vault(2,v<2?'open':'smug')}</div>`:`<div class="duo">${[0,1].map(i=>vault(i,solved(1-i)?'open':'smug')).join('')}</div>`;
  show(`<div class="fill">${V}<h2 class="center">${head}</h2><p class="center">${sub}</p>
${S.o.bo>1?`<div class="score"><span>${N(0)}</span>${S.wins[0]} : ${S.wins[1]}<span>${N(1)}</span></div>${fin?'':`<p class="center hint">Runde ${S.round} von ${S.o.bo}</p>`}`:''}
<div class="codes">${shared()?`<div><p>Der Code</p><span>${S.codes[0].map(k=>sym(k)).join('')}</span></div>`:[0,1].map(i=>`<div><p>Code von ${N(i)}</p><span>${S.codes[i].map(k=>sym(k)).join('')}</span></div>`).join('')}</div></div>
<div class="dock">${fin?`<button class="btn" data-a="re">Revanche</button><button class="btn2" data-a="bye">Anderes Spiel</button>`:`<button class="btn" data-a="nx">Runde ${S.round+1}</button>`}</div>`,
  {nx(){if(performance.now()>locked)round()},re(){if(performance.now()>locked)match(S.o,1-S.first)},bye:()=>ctx.exit()})}

 // Zusammen gegen den Tresor: Medaille nach offenen Tresoren, Rekord nach offenen Tresoren und Versuchen
 function endZusammen(){
  const auf=S.res===0,fin=over();locked=performance.now()+350;if(fin){ctx.ergebnis(null);
   if(!S.rek){const k=[S.o.len,+S.o.dup,S.o.bo,'z'].join('-'),r=store.get('code.rekord',{}),alt=r[k]??null,neu=S.auf>0&&(!alt||S.auf>alt[0]||S.auf===alt[0]&&S.vers<alt[1]);S.rek={alt,neu};if(neu){r[k]=[S.auf,S.vers];store.set('code.rekord',r)}save()}}
  const q=S.auf/S.o.bo,t=(a,v)=>`${a} ${a===1?'Tresor':'Tresore'} mit ${v} Versuchen`,n=S.all.length;
  show(`<div class="fill"><div class="duo one">${vault(2,auf?'open':'smug')}</div><h1 class="center">${fin&&S.o.bo>1?q===1?'Meisterdiebe!':q>=.5?'Gute Beute!':S.auf?'Etwas Kleingeld':'Leere Taschen':auf?'Geknackt!':'Er hält dicht!'}</h1><p class="center">${auf?`Offen nach ${n} ${n===1?'Versuch':'Versuchen'}, ${N(S.turn)} hat ihn aufgemacht.`:'Die Versuche sind alle. Diesmal gewinnt der Tresor.'}</p>${S.o.bo>1?`<p class="center big" style="font-size:26px">${S.auf} von ${fin?S.o.bo:S.round} offen</p>`:''}${fin&&S.rek&&(S.rek.neu||S.rek.alt)?`<p class="center"><b>${S.rek.neu?S.rek.alt?`Neuer Rekord! Vorher ${t(...S.rek.alt)}.`:'Euer erster Rekord.':`Euer Rekord: ${t(...S.rek.alt)}`}</b></p>`:''}
<div class="codes"><div><p>Der Code</p><span>${S.codes[0].map(k=>sym(k)).join('')}</span></div></div></div>
<div class="dock">${fin?'<button class="btn" data-a="re">Nochmal</button><button class="btn2" data-a="bye">Anderes Spiel</button>':`<button class="btn" data-a="nx">Tresor ${S.round+1}</button>`}</div>`,
  {nx(){if(performance.now()>locked)round()},re(){if(performance.now()>locked)match(S.o,(S.first+1)%M())},bye:()=>ctx.exit()})}

 const go=()=>({code:lay,turn,hint:()=>hint(false),end})[S.ph]();
 if(S?.ph)go();else setup()}

Rabatz.register({id:'code',title:'Codeknacker',tag:'Zu zweit gegeneinander, zu mehreren gegen den Tresor.',words:'zusammen team mastermind knobeln logik tresor duell zu zweit kombination rätsel',min:2,max:8,color:'#2a2350',ink:'#ffffff',accent:'#4df0a0',on:'#0c1a14',art:ART,
rules:['Ab drei Leuten spielt ihr zusammen: Der Tresor hat einen geheimen Code aus Symbolen, ihr ratet reihum und beratet euch. Einmal pro Partie dürft ihr eine Stelle röntgen.','Zu zweit legt jeder heimlich einen Code aus Symbolen fest. Danach liegt das Handy offen zwischen euch.','Ihr ratet abwechselnd. Grün zählt Symbole am richtigen Platz, der gelbe Kreis richtige Symbole am falschen Platz.','Beide bekommen gleich viele Versuche. Knackt ihr im selben Durchgang, steht es unentschieden.','Einmal pro Partie: Röntgen zeigt dir eine Stelle, der Störsender verdirbt den nächsten Hinweis der Gegenseite.','Eilig? Bei „Gleicher Tresor“ ratet ihr beide am selben Code, bei „Zusammen“ gemeinsam.'],start});
})();
