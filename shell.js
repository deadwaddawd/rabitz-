// Rabatz: gemeinsame Hülle. Spiele melden sich mit Rabatz.register({...}) an.
window.Rabatz=(()=>{
const COLORS=['#d3142e','#1440b8','#0a7a4b','#7a22b5','#b34700','#00708a','#b0126e','#4a4f12','#5b3a1e','#33415c','#8c0f3f','#1f6f1f','#5a35d6','#9a5b00','#0d5c63','#444'];
// Website: Diese Spiele brauchen die KI und öffnen sich in Claude
const CLAUDE='https://claude.ai/artifact/7TSsWe2qyHJRUNEJKZviXK',KI={teuerstes:1,ueberleb:1},KI_PLUS={fotojagd:1,team:1},standalone=()=>navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches;
const games={},ORDER=['rueckwaerts','teuerstes','ueberleb','imposter','duell','fotojagd','stirnraten','finger','luegt','koepfe','ranking','schaetzen','werwolf','kritzeln','wetten','zehn','team','eher','code','tabu','bombe','wer-eher','wahrheit','bingo'],
TAGS={rueckwaerts:'raten',duell:'zocken',code:'zocken',finger:'zocken',kritzeln:'raten',stirnraten:'raten',tabu:'raten',schaetzen:'raten',teuerstes:'raten',wetten:'raten',imposter:'bluff',luegt:'bluff',werwolf:'bluff',koepfe:'fragen','wer-eher':'fragen',wahrheit:'fragen',eher:'fragen',zehn:'fragen',ranking:'fragen',ueberleb:'zocken',fotojagd:'zocken',team:'zocken',bombe:'zocken',bingo:'zocken'},CATS=[['','Alles'],['bluff','Bluffen'],['raten','Raten'],['fragen','Fragen'],['zocken','Zocken']];
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('rabatz.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('rabatz.'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem('rabatz.'+k)}catch{}}};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// Zieht ein Element, ohne Wiederholung bis der Stapel leer ist (auch über Spiele hinweg gemerkt)
const draw=(key,list)=>{let u=new Set(store.get('deck.'+key,[]));let l=list.map((x,i)=>i).filter(i=>!u.has(i));if(!l.length){u=new Set();l=list.map((x,i)=>i)}
 const i=l[Math.floor(Math.random()*l.length)];u.add(i);store.set('deck.'+key,[...u]);return list[i]};
let ac;const audio=()=>{try{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}return ac};
addEventListener('pointerdown',audio,{passive:true});
let mute=store.get('mute',false);
const beep=(f=660,ms=120,type='square',vol=.15)=>{const a=audio();if(!a||mute)return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+ms/1000);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+ms/1000)};
const sound={tick:()=>beep(900,50,'square',.06),good:()=>{beep(660,110);setTimeout(()=>beep(990,180),110)},bad:()=>beep(180,350,'sawtooth'),boom:()=>{const a=audio();if(!a||mute)return;const n=a.sampleRate*1.2,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2;const s=a.createBufferSource(),f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=700;s.buffer=b;s.connect(f).connect(a.destination);s.start()}};
Object.assign(sound,{tap:()=>beep(420,35,'triangle',.07),pop:()=>{beep(520,60,'triangle',.14);setTimeout(()=>beep(780,70,'triangle',.12),45)},
 drum:(ms=1200)=>{const n=Math.floor(ms/60);for(let i=0;i<n;i++)setTimeout(()=>beep(95+Math.random()*20,45,'triangle',.08+.16*i/n),i*60)},
 win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,i>4?380:140,'square',.11),i*115))});
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// Effekte: confetti(), count(el,ziel,format), shake(el), stamp(el), pop(el)
const fx={confetti(n=90){if(calm())return;const c=document.createElement('canvas');c.className='fx';document.body.append(c);const W=c.width=innerWidth,H=c.height=innerHeight,g=c.getContext('2d'),C=['#ffe14d','#ff3b30','#1440b8','#c6f135','#fff','#ff4f79'],t0=performance.now();
  const P=Array.from({length:n},(_,i)=>({x:i%2?W:0,y:H*.75,vx:(i%2?-1:1)*(2+Math.random()*7),vy:-8-Math.random()*11,r:Math.random()*6,s:5+Math.random()*7,c:C[i%6]}));
  (function f(t){if(t-t0>2800)return c.remove();g.clearRect(0,0,W,H);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.34;p.vx*=.985;p.r+=.15;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);g.restore()}requestAnimationFrame(f)})(t0)},
 count(el,to,fmt=x=>Math.round(x).toLocaleString('de-DE'),ms=1100){if(calm())return el.textContent=fmt(to);const t0=performance.now();(function f(t){if(!el.isConnected)return;const k=Math.min(1,Math.max(0,(t-t0)/ms));el.textContent=fmt(k<1?to*(1-(1-k)**4):to);if(k<1)requestAnimationFrame(f)})(t0)},
 shake(el){if(!calm())el?.animate([0,-9,8,-6,4,0].map(x=>({transform:`translateX(${x}px)`})),380)},
 stamp(el){if(!calm())el?.animate([{transform:'scale(2.6) rotate(-14deg)',opacity:0},{transform:'scale(.92) rotate(3deg)',opacity:1,offset:.7},{transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.3,1)'})},
 pop(el){if(!calm())el?.animate([{transform:'scale(.82)'},{transform:'scale(1.06)',offset:.6},{transform:'none'}],{duration:300,easing:'ease-out'})}};
addEventListener('click',e=>{if(e.target.closest?.('button'))sound.tap()});
const buzz=p=>{try{navigator.vibrate?.(p)}catch{}};
// Spracheingabe: füllt ein Eingabefeld. btn = Mikrofon-Knopf, hint = Element für Hinweise
let rec=null,noMic=!(window.SpeechRecognition||window.webkitSpeechRecognition);
// In der Claude-App ist Spracheingabe für Seiten gesperrt: Mikrofon-Knöpfe ausblenden, das Tastatur-Mikrofon bleibt
const hideMics=()=>document.documentElement.classList.add('nomic');if(noMic)hideMics();
(async()=>{try{const p=await window.claude?.use?.('permissions');if(await p?.state?.('speech')==='unavailable'){noMic=true;hideMics()}}catch{}})();
const mic=(btn,input,hint)=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 const fall=()=>{noMic=true;hideMics();if(hint.isConnected){hint.textContent='Tippe auf das kleine Mikrofon unten auf deiner Handy-Tastatur und sprich.';input.focus()}};
 if(rec){rec.stop();return}if(noMic||!SR)return fall();document.activeElement?.blur?.();
 const q=rec=new SR();q.lang='de-DE';q.interimResults=true;btn.classList.add('rec');hint.textContent='Sprich jetzt …';
 q.onresult=e=>{if(!input.isConnected)return;q.ok=1;input.value=[...e.results].map(x=>x[0].transcript).join('').replace(/[.\s]+$/,'').slice(0,input.maxLength>0?input.maxLength:80);input.dispatchEvent(new Event('input',{bubbles:true}))};
 q.onerror=e=>{if(q.ok)return;q.bad=1;if(!input.isConnected)return;if(/not-allowed|service|audio-capture|language/.test(e.error))fall();else if(e.error!=='aborted')hint.textContent='Nichts verstanden. Tippe nochmal auf das Mikrofon.'};
 q.onend=()=>{if(rec===q)rec=null;btn.classList.remove('rec');if(!q.bad&&hint.isConnected)hint.textContent='';if(q.ok&&input.isConnected){input.blur();const f=input.closest('.add');if(f&&input.value.trim()){f.dataset.voice=1;f.requestSubmit();delete f.dataset.voice}}};
 try{q.start()}catch{rec=null;btn.classList.remove('rec');fall()}};
const micStop=()=>{rec?.abort();rec=null};
const MIC='<svg class="mic" viewBox="0 0 24 24" width="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5"/><path d="M5 11.5a7 7 0 0 0 14 0M12 18.500v3"/></svg>';

let players=store.get('players',[]),sel=[],cur=null,live=null;
const app=()=>$('#app'),top=()=>$('#top');
const theme=g=>{const s=document.documentElement.style;for(const k of['--bg','--ink','--accent','--on'])s.removeProperty(k);if(g){s.setProperty('--bg',g.color);s.setProperty('--ink',g.ink);s.setProperty('--accent',g.accent);s.setProperty('--on',g.on||'#1c0a12')}};
function clear(){micStop();if(live){live.dead=true;live.timers.forEach(t=>t.stop());live.offs.forEach(f=>{try{f()}catch{}});live=null}
 const o=app(),n=document.createElement('main');n.id='app';o.replaceWith(n);scrollTo(0,0);let head='',ended=false;
 new MutationObserver(()=>{const h=n.querySelector('h1,h2'),t=h?.textContent||'';if(h&&t!==head){head=t;fx.pop(h)}
  const e=!!live&&cur!=='duell'&&[...n.querySelectorAll('.btn')].some(b=>/^(Nochmal|Revanche)/.test(b.textContent.trim()));if(e&&!ended){fx.confetti();sound.win()}ended=e}).observe(n,{childList:true,subtree:true});return n}
const plHTML=()=>`<div class="players">${players.map((p,i)=>`<span class="pl" style="--c:${COLORS[i%COLORS.length]}"><span>${esc(p)}</span><button data-rm="${i}" aria-label="${esc(p)} entfernen">×</button></span>`).join('')}</div>
<form class="add"><input id="newpl" maxlength="16" autocomplete="off" enterkeyhint="done" placeholder="${players.length?'Noch jemand?':'Wer spielt mit?'}" aria-label="Name"><button type="button" data-mic aria-label="Name einsprechen">${MIC}</button><button>Dazu</button></form><p class="hint" id="plh" role="status"></p>`;
function wirePlayers(root,redraw){
 root.addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(b){players.splice(+b.dataset.rm,1);store.set('players',players);redraw()}
  const m=e.target.closest('.add [data-mic]');if(m)mic(m,$('#newpl'),$('#plh'))});
 root.addEventListener('submit',e=>{if(!e.target.matches('.add'))return;e.preventDefault();const v=$('#newpl').value.trim(),h=$('#plh');if(!v)return;
  if(players.length>=16)return h.textContent='Mehr als 16 passen nicht rein.';if(players.some(p=>p.toLowerCase()===v.toLowerCase()))return h.textContent='Diesen Namen gibt es schon.';
  micStop();players.push(v);store.set('players',players);const voice=e.target.dataset.voice;redraw();if(!voice)$('#newpl').focus()})}
