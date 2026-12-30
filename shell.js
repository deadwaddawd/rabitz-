// Zack (intern: Rabatz): gemeinsame Hülle. Spiele melden sich mit Rabatz.register({...}) an.
window.Rabatz=(()=>{
const COLORS=['#d3142e','#1440b8','#0a7a4b','#7a22b5','#b34700','#00708a','#b0126e','#4a4f12','#5b3a1e','#33415c','#8c0f3f','#1f6f1f','#5a35d6','#9a5b00','#0d5c63','#444'];
// In der Fassung für die Website setzt bauen.py hier die Adresse ein: Diese Spiele brauchen die KI und öffnen sich in Claude
const CLAUDE='https://claude.ai/artifact/7TSsWe2qyHJRUNEJKZviXK',KI={teuerstes:1,ueberleb:1},KI_PLUS={fotojagd:1,team:1},WEB='https://deadwaddawd.github.io/rabitz-/';
const standalone=()=>navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches;
const games={},ORDER=['rueckwaerts','teuerstes','ueberleb','imposter','blind','duell','nah','fotojagd','stirnraten','finger','krach','luegt','einer','koepfe','ranking','schaetzen','werwolf','kritzeln','wetten','zehn','team','eher','code','tabu','bombe','wer-eher','wahrheit','bingo'],
TAGS={rueckwaerts:'raten',blind:'zocken',nah:'raten',krach:'raten',einer:'fragen',duell:'zocken',code:'zocken',finger:'zocken',kritzeln:'raten',stirnraten:'raten',tabu:'raten',schaetzen:'raten',teuerstes:'raten',wetten:'raten',imposter:'bluff',luegt:'bluff',werwolf:'bluff',koepfe:'fragen','wer-eher':'fragen',wahrheit:'fragen',eher:'fragen',zehn:'fragen',ranking:'fragen',ueberleb:'zocken',fotojagd:'zocken',team:'zocken',bombe:'zocken',bingo:'zocken'},CATS=[['','Alles'],['bluff','Bluffen'],['raten','Raten'],['fragen','Fragen'],['zocken','Zocken']];
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('rabatz.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('rabatz.'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem('rabatz.'+k)}catch{}}};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// Zieht ein Element ohne Wiederholung: Jedes kommt auf diesem Gerät erst wieder, wenn alle anderen der Liste dran waren.
// Gemerkt wird eine Prüfsumme des Inhalts, damit neue Fragen nach einem Update nichts durcheinanderbringen. id: woran ein Element erkannt wird
const summe=x=>{const s=typeof x==='string'?x:JSON.stringify(x);let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
const deck=(key,list,id)=>new Set(store.get('deck.'+key,[]).map(e=>typeof e==='number'?(list[e]===undefined?'':summe(id(list[e]))):e).filter(Boolean)); // Zahlen stammen aus alten Versionen
const selbst=x=>x;
const draw=(key,list,id=selbst)=>{const u=deck(key,list,id),k=list.map(x=>summe(id(x)));let l=k.map((_,i)=>i).filter(i=>!u.has(k[i]));
 if(!l.length){const z=[...u].filter(h=>k.includes(h)).pop();k.forEach(h=>u.delete(h));l=k.map((_,i)=>i).filter(i=>k.length<2||k[i]!==z)}
 const i=l[Math.floor(Math.random()*l.length)];u.delete(k[i]);u.add(k[i]);store.set('deck.'+key,[...u]);return list[i]};
const umstellen=(key,list,id=selbst)=>{const a=store.get('deck.'+key,null);if(a?.some(e=>typeof e==='number'))store.set('deck.'+key,[...deck(key,list,id)])};
// Wie viele sind noch neu? topf([[key,list,id],…]) wählt einen Stapel, die mit vielen neuen Karten öfter, leere erst ganz am Ende
const offen=(key,list,id=selbst)=>{const u=deck(key,list,id);return list.filter(x=>!u.has(summe(id(x)))).length};
const topf=l=>{let g=l.map(x=>offen(...x));if(!g.some(Boolean))g=l.map(x=>x[1].length);let r=Math.random()*g.reduce((a,b)=>a+b,0);for(let i=0;i<g.length;i++)if((r-=g[i])<0)return i;return g.findLastIndex?.(Boolean)??0};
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

const VERSION='2.4',BAU='31.12.2026, 00:56 (27f697)';
let players=store.get('players',[]),sel=[],cur=null,live=null,dazu=false;
const cat={w:'',all:false,y:0,neu:true}; // Startseite merkt sich Filter und Stelle
// Wer aussetzt, bleibt für den Abend draußen, bis der Name wieder angetippt wird
const pauseLesen=()=>{const p=store.get('pause',null);return new Set(p&&Date.now()-p.t<12*36e5?p.l:[])};let pause=pauseLesen();
const pauseUm=n=>{pause.has(n)?pause.delete(n):pause.add(n);store.set('pause',{t:Date.now(),l:[...pause].filter(x=>players.includes(x))})},aktiv=()=>players.filter(p=>!pause.has(p));
const app=()=>$('#app'),top=()=>$('#top');
const theme=g=>{const s=document.documentElement.style;for(const k of['--bg','--ink','--accent','--on'])s.removeProperty(k);if(g){s.setProperty('--bg',g.color);s.setProperty('--ink',g.ink);s.setProperty('--accent',g.accent);s.setProperty('--on',g.on||'#1c0a12')}};
// Passt ein Bild auf den Schirm, wird das Scrollen abgeschaltet. Ist es nur knapp zu hoch, wird es ein wenig verkleinert.
const passt=()=>{const h=document.documentElement,a=app();if(!a)return;h.classList.remove('fest');a.style.removeProperty('--z');
 const zuviel=()=>Math.max(a.getBoundingClientRect().bottom+scrollY-innerHeight,a.matches('.intro')?a.scrollHeight-a.clientHeight:0);let d=zuviel();
 if(d>2&&!a.matches('.home,.intro,.g-kritzeln-draw')){const o=a.getBoundingClientRect().top+scrollY,z=(innerHeight-o)/(innerHeight-o+d);if(z>=.86){a.style.setProperty('--z',Math.floor(z*100)/100);d=zuviel();if(d>2)a.style.removeProperty('--z')}}
 if(d<=2){if(scrollY)scrollTo(0,0);h.classList.add('fest')}};
addEventListener('resize',()=>passt());addEventListener('toggle',()=>passt(),true);addEventListener('load',()=>passt(),true);document.fonts?.ready.then(()=>passt());
// „So geht’s“ als eigenes Fenster
const soGehts='<button class="btn2 sg" data-regeln>So geht’s</button>';
const fenster=(titel,html)=>{$('dialog.regeln')?.remove();const d=document.createElement('dialog');d.className='regeln';d.setAttribute('aria-label',titel);
 d.innerHTML=`<h2>${esc(titel)}</h2>${html}<button class="btn" data-zu>Alles klar</button>`;
 d.onclick=e=>{if(e.target===d||e.target.closest('[data-zu]'))d.close()};d.onclose=()=>{d.remove();if(!$('dialog[open]'))document.documentElement.classList.remove('dunkel')};document.body.append(d);d.showModal();document.documentElement.classList.add('dunkel');d.scrollTop=0;fx.pop(d);return d};
// Fenster mitten im Spiel: Uhren stehen, bis es zugeht
const ruhend=d=>{const L=live,an=L?L.timers.filter(t=>t.an):[];an.forEach(t=>t.pause());L?.halt.forEach(f=>f(true));d.addEventListener('close',()=>{if(live===L){an.forEach(t=>t.resume());L?.halt.forEach(f=>f(false))}})};
const regeln=g=>{ruhend(fenster('So geht’s',`<ol>${((window.claude&&g.rulesKi)||g.rules).map(r=>`<li>${esc(r)}</li>`).join('')}</ol>`))};
const wirklich=()=>{const d=fenster('Spiel beenden?','<p>Die laufende Partie ist dann weg.</p><button class="btn2" data-weg style="margin-bottom:12px">Beenden</button>');$('.btn[data-zu]',d).textContent='Weiterspielen';ruhend(d);$('[data-weg]',d).onclick=()=>{const id=cur;d.close();intro(id)}};
addEventListener('click',e=>{if(e.target.closest?.('[data-regeln]')&&games[cur]){if(live)$('.psb')?.click();regeln(games[cur])}});
const TON=()=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.500v5h4l5.500 4.500V5L7 9.500z" fill="currentColor"/>${mute?'<path d="M16 9.500l5 5M21 9.500l-5 5"':'<path d="M15.500 9q2.500 3 0 6M18.500 6.500q5 5.500 0 11"'} fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round"/></svg>`;
const ZAHN='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor"><circle cx="12" cy="12" r="5.200" stroke-width="3.600"/><path d="M12 1.500v4M12 18.500v4M1.500 12h4M18.500 12h4M4.600 4.600l2.800 2.800M16.600 16.600l2.800 2.800M4.600 19.400l2.800-2.800M16.600 7.400l2.800-2.800" stroke-width="3.400"/></g></svg>';
addEventListener('click',e=>{const b=e.target.closest?.('[data-ton]');if(!b)return;mute=!mute;store.set('mute',mute);b.innerHTML=TON();b.setAttribute('aria-label',mute?'Ton einschalten':'Ton ausschalten');sound.pop()});
// Zweimal tippen für alles, was sich nicht zurücknehmen lässt: if(!sure(knopf))return
const sure=b=>{if(b.dataset.arm)return true;b.dataset.arm=1;const t=b.textContent;b.textContent='Sicher? Nochmal tippen';setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent=t}},2500);return false};
// Zurück-Geste: aus dem Spiel zur Spieleliste statt aus der Seite. Eingebettet (Claude) bleibt der Verlauf unberührt
const frei=window===window.top,base=()=>location.pathname+location.search;
const spur=id=>{if(frei)try{if(history.state?.spiel)history.replaceState({spiel:id},'',base()+'#'+id);else{history.replaceState(null,'',base());history.pushState({spiel:id},'',base()+'#'+id)}}catch{}};
const raus=()=>{$('dialog.regeln')?.close();if(frei&&history.state?.spiel)history.back();else home()};
addEventListener('popstate',e=>{if(!frei)return;const id=e.state?.spiel;if(id){if(id!==cur&&games[id])intro(id);return}if(!cur||fromHash())return;
 const d=$('dialog.regeln');if(d){d.close();return spur(cur)}if(live){spur(cur);const b=$('#top [data-top]'),r=b.getBoundingClientRect(),o=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(o===b)return b.click();const p=$('.psb');if(p&&!p.hidden&&!$('.mn'))return p.click();return wirklich()}home()});
// Statistik nur auf diesem Gerät: Partien und Spielzeit je Spiel
let uhr=0;const zeit=()=>{if(live&&uhr&&cur){const s=Math.round((Date.now()-uhr)/1000),a=store.get('stat',{}),x=a[cur]??={n:0,s:0};if(s>0&&s<6*3600)x.s+=s;store.set('stat',a)}uhr=0};
document.addEventListener('visibilitychange',()=>{if(document.hidden)zeit();else if(live)uhr=Date.now()});
// ---------- Partymodus: Punkte über alle Spiele hinweg, gemerkt wird nach Namen ----------
// party = {t:Beginn, z:zuletzt, l:[{l:Lauf, g:Spiel, t:Zeit, p:[[Name,Platz],…], k:Code}]}; ohne p = gemeinsam gespielt, ohne Sieger
let party=store.get('party',null);
// Zwei Fenster können offen sein (Rückweg aus Claude), darum vor jedem Eintrag und beim Zurückkommen frisch lesen
const partyLesen=()=>{party=store.get('party',null)};
addEventListener('storage',e=>{if(e.key&&e.key!=='rabatz.party')return;partyLesen();if(!live&&!$('dialog[open]')){if(!cur){const b=$('.pk');if(b)b.outerHTML=partyKnopf()}else if(cur==='party')partySeite()}});
const partySpeichern=()=>{if(party){party.z=Date.now();store.set('party',party)}else store.del('party')};
const plaetze=v=>v.map(x=>1+v.filter(y=>y>x).length);
// Platz 1 gibt 3, Platz 2 gibt 2, Platz 3 gibt 1, wer Letzter ist, geht leer aus. Alle gleichauf: je 1
const punkte=p=>{const m=Math.max(...p.map(x=>x[1]));return p.map(([n,x])=>[n,m===1?1:x===m?0:Math.max(0,4-x)])};
const tabelle=q=>{const m=new Map;for(const e of q.l){if(!e.p)continue;const alle=Math.max(...e.p.map(x=>x[1]))===1;punkte(e.p).forEach(([n,x],i)=>{const a=m.get(n)||{n,x:0,s:0,g:0};a.x+=x;a.g++;if(e.p[i][1]===1&&!alle)a.s++;m.set(n,a)})}
 return[...m.values()].sort((a,b)=>b.x-a.x||b.s-a.s||a.g-b.g)};
const spielName=id=>games[id]?.title||'Spiel';
const farbe=n=>{const i=players.findIndex(p=>klein(p)===klein(n));return i<0?'#5c5560':COLORS[i%COLORS.length]};
const meldung=html=>{$('.meldung')?.remove();if(!live)return;const d=document.createElement('div');d.className='meldung';d.setAttribute('role','status');d.innerHTML=html;document.body.append(d);setTimeout(()=>d.remove(),4200)};
const plus=e=>e.p?punkte(e.p).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(([n,x])=>`${esc(n)} +${x}`).join(', '):'Gemeinsam gespielt, keine Punkte';
// Trägt ein Ergebnis ein. Derselbe Lauf überschreibt sich selbst, zum Beispiel nach „Weiterspielen“
function eintragen(e){partyLesen();if(!party)return;
 if(e.p){const da=new Map(party.l.flatMap(x=>x.p||[]).map(([n])=>[klein(n),n]));e.p=e.p.map(([n,x])=>[da.get(klein(n))??n,x])}
 const i=party.l.findIndex(x=>x.l===e.l),alt=party.l[i];if(alt&&JSON.stringify(alt.p)===JSON.stringify(e.p))return;
 e.t=alt?.t||Date.now();if(alt)party.l[i]=e;else party.l.push(e);partySpeichern();if(cur==='duell')meldung(`<b>Party</b> ${plus(e)}`)}
function partyEnde(){partyLesen();const q=party;party=null;partySpeichern();store.del('sprung');if(q?.l.length)store.set('partys',[{t:q.t,n:q.l.length,r:tabelle(q).map(a=>[a.n,a.x,a.s])},...store.get('partys',[])].slice(0,20));return q}
// Zahlencode aus Claude: Spiel (1), Zufall (2), Plätze in der Reihenfolge des Alphabets (je 1), Prüfzahl (6)
const CODES=['teuerstes','ueberleb','fotojagd','team'],klein=n=>n.trim().toLowerCase(),abc=l=>[...l].sort((a,b)=>klein(a)<klein(b)?-1:1);
const pruef=(kopf,namen)=>String(parseInt(summe(kopf+'|'+namen.map(klein).join('|')),36)%1000000).padStart(6,'0');
const codeAus=(g,p)=>{const l=abc(p.map(x=>x[0])),k=(CODES.indexOf(g)+1)+String(Math.floor(Date.now()/1000)%100).padStart(2,'0')+l.map(n=>Math.min(9,p.find(x=>x[0]===n)[1])).join('');return k+pruef(k,l)};
const gruppen=(l,n)=>n===0?[[]]:l.length<n?[]:[...gruppen(l.slice(1),n-1).map(x=>[l[0],...x]),...gruppen(l.slice(1),n)];
const codeLesen=t=>{const c=String(t).replace(/\D/g,''),n=c.length-9,g=CODES[+c[0]-1];if(n<1||n>players.length||!g)return null;
 const k=c.slice(0,-6),l=gruppen(abc(players),n).filter(x=>pruef(k,x)===c.slice(-6));return l.length===1?{l:'c'+c,g,k:c,p:l[0].map((x,i)=>[x,+c[3+i]])}:null};
// In Claude, wenn der Absprung aus dem Partymodus kam: Code zeigen und kopieren
function codeZeigen(g,p,me,L){const m=store.get('mitcode',0),web=store.get('mitweb',0);if(!window.claude||party||me.code||!CODES.includes(g)||Date.now()-m>12*36e5)return;const c=me.code=L.code??=codeAus(g,p);
 const kopieren=()=>{try{return navigator.clipboard.writeText(c).then(()=>true,()=>false)}catch{return Promise.resolve(false)}};
 setTimeout(()=>{if(me.dead)return;const d=fenster('Ergebnis für eure Party',`<p class="code">${c.replace(/(.{3})(?=.)/g,'$1 ')}</p><p data-m>${web?'Ein Tipp bringt euch zurück, das Ergebnis geht mit.':'Kopiert den Code und geht zurück zu Zack, dort wird er abgefragt.'}</p>${web?`<a class="btn" data-k target="_blank" rel="noopener" href="${WEB}#code-${c}">Zurück zu Zack</a>`:'<button class="btn" data-k>Code kopieren</button>'}`),z=$('[data-zu]',d);z.className='btn2';z.textContent='Schließen';
  $('[data-k]',d).onclick=async e=>{const b=e.currentTarget,r=await kopieren();if(web){$('[data-m]',d).textContent=r?'Der Code ist zur Sicherheit auch kopiert.':'';return}$('[data-m]',d).textContent=r?'Kopiert! Jetzt zurück zu Zack.':'Kopieren geht hier nicht. Merkt euch die Zahlen oder macht ein Bildschirmfoto.';if(r){b.textContent='Kopiert';sound.good()}}},1800)}
// Zurück auf der Website: einmal nachfragen, danach bleibt nur der kleine Hinweis auf der Startseite
const sprung=()=>{const s=store.get('sprung',null);return party&&s&&games[s.id]&&Date.now()-s.t<8*36e5?s:null};
function abfrage(){const s=sprung();if(!party)return;if(s){s.gefragt=1;store.set('sprung',s)}
 const d=fenster(s?'Wie ging es aus?':'Code eintragen',`<p>${s?esc(spielName(s.id))+': ':''}Tippt in Claude am Spielende auf „Code kopieren“ und fügt ihn hier ein.</p><button class="btn" data-ein>Code einfügen</button><form class="add"><input inputmode="numeric" autocomplete="off" aria-label="Zahlencode" placeholder="Oder Code eintippen"><button>Fertig</button></form><p class="hint" role="status" data-m></p><div class="row"><button class="btn2" data-hand>Ohne Code</button><button class="btn2" data-nix>${s?'Nicht gespielt':'Abbrechen'}</button></div>`);
 $('.btn[data-zu]',d).remove();const m=t=>{$('[data-m]',d).textContent=t;sound.bad();fx.shake($('.add',d))};
 const nimm=t=>{if(!/\d/.test(t))return m('Da ist kein Code. Kopiert ihn in Claude nochmal oder tippt ihn ein.');const e=codeLesen(t);if(!e)return m('Der Code passt nicht. Wurden zwischendurch Namen geändert? Dann geht „Ohne Code“.');
  if(party.l.some(x=>x.k===e.k))return m('Dieses Ergebnis habt ihr schon eingetragen.');eintragen(e);store.del('sprung');sound.win();d.close();partySeite()};
 $('[data-ein]',d).onclick=async()=>{let t;try{t=await navigator.clipboard.readText()}catch{return m('Einfügen hat nicht geklappt. Tippt den Code hier ein.')}nimm(t)};
 $('.add',d).onsubmit=e=>{e.preventDefault();nimm($('input',d).value)};
 $('[data-hand]',d).onclick=()=>{d.close();vonHand(s?.id)};$('[data-nix]',d).onclick=()=>{store.del('sprung');d.close();if(cur==='party')partySeite();else if(!cur)home()}}
// Der Rückweg-Link aus Claude: …#code-123… trägt das Ergebnis ohne Tippen ein
function codeLink(){const c=/^#code-(\d{10,30})$/.exec(location.hash)?.[1];if(!c)return false;try{history.replaceState(null,'',base())}catch{}
 const e=party&&codeLesen(c);if(e&&!party.l.some(x=>x.k===e.k)){eintragen(e);store.del('sprung');sound.win();partySeite()}
 else{party?partySeite():home();if(!party||!e)fenster('Code aus Claude',`<p class="code">${c.replace(/(.{3})(?=.)/g,'$1 ')}</p><p>${party?'Der Code passt nicht zu den Namen hier. Tragt das Ergebnis „Von Hand“ ein.':'In diesem Fenster läuft keine Party. Öffnet Zack dort, wo ihr die Party gestartet habt, und fügt den Code ein.'}</p>`)}return true}
const zurueck=()=>{const s=sprung();if(s&&!s.gefragt&&!live&&!document.hidden&&!$('dialog[open]')&&Date.now()-s.t>4000)abfrage()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!live){partyLesen();if(cur==='party'&&!$('dialog[open]')&&!$('.party [data-heim].btn2'))partySeite()}setTimeout(zurueck,350)});addEventListener('pageshow',()=>setTimeout(zurueck,600));
addEventListener('click',e=>{const a=e.target.closest?.('[data-sprung]');if(a&&party)store.set('sprung',{id:a.dataset.sprung,t:Date.now()})});
// Ergebnis von Hand: der Reihe nach antippen, wer Erster, Zweiter, Dritter wurde
function vonHand(id){const o={};let g=id||'';const d=fenster('Wer hat gewonnen?','<div data-i></div>');$('[data-zu]',d).remove();const i=$('[data-i]',d),T=['Letzte','1. Platz','2. Platz','3. Platz','Nicht dabei'];
 const m=()=>{i.innerHTML=`${id?`<p>${esc(spielName(id))}</p>`:`<select aria-label="Spiel"><option value="">Anderes Spiel</option>${ORDER.filter(x=>games[x]).map(x=>`<option value="${x}" ${x===g?'selected':''}>${esc(games[x].title)}</option>`).join('')}</select>`}<p class="hint">Tippt auf einen Namen, bis der Platz stimmt. Gleichstand geht auch.</p><div class="hand">${players.map((n,k)=>`<button data-n="${k}" data-s="${o[n]||0}"><span>${esc(n)}</span><b>${T[o[n]||0]}</b></button>`).join('')}</div><button class="btn" data-ok ${players.some(n=>o[n]===1)&&players.filter(n=>o[n]!==4).length>1?'':'disabled'}>Eintragen</button><button class="btn2" data-ab>Abbrechen</button>`};m();
 i.onchange=e=>{if(e.target.matches('select'))g=e.target.value};
 i.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.n){const n=players[+b.dataset.n],y=d.scrollTop;o[n]=((o[n]||0)+1)%5;m();d.scrollTop=y}else if('ab'in b.dataset)d.close();
  else{const l=players.filter(n=>o[n]!==4),r=plaetze(l.map(n=>o[n]?9-o[n]:0));eintragen({l:'h'+Date.now(),g,p:l.map((n,k)=>[n,r[k]])});if(id)store.del('sprung');sound.good();d.close();partySeite()}}}
const rang=(t,k=t.length)=>`<ol class="rangl">${t.slice(0,k).map(a=>`<li><b>${1+t.filter(b=>b.x>a.x).length}</b><button data-wer="${esc(a.n)}" style="--c:${farbe(a.n)}">${esc(a.n)}<small>${a.s} ${a.s===1?'Sieg':'Siege'} in ${a.g} ${a.g===1?'Spiel':'Spielen'}</small></button><b class="big">${a.x}</b></li>`).join('')}</ol>`;
function partySeite(q=null){zeit();if(!q)partyLesen();cur='party';theme();store.del('session');spur('party');top().innerHTML='<b>Partymodus</b><button data-top>Alle Spiele</button>';$('[data-top]').onclick=raus;
 const el=clear();el.className='party';const p=q||party,t=p?tabelle(p):[],alt=store.get('partys',[]),tag=x=>new Date(x).toLocaleDateString('de-DE',{day:'numeric',month:'long'}),uhrz=x=>new Date(x).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
 if(q){const w=t.filter(a=>a.x===t[0].x&&a.s===t[0].s);el.innerHTML=`<p class="center big" style="font-size:24px">Partysieg für</p><h1 class="center">${w.map(a=>esc(a.n)).join(' und ')}</h1><div class="panel">${rang(t)}</div><button class="btn" data-los>Neue Party</button><button class="btn2" data-heim>Alle Spiele</button>`;fx.confetti();sound.win()}
 else if(!p)el.innerHTML=`<h1>Partymodus</h1><p>Spielt, was ihr wollt. Zack zählt über alle Spiele mit, wer wie abschneidet.</p><div class="panel"><p><b>So gibt es Punkte:</b> 3 für den ersten Platz, 2 für den zweiten, 1 für den dritten. Wer Letzter wird, geht leer aus. Spiele ohne Sieger zählen nicht.</p></div><button class="btn" data-los>${players.length<2?'Erst Namen eintragen':'Party starten'}</button>${players.length<2?'':`<p class="hint center">Mit ${players.map(esc).join(', ')}. Wer später kommt, wird einfach dazu eingetragen.</p>`}
${alt.length?`<h3>Letzte Partys</h3><div class="panel alte">${alt.slice(0,5).map(a=>`<p><b>${tag(a.t)}</b>, ${a.n} ${a.n===1?'Spiel':'Spiele'}<br>${a.r.slice(0,3).map(x=>`${esc(x[0])} ${x[1]}`).join(', ')}</p>`).join('')}</div>`:''}`;
 else el.innerHTML=`${sprung()?`<button class="btn" data-frage>Ergebnis von ${esc(spielName(sprung().id))} eintragen</button>`:''}${t.length?`<div class="panel">${rang(t)}</div><p class="hint">Tippt auf einen Namen und seht, wie es in welchem Spiel lief.</p>`:'<div class="panel"><h3>Die Party läuft</h3><p>Sucht euch ein Spiel aus. Sobald es zu Ende gespielt ist, stehen hier die Punkte.</p></div>'}
<button class="${t.length?'btn':'btn'}" data-heim>${t.length?'Nächstes Spiel':'Spiel aussuchen'}</button>
${p.l.length?`<h3>Gespielt</h3><div class="panel verlauf">${[...p.l].reverse().map(e=>`<div><p><b>${esc(e.g?spielName(e.g):'Anderes Spiel')}</b> <small>${uhrz(e.t)}</small><br>${plus(e)}</p><button data-del="${e.l}" aria-label="Löschen">×</button></div>`).join('')}</div>`:''}
<div class="row"><button class="btn2" data-frage>Code eintragen</button><button class="btn2" data-hand>Von Hand</button></div><button class="link" data-aus>Party beenden</button>`;
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('los'in d){if(players.length<2){raus();return setTimeout(()=>$('#newpl')?.focus(),200)}party={t:Date.now(),l:[]};partySpeichern();sound.good();partySeite()}
  else if('heim'in d)raus();else if('frage'in d)abfrage();else if('hand'in d)players.length<2?raus():vonHand();
  else if('del'in d){if(b.dataset.arm){party.l=party.l.filter(x=>x.l!==d.del);partySpeichern();return partySeite()}b.dataset.arm=1;b.textContent='Löschen?';setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent='×'}},2500)}
  else if('aus'in d){if(!sure(b))return;const q=partyEnde();q.l.some(x=>x.p)?partySeite(q):raus()}
  else if(d.wer){const m={};for(const e of p.l){const i=e.p?e.p.findIndex(x=>x[0]===d.wer):-1;if(i<0)continue;(m[e.g]??=[]).push([e.p[i][1],punkte(e.p)[i][1]])}
   fenster(d.wer,`<ul class="verl">${Object.entries(m).map(([g,l])=>`<li><b>${esc(g?spielName(g):'Anderes Spiel')}</b><br>${l.map(([x,y])=>`Platz ${x} (+${y})`).join(', ')}</li>`).join('')}</ul>`)}}}
const stopp=()=>{if(live){live.dead=true;live.timers.forEach(t=>t.stop());live.offs.forEach(f=>{try{f()}catch{}});live=null}};
// Endbild jedes Spiels: neben „Nochmal“ das Zahnrad, darüber bei laufender Party der Stand
function schlussbild(k){if(k.closest('.nochmal'))return;const w=document.createElement('div'),z=document.createElement('button');w.className='nochmal';z.className='zahn';z.innerHTML=ZAHN;z.setAttribute('aria-label','Einstellungen ändern');z.onclick=e=>{e.stopPropagation();sound.tap();live?.nochmal(false)};
 if(getComputedStyle(k).position==='sticky')w.classList.add('haft');k.style.position='static';k.before(w);w.append(k,z);
 if(party?.l.length){const t=tabelle(party);if(t.length){const b=document.createElement('button');b.className='pstand';b.innerHTML=`<b>Party</b><span>${t.slice(0,4).map(a=>`${esc(a.n)} ${a.x}`).join(', ')}</span>`;b.onclick=e=>{e.stopPropagation();sound.tap();stopp();partySeite()};w.before(b)}}}
function clear(){micStop();$('.meldung')?.remove();stopp();
 const o=app(),n=document.createElement('main');n.id='app';o.replaceWith(n);scrollTo(0,0);let head='',ended=false;$('dialog.regeln')?.close();
 new MutationObserver(()=>{const h=n.querySelector('h1,h2'),t=h?.textContent||'';if(h&&t!==head){head=t;fx.pop(h)}
  const k=!!live&&cur!=='duell'&&[...n.querySelectorAll('.btn')].find(b=>/^(Nochmal|Revanche)/.test(b.textContent.trim())),e=!!k;if(e)schlussbild(k);
  if(e!==ended&&live){const b=$('#top [data-top]');if(b)b.textContent=e?'Alle Spiele':'Beenden'}
  if(e&&!ended&&!n.querySelector('[data-still]')){const los=()=>{if(n.isConnected){fx.confetti();sound.win()}};if(n.querySelector('.podest.neu'))setTimeout(los,1500);else los()}ended=e;passt()}).observe(n,{childList:true,subtree:true});return n}
// Namen als farbige Knöpfe. wahl: Antippen lässt aussetzen, sonst löscht das ×. Das Eingabefeld klappt über „+“ auf
const plHTML=(min,wahl)=>{const offen=dazu||players.length<min;return`<div class="players">${players.map((p,i)=>wahl?`<button class="pl" style="--c:${COLORS[i%COLORS.length]}" data-sel="${i}" aria-pressed="${wahl.includes(p)}"><span>${esc(p)}</span></button>`:`<span class="pl${pause.has(p)?' aus':''}" style="--c:${COLORS[i%COLORS.length]}"><button class="nm" data-pause="${i}" aria-pressed="${!pause.has(p)}" aria-label="${esc(p)} ${pause.has(p)?'spielt wieder mit':'setzt aus'}">${esc(p)}</button><button data-rm="${i}" aria-label="${esc(p)} entfernen">×</button></span>`).join('')}${offen?'':'<button class="plus" data-plus aria-label="Noch jemanden eintragen">+</button>'}</div>${offen?`
<form class="add"><input id="newpl" maxlength="16" autocomplete="off" enterkeyhint="done" placeholder="${players.length?'Noch jemand?':'Wer spielt mit?'}" aria-label="Name"><button type="button" data-mic aria-label="Name einsprechen">${MIC}</button><button>Dazu</button></form>`:''}<p class="hint" id="plh" role="status"></p>`};
function wirePlayers(root,redraw){
 root.addEventListener('click',e=>{const b=e.target.closest('[data-rm]');const u=e.target.closest('[data-pause]');if(u){const n=players[+u.dataset.pause];if(!pause.has(n)&&aktiv().length<2)return;pauseUm(n);return redraw()}if(e.target.closest('[data-plus]')){dazu=true;redraw();$('#newpl').focus()}if(b){players.splice(+b.dataset.rm,1);store.set('players',players);redraw()}
  const m=e.target.closest('.add [data-mic]');if(m)mic(m,$('#newpl'),$('#plh'))});
 root.addEventListener('submit',e=>{if(!e.target.matches('.add'))return;e.preventDefault();const v=$('#newpl').value.trim(),h=$('#plh');if(!v)return;
  if(players.length>=16)return h.textContent='Mehr als 16 passen nicht rein.';if(players.some(p=>p.toLowerCase()===v.toLowerCase()))return h.textContent='Diesen Namen gibt es schon.';
  micStop();players.push(v);dazu=true;store.set('players',players);const voice=e.target.dataset.voice;redraw();if(!voice)$('#newpl').focus()})}
const partyKnopf=()=>{const t=party?tabelle(party):[],s=sprung();return`<button class="pk" data-party>${s?`<b>Party</b><span>Ergebnis von ${esc(spielName(s.id))} fehlt noch</span>`:party?`<b>Party läuft</b><span>${t.length?t.slice(0,3).map(a=>`${esc(a.n)} ${a.x}`).join(', '):'Noch keine Punkte'}</span>`:'<b>Partymodus</b><span>Punkte über alle Spiele</span>'}</button>`};
const range=g=>g.min===g.max?`Genau ${g.min} Spieler`:g.max>=16?(g.min>1?`Ab ${g.min} Spielern`:'Beliebig viele'):`${g.min} bis ${g.max} Spieler`;
function home(){zeit();dazu=false;partyLesen();if(party&&Date.now()-(party.z||party.t)>20*36e5)partyEnde();cur=null;theme();store.del('session');if(location.hash)try{history.replaceState(null,'',location.pathname+location.search)}catch{}top().innerHTML='';
 const el=clear();el.className='home';let q='',such=false;
 const fits=g=>players.length<2||cat.all||(g.min<=aktiv().length&&g.max>=aktiv().length);
 const list=()=>ORDER.map(id=>games[id]).filter(g=>g&&(q?(g.title+' '+g.tag+' '+(TAGS[g.id]||'')+' '+(g.words||'')).toLowerCase().includes(q):fits(g)&&(!cat.w||TAGS[g.id]===cat.w)));
 const tiles=()=>{const l=list(),n=aktiv().length,f=$('.found',el);
  f.classList.toggle('neu',!q&&cat.neu);cat.neu=false;f.innerHTML=`<p class="hint">${q?`${l.length} gefunden`:n<2?'Tragt eure Namen ein, dann seht ihr nur Spiele, die passen.':cat.all?'Alle Spiele, auch für andere Gruppengrößen.':`${l.length} Spiele passen zu ${n} Leuten.`}${n>1&&!q?` <button class="link" data-all>${cat.all?'Nur passende':'Alle zeigen'}</button>`:''}</p>
<div class="tiles">${l.map((g,i)=>`<button class="tile" data-game="${g.id}" style="--i:${Math.min(i,8)};--pc:${g.color};--pi:${g.ink}">${g.art}<span class="big">${esc(g.title)}</span><b>${esc(g.tag)}</b><small>${range(g)}${KI[g.id]?'<br>Öffnet in Claude':''}</small></button>`).join('')||'<p class="panel">Nichts gefunden. Versuch es mit „raten“ oder „bluff“.</p>'}</div>`;sichtbar(f)};
 const d=()=>{const kl=players.length>1;el.innerHTML=`<header data-logo class="${kl?'klein':''}">${HERO}</header>${plHTML(2)}${VOLLBILD()}${partyKnopf()}<div class="find">${such?`<input id="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="Spiel suchen" aria-label="Spiel suchen" value="${esc(q)}"><button class="ic" data-such aria-label="Suche schließen">×</button>`:`<button class="ic" data-such aria-label="Spiel suchen">${LUPE}</button><button class="ic wf" data-luck aria-label="Überrasch uns: zufälliges Spiel">${WUERFEL}</button><div class="cats">${CATS.map(([k,t])=>`<button class="chip" data-cat="${k}" aria-pressed="${cat.w===k}">${t}</button>`).join('')}</div>`}</div><div class="found"></div>${document.fullscreenEnabled?'<button class="link" data-full>Vollbild an oder aus</button>':''}<button class="link" data-mute>${mute?'Ton einschalten':'Ton ausschalten'}</button><button class="link" data-dev>Version ${VERSION}</button>`;tiles()};
 d();wirePlayers(el,d);
 // Logo antippen: Knall. Fünfmal schnell hintereinander öffnet den Dev-Modus
 let tipps=0,tippT;el.addEventListener('pointerdown',e=>{if(!e.target.closest('[data-logo]'))return;clearTimeout(tippT);tippT=setTimeout(()=>tipps=0,900);sound.pop();
  if(!calm()){$('.knall',el)?.animate([{transform:'scale(1)'},{transform:'scale(1.13) rotate(4deg)',offset:.35},{transform:'scale(1)'}],{duration:320,easing:'ease-out'});$('.wort',el)?.animate([{transform:'scale(1)'},{transform:'scale(.86) rotate(-5deg)',offset:.3},{transform:'scale(1.08)',offset:.65},{transform:'scale(1)'}],{duration:380});el.querySelectorAll('.typ').forEach((t,i)=>t.animate([{transform:'translateY(0)'},{transform:'translateY(-16px)',offset:.4},{transform:'translateY(0)'}],{duration:360,delay:i*45,easing:'ease-out'}))}
  if(++tipps>=5){tipps=0;setTimeout(devTor,150)}});
 if(cat.y)scrollTo(0,cat.y);
 el.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value.trim().toLowerCase();tiles()}});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset;
  if('cat'in t){const x=b.parentNode.scrollLeft;cat.w=t.cat;q='';d();$('.cats',el).scrollLeft=x}else if('such'in t){such=!such;q='';d();if(such)$('#q').focus()}else if('all'in t){cat.all=!cat.all;tiles()}else if('mute'in t){mute=!mute;store.set('mute',mute);b.textContent=mute?'Ton einschalten':'Ton ausschalten'}
  else if('dev'in t)devTor();else if('party'in t){partySeite();if(sprung())abfrage()}else if('full'in t)full();else if('luck'in t){const S=store.get('stat',{}),neulich=Object.keys(S).filter(k=>S[k].t>Date.now()-12*36e5).sort((a,b)=>S[b].t-S[a].t),alle=list(),echt=alle.filter(g=>!['bingo','finger'].includes(g.id)),frisch=echt.filter(g=>!neulich.slice(0,5).includes(g.id)),l=frisch.length?frisch:echt.length?echt:alle;if(!l.length)return;const tl=[...el.querySelectorAll('.tile')];sound.drum(700);if(!calm())$('svg',b).animate([{transform:'none'},{transform:'translateY(-14px) rotate(220deg) scale(1.15)',offset:.35},{transform:'translateY(0) rotate(540deg)',offset:.7},{transform:'translateY(-4px) rotate(640deg)',offset:.85},{transform:'rotate(720deg)'}],{duration:800,easing:'ease-out'});let i=0;const w=Math.floor(Math.random()*l.length);const h=setInterval(()=>{if(!el.isConnected)return clearInterval(h);fx.pop(tl[Math.floor(Math.random()*tl.length)]);if(++i>7){clearInterval(h);sound.pop();cat.y=scrollY;intro(l[w].id)}},90)}
  else if(t.game){sound.pop();cat.y=scrollY;intro(t.game)}})}
const VOLLBILD=()=>!CLAUDE||standalone()||!/iPhone|iPad/.test(navigator.userAgent)?'':'<details class="panel"><summary>Ohne Leisten spielen</summary><p>Tippe in Safari auf „Teilen“ und dann auf „Zum Home-Bildschirm“. Über das neue Symbol startet Zack im Vollbild.</p></details>';
// Spielbilder bewegen sich nur, solange man sie sieht
let auge;const sichtbar=f=>{auge?.disconnect();if(!('IntersectionObserver'in window))return;auge=new IntersectionObserver(l=>l.forEach(x=>x.target.classList.toggle('da',x.isIntersecting)),{rootMargin:'20px'});f.querySelectorAll('.tile').forEach(t=>auge.observe(t))};
// Startknopf in der Einrichtung jedes Spiels: „Los geht’s“ drückt ihn nach der ersten Partie gleich mit, „Nochmal“ auch
const START={teuerstes:'[data-do=begin]',ueberleb:'[data-a=begin]',schaetzen:'[data-a=begin]',kritzeln:'[data-a=begin]',wetten:'[data-a=begin]',tabu:'[data-a=begin]',luegt:'[data-a=begin]',imposter:'[data-a=deal]',werwolf:'[data-a=deal]',bingo:'[data-a=deal]',blind:'[data-a=begin]',nah:'[data-a=begin]',krach:'[data-a=begin]',einer:'[data-a=begin]',duell:'[data-los]',fotojagd:'[data-do=go]',stirnraten:'[data-go]',koepfe:'[data-a=go]',ranking:'[data-a=go]',team:'[data-a=go]',code:'[data-a=go]','wer-eher':'[data-a=go]',zehn:'[data-start]',eher:'[data-a=new]',bombe:'[data-a=los]',wahrheit:'[data-a=los]'};
const kennt=(id,n)=>!!store.get('stat',{})[id]?.n&&!!START[id]&&id!=='bingo'&&!(id==='tabu'&&n>3)&&!(id==='werwolf'&&!store.get('werwolf.cfg2.'+n,null));
// Sprung zu Claude: Die Namen reisen im Link mit, …#teuerstes-party-Tom-Anna. Alles außer Buchstaben und Ziffern wird zu Z + vier Zeichen
const nameAus=n=>[...n].flatMap(c=>c.split('')).map(c=>c==='Z'?'ZZ':/[A-Za-z0-9]/.test(c)?c:'Z'+c.charCodeAt(0).toString(16).padStart(4,'0')).join(''),nameEin=t=>t.replace(/Z(Z|[0-9a-f]{4})/g,(_,x)=>x==='Z'?'Z':String.fromCharCode(parseInt(x,16))).trim().slice(0,16);
const ziel=(id,namen)=>`${CLAUDE}#${id}-${party?standalone()?'party':'partyweb':'mit'}${namen.map(n=>'-'+nameAus(n)).join('')}`;
function intro(id){const g=games[id];zeit();dazu=false;cur=id;theme(g);store.del('session');spur(id);
 top().innerHTML='<button data-top>Alle Spiele</button>';$('[data-top]').onclick=raus;
 const el=clear(),aus=new Set([...players.filter(p=>pause.has(p)),...aktiv().slice(g.max)]);el.className='intro';
 const d=()=>{players.filter(p=>!aus.has(p)).slice(g.max).forEach(p=>aus.add(p));sel=players.filter(p=>!aus.has(p));const n=sel.length,ok=n>=g.min,k=kennt(id,n),viele=aktiv().length>g.max;
  el.innerHTML=`<div class="art">${g.art}</div><h1 class="center">${esc(g.title)}${k?'<button class="frag" data-regeln aria-label="So geht’s">?</button>':''}</h1><p class="center">${esc(g.tag)}</p>${k?'':soGehts}
<div class="wer"><h3>Wer spielt?${n>g.min&&!viele?' <small>Antippen setzt aus</small>':''}</h3>${viele?`<p data-voll>${n} von ${g.max} Plätzen vergeben${n<g.max?'':'. Zum Tauschen erst jemanden abwählen'}.</p>`:''}${plHTML(g.min,sel)}</div>
${KI[id]?'<p class="center hint">Öffnet sich in Claude, eure Namen kommen mit.</p>':''}<div class="nochmal">${KI[id]&&ok?`<a class="btn" data-sprung="${id}" href="${ziel(id,sel)}">In Claude spielen</a>`:`<button class="btn" data-go>${ok?'Los geht’s':players.length>=g.min?`Noch ${g.min-n} antippen`:`Noch ${g.min-players.length} ${g.min-players.length===1?'Name':'Namen'} eintragen`}</button>`}${k&&ok?`<button class="zahn" data-zahn aria-label="Einstellungen ändern">${ZAHN}</button>`:''}</div>${KI_PLUS[id]&&ok?`<a class="link" data-sprung="${id}" href="${ziel(id,sel)}">Lieber mit KI? In Claude spielen</a>`:''}`};
 d();wirePlayers(el,d);
 el.addEventListener('click',e=>{const s=e.target.closest('[data-sel]');if(s){const p=players[+s.dataset.sel],l=s.parentNode.scrollTop;const viele=aktiv().length>g.max;if(!aus.has(p)){aus.add(p);if(!viele)pauseUm(p)}else if(sel.length>=g.max){sound.bad();return fx.shake($('[data-voll]',el))}else{aus.delete(p);if(pause.has(p))pauseUm(p)}d();$('.players',el).scrollTop=l}
  const z=e.target.closest('[data-zahn]');if(z||e.target.closest('[data-go]')){if(sel.length<g.min){const i=$('#newpl');fx.shake(i?.closest('.add')||$('.players',el));return players.length<g.min?i?.focus():0}play(id,sel,null,null,{schnell:!z&&kennt(id,sel.length)})}})}
function play(id,names,saved,lauf,o={}){const g=games[id];zeit();cur=id;theme(g);spur(id);
 const zaehl=()=>{const a=store.get('stat',{}),x=a[id]??={n:0,s:0};x.n++;x.t=Date.now();store.set('stat',a);if(!store.get('seit',0))store.set('seit',Date.now())};if(!saved)zaehl();
 let L=lauf||{id:Date.now().toString(36)+Math.random().toString(36).slice(2,5)};
 top().innerHTML=`<b>${esc(g.title)}</b><button class="ti" data-regeln aria-label="So geht’s">?</button><button class="ti" data-ton aria-label="${mute?'Ton einschalten':'Ton ausschalten'}">${TON()}</button><button data-top>Beenden</button>`;let armed=0;
 $('[data-top]').onclick=e=>{const b=e.currentTarget;if(b.textContent==='Alle Spiele')return ctx.exit();if(armed)return intro(id);armed=1;b.textContent='Wirklich beenden?';setTimeout(()=>{armed=0;if(b.isConnected&&b.textContent!=='Alle Spiele')b.textContent='Beenden'},2500)};
 const el=clear();el.className='g-'+id;
 const me=live={dead:false,timers:[],offs:[],halt:[],nochmal:schnell=>play(id,names,null,null,{schnell,vorher:stand})};uhr=Date.now();
 let stand=saved??null;const session=s=>{stand=s;store.set('session',{id,names,s,l:L,t:Date.now()})};session(stand);
 const ctx={root:el,players:names.map((name,i)=>({name,color:COLORS[Math.max(0,players.indexOf(name))%COLORS.length],i})),saved:saved??null,vorher:o.vorher??null,schnell:!!o.schnell,
  get dead(){return me.dead},
  save:s=>{if(!me.dead)session(s)},
  // „Anderes Spiel“ führt zur Spieleliste, „Nochmal“ startet sofort mit denselben Einstellungen
  exit:()=>{if(me.dead)return;zeit();stopp();raus()},
  again:()=>{if(!me.dead)me.nochmal(true)},
  onEnd:f=>me.offs.push(f),
  // Für Spiele mit eigener Uhr: f(true) beim Öffnen der Regeln, f(false) danach
  beiPause:f=>me.halt.push(f),
  // Für den Partymodus. ergebnis([Wert je Spieler]) mehr ist besser; ergebnis(null) = gemeinsam gespielt. Darf bei jedem Zeichnen des Endbilds gerufen werden
  ergebnis(v,namen=names,kennung=''){if(me.dead)return;const p=v&&namen.map((n,i)=>[n,plaetze(v)[i]]);L.fertig=1;session(stand);eintragen({l:kennung||L.id,g:id,p:p||null});if(p){codeZeigen(id,p,me,L);session(stand)}},
  // Neue Partie ohne again(): vorher rufen, damit sie als eigene zählt
  neu(){if(me.dead||!L.fertig)return;L={id:Date.now().toString(36)+Math.random().toString(36).slice(2,5)};me.code=null;$('.meldung')?.remove();session(stand);zaehl()},
  // Countdown nach echter Uhr. tick(restSekunden) einmal pro Sekunde, end() am Schluss
  timer(sec,tick,end){let left=sec*1000,t0=performance.now(),h,last=-1,on=true;const loop=()=>{if(!on||me.dead)return;const r=left-(performance.now()-t0);const s=Math.max(0,Math.ceil(r/1000));if(s!==last){last=s;tick?.(s)}if(r<=0){on=false;end?.();return}h=setTimeout(loop,100)};
   const T={stop(){on=false;clearTimeout(h)},pause(){if(on){on=false;clearTimeout(h);left-=performance.now()-t0}},resume(){if(!on&&left>0){on=true;t0=performance.now();loop()}},get an(){return on},get left(){return Math.max(0,on?left-(performance.now()-t0):left)/1000}};me.timers.push(T);loop();return T},
  // Zwischenbildschirm „Gib das Handy an X“; cb erst nach Tippen
  pass(name,cb,text='Niemand sonst schaut hin.'){const c=COLORS[Math.max(0,players.indexOf(name))%COLORS.length],l=Math.max(...name.split(/[\s-]/).map(w=>w.length));el.innerHTML=`<div class="gib" style="--c:${c}"></div><div class="fill center gibt" style="--l:${Math.max(3,l)}"><p class="big">Gib das Handy an</p><h1>${esc(name)}</h1><p>${esc(text)}</p></div><button class="btn gibt" data-pass>Ich bin ${esc(name)}</button>`;scrollTo(0,0);const b=$('[data-pass]',el);b.disabled=true;setTimeout(()=>b.disabled=false,400);b.onclick=e=>{e.stopPropagation();cb()}},
  // Gemeinsame Siegerehrung mit Treppchen. werte: Zahl je Spieler, text(i): was unter dem Namen steht, extra: eigenes HTML darunter
  siegerehrung({werte,text=i=>werte[i],titel,unter='',extra='',nochmal}){const neu=!L.geehrt;L.geehrt=1;session(stand);const r=plaetze(werte),P=ctx.players,o=P.map(p=>p.i).sort((a,b)=>r[a]-r[b]),w=o.filter(i=>r[i]===1),nm=l=>l.map(i=>esc(P[i].name)),leer=w.length===P.length&&P.length>2,
    top=leer?[]:o.slice(0,3),reihe=top.length>2?[top[1],top[0],top[2]]:top,rest=leer?o:o.slice(3);
   el.innerHTML=`<div class="sieg center"><h1>${titel??(w.length>3?'Gleichstand!':w.length>1?nm(w).slice(0,-1).join(', ')+' und '+nm(w).at(-1)+' gewinnen!':nm(w)[0]+' gewinnt!')}</h1>${unter?`<p>${unter}</p>`:''}</div>${top.length?`<div class="podest${neu?' neu':''}">${reihe.map(i=>`<div class="stufe r${r[i]}" style="--c:${P[i].color}">${figur(P[i],r[i]===1)}<div class="block"><b class="big">${r[i]}</b><strong>${esc(P[i].name)}</strong><span>${text(i)}</span></div></div>`).join('')}</div>`:''}${rest.length?`<div class="panel platz">${rest.map(i=>`<p style="--c:${P[i].color}"><b>${r[i]}</b><i></i><strong>${esc(P[i].name)}</strong><span>${text(i)}</span></p>`).join('')}</div>`:''}${extra}<div style="flex:1"></div><button class="btn" data-sie>${P.length===2?'Revanche':'Nochmal'}</button><button class="btn2" data-sie="x">Anderes Spiel</button>`;
   scrollTo(0,0);if(neu)sound.drum(1300);el.querySelectorAll('[data-sie]').forEach(b=>b.onclick=e=>{e.stopPropagation();sound.tap();b.dataset.sie?ctx.exit():nochmal?nochmal():ctx.again()})}};
 g.start(ctx);if(o.schnell&&START[id]&&!me.dead)$(START[id],el)?.click()}
const HAUT=['#ffd0a8','#a8683c','#f3bd8b','#7a4526'],HAAR=['<path d="M28 46q-3-30 23-30t23 30q-8-14-23-14t-23 14z"/>','<path d="M27 50q-6-34 24-35 30 1 24 35 5 14 1 24-10-6-6-24-4-14-19-14T32 50q4 18-6 24-4-10 1-24z"/>','<path d="M29 42l4-18 8 8 9-14 8 13 10-9 6 20q-22-12-45 0z"/>','<path d="M30 44q-8-8 2-14 0-10 10-9 8-9 17-1 11-2 11 10 9 6 2 14-20-12-42 0z"/>'];
const figur=(p,krone)=>`<svg viewBox="0 0 102 ${krone?116:104}" aria-hidden="true"><g transform="translate(0 ${krone?12:0})" stroke="#1c0a12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M16 108V96q0-26 35-26t35 26v12z" fill="${p.color}"/>${krone?`<path d="M22 86L8 58M80 86l14-28" fill="none" stroke-width="13"/><path d="M22 86L8 58M80 86l14-28" fill="none" stroke="${HAUT[p.i%4]}" stroke-width="6"/>`:''}<circle cx="51" cy="50" r="25" fill="${HAUT[p.i%4]}"/><g fill="#1c0a12" stroke="none">${HAAR[p.i%4]}</g><path d="M42 49v1M60 49v1"/>${krone?'<path d="M41 57h20q-2 11-10 11t-10-11z" fill="#fff" stroke-width="3"/><path class="kr" d="M30 24L27 1l13 10L51-6l11 17L75 1l-3 23z" fill="#ffd60a"/>':p.i%2?'<path d="M43 62q8-6 16 0" fill="none"/>':'<path d="M44 61h14" fill="none"/>'}</g></svg>`;
const LUPE='<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="13.5" cy="13.5" r="8.500" fill="#fff" stroke="currentColor" stroke-width="4"/><path d="M20.500 20.500l8 8" stroke="currentColor" stroke-width="5.500" stroke-linecap="round"/><path d="M9.500 13.500a4 4 0 0 1 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
WUERFEL='<svg viewBox="0 0 32 32" aria-hidden="true"><g stroke="#1c0a12" stroke-width="2.200" stroke-linejoin="round"><path d="M16 2.500l12 6.500-12 7L4 9z" fill="#fff"/><path d="M4 9l12 7v13.500L4 22.500z" fill="#ffd0dc"/><path d="M28 9l-12 7v13.500l12-7z" fill="#ff8fab"/></g><g fill="#1c0a12"><ellipse cx="16" cy="9.200" rx="2.300" ry="1.400"/><ellipse cx="7.500" cy="14.800" rx="1.300" ry="1.900"/><ellipse cx="12.500" cy="23.800" rx="1.300" ry="1.900"/><ellipse cx="10" cy="19.300" rx="1.300" ry="1.900"/><ellipse cx="25" cy="14" rx="1.300" ry="1.900"/><ellipse cx="19.300" cy="24.600" rx="1.300" ry="1.900"/></g></svg>';
const HERO=`<svg viewBox="0 0 400 246" role="img" aria-label="Zack">
<g class="knall"><path d="M374 100L328 112L371 139L300 135L313 167L255 151L240 180L201 157L163 177L146 151L98 161L101 136L30 140L73 112L10 102L67 86L23 65L84 60L65 34L121 40L128 15L172 29L199 -3L227 29L277 7L278 39L338 31L316 59L371 65L333 85z" transform="translate(5 7)" fill="#1c0a12"/><path d="M374 100L328 112L371 139L300 135L313 167L255 151L240 180L201 157L163 177L146 151L98 161L101 136L30 140L73 112L10 102L67 86L23 65L84 60L65 34L121 40L128 15L172 29L199 -3L227 29L277 7L278 39L338 31L316 59L371 65L333 85z" fill="#ffe14d" stroke="#1c0a12" stroke-width="6" stroke-linejoin="round"/><path d="M340 99L303 107L338 129L281 126L291 150L244 138L232 160L201 142L170 158L157 138L118 145L120 126L63 129L97 108L46 100L93 87L57 71L106 67L91 47L136 51L142 32L177 43L199 18L222 43L262 26L263 51L311 45L293 67L338 71L307 86z" fill="#fff"/></g><g class="wort"><g transform="rotate(-6 200 92)" font-family="Anton,Impact,sans-serif" font-size="112" text-anchor="middle" stroke-linejoin="round"><text x="204" y="140" fill="#1c0a12" stroke="#1c0a12" stroke-width="14" textLength="212" lengthAdjust="spacingAndGlyphs">Zack</text><text x="200" y="134" fill="#e3142b" stroke="#1c0a12" stroke-width="10" paint-order="stroke" textLength="212" lengthAdjust="spacingAndGlyphs">Zack</text></g></g>
<g transform="translate(0 37)"><g class="typ t0"><g stroke="#1c0a12" stroke-width="3"><path d="M48 224v-34q0-24 26-24t26 24v34z" fill="#1440b8"/><circle cx="74" cy="152" r="21" fill="#ffd0a8"/></g><path class="auge" d="M66 150v1M80 150v1" fill="none" stroke="#1c0a12" stroke-width="3" stroke-linecap="round"/><g fill="#1c0a12"><path d="M65 158h18q-2 9-9 9t-9-9z"/></g><path d="M54 146q4-20 22-19 20 1 20 20-14-10-22-9-12 0-20 8z" fill="#1c0a12"/></g><g class="typ t1"><g stroke="#1c0a12" stroke-width="3"><path d="M120 224v-26q0-20 24-20t24 20v26z" fill="#fff"/><circle cx="144" cy="168" r="18" fill="#a8683c"/></g><path class="auge" d="M137 166v1M151 166v1" fill="none" stroke="#1c0a12" stroke-width="3" stroke-linecap="round"/><g fill="#1c0a12"><circle cx="144" cy="176" r="4"/></g><path d="M126 162q0-16 18-16t18 16l-8-6h-20z" fill="#1c0a12"/></g><g class="typ t2"><g stroke="#1c0a12" stroke-width="3"><path d="M226 224v-30q0-22 26-22t26 22v30z" fill="#0a7a4b"/><circle cx="252" cy="160" r="20" fill="#f3bd8b"/></g><path class="auge" d="M245 157v1M260 157v1" fill="none" stroke="#1c0a12" stroke-width="3" stroke-linecap="round"/><g fill="#1c0a12"><path d="M244 165h17q-2 8-8 8t-9-8z"/></g><path d="M233 154l19-32 17 30q-18-8-36 2z" fill="#ff4f79" stroke="#1c0a12" stroke-width="3"/><circle cx="252" cy="121" r="6" fill="#ffe14d"/></g><g class="typ t3"><g stroke="#1c0a12" stroke-width="3"><path d="M304 224v-34q0-22 25-22t25 22v34z" fill="#7a22b5"/><circle cx="329" cy="154" r="20" fill="#7a4526"/></g><path class="auge" d="M322 151v1M336 151v1" fill="none" stroke="#1c0a12" stroke-width="3" stroke-linecap="round"/><g fill="#1c0a12"><path d="M321 159h17q-2 9-9 9t-8-9z"/></g><path d="M309 150q2-20 20-20t20 20q6 14 2 22l-6-22q-16-8-30 0l-6 22q-4-8 0-22z" fill="#1c0a12"/></g></g><g class="funk f1" fill="#ffe14d"><path d="M16 24l12 6-8 10zM384 60l-14 2 8 12zM196 8l10 8-12 6z"/></g><g class="funk f2" fill="#fff"><circle cx="62" cy="14" r="6"/><circle cx="352" cy="18" r="7"/><circle cx="14" cy="96" r="5"/></g></svg>`;
// Direktlink: …#imposter öffnet das Spiel sofort
// …#teuerstes-party kommt aus dem Partymodus der Website: am Ende einen Zahlencode zeigen
// …-party / …-partyweb / …-mit bringen die Namen mit: …#teuerstes-party-Tom-Anna. -party zeigt am Ende den Zahlencode, -partyweb dazu den Link zurück
const hashLesen=()=>{const h=location.hash.slice(1),id=games[h]?h:Object.keys(games).find(k=>/^-(party|partyweb|mit)(-|$)/.test(h.slice(k.length))&&h.startsWith(k));if(!id)return null;
 const[,art,...n]=h===id?[]:h.slice(id.length).split('-'),namen=[];for(const x of n){const y=nameEin(x);if(y&&!namen.some(z=>klein(z)===klein(y))&&namen.length<16)namen.push(y)}return{id,art:art||'',namen}};
const fromHash=()=>hashLesen()?.id||'';
// Mit Namen im Link geht es ohne Umweg ins Spiel, sonst auf die Spielseite
const ankommen=()=>{const h=hashLesen();if(!h)return false;const g=games[h.id];
 if(window.claude&&h.art){if(h.art==='mit')store.del('mitcode');else store.set('mitcode',Date.now());store.set('mitweb',h.art==='partyweb'?1:0)}
 if(h.namen.length){players=h.namen;store.set('players',players)}
 if(h.namen.length>=g.min&&h.namen.length<=g.max)play(h.id,players);else intro(h.id);return true};
addEventListener('hashchange',()=>{if(codeLink())return;const h=hashLesen();if(h&&(h.id!==cur||h.namen.length))ankommen()});
const full=()=>{const d=document;if(d.fullscreenElement)d.exitFullscreen?.();else d.documentElement.requestFullscreen?.({navigationUI:'hide'}).catch(()=>{})};
// Dev-Modus: Inhalte, Statistik, Gerät. Das Passwort hält nur Neugierige ab, geheim ist hier nichts
function devTor(){if(store.get('dev',false))return dev();
 const d=fenster('Dev-Modus','<form class="add" style="margin:14px 0 6px"><input type="password" autocomplete="off" autocapitalize="off" aria-label="Passwort" placeholder="Passwort"><button>Öffnen</button></form><p class="hint" role="status" style="min-height:24px"></p>'),f=$('form',d);$('.btn',d).textContent='Abbrechen';$('.btn',d).classList.add('btn2');$('input',d).focus();
 f.onsubmit=e=>{e.preventDefault();if(summe('zack.'+$('input',d).value.trim().toUpperCase())==='fqva41'){store.set('dev',true);sound.good();d.close();dev()}else{sound.bad();fx.shake(f);$('.hint',d).textContent='Das stimmt nicht.';$('input',d).select()}}}
const Z=n=>n.toLocaleString('de-DE');
function dev(tab='inhalt'){zeit();cur='dev';theme();store.del('session');spur('dev');top().innerHTML='<b>Dev-Modus</b><button data-top>Alle Spiele</button>';$('[data-top]').onclick=raus;
 const el=clear();el.className='dev';const S=store.get('stat',{}),l=ORDER.map(id=>games[id]).filter(Boolean),wann=t=>t?new Date(t).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'2-digit'}):'–',dauer=s=>s<60?`${s} s`:s<3600?`${Math.round(s/60)} min`:`${Z(Math.round(s/360)/10)} h`;
 const zahl=g=>(g.daten?.()||[]).map(([name,d])=>({name,n:d.reduce((a,x)=>a+x[1].length,0),neu:d[0]?.[0]?d.reduce((a,x)=>a+offen(...x),0):null}));
 const kopf='<div class="seg tabs">'+[['inhalt','Inhalte'],['spiel','Statistik'],['geraet','Gerät']].map(([k,t])=>`<button data-tab="${k}" aria-pressed="${tab===k}">${t}</button>`).join('')+'</div>';
 if(tab==='inhalt'){const r=l.map(g=>[g,zahl(g)]),su=k=>r.flatMap(x=>x[1]).reduce((a,x)=>a+(k==='n'?x.n:x.neu===null?0:x.n-x.neu),0);
  el.innerHTML=`${kopf}<p><b class="big">${Z(su('n'))}</b> Inhalte in ${l.length} Spielen, <b>${Z(su('s'))}</b> davon hattet ihr auf diesem Gerät schon.</p><div class="panel"><table><tr><th>Spiel</th><th>Anzahl</th><th>Gesehen</th></tr>${r.map(([g,d])=>`<tbody><tr class="g"><th colspan="3">${esc(g.title)}</th></tr>${d.map(x=>`<tr><td>${esc(x.name)}</td><td>${Z(x.n)}</td><td>${x.neu===null?'–':`${Z(x.n-x.neu)}<small> (${Math.round((x.n-x.neu)/x.n*100)} %)</small>`}</td></tr>`).join('')||'<tr><td colspan="3">Wird jedes Mal zufällig erzeugt</td></tr>'}</tbody>`).join('')}</table></div>`}
 else if(tab==='spiel'){const r=l.filter(g=>S[g.id]?.n).sort((a,b)=>S[b.id].n-S[a.id].n),su=k=>r.reduce((a,g)=>a+S[g.id][k],0);
  el.innerHTML=`${kopf}<p><b class="big">${Z(su('n'))}</b> ${su('n')===1?'Partie':'Partien'}, <b>${dauer(su('s'))}</b> Spielzeit seit ${wann(store.get('seit',0))}.</p>${r.length?`<div class="panel"><table><tr><th>Spiel</th><th>Partien</th><th>Zeit</th><th>Zuletzt</th></tr>${r.map(g=>`<tr><td>${esc(g.title)}</td><td>${Z(S[g.id].n)}</td><td>${dauer(S[g.id].s)}</td><td>${wann(S[g.id].t)}</td></tr>`).join('')}</table></div>`:'<p class="panel">Noch keine Partie gezählt. Gezählt wird ab dieser Version.</p>'}<p class="hint">Noch nie gespielt: ${l.filter(g=>!S[g.id]?.n).map(g=>esc(g.title)).join(', ')||'nichts, ihr kennt alles'}</p>`}
 else{let kb=0,decks=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('rabatz.')){kb+=(k+localStorage[k]).length;if(k.startsWith('rabatz.deck.'))decks++}}}catch{}
  const app=navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches,ua=navigator.userAgent,os=/(?:iPhone )?OS (\d+[_.]\d+)/.exec(ua)?.[1]?.replace('_','.'),R=[['Version',VERSION],['Bau',BAU],['Läuft',window.claude?'in Claude':app?'vom Home-Bildschirm':'im Browser'],['System',/iPhone|iPad/.test(ua)?'iOS '+(os||''):/Android/.test(ua)?'Android':'Computer'],['Bild',`${innerWidth} x ${innerHeight}, Dichte ${devicePixelRatio}`],['Spracheingabe',noMic?'gesperrt':'möglich'],['Neigen',window.DeviceMotionEvent?'möglich':'nicht vorhanden'],['Ton',mute?'aus':'an'],['Spieler gespeichert',players.length],['Speicher benutzt',Z(Math.round(kb/102.4)/10)+' KB'],['Gemerkte Stapel',decks],['Partys',store.get('partys',[]).length+(party?1:0)]];
  el.innerHTML=`${kopf}<div class="panel"><table>${R.map(([a,b])=>`<tr><td>${a}</td><td>${esc(b)}</td></tr>`).join('')}</table></div><p class="hint">Alles liegt nur auf diesem Gerät. Browser und Home-Bildschirm merken sich getrennt, was ihr schon hattet.</p><button class="btn2" data-weg="deck.">Gesehene Fragen vergessen</button><button class="btn2" data-weg="stat">Statistik löschen</button><button class="btn2" data-weg="dev">Dev-Modus sperren</button>`}
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.tab)return dev(b.dataset.tab);const w=b.dataset.weg;if(!w||(w!=='dev'&&!sure(b)))return;
  if(w==='deck.'){try{Object.keys(localStorage).filter(k=>k.startsWith('rabatz.deck.')).forEach(k=>localStorage.removeItem(k))}catch{}}else{store.del(w);if(w==='stat')store.del('seit')}
  w==='dev'?raus():dev(tab)}}
function boot(){if(codeLink())return;const s=store.get('session',null),h=hashLesen();if(s&&games[s.id]&&s.s&&Date.now()-s.t<3*36e5&&Array.isArray(s.names)&&(!h||h.id===s.id&&(!h.namen.length||!s.l?.fertig&&h.namen.join()===s.names.join()))){try{return play(s.id,s.names,s.s,s.l)}catch(e){console.error(e)}}ankommen()||home()}
return{sure,ton:()=>`<button class="ti" data-regeln aria-label="So geht’s">?</button><button class="ti" data-ton aria-label="Ton">${TON()}</button>`,fenster,offen,topf,umstellen,register:g=>{games[g.id]=g},boot,esc,shuffle,draw,sound,fx,buzz,beep,mic,micStop,MIC,store}})();
