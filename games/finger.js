// Fingerwahl: Finger auflegen, einer bleibt übrig. Dazu Glücksrad und „Letzter Finger“.
(()=>{
const {esc,shuffle,draw,sound,beep,buzz,fx}=Rabatz;
const DARK='#0c0c12',PAL=['#ffe14d','#ff6b5e','#3ddc97','#4db8ff','#ff9a3d','#ff86cb','#c6f135','#7df0f0','#bfa6ff','#ffffff'];
const TEAM=[['Gelb','#ffe14d'],['Blau','#4db8ff']];
const MODES={eins:['Eine Person','Wer ist dran?','#ffe14d'],teams:['Zwei Teams','Fair gemischt','#4db8ff'],reihe:['Reihenfolge','Wer kommt wann?','#3ddc97'],pfote:['Heiße Pfote','Mit Mutprobe','#ff6b5e']};
const DARES=`Rede bis zur nächsten Runde wie ein Nachrichtensprecher.
Mach das Geräusch, das dein Kühlschrank machen würde, wenn er sauer wäre.
Halte eine Dankesrede dafür, dass du heute aufgestanden bist.
Lauf einmal durch den Raum, als wäre der Boden aus Pudding.
Verkauf der Runde den nächstbesten Gegenstand in deiner Nähe. 20 Sekunden.
Balanciere etwas Weiches zehn Sekunden auf dem Kopf.
Sing einen Satz deiner Wahl wie in einer Oper.
Mach ein Tier nach. Die anderen raten, welches.
Erkläre in drei Sätzen, warum Socken im Urlaub verschwinden.
Zeig deinen besten Roboter, bis jemand lacht.
Steh auf einem Bein und zähl von 15 rückwärts.
Mach jeder Person hier ein kurzes, ehrliches Kompliment.
Sprich eine Minute lang nur im Flüsterton.
Stell dich vor, als wärst du Kapitän eines Raumschiffs.
Moderiere live, was gerade in diesem Raum passiert.
Mach ein Gesicht wie eine Ente mit Terminstress.
Sag das Alphabet rückwärts auf. Drei Fehler sind erlaubt.
Tanz zehn Sekunden zu einem Lied, das nur du hörst.
Erfinde einen Handschlag mit der Person links von dir.
Gib der Person rechts von dir einen würdevollen Adelstitel.
Schüttle ernst allen die Hand und sag: „Es ist vollbracht.“
Spiel vor, wie du morgens den Wecker findest.
Dirigiere ein unsichtbares Orchester mit großem Finale.
Sprich deinen Namen rückwärts aus. Dreimal schnell.
Erzähl einen Witz. Lacht niemand, verbeugst du dich trotzdem.
Beschreibe eine Banane, als wäre sie ein Luxusauto.
Mach eine Statue. Die Runde sucht dir einen Titel aus.
Sag drei Dinge über Kartoffeln, die richtig klug klingen.
Ruf dramatisch: „Wer hat meinen Umhang gewaschen?“
Mach 20 Sekunden lang alles nach, was die Person links von dir tut.
Rappe vier Zeilen über dein Frühstück.
Zeig pantomimisch, wie du ein viel zu großes Sofa trägst.
Schau 15 Sekunden todernst. Alle anderen dürfen dich ärgern.
Klatsch einen Rhythmus vor, den alle nachklatschen müssen.
Lies die letzte harmlose Notiz oder Einkaufsliste in deinem Handy wie ein Gedicht vor.
Mach ein Selfie mit allen, auf dem niemand normal guckt.
Sag einen Zungenbrecher dreimal hintereinander auf.
Geh einmal zur Tür und komm als berühmter Filmstar zurück.
Schreib deinen Namen mit der Nase in die Luft.
Erfinde einen Werbespruch für feuchte Handtücher.
Spiel eine Szene zwischen deinem linken und deinem rechten Schuh.
Begründe, warum genau du Bürgermeister vom Mond werden solltest.
Mach einen Startcountdown und heb ab wie eine Rakete.
Sprich bis zur nächsten Runde nur in Fragen.
Sprich bis zur nächsten Runde ohne das Wort „ich“.
Tu so, als würdest du durch einen Sturm laufen.
Miau einen bekannten Refrain. Die anderen raten.
Setz dich hin, als wäre dein Platz ein Königsthron. Bleib so.
Entschuldige dich bei einem Möbelstück für alles, was war.
Halte beide Arme waagerecht, bis alle deinen Namen gesagt haben.
Mach eine Durchsage wie im Zug. Mit Verspätung.
Kommentiere deinen eigenen Gang zum Fenster wie ein Sportreporter.
Leg mit drei Dingen vom Tisch ein Kunstwerk und erklär es.
Zeichne mit geschlossenen Augen ein Pferd. Alle dürfen gucken.
Sag: „Das ist doch gar kein Käse“ in drei Gefühlslagen.
Mach zehn Hampelmänner und lächle dabei wie in der Werbung.
Lass die Runde ein Wort aussuchen. Bau es unauffällig in deine nächsten drei Sätze ein.
Tausch mit jemandem den Platz, ohne ein Wort zu sagen.
Tu so, als hättest du gerade den Weltrekord im Sitzen geholt. Interview läuft.
Zeig deinen Triumphjubel für ein gefundenes Ladekabel.
Mach das Geräusch einer Tür, eines Mixers und einer Taube.
Schnipse, klatsch und stampf abwechselnd, immer schneller. 15 Sekunden.
Spiel einen Zaubertrick vor, der eindeutig keiner ist.
Erklär jemandem aus dem Mittelalter, was WLAN ist.
Bestell eine Pizza bei der Person rechts von dir. Mit absurden Extras.
Zähl bis 20, aber jede Zahl mit einer anderen Stimme.
Verhalte dich 30 Sekunden lang wie eine sehr alte Schildkröte.
Imitiere jemanden aus der Runde liebevoll. Die anderen raten.
Mach fünf Kniebeugen und erzähl dabei von deinem Traumurlaub.
Nimm einen Löffel oder Stift als Mikro und kündige dich selbst an.
Verabschiede dich feierlich von deinem letzten Snack.
Was war deine peinlichste Verwechslung?
Welches Essen verteidigst du gegen alle?
Was hast du als Kind geglaubt, das völliger Quatsch war?
Welche App öffnest du, ohne es zu merken?
Wovor hast du Angst, obwohl es albern ist?
Welches Lied kannst du komplett, gibst es aber ungern zu?
Was war dein schlechtestes Geschenk aller Zeiten?
Welche Regel aus deiner Kindheit fandest du total unfair?
Wen aus der Runde würdest du auf eine einsame Insel mitnehmen, und warum?
Was hast du zuletzt gegoogelt, das man erklären muss?
Welche Superkraft hättest du gern, aber nur dienstags?
Was ist das Älteste in deinem Kühlschrank?
Welcher Geruch macht dir sofort gute Laune?
Womit könntest du eine Stunde lang alle langweilen?
Welches Wort schreibst du immer noch falsch?
Was wäre der Titel deiner Lebensgeschichte?
Was hast du schon mal kaputt gemacht und verschwiegen?
Welches Kompliment hast du nie vergessen?
Welche Ausrede benutzt du am häufigsten?
Was kannst du richtig gut, obwohl es keiner braucht?
Welche Serie oder welchen Film findest du überschätzt?
Was war dein seltsamster Traum, an den du dich erinnerst?
Mit welchem Tier würdest du gern ein Gespräch führen?
Was würdest du tun, wenn heute alle Uhren stehen blieben?
Welchen Trend hast du mitgemacht und bereust ihn?
Wann hast du zuletzt so getan, als hättest du etwas verstanden?
Wer aus der Runde würde in einer Quizshow am weitesten kommen?
Was ist dein Trick gegen schlechte Laune?
Welches Schulfach würdest du sofort erfinden?
Was war das Mutigste, das du je gemacht hast?
Welche Kleinigkeit bringt dich sofort auf die Palme?
Was würdest du mit 100 Luftballons anstellen?
Welchen Spitznamen hattest du mal?
Was isst du in einer Kombination, die andere eklig finden?
Bei welchem Haushaltsgerät wärst du beleidigt, wenn es kündigt?
Welche Frage möchtest du nie wieder gestellt bekommen?
Was hast du dir selbst beigebracht?
Wann hast du zuletzt Tränen gelacht?
Welche Figur aus einem Kinderbuch wärst du?
Was war dein kürzestes Hobby?
Welche Erfindung fehlt der Welt noch?
Was bringst du zu jeder Party mit, außer dir selbst?
Womit hat dich jemand aus dieser Runde schon mal überrascht?
Was sammelst du heimlich, ohne es Sammeln zu nennen?
Welches Geräusch kannst du nicht ausstehen?
Was wäre dein Name als Pirat?
Welche Jahreszeit passt am besten zu deinem Charakter?
Was machst du anders als alle Menschen, die du kennst?
Worauf warst du als Kind richtig stolz?
Was würde dein Handy über dich erzählen?
Welche drei Dinge kämen in dein Museum?
Was hast du zuletzt verloren und nie wiedergefunden?
Welchen Rat hättest du mal besser befolgt?
Lass die Runde bis fünf zählen. So lange hast du Zeit für sechs Obstsorten.
Nenn in zehn Sekunden fünf Dinge, die man nicht essen sollte.
Bilde einen Satz, in dem jedes Wort mit demselben Buchstaben anfängt. Mindestens vier Wörter.
Reim spontan auf die Namen von zwei Personen hier.
Sag zu jeder Person hier, welches Gemüse sie wäre.`.split('\n');
// Lockvögel für „Letzter Finger“: Text, Fläche, Schrift. Nur echtes Grün heißt loslassen.
const RED=[['HALT!','#c8102e','#fff'],['NICHT LOSLASSEN!','#c8102e','#fff'],['GRÜN! Äh, rot.','#c8102e','#fff']];
const LURE=[['Gleich …','#ffe14d',DARK],['LOSBUDE','#ff9a3d',DARK],['Warte …','#1440b8','#fff'],['GRÜNKOHL','#7a3b12','#fff'],['LOS … er Zahn','#b0126e','#fff'],['Fast …','#ffe14d',DARK],['JETZT! Noch nicht.','#1440b8','#fff'],['LOCKER BLEIBEN','#ff86cb',DARK],['Juckt die Nase?','#33415c','#fff'],['3, 2, 1, Pause','#ff9a3d',DARK],['Hinter dir!','#1c1c28','#fff']];
const GREEN='#1fd655';
const rnd=n=>Math.floor(Math.random()*n),calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,num=x=>x.toFixed(2).replace('.',',');
const X='<svg viewBox="0 0 24 24" width="16" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>';
const eye=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#0c0c12" stroke-width="3"/><circle cx="${x+1}" cy="${y+2}" r="${r*.45}" fill="#0c0c12"/>`;
const wesen=(x,y,r,c,a='')=>`<g ${a}><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x-r*.42}" cy="${y-r*.85}" r="${r*.32}" fill="${c}"/><circle cx="${x+r*.42}" cy="${y-r*.85}" r="${r*.32}" fill="${c}"/>${eye(x-r*.42,y-r*.88,r*.23)}${eye(x+r*.42,y-r*.88,r*.23)}</g>`;
const ICON={
 eins:'<circle cx="32" cy="24" r="15" fill="#0c0c12"/><circle cx="9" cy="24" r="4"/><circle cx="55" cy="24" r="4"/>',
 teams:'<circle cx="14" cy="14" r="9" fill="#0c0c12"/><circle cx="14" cy="36" r="9" fill="#0c0c12"/><g fill="none" stroke="#0c0c12" stroke-width="4"><circle cx="50" cy="14" r="8"/><circle cx="50" cy="36" r="8"/><path d="M32 3v42"/></g>',
 reihe:'<path d="M3 45V30h18v15zM23 45V7h18v38zM43 45V20h18v25z" fill="#0c0c12"/>',
 pfote:'<path d="M32 22c9 0 17 9 17 16 0 9-9 8-17 8s-17 1-17-8c0-7 8-16 17-16z" fill="#0c0c12"/><circle cx="11" cy="21" r="6"/><circle cx="24" cy="9" r="7"/><circle cx="40" cy="9" r="7"/><circle cx="53" cy="21" r="6"/>'};
function css(){if(document.getElementById('css-finger'))return;const s=document.createElement('style');s.id='css-finger';s.textContent=`
.g-finger .gf-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.g-finger .gf-m{background:var(--c);color:#0c0c12;border-radius:18px;min-height:136px;padding:14px;text-align:left;display:flex;flex-direction:column;justify-content:flex-end;gap:4px;font-weight:500;font-size:15px;line-height:1.25}
.g-finger .gf-m svg{width:64px;height:48px;margin-bottom:auto}.g-finger .gf-m .big{font-size:25px}
.g-finger .gf-wide{grid-column:1/-1;min-height:88px;flex-direction:row;align-items:center;justify-content:flex-start;gap:14px}.g-finger .gf-wide svg{width:66px;height:62px;margin:0;flex:none}.g-finger .gf-wide .big{display:block;margin-bottom:4px}
.g-finger .seg [aria-pressed=true]{background:#ffe14d;color:#0c0c12}.g-finger .seg button{flex:1}
.g-finger .gf{position:fixed;inset:0;z-index:50;background:#0c0c12;overflow:hidden;touch-action:none;overscroll-behavior:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;color:#fff}
.g-finger .gf canvas.gf-c{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block}
.g-finger .gf-say{position:absolute;left:24px;right:24px;top:50%;transform:translateY(-50%);text-align:center;pointer-events:none;display:grid;gap:10px;justify-items:center}
.g-finger .gf-say .big{font-size:clamp(34px,11vw,58px)}.g-finger .gf-say.gf-huge .big{font-size:clamp(50px,17vw,92px)}
.g-finger .gf-say p{font-weight:700;max-width:330px}
.g-finger .gf-say button{pointer-events:auto;background:#0c0c12;color:#fff}
.g-finger .gf-card{background:#fff;color:#0c0c12;border-radius:18px;padding:18px;font-size:21px;line-height:1.3;font-weight:700;width:100%;max-width:400px;box-sizing:border-box}
.g-finger .gf-x{position:absolute;z-index:2;top:calc(8px + env(safe-area-inset-top));right:10px;min-height:44px;background:#0c0c12;color:#fff;border:2px solid rgba(255,255,255,.55);font-size:15px;display:flex;align-items:center;gap:7px;padding:4px 12px}
.g-finger .gf-low{position:absolute;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom));display:flex;justify-content:center;pointer-events:none}.g-finger .gf-low button{pointer-events:auto;background:#2a2a38;color:#fff;font-size:16px}
.g-finger .gf-w{display:flex;flex-direction:column;gap:14px;padding:calc(62px + env(safe-area-inset-top)) 16px calc(18px + env(safe-area-inset-bottom));overflow-y:auto;touch-action:pan-y;transition:background .35s}
.g-finger .gf-w>*{width:100%;max-width:560px;margin-inline:auto}
.g-finger .gf-w .btn{flex:none;margin-top:auto}
.g-finger .gf-w canvas{width:min(100%,360px,56vh);aspect-ratio:1;display:block;touch-action:manipulation}
.g-finger .gf-res{display:grid;gap:12px;text-align:center;justify-items:center}
.g-finger .gf-w.gf-lit .btn{background:#0c0c12;color:#fff}.g-finger .gf-w.gf-lit{color:#0c0c12}
.g-finger .gf-res button{background:#0c0c12;color:#fff}
.g-finger .gf-cols{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;align-items:start}.g-finger .gf-cols>div{background:var(--c);color:#0c0c12;border-radius:16px;padding:14px 10px;font-weight:700;font-size:19px;overflow-wrap:anywhere}
.g-finger .gf-ord{list-style:none;margin:0;padding:0;width:100%;display:grid;gap:5px;text-align:left}.g-finger .gf-two{grid-template-rows:repeat(var(--r),auto);grid-auto-flow:column;grid-template-columns:1fr 1fr}.g-finger .gf-two li{align-items:center;min-height:44px;gap:6px;line-height:1.1;overflow-wrap:anywhere;padding:4px 8px}.g-finger .gf-two li b{flex:none}
.g-finger .gf-ord li{background:var(--c);color:#0c0c12;border-radius:10px;padding:4px 12px;font-weight:700;display:flex;gap:12px;font-size:18px}.g-finger .gf-ord b{min-width:24px}
`;document.head.append(s)}
Rabatz.register({id:'finger',daten:()=>[['Mutproben',[['finger',DARES]]]],title:'Fingerwahl',tag:'Finger aufs Handy, und das Schicksal sucht jemanden aus.',min:2,max:16,color:'#0c0c12',ink:'#ffffff',accent:'#ffe14d',on:'#1c0a12',words:'auswahl wer fängt an los zufall auslosen losen glücksrad wer zuerst',
art:`<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="#ffe14d"><g class="m" style="--t:scale(1.09);--o:100px 92px;--d:2.4s"><circle cx="100" cy="92" r="62" stroke-width="5" opacity=".7"/></g><g class="m" style="--t:scale(1.12);--o:100px 92px;--d:2.4s;--w:-.4s"><circle cx="100" cy="92" r="80" stroke-width="3" opacity=".35"/></g></g><g class="m" style="--t:translate(4px,-3px);--d:2.9s">${wesen(34,46,19,'#4db8ff')}</g><g class="m" style="--t:translate(-3px,5px);--d:3.5s">${wesen(168,52,17,'#3ddc97')}</g><g class="m" style="--t:translate(5px,3px);--d:3.1s;--w:-1s">${wesen(30,152,16,'#ff86cb')}</g><g class="m" style="--t:translate(-5px,-4px);--d:2.6s;--w:-.7s">${wesen(172,146,19,'#ff6b5e')}</g>${wesen(100,92,46,'#ffe14d')}<path d="M84 200v-92q0-17 16-17t16 17v34q22 1 26 18l3 40z" fill="#f3bd8b" stroke="#0c0c12" stroke-width="4" stroke-linejoin="round"/><path d="M91 107q1-9 9-9t9 9v7H91z" fill="#ffe9d6"/><path d="M92 148h16" stroke="#0c0c12" stroke-width="3" stroke-linecap="round"/></svg>`,
rules:['Handy flach auf den Tisch, alle legen einen Finger auf und lassen ihn liegen.','Nach kurzer Ruhe wird es spannend, dann wählt das Handy aus.','iPhones erkennen höchstens fünf Finger. Für mehr Leute gibt es das Glücksrad mit euren Namen.','Letzter Finger: Nur bei Grün loslassen. Wer sich locken lässt oder zu langsam ist, fliegt raus.'],
start(ctx){css();
 const root=ctx.root,names=ctx.players;
 const S=Object.assign({view:'menu',mode:'eins',rad:names.length>5,left:null,dare:null,w:null},ctx.saved);
 let stopView=()=>{};ctx.onEnd(()=>stopView());
 const go=v=>{stopView();stopView=()=>{};S.view=v;ctx.save(S);v==='field'?field():v==='wheel'?wheel():menu()};
 root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||ctx.dead)return;const d=b.dataset;
  if(d.m){S.mode=d.m;S.dare=S.w=S.left=null;go(d.m!=='letzter'&&S.rad?'wheel':'field')}
  else if(d.rad){S.rad=d.rad==='1';ctx.save(S);menu()}
  else if('quit'in d){S.dare=S.w=S.left=null;go('menu')}
  else if('other'in d)ctx.exit();
  else if('towheel'in d){S.dare=S.w=null;go('wheel')}});

 function menu(){root.innerHTML=`<h2>Finger bereit?</h2><div class="seg" role="group" aria-label="Womit auswählen"><button data-rad="0" aria-pressed="${!S.rad}">Finger (bis 5)</button><button data-rad="1" aria-pressed="${!!S.rad}">Glücksrad</button></div>
<div class="gf-tiles">${Object.entries(MODES).map(([k,m])=>`<button class="gf-m" data-m="${k}" style="--c:${m[2]}"><svg viewBox="0 0 64 48" aria-hidden="true">${ICON[k]}</svg><span class="big">${m[0]}</span>${m[1]}</button>`).join('')}
<button class="gf-m gf-wide" data-m="letzter" style="--c:#fff"><svg viewBox="0 0 66 62" aria-hidden="true"><rect x="19" y="1" width="28" height="60" rx="10" fill="#0c0c12"/><circle cx="33" cy="12" r="7" fill="#ff6b5e"/><circle cx="33" cy="31" r="7" fill="#ffe14d"/><circle cx="33" cy="50" r="7" fill="${GREEN}"/></svg><span><span class="big">Letzter Finger</span>Nur bei Grün loslassen. 2 bis 5 Leute.</span></button></div><button class="link" data-other>Anderes Spiel</button>`}

 /* ---------- Fingerfeld ---------- */
 function field(){
  root.innerHTML=`<div class="gf"><canvas class="gf-c"></canvas><div class="gf-say" role="status"></div><div class="gf-low"></div><button class="gf-x" data-quit>${X}Beenden</button></div>`;
  const box=root.querySelector('.gf'),cv=box.querySelector('canvas'),g=cv.getContext('2d'),sayEl=box.querySelector('.gf-say'),low=box.querySelector('.gf-low');
  const last=S.mode==='letzter',ptr=new Map(),quiet=calm(),now=()=>performance.now();
  let dots=[],st='gather',T=[],W=0,H=0,R=60,bg=DARK,settleT=0,tenseT=0,doneT=0,flood=null,win=null,outs=[],live=[],greenT=0,shift=rnd(PAL.length),raf,gone=[],note=0;
  const later=(ms,f)=>T.push(setTimeout(()=>{if(!ctx.dead)f()},ms)),halt=()=>{T.forEach(clearTimeout);T=[]};
  const size=()=>{const q=Math.min(2,devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;cv.width=W*q;cv.height=H*q;g.setTransform(q,0,0,q,0,0);R=Math.max(54,Math.min(88,Math.min(W,H)*.165))};
  const say=(big,sub='',o={})=>{sayEl.innerHTML=`<div class="big">${big}</div>${o.card?`<div class="gf-card">${esc(o.card)}</div><button data-next>Andere Aufgabe</button>`:''}${sub?`<p>${sub}</p>`:''}`;
   sayEl.style.color=o.ink||'#fff';sayEl.classList.toggle('gf-huge',!!o.huge);
   // Text dorthin, wo keine Finger liegen
   let y=.5;if(o.away&&dots.length){const z=o.card?[.3,.72]:[.24,.5,.78];y=z.map(v=>[v,Math.min(...o.away.map(d=>Math.abs(d.y/H-v)))]).sort((a,b)=>b[1]-a[1])[0][0]}
   sayEl.style.top=y*100+'%';if(o.pop!==false&&!quiet)sayEl.firstChild.animate([{transform:'scale(.8)'},{transform:'scale(1.07)',offset:.6},{transform:'none'}],{duration:260,easing:'ease-out'})};
  const lowBtn=()=>{low.innerHTML=st!=='gather'||ptr.size?'':last?(S.left?'<button data-fresh>Neue Partie</button>':''):'<button data-towheel>Mehr als fünf? Zum Glücksrad</button>'};
  const colour=()=>{const used=new Set([...ptr.values()].map(d=>d.c));for(let i=0;i<PAL.length;i++){const c=PAL[(shift+i)%PAL.length];if(!used.has(c))return c}return PAL[rnd(PAL.length)]};
  const drop=d=>{const i=dots.indexOf(d);if(i>=0){dots.splice(i,1);d.goneT=now();gone.push(d)}};

  function settle(){halt();st='gather';settleT=0;tenseT=0;bg=DARK;const n=dots.length,need=last&&S.left?S.left:0,ok=need?n===need:n>1;
   const tell=()=>{if(need&&n!==need)n>need?say('Zu viele!',`Nur noch ${need} sind im Spiel.`):say(n?`Noch ${need-n}`:`Noch ${need} im Spiel`,n?'Es fehlen noch Finger.':'Alle, die noch drin sind: Finger drauf!');
    else if(!n)say(last?'Letzter Finger':'Finger drauf!',last?'Alle legen einen Finger auf. Loslassen erst bei Grün!':S.mode==='pfote'?'Alle legen einen Finger auf. Eine Pfote wird heiß.':'Alle legen einen Finger auf und lassen ihn liegen.');
    else if(n===1)say('Noch jemand?','Ab zwei Fingern geht es los.',{pop:false});
    else say(`${n} dabei`,'Liegen lassen …',{pop:false})};
   note>now()?later(note-now(),tell):tell();
   if(ok){settleT=now();later(2500,last?lead:tense)}lowBtn()}
  function newRound(){note=0;flood=null;win=null;outs=[];S.dare=null;ctx.save(S);shift=rnd(PAL.length);dots=[...ptr.values()];const used=new Set();
   for(const d of dots){d.fresh=d.late=d.out=d.badge=d.dim=false;d.up=null;if(used.has(d.c))d.c=PAL.find(c=>!used.has(c))||d.c;used.add(d.c)}settle()}
  function tense(){st='tense';tenseT=now();say('Wen trifft es?','',{pop:false});const D=2600;let t=0;while(t<D){const k=t/D;later(t,()=>{beep(150+k*k*760,90,'triangle',.08+k*.12);if(k>.5)buzz(12)});t+=230-165*k}later(D,choose)}
  function choose(){st='cut';sayEl.innerHTML='';halt();const n=dots.length;
   if(S.mode==='teams'){const o=shuffle(dots),a=rnd(2);o.forEach((d,i)=>d.team=(i+a)%2);
    for(let i=0;i<4;i++)later(i*260,()=>{dots.forEach((d,j)=>d.c=TEAM[(i+j)%2][1]);sound.tick()});
    return later(1100,()=>{dots.forEach(d=>{d.c=TEAM[d.team][1];d.badge=TEAM[d.team][0];d.hit=now()});sound.good();done();
     const c=[0,1].map(t=>dots.filter(d=>d.team===t).length);say('Teams stehen!',`Gelb ${c[0]}, Blau ${c[1]}. Nochmal? Finger drauf.`,{away:dots})})}
   if(S.mode==='reihe'){shuffle(dots).forEach((d,i)=>later(250+i*480,()=>{d.badge=String(i+1);d.hit=now();beep(440*2**(i/6),160,'triangle',.16);buzz(20)}));
    return later(400+n*480,()=>{sound.good();done();say('So wird gespielt!','Nochmal? Finger drauf.',{away:dots})})}
   win=dots[rnd(n)];const lose=shuffle(dots.filter(d=>d!==win)),step=Math.min(430,1500/lose.length);
   lose.forEach((d,i)=>later(200+i*step,()=>{d.out=true;drop(d);sound.pop()}));
   later(200+lose.length*step+350,()=>{dots=[win];boom(win);
    if(S.mode==='pfote')dare();else say(['Du bist es!','Erwischt!','Du bist dran!'][rnd(3)],'Nochmal? Einfach wieder Finger auflegen.',{ink:DARK,away:dots})})}
  function boom(d){flood={x:d.x,y:d.y,c:d.c,t:now()};d.win=true;[330,440,660,880].forEach((f,i)=>later(i*70,()=>beep(f,i>2?420:90,'square',.12)));buzz([60,40,160]);fx.shake(sayEl);done()}
  function done(){st='done';doneT=now();later(1050,fresh)}
  const fresh=()=>{if(['done','rend'].includes(st)&&now()-doneT>1000&&[...ptr.values()].filter(d=>d.fresh).length>1)newRound()};
  function dare(again){S.dare={t:draw('finger',DARES),c:win?win.c:S.dare.c};ctx.save(S);showDare(again)}
  const showDare=()=>say('Heiße Pfote!','Nächste Runde: Zwei Finger auflegen reicht.',{ink:DARK,card:S.dare.t,away:dots.length?[dots[0]]:null});
  const spoil=(t,s,ms=1700)=>{win=null;flood=null;gone=[];dots=[...ptr.values()];dots.forEach(d=>{d.badge=d.out=d.dim=d.late=d.fresh=false;d.up=null});sound.bad();say(t,s);note=now()+ms;settle()};

  /* Letzter Finger */
  function lead(){st='lead';settleT=0;live=[...dots];say('Liegen lassen!','Nur bei Grün loslassen.');sound.pop();
   const seq=shuffle([RED[rnd(3)],...shuffle([...LURE,...RED]).slice(0,1+rnd(5))]);later(1300,()=>{st='live';S.left=live.length;ctx.save(S);lure(seq,0)})}
  function lure(seq,i){if(i>=seq.length)return green();const[t,c,ink]=seq[i];bg=c;say(t,'',{ink,huge:true});beep([220,520,780,340][rnd(4)],90,'triangle',.16);buzz(20);later(750+rnd(1500),()=>lure(seq,i+1))}
  function green(){st='green';bg=GREEN;greenT=now();say('LOSLASSEN!','',{ink:DARK,huge:true});beep(990,260,'square',.16);buzz(90)}
  function judge(){const o=[...live].sort((a,b)=>(a.up??1/0)-(b.up??1/0)),z=o.at(-1),y=o.at(-2);
   if(z.up!=null&&z.up-y.up<=1)return roundEnd([],'Fotofinish!','Zwei waren gleich langsam. Niemand fliegt.');
   roundEnd([z],'Zu langsam!',`Der schnellste Finger brauchte ${num(Math.max(0,o[0].up-greenT)/1000)} s.`)}
  function early(){if(outs.length>=live.length)return roundEnd([],'Alle reingefallen!','Die Runde zählt nicht.');roundEnd(outs,outs.length>1?`${outs.length} reingefallen!`:'Reingefallen!','Das war nicht Grün.')}
  function roundEnd(o,t,s){halt();dots=[...live];o.forEach(d=>d.out=true);dots.forEach(d=>d.dim=!d.out&&o.length>0);const left=live.length-o.length;
   if(left===1){const w=live.find(d=>!d.out);dots=[w];w.dim=false;S.left=null;ctx.save(S);bg=DARK;boom(w);fx.confetti();sound.win();return say('Gewonnen!','Alle anderen sind raus. Neue Partie: Alle wieder auflegen.',{ink:DARK,away:dots})}
   bg=DARK;S.left=left;ctx.save(S);st='rend';doneT=now();if(o.length){sound.boom();buzz(200)}else sound.good();later(1050,fresh);
   say(t,`${s} ${o.length?`Noch ${left} im Spiel.`:''} Loslassen, dann ${o.length?'legen die Übrigen':'legen alle'} wieder auf.`,{away:dots})}

  /* Eingabe */
  const isBtn=e=>e.target.closest?.('button');
  function down(e){if(isBtn(e)||(e.pointerType==='mouse'&&e.button))return;const b=box.getBoundingClientRect(),d={x:e.clientX-b.left,y:e.clientY-b.top,c:colour(),t:now()};ptr.set(e.pointerId,d);
   try{cv.setPointerCapture(e.pointerId)}catch{}
   if(st==='gather'||st==='tense'||st==='lead'){dots.push(d);beep(300+dots.length*90,90,'triangle',.15);buzz(15);settle()}
   else if(st==='done'||st==='rend'){d.fresh=true;beep(380,70,'triangle',.12);fresh()}
   else d.late=true}
  function move(e){const d=ptr.get(e.pointerId);if(!d||d.win)return;const b=box.getBoundingClientRect();d.x=e.clientX-b.left;d.y=e.clientY-b.top}
  function up(e){const d=ptr.get(e.pointerId);if(!d)return;const many=ptr.size,cancel=e.type==='pointercancel';ptr.delete(e.pointerId);
   if(d.late||d.fresh)return;
   if(cancel&&!['done','rend'].includes(st)){ // Das System hat Finger verworfen, meist weil es zu viele sind
    if(many>=5)return spoil('Zu viele Finger',`Dieses Handy erkennt höchstens fünf.${last?'':' Nehmt das Glücksrad.'}`,5000);
    if(st==='gather'){drop(d);return settle()}
    return d.out&&st==='cut'?0:spoil('Hoppla!','Das Handy hat Finger verloren. Niemand ist raus, legt nochmal auf.',3000)}
   if(st==='gather'){drop(d);settle()}
   else if(st==='tense'||st==='lead'){drop(d);spoil('Zu früh!','Da hat jemand losgelassen. Alles auf Anfang.')}
   else if(st==='cut'){if(win&&!d.out){drop(d);spoil('Gekniffen!','Erst loslassen, wenn jemand feststeht. Nochmal!')}}
   else if(st==='live'||st==='oops'){d.up=e.timeStamp;d.out=true;outs.push(d);if(st==='live'){st='oops';halt();sound.bad();later(350,early)}}
   else if(st==='green'){d.up=e.timeStamp;d.dim=true;sound.pop();if(live.filter(x=>x.up!=null).length===live.length-1)later(60,judge)}}
  const lost=()=>{if(!document.hidden)return;ptr.clear();if(!['done','rend'].includes(st)){dots=[];outs=[];win=null;settle()}};
  const no=e=>{if(!isBtn(e)&&e.cancelable)e.preventDefault()};
  box.addEventListener('pointerdown',down);box.addEventListener('pointermove',move);box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
  for(const n of['touchstart','touchmove','touchend','gesturestart','contextmenu','selectstart'])box.addEventListener(n,no,{passive:false});
  box.addEventListener('click',e=>{const b=isBtn(e);if(!b)return;if('next'in b.dataset)dare(true);if('fresh'in b.dataset){S.left=null;ctx.save(S);settle()}});
  addEventListener('resize',size);document.addEventListener('visibilitychange',lost);

  /* Zeichnen */
  function creature(d,t,o={}){const age=t-d.t;let s=quiet?1:age<260?1.12*Math.sin(Math.min(1,age/260)*1.9)/Math.sin(1.9)*.9:1;if(!quiet)s*=1+.05*Math.sin(t/260+d.x);
   if(d.hit&&!quiet)s*=1+.35*Math.max(0,1-(t-d.hit)/260);if(o.k!=null)s*=1+o.k*.5;let x=d.x,y=d.y,k=0;
   if(tenseT){k=Math.min(1,(t-tenseT)/2600);if(!quiet){x+=(Math.random()-.5)*20*k;y+=(Math.random()-.5)*20*k;s*=1+.12*k}}
   const r=R*s,base=(d.dim?.3:1)*(o.k!=null?1-o.k:1);g.save();
   if(o.k==null&&!d.dim)for(let i=0;i<3;i++){const p=quiet?(i+1)/4:((t-d.t)/(1700-1000*k)+i/3)%1;g.globalAlpha=(1-p)*.55;g.strokeStyle=o.ring||d.c;g.lineWidth=5*(1-p)+1;g.beginPath();g.arc(x,y,r*(1+p*1.15),0,7);g.stroke()}
   g.globalAlpha=base;const c=(cx,cy,q,f)=>{g.beginPath();g.arc(cx,cy,q,0,7);g.fillStyle=f;g.fill()};
   for(const q of[-1,1])c(x+q*r*.42,y-r*.85,r*.32+3,DARK);c(x,y,r+3,DARK);for(const q of[-1,1])c(x+q*r*.42,y-r*.85,r*.32,d.c);c(x,y,r,d.c);
   const blink=!quiet&&!k&&(t+d.x*37)%3100<120;for(const q of[-1,1]){const ex=x+q*r*.42,ey=y-r*.88;if(d.out||blink){g.strokeStyle=DARK;g.lineWidth=4;g.lineCap='round';g.beginPath();const a=r*.13;if(d.out){g.moveTo(ex-a,ey-a);g.lineTo(ex+a,ey+a);g.moveTo(ex+a,ey-a);g.lineTo(ex-a,ey+a)}else{g.moveTo(ex-a,ey);g.lineTo(ex+a,ey)}g.stroke()}
    else{c(ex,ey,r*(.23+.05*k),'#fff');const l=quiet?0:Math.sin(t/(700-560*k)+d.y)*r*.08;c(ex+l,ey+r*.03,r*(.11-.03*k),DARK)}}
   if(settleT&&st==='gather'){g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(x,y,r+9,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,(t-settleT)/2500));g.stroke()}
   if(d.badge){const lim=x>W-170?84:34,hi=y-R*1.7,by=hi<lim-34?y+R*1.5:Math.max(lim,hi);g.font='400 34px Anton,Impact,sans-serif';const w=Math.max(54,g.measureText(d.badge).width+26),bx=Math.max(w/2+6,Math.min(W-w/2-6,x));g.fillStyle='#fff';g.beginPath();g.roundRect?g.roundRect(bx-w/2,by-26,w,52,14):g.rect(bx-w/2,by-26,w,52);g.fill();g.fillStyle=DARK;g.textAlign='center';g.textBaseline='middle';g.fillText(d.badge,bx,by+2)}
   g.restore()}
  function frame(){raf=requestAnimationFrame(frame);const t=now();g.globalAlpha=1;g.fillStyle=bg;g.fillRect(0,0,W,H);
   if(st==='gather'&&!dots.length&&!flood){g.strokeStyle=last?GREEN:'#ffe14d';for(let i=0;i<4;i++){const p=quiet?(i+1)/5:(t/3800+i/4)%1;g.globalAlpha=(1-p)*.4;g.lineWidth=4;g.beginPath();g.arc(W/2,H/2,110+p*Math.max(W,H)*.5,0,7);g.stroke()}g.globalAlpha=1}
   if(st==='green'){g.strokeStyle='#fff';g.lineWidth=16;g.strokeRect(8,8,W-16,H-16)}
   if(flood){const k=quiet?1:Math.min(1,(t-flood.t)/520);g.fillStyle=flood.c;g.beginPath();g.arc(flood.x,flood.y,R+Math.hypot(W,H)*k*k*(3-2*k),0,7);g.fill()}
   gone=gone.filter(d=>t-d.goneT<240);if(!quiet)gone.forEach(d=>creature(d,t,{k:(t-d.goneT)/240}));
   dots.forEach(d=>creature(d,t,d.win?{ring:DARK}:{}));for(const d of ptr.values())if(d.fresh)creature(d,t)}
  stopView=()=>{halt();cancelAnimationFrame(raf);removeEventListener('resize',size);document.removeEventListener('visibilitychange',lost)};
  size();if(S.dare){flood={x:W/2,y:H/2,c:S.dare.c,t:0};st='done';doneT=-2e3;showDare()}else settle();frame()}

 /* ---------- Glücksrad ---------- */
 function wheel(){
  root.innerHTML=`<div class="gf gf-w"><button class="gf-x" data-quit style="width:auto">${X}Beenden</button><canvas width="720" height="720" role="img" aria-label="Glücksrad mit euren Namen"></canvas><div class="gf-res" role="status"></div><button class="btn" data-spin>Drehen</button></div>`;
  const box=root.querySelector('.gf-w'),cv=box.querySelector('canvas'),g=cv.getContext('2d'),res=box.querySelector('.gf-res'),btn=box.querySelector('.btn');
  const n=names.length,A=Math.PI*2/n,col=i=>PAL[i===n-1&&n%9===1&&n>1?4:i%9];let ang=-Math.PI/2-A/2,raf,busy=false,kick=0;
  function paint(){g.clearRect(0,0,720,720);g.save();g.translate(360,372);g.rotate(ang);
   for(let i=0;i<n;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,330,i*A,(i+1)*A);g.closePath();g.fillStyle=col(i);g.fill();g.strokeStyle=DARK;g.lineWidth=5;g.stroke();
    g.save();g.rotate((i+.5)*A);g.fillStyle=DARK;g.textAlign='right';g.textBaseline='middle';let f=n>10?34:44;const w=()=>{g.font=`700 ${f}px Barlow,"Helvetica Neue",Arial,sans-serif`;return g.measureText(names[i].name).width};while(w()>210&&f>18)f-=2;g.fillText(names[i].name,288,0);g.restore()}
   g.restore();g.beginPath();g.arc(360,372,52,0,7);g.fillStyle=DARK;g.fill();for(const q of[-1,1]){g.beginPath();g.arc(360+q*19,366,16,0,7);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(360+q*19+Math.cos(ang*2)*6,366+Math.sin(ang*2)*6,7,0,7);g.fillStyle=DARK;g.fill()}
   g.save();g.translate(360,8);g.rotate(-kick*.35);g.beginPath();g.moveTo(-32,0);g.lineTo(32,0);g.lineTo(0,74);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=7;g.strokeStyle=DARK;g.stroke();g.restore()}
  function show(){const r=S.w;cv.hidden=false;cv.style.display='';box.style.background=DARK;box.classList.remove('gf-lit');res.innerHTML='';if(!r){res.innerHTML=`<p class="big" style="font-size:30px">${MODES[S.mode][0]}</p>`;return}
   if(r.dare||r.teams||r.order)cv.style.display='none';
   if(r.teams)res.innerHTML=`<p class="big" style="font-size:36px">Teams stehen!</p><div class="gf-cols">${r.teams.map((t,i)=>`<div style="--c:${TEAM[i][1]}"><p class="big">Team ${TEAM[i][0]}</p>${t.map(esc).join('<br>')}</div>`).join('')}</div>`;
   else if(r.order)res.innerHTML=`<p class="big" style="font-size:36px">So wird gespielt!</p><ol class="gf-ord${n>8?' gf-two':''}" style="--r:${Math.ceil(n/2)}">${r.order.map(i=>`<li style="--c:${col(i)}"><b>${r.order.indexOf(i)+1}</b>${esc(names[i].name)}</li>`).join('')}</ol>`;
   else{box.style.background=r.c;box.classList.add('gf-lit');res.innerHTML=`<p class="big" style="font-size:clamp(38px,12vw,60px)">${esc(r.name)}</p>${r.dare?`<div class="gf-card">${esc(r.dare)}</div><button data-next>Andere Aufgabe</button>`:'<b>Du bist es!</b>'}`}}
  function spin(){if(busy)return;busy=true;btn.disabled=true;S.w=null;ctx.save(S);show();box.scrollTop=0;
   const i=rnd(n),D=calm()?900:4300,from=ang,aim=-Math.PI/2-(i+.18+Math.random()*.64)*A,full=Math.PI*2,to=aim+full*Math.ceil((from-aim)/full+(calm()?0:5)),t0=performance.now();let seg=null;
   (function f(){if(ctx.dead)return;const t=performance.now(),k=Math.min(1,(t-t0)/D);ang=from+(to-from)*(1-(1-k)**3.4);kick*=.86;const s=Math.floor((ang+Math.PI/2)/A);if(s!==seg){seg=s;kick=calm()?0:1;beep(520+k*420,30,'triangle',.12)}paint();
    if(k<1)raf=requestAnimationFrame(f);else end(i)})()}
  function end(i){ang%=Math.PI*2;kick=0;paint();const all=names.map((_,j)=>j);
   if(S.mode==='teams'){const o=shuffle(all),h=rnd(2)?Math.ceil(n/2):Math.floor(n/2);S.w={teams:[o.slice(0,h),o.slice(h)].map(t=>t.map(j=>names[j].name))}}
   else if(S.mode==='reihe')S.w={order:[i,...shuffle(all.filter(j=>j!==i))]};
   else S.w={name:names[i].name,c:col(i),dare:S.mode==='pfote'?draw('finger',DARES):null};
   ctx.save(S);buzz([40,30,120]);sound.good();fx.confetti(40);
   T=setTimeout(()=>{if(ctx.dead)return;busy=false;btn.disabled=false;show();fx.pop(res)},S.mode==='eins'?0:650)}
  let T;btn.onclick=cv.onclick=spin;
  box.addEventListener('click',e=>{if(e.target.closest('[data-next]')){S.w.dare=draw('finger',DARES);ctx.save(S);show();fx.pop(res)}});
  stopView=()=>{cancelAnimationFrame(raf);clearTimeout(T)};paint();show()}

 go(['field','wheel'].includes(S.view)?S.view:'menu')}
});
})();