const range=g=>g.min===g.max?`Genau ${g.min} Spieler`:g.max>=16?(g.min>1?`Ab ${g.min} Spielern`:'Beliebig viele'):`${g.min} bis ${g.max} Spieler`;
function home(){cur=null;theme();store.del('session');if(location.hash)try{history.replaceState(null,'',location.pathname+location.search)}catch{}top().innerHTML='';
 const el=clear();el.className='home';let q='',cat='',all=false;
 const fits=g=>players.length<2||all||(g.min<=players.length&&g.max>=players.length);
 const list=()=>ORDER.map(id=>games[id]).filter(g=>g&&(q?(g.title+' '+g.tag+' '+(TAGS[g.id]||'')+' '+(g.words||'')).toLowerCase().includes(q):fits(g)&&(!cat||TAGS[g.id]===cat)));
 const tiles=()=>{const l=list(),n=players.length,f=$('.found',el);
  f.innerHTML=`<p class="hint">${q?`${l.length} gefunden`:n<2?'Tragt eure Namen ein, dann seht ihr nur Spiele, die passen.':all?'Alle Spiele, auch für andere Gruppengrößen.':`${l.length} Spiele passen zu ${n} Leuten.`}${n>1&&!q?` <button class="link" data-all>${all?'Nur passende':'Alle zeigen'}</button>`:''}</p>
<div class="tiles">${l.map(g=>`<button class="tile" data-game="${g.id}" style="--pc:${g.color};--pi:${g.ink}">${g.art}<span class="big">${esc(g.title)}</span><b>${esc(g.tag)}</b><small>${range(g)}${KI[g.id]?'<br>Öffnet in Claude':''}</small></button>`).join('')||'<p class="panel">Nichts gefunden. Versuch es mit „raten“ oder „bluff“.</p>'}</div>`};
 const d=()=>{el.innerHTML=`<header>${HERO}</header>${plHTML()}${standalone()||!/iPhone|iPad/.test(navigator.userAgent)?'':'<details class="panel"><summary>Ohne Leisten spielen</summary><p>Tippe in Safari auf „Teilen“ und dann auf „Zum Home-Bildschirm“. Über das neue Symbol startet Rabatz im Vollbild.</p></details>'}<div class="find"><input id="q" type="search" autocomplete="off" placeholder="Spiel suchen" aria-label="Spiel suchen" value="${esc(q)}"><button data-luck>Überrasch uns</button></div>
<div class="cats">${CATS.map(([k,t])=>`<button class="chip" data-cat="${k}" aria-pressed="${cat===k}">${t}</button>`).join('')}</div><div class="found"></div>${document.fullscreenEnabled?'<button class="link" data-full>Vollbild an oder aus</button>':''}<button class="link" data-mute>${mute?'Ton einschalten':'Ton ausschalten'}</button>`;tiles()};
 d();wirePlayers(el,d);
 el.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value.trim().toLowerCase();tiles()}});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset;
  if('cat'in t){cat=t.cat;q='';d()}else if('all'in t){all=!all;tiles()}else if('mute'in t){mute=!mute;store.set('mute',mute);b.textContent=mute?'Ton einschalten':'Ton ausschalten'}
  else if('full'in t)full();else if('luck'in t){const l=list();if(!l.length)return;const tl=[...el.querySelectorAll('.tile')];sound.drum(700);let i=0;const w=Math.floor(Math.random()*l.length);const h=setInterval(()=>{if(!el.isConnected)return clearInterval(h);fx.pop(tl[Math.floor(Math.random()*tl.length)]);if(++i>7){clearInterval(h);sound.pop();intro(l[w].id)}},90)}
  else if(t.game){sound.pop();intro(t.game)}})}
function intro(id){const g=games[id];cur=id;theme(g);store.del('session');sel=players.slice(0,g.max);
 if(KI[id]){top().innerHTML='<button data-top>Alle Spiele</button>';$('[data-top]').onclick=home;const el=clear();el.className='intro';
  el.innerHTML=`${g.art}<h1 class="center">${esc(g.title)}</h1><p class="center">${esc(g.tag)}</p><details class="panel" open><summary>So geht’s</summary><ol>${g.rules.map(r=>`<li>${esc(r)}</li>`).join('')}</ol></details><p class="center">Hier spielt die KI mit. Das Spiel öffnet sich deshalb in Claude, eure Namen tragt ihr dort nochmal ein.</p><a class="btn" href="${CLAUDE}#${id}">In Claude spielen</a>`;return}
 top().innerHTML='<button data-top>Alle Spiele</button>';$('[data-top]').onclick=home;
 const el=clear(),known=store.get('known',[]).includes(id);el.className='intro';
 const d=()=>{sel=sel.filter(p=>players.includes(p));if(players.length<=g.max)sel=[...players];const n=sel.length,ok=n>=g.min;
  el.innerHTML=`${g.art}<h1 class="center">${esc(g.title)}</h1><p class="center">${esc(g.tag)}</p><details class="panel" ${known?'':'open'}><summary>So geht’s</summary><ol>${g.rules.map(r=>`<li>${esc(r)}</li>`).join('')}</ol></details>
<h3>Wer spielt?</h3>${players.length>g.max?`<p>Wählt ${g.max} aus.</p><div class="chips">${players.map((p,i)=>`<button class="chip" data-sel="${i}" aria-pressed="${sel.includes(p)}">${esc(p)}</button>`).join('')}</div>`:''}${plHTML()}
<button class="btn" data-go ${ok?'':'disabled'}>${ok?'Los geht’s':`Noch ${g.min-n} ${g.min-n===1?'Name':'Namen'} eintragen`}</button>${KI_PLUS[id]?`<a class="link" href="${CLAUDE}#${id}">Lieber mit KI? In Claude spielen</a>`:''}`};
 d();wirePlayers(el,()=>{d()});
 el.addEventListener('click',e=>{const s=e.target.closest('[data-sel]');if(s){const p=players[+s.dataset.sel];if(sel.includes(p))sel=sel.filter(x=>x!==p);else{sel.push(p);if(sel.length>g.max)sel.shift()}d()}
  if(e.target.closest('[data-go]')&&sel.length>=g.min)play(id,players.filter(p=>sel.includes(p)))})}
function play(id,names,saved){const g=games[id];cur=id;theme(g);{const k=store.get('known',[]);if(!k.includes(id))store.set('known',[...k,id])}
 top().innerHTML=`<b>${esc(g.title)}</b><button data-top>Beenden</button>`;let armed=0;
 $('[data-top]').onclick=e=>{const b=e.currentTarget;if(armed)return intro(id);armed=1;b.textContent='Wirklich? Nochmal tippen';setTimeout(()=>{armed=0;if(b.isConnected)b.textContent='Beenden'},2500)};
 const el=clear();el.className='g-'+id;
 const me=live={dead:false,timers:[],offs:[]};
 const session=s=>store.set('session',{id,names,s,t:Date.now()});session(saved??null);
 const ctx={root:el,players:names.map((name,i)=>({name,color:COLORS[Math.max(0,players.indexOf(name))%COLORS.length],i})),saved:saved??null,
  get dead(){return me.dead},
  save:s=>{if(!me.dead)session(s)},
  exit:()=>{if(!me.dead)intro(id)},
  again:()=>{if(!me.dead)play(id,names)},
  onEnd:f=>me.offs.push(f),
  // Countdown nach echter Uhr. tick(restSekunden) einmal pro Sekunde, end() am Schluss
  timer(sec,tick,end){let left=sec*1000,t0=performance.now(),h,last=-1,on=true;const loop=()=>{if(!on||me.dead)return;const r=left-(performance.now()-t0);const s=Math.max(0,Math.ceil(r/1000));if(s!==last){last=s;tick?.(s)}if(r<=0){on=false;end?.();return}h=setTimeout(loop,100)};
   const T={stop(){on=false;clearTimeout(h)},pause(){if(on){on=false;clearTimeout(h);left-=performance.now()-t0}},resume(){if(!on&&left>0){on=true;t0=performance.now();loop()}},get left(){return Math.max(0,on?left-(performance.now()-t0):left)/1000}};me.timers.push(T);loop();return T},
  // Zwischenbildschirm „Gib das Handy an X“; cb erst nach Tippen
  pass(name,cb,text='Niemand sonst schaut hin.'){el.innerHTML=`<div class="fill center"><p class="big" style="font-size:26px">Gib das Handy an</p><h1>${esc(name)}</h1><p>${esc(text)}</p></div><button class="btn" data-pass>Ich bin ${esc(name)}</button>`;scrollTo(0,0);$('[data-pass]',el).onclick=e=>{e.stopPropagation();cb()}}};
 g.start(ctx)}
const HERO=`<svg viewBox="0 0 400 246" role="img" aria-label="Rabatz">
<path d="M0 246V120l46-26 40 20 52-40 60 26 58-32 50 34 48-22 46 30v136z" fill="#d92a58"/>
<g transform="rotate(-5 200 100)"><rect x="26" y="36" width="348" height="128" rx="20" fill="#1c0a12"/><rect x="20" y="28" width="348" height="128" rx="20" fill="#ffe14d"/><text x="194" y="133" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="112" fill="#1c0a12" textLength="300" lengthAdjust="spacingAndGlyphs">Rabatz</text></g>
<g transform="translate(0 37)"><g stroke="#1c0a12" stroke-width="3"><path d="M48 210v-20q0-24 26-24t26 24v20z" fill="#1440b8"/><circle cx="74" cy="152" r="21" fill="#ffd0a8"/><path d="M120 210v-12q0-20 24-20t24 20v12z" fill="#fff"/><circle cx="144" cy="168" r="18" fill="#a8683c"/><path d="M226 210v-16q0-22 26-22t26 22v16z" fill="#0a7a4b"/><circle cx="252" cy="160" r="20" fill="#f3bd8b"/><path d="M304 210v-20q0-22 25-22t25 22v20z" fill="#7a22b5"/><circle cx="329" cy="154" r="20" fill="#7a4526"/></g>
<g fill="none" stroke="#1c0a12" stroke-width="3" stroke-linecap="round"><path d="M66 150v1M80 150v1M137 166v1M151 166v1M245 157v1M260 157v1M322 151v1M336 151v1"/></g>
<g fill="#1c0a12"><path d="M65 158h18q-2 9-9 9t-9-9zM244 165h17q-2 8-8 8t-9-8zM321 159h17q-2 9-9 9t-8-9z"/><circle cx="144" cy="176" r="4"/></g>
<path d="M54 146q4-20 22-19 20 1 20 20-14-10-22-9-12 0-20 8z" fill="#1c0a12"/><path d="M126 162q0-16 18-16t18 16l-8-6h-20z" fill="#1c0a12"/><path d="M233 154l19-32 17 30q-18-8-36 2z" fill="#ff4f79" stroke="#1c0a12" stroke-width="3"/><circle cx="252" cy="121" r="6" fill="#ffe14d"/><path d="M309 150q2-20 20-20t20 20q6 14 2 22l-6-22q-16-8-30 0l-6 22q-4-8 0-22z" fill="#1c0a12"/>
</g><g fill="#ffe14d"><path d="M16 24l12 6-8 10zM384 60l-14 2 8 12zM196 8l10 8-12 6z"/></g><g fill="#fff"><circle cx="62" cy="14" r="6"/><circle cx="352" cy="18" r="7"/><circle cx="14" cy="96" r="5"/></g></svg>`;
// Direktlink: …#imposter öffnet das Spiel sofort
const fromHash=()=>{const id=location.hash.slice(1);return games[id]?id:''};
addEventListener('hashchange',()=>{const id=fromHash();if(id&&id!==cur)intro(id)});
const full=()=>{const d=document;if(d.fullscreenElement)d.exitFullscreen?.();else d.documentElement.requestFullscreen?.({navigationUI:'hide'}).catch(()=>{})};
function boot(){const s=store.get('session',null);if(s&&games[s.id]&&s.s&&Date.now()-s.t<3*36e5&&Array.isArray(s.names)){try{if(!fromHash()||fromHash()===s.id)return play(s.id,s.names,s.s)}catch(e){console.error(e)}}const id=fromHash();id?intro(id):home()}
return{register:g=>{games[g.id]=g},boot,esc,shuffle,draw,sound,fx,buzz,beep,mic,micStop,MIC,store}})();
