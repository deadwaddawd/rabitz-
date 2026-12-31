(()=>{
const {esc,draw,sound,fx,store}=Rabatz;
const LEICHT='Banane Pizza Pinguin Ananas Tomate Auto Oma Opa Kino Sofa Lampe Regen Sonne Käse Hase Kamel Melone Gitarre Hamster Papagei Rakete Limonade Schokolade Kartoffel Tiger Elefant Giraffe Krokodil Telefon Computer Kaffee Kakao Marmelade Nudeln Salat Gurke Paprika Zitrone Erdbeere Kirsche Wasser Feuer Vulkan Insel Urlaub Koffer Hotel Taxi Fahrrad Bagger Traktor Roboter Zauberer Pirat Ritter König Prinzessin Drache Einhorn Gespenst Vampir Monster Clown Zirkus Trompete Klavier Trommel Disco Karneval Silvester Weihnachten Ostern Geburtstag Luftballon Kuchen Torte Pudding Waffel Döner Ketchup Mayonnaise Spinat Brokkoli Knoblauch Zwiebel Igel Biene Schnecke Kuh Esel Affe Löwe Flamingo Delfin Möwe Spinne Kaktus Blume Garten Fenster Badewanne Toilette Zahnbürste Seife Pullover Mütze Socke Sandale Brille Fußball Tennis Karate Polizei Feuerwehr Bürgermeister Astronaut Mama Papa Baby Lasso Domino Konfetti Mikado Pyjama Safari Känguru'.split(' ');
const MITTEL=`Wo ist die Fernbedienung
Ich habe nichts angestellt
Das Klopapier ist alle
Morgen gehe ich joggen
Käsekuchen macht glücklich
Der Papagei verrät alles
Bitte einmal volltanken
Achtung, frisch gestrichen
Mein Wecker hasst mich
Zwei Kugeln Schokolade
Die Socke ist weg
Das war der Nachbar
Schnitzel mit Pommes
Wer hat hier gepupst
Ich bin ein Superheld
Der Aufzug steckt fest
Heute ist Badetag
Ein Pinguin im Kühlschrank
Der Bus ist weg
Ich kann das erklären
Drei Bananen im Rucksack
Das Einhorn hat Schnupfen
Wir fahren nach Italien
Gib mir mein Handy
Alles Gute zum Geburtstag
Hier riecht es komisch
Ich will nach Hause
Nudeln ohne alles
Schlaf gut, kleiner Drache
Mir ist total langweilig
Das Schaf fährt Fahrrad
Noch fünf Minuten, bitte
Gestern war alles besser
Der Kaffee ist kalt
Meine Haare sitzen perfekt
Ein Elefant im Fahrstuhl
Vorsicht, bissiger Hamster
Wer zuletzt lacht
Leise, das Baby schläft
Tomaten auf den Augen
Der Zug hat Verspätung
Mein Opa ist Pirat
Frohes neues Jahr
Der Schneemann schwitzt
Hände hoch, Keksdiebe
Ich liebe Montage
Die Rechnung, bitte
Der Frosch küsst zurück
Wer klaut hier Gabeln
Bitte nicht füttern
Ich habe Rücken
Heute gibt es Erbsensuppe
Die Ampel ist beleidigt
Unser Lehrer kann zaubern
Ein Kamel am Kiosk
Warte, ich ziehe um
Alle Mann an Deck
Meine Brille sucht mich
Der Wal singt schief
Kaugummi klebt im Haar
Die Kuh macht muh
Ich nehme die Treppe
Wo wohnt der Osterhase
Das Baby hat gelacht
Mir fehlt ein Knopf
Lass uns tanzen gehen
Die Oma fährt Motorrad
Ein Gespenst im Keller
Kannst du das lesen
Der Drucker streikt wieder
Marmelade auf der Tastatur
Das ist mein Handtuch
Sag niemals nie
Das Krokodil putzt Zähne
Heute koche ich nichts
Ein Döner mit allem
Die Katze hat gewonnen
Mein Bett vermisst mich
Der Clown hat Urlaub
Rote Ampel, grüne Welle
Schokolade ist auch Gemüse
Der Computer sagt nein
Morgen räume ich auf
Mama, mir ist schlecht
Sind wir bald da
Ein Zwerg fährt Bagger
Die Banane ist krumm
Hast du mal Feuer
Ich glaube, es hackt
Zwei Eier im Glas
Kein Bier vor vier
Bring bitte Milch mit
Eine Giraffe im Cabrio
Ich bin gleich da
Der Mülleimer ist voll
Wackelpudding am Montag
Meine Schwester ist schuld
Der Vulkan hat Husten
Das Monster will kuscheln
Noch ein Stück Torte
Ich kündige im Sommer
Der Lehrer hat verschlafen
Mein Zeh tut weh
Wir sind die Guten
Gute Nacht, Marie
Das Radio lügt
Eine Ente im Schwimmbad
Der Chef singt Schlager
Der Pirat hat Heimweh
Mir ist so heiß
Oma hat den Schlüssel
Das Eis schmilzt
Ich will ein Autogramm
Rate mal, wer kommt
Der Roboter braucht Liebe
Flieg nicht so hoch
Wo ist der Ausgang
Der Bademeister pfeift
Bitte lächeln
Zehn kleine Kobolde
Alles hat ein Ende
Mein Nachbar übt Trompete
Der Bär will Honig
Die Lampe flackert
Das war nicht abgemacht
Ein Ritter ohne Pferd
Der Koch isst Fertigpizza
Zurück an die Arbeit
Die Pommes sind versalzen`.split('\n');
const SCHWER=`Der Hund hat meine Pizza gefressen
Oma tanzt auf dem Tisch
Mein Goldfisch heißt Günther
Kartoffelsalat zum Frühstück
Mach mal das Licht aus
Tante Gerda kommt zu Besuch
Der König trägt Badelatschen
Die Gurke war zu laut
Der Staubsauger ist beleidigt
Das macht zwölf Euro neunzig
Ich singe unter der Dusche
Der Toaster spricht mit mir
Du hast da was am Kinn
Mein Rasen ist zu grün
Das Sofa gehört dem Kater
Zwiebeln machen mich traurig
Der Weihnachtsmann kommt zu früh
Das Brot war gestern frisch
Fünf Euro für ein Eis
Opa schnarcht wie ein Bär
Regenwürmer tragen keine Hüte
Der Mond ist aus Käse
Ich hätte gern ein Pony
Der Igel braucht einen Kamm
Lieber zu spät als nie
Vampire mögen keinen Knoblauch
Zum Nachtisch gibt es Pudding
Der Hamster plant einen Ausbruch
Wir haben kein Brot mehr
Meine Tante sammelt Gartenzwerge
Zieh dir eine Jacke an
Wer hat an der Uhr gedreht
Bitte nicht auf den Teppich
Nachts sind alle Katzen grau
Ich habe es dir gesagt
Die Möwe hat mein Fischbrötchen
Alle Vögel sind schon da
Der Schrank passt nicht rein
Vier Käse auf einer Pizza
Das Faultier hat es eilig
Der Kuchen ist noch heiß
Mein Handy ist im Klo
Unter dem Bett wohnt jemand
Papa tanzt wie ein Roboter
Der Regenschirm ist im Bus
Die Zahnfee macht Überstunden
Der Esel nennt sich zuerst
Das Pferd frisst keinen Salat
Schalte bitte den Ton aus
Sonnencreme nicht vergessen
Da ist ein Haar in der Suppe
Der Pilot sucht seinen Hut
Die Schnecke überholt links
Lass das, ich hasse das
Ein Schwein in Gummistiefeln
Achtung, die Türen schließen
Der Kaktus umarmt niemanden
Pass auf die Stufe auf
Vor dem Essen Hände waschen
Der Zauberer hat Schluckauf
Heute bleibt die Küche kalt
Die Spinne wohnt jetzt hier
Knoblauch hilft gegen alles
Das Hemd ist zu klein
Ein Fisch auf dem Fahrrad
Ich habe den Faden verloren
Die Brezel hat keine Ohren
Der Ofen ist noch an
Tauschst du dein Pausenbrot
Ich gehe nie wieder raus
Wer kommt mit ins Kino
Fischers Fritze fischt frische Fische
Blaukraut bleibt Blaukraut
Brautkleid bleibt Brautkleid
Der Cottbuser Postkutscher putzt den Postkutschkasten
Zehn zahme Ziegen ziehen zehn Zentner Zucker
Schnecken erschrecken, wenn Schnecken an Schnecken schlecken
Der dicke Dachdecker deckt das dicke Dach
Esel essen Nesseln nicht
In Ulm und um Ulm herum
Auf dem Rasen rasen rasche Ratten
Zwischen zwei Zwetschgenzweigen zwitschern zwei Schwalben
Der Whiskymixer mixt den Whisky
Wenn Fliegen hinter Fliegen fliegen
Klitzekleine Kinder können keine Kirschkerne knacken
Drei dicke Dackel dösen auf der Decke
Mein Nachbar mäht sonntags um sieben den Rasen
Der Oberkellner stolpert über den Staubsauger
Im Keller stapeln sich siebzehn leere Pizzakartons
Meine Schwiegermutter fährt heimlich Autorennen
Kannst du mir bitte das Streichholzschächtelchen geben
Das Eichhörnchen versteckt Nüsse in meinem Schuh
Der Bürgermeister rutscht auf der Bananenschale aus
Wir treffen uns um Viertel nach neun am Bahnhof
Donaudampfschifffahrtskapitän sucht neue Mütze
Die Kindergärtnerin jongliert mit gekochten Eiern
Der Zahnarzt isst heimlich Gummibärchen
Nach dem Regen tanzen die Frösche im Gurkenbeet
Bitte schnallen Sie sich an und lächeln Sie
Der Schornsteinfeger bringt dem Bäcker Glück
Mein Wellensittich beschwert sich über das Fernsehprogramm
Hinter dem Rathaus parkt ein rosa Raumschiff
Die Polizei sucht einen Dieb mit Gummistiefeln
Um Mitternacht heult der Wolf im Treppenhaus
Auf dem Dachboden wohnt eine Fledermausfamilie
Der Weihnachtsbaum steht noch bis Ostern
Vorgestern habe ich meinen Schlüssel eingefroren
Das Meerschweinchen hat die Hausaufgaben gefressen
Unser Zug fährt heute leider rückwärts
Frau Schmidt verkauft Marmelade aus Rosenkohl
Der Taucher hat seine Badehose vergessen
Im Schwimmbad gibt es heute Pommes umsonst
Ein betrunkener Elch blockiert die Autobahn
Der Friseur schneidet sich selbst die Haare
Zum Frühstück gibt es kalte Spaghetti mit Zimt
Die Feuerwehr rettet eine Katze vom Kirchturm
Mein Großvater war Weltmeister im Kirschkernspucken
Der Kühlschrank brummt lauter als der Nachbarshund
Wer den letzten Keks nimmt, muss abwaschen
Der Schiedsrichter pfeift, weil ihm langweilig ist
Das Flugzeug landet versehentlich auf dem Acker`.split('\n');
// Je Stufe ein eigener Stapel. Gemischt zieht aus allen dreien
const STUFE={leicht:['Leicht',LEICHT,'Einzelne Wörter wie Banane.'],mittel:['Mittel',MITTEL,'Kurze Sätze.'],schwer:['Schwer',SCHWER,'Lange Sätze und Zungenbrecher.'],mix:['Gemischt',null,'Von allem etwas.']},DREI=['leicht','mittel','schwer'];
const ziehe=s=>{const l=DREI.map(k=>['rueckwaerts.'+k,STUFE[k][1]]),[k,w]=l[s==='mix'?Rabatz.topf(l):DREI.indexOf(s)];return draw(k,w)};
const G='.g-rueckwaerts';
document.head.append(Object.assign(document.createElement('style'),{textContent:`
${G} .rw-satz{background:#fff;color:#1c0a12;border-radius:18px;padding:20px;text-align:center}
${G} .rw-satz .big{font-size:clamp(28px,8.5vw,42px)}
${G} .rw-stufen{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:6px 0}
${G} .rw-stufen button{min-height:60px;font-size:20px;background:#fff;color:#1c0a12;border:4px solid transparent}
${G} .rw-stufen [aria-pressed=true]{background:#1c0a12;color:#fff}
${G} .rw-halt{width:min(56vw,220px);height:min(56vw,220px);border-radius:50%;background:#1c0a12;color:#fff;font-size:24px;line-height:1.15;margin:14px auto;display:block;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;box-shadow:0 0 0 calc(var(--l,0)*46px) rgba(255,255,255,.5)}
${G} .rw-halt.an{background:#0a7a4b;transform:scale(1.05)}
${G} .rw-st{font-weight:700;text-align:center;min-height:1.45em}
${G} .rw-band{display:block;width:min(100%,300px);margin:auto}
${G} .rw-band .sp{transform-box:fill-box;transform-origin:center}
${G} .rw-band.lauf .sp{animation:rw-dreh 1.1s linear infinite reverse}
${G} .rw-pl{list-style:none;margin:0;padding:0;display:grid;gap:8px}
${G} .rw-pl li{display:flex;justify-content:space-between;gap:10px;background:#fff;color:#1c0a12;border-left:14px solid var(--c);border-radius:12px;padding:12px 14px;font-weight:700}
@keyframes rw-dreh{to{transform:rotate(360deg)}}`}));
const spule=(x)=>`<g class="sp"><circle cx="${x}" cy="92" r="25" fill="#fff" stroke="#1c0a12" stroke-width="5"/><path d="M${x} 70v12M${x-19} 103l10-6M${x+19} 103l-10-6" stroke="#1c0a12" stroke-width="6" stroke-linecap="round"/><circle cx="${x}" cy="92" r="6" fill="#1c0a12"/></g>`;
const art=`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M60 158v26M140 158v26" stroke="#1c0a12" stroke-width="9" stroke-linecap="round"/><path d="M48 186h22M130 186h22" stroke="#1c0a12" stroke-width="9" stroke-linecap="round"/><rect x="18" y="40" width="164" height="122" rx="18" fill="#1440b8" stroke="#1c0a12" stroke-width="5"/><rect x="32" y="54" width="136" height="76" rx="12" fill="#ffe14d" stroke="#1c0a12" stroke-width="5"/><g class="m" style="--a:m-rund;animation-direction:reverse;animation-timing-function:linear;--d:7s;--o:68px 92px">${spule(68)}</g><g class="m" style="--a:m-rund;animation-direction:reverse;animation-timing-function:linear;--d:7s;--o:132px 92px">${spule(132)}</g><path d="M70 140q30 22 60 0z" fill="#d3142e" stroke="#1c0a12" stroke-width="4" stroke-linejoin="round"/><path class="m" style="--t:translateX(-6px);--d:1.6s" d="M84 20l24-14v28zM112 20l24-14v28z" fill="#1c0a12"/></svg>`;
const band=an=>`<svg class="rw-band" viewBox="18 44 164 96" aria-hidden="true"><rect x="22" y="48" width="156" height="88" rx="14" fill="#ffe14d" stroke="#1c0a12" stroke-width="5"/>${spule(68)}${spule(132)}</svg>`;
Rabatz.register({id:'rueckwaerts',daten:()=>DREI.map(k=>[k==='leicht'?'Leicht (Wörter)':STUFE[k][0]+' (Sätze)',[['rueckwaerts.'+k,STUFE[k][1]]]]),title:'Rückwärts',tag:'Sprich Kauderwelsch nach. Klingt es andersrum richtig?',min:2,max:16,color:'#ff8a1f',ink:'#1c0a12',accent:'#1c0a12',on:'#fff',art,words:'mikrofon aufnahme sprechen audio',
rules:['Eine Person spricht heimlich etwas ein. Alle anderen hören weg. Leicht sind einzelne Wörter, mittel kurze Sätze, schwer lange Sätze und Zungenbrecher.','Das Handy spielt ihn rückwärts ab. Die nächste Person macht das Kauderwelsch nach.','Das Nachgemachte wird wieder umgedreht. Jetzt wird geraten, was es war.','Erraten? Punkt fürs Nachmachen und fürs Raten. Danach wird gewechselt.'],
start(ctx){
 const R=ctx.root,P=ctx.players,n=P.length,duo=n===2,turns=duo?4:n,nm=i=>esc(P[i].name),q=s=>R.querySelector(s);
 let S=ctx.saved&&Array.isArray(ctx.saved.pts)?ctx.saved:{t:0,pts:P.map(()=>0)};
 let ac,src,strom,rec,uhr,raf,orig,kopie,kiste=[],satz='',frei=false,halt=false,stufe=store.get('rueckwaerts.stufe','mittel');if(!STUFE[stufe])stufe='mittel';const wort=()=>LEICHT.includes(satz);
 const A=()=>S.t%n,B=()=>(S.t+1)%n,C=()=>duo?B():(S.t+2)%n;
 const audio=()=>{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume?.().catch(()=>{});return ac};
 const art2=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch{}};
 const micAus=()=>{cancelAnimationFrame(raf);strom?.getTracks().forEach(t=>t.stop());strom=null};
 const still=()=>{if(src){src.onended=null;try{src.stop()}catch{}src=null}q('.rw-band')?.classList.remove('lauf')};
 const holen=async()=>{art2('play-and-record');const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}});if(ctx.dead){s.getTracks().forEach(t=>t.stop());throw Error('dead')}return s};
 ctx.onEnd(()=>{halt=false;clearTimeout(uhr);try{if(rec?.state==='recording')rec.stop()}catch{}still();micAus();art2('auto');ac?.close?.().catch(()=>{})});
 // Stille am Rand weg, Lautstärke anheben, rückwärts als eigenen Puffer ablegen
 const fertig=b=>{const d=b.getChannelData(0);let m=0;for(const x of d)m=Math.max(m,Math.abs(x));if(m<.01)return null;const g=Math.max(.02,m*.08);let a=0,z=d.length-1;while(a<z&&Math.abs(d[a])<g)a++;while(z>a&&Math.abs(d[z])<g)z--;
  const p=Math.floor(b.sampleRate*.08);a=Math.max(0,a-p);z=Math.min(d.length,z+p);const v=ac.createBuffer(1,z-a,b.sampleRate),r=ac.createBuffer(1,z-a,b.sampleRate),k=Math.min(8,.95/m),o=v.getChannelData(0),u=r.getChannelData(0);
  for(let i=0;i<z-a;i++)o[i]=d[a+i]*k;for(let i=0;i<z-a;i++)u[i]=o[z-a-1-i];return{v,r}};
 const spiel=(buf,speed=1)=>new Promise(res=>{still();art2('playback');audio();const s=src=ac.createBufferSource();s.buffer=buf;s.playbackRate.value=speed;s.connect(ac.destination);q('.rw-band')?.classList.add('lauf');s.onended=()=>{if(src===s){src=null;q('.rw-band')?.classList.remove('lauf')}res()};s.start()});
 const FEHL={NotAllowedError:'Das Mikrofon ist nicht erlaubt. Erlaube es in den Safari-Einstellungen für diese Seite und lade neu.',NotFoundError:'Hier wurde kein Mikrofon gefunden.'};
 const fehl=x=>FEHL[x?.name]||'Das Mikrofon geht hier gerade nicht. Lade die Seite neu oder öffne sie direkt in Safari.';
 const show=h=>{still();R.innerHTML=h;scrollTo(0,0)};
 const on=(s,f)=>{const e=q(s);if(e)e.onclick=f};
 const next=()=>{ctx.save(S);if(S.t>=turns)return ende();if(frei)return zuA();
  show(`<div class="fill center"><h1>Wie schwer?</h1><div class="rw-stufen">${Object.entries(STUFE).map(([k,x])=>`<button data-stufe="${k}" aria-pressed="${k===stufe}">${x[0]}</button>`).join('')}</div><p data-info role="status">${STUFE[stufe][2]}</p></div><p class="hint center">Das Spiel nimmt eure Stimmen auf. Alles bleibt auf dem Handy und wird danach vergessen.</p><p class="rw-st" role="status"></p><button class="btn" data-m>Mikrofon an und los</button>`);
  R.querySelectorAll('[data-stufe]').forEach(b=>b.onclick=()=>{stufe=b.dataset.stufe;store.set('rueckwaerts.stufe',stufe);sound.tick();R.querySelectorAll('[data-stufe]').forEach(x=>x.setAttribute('aria-pressed',x===b));q('[data-info]').textContent=STUFE[stufe][2]});
  on('[data-m]',async()=>{audio();try{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error();strom=await holen();micAus();frei=true;zuA()}catch(x){if(!ctx.dead&&q('.rw-st'))q('.rw-st').textContent=fehl(x)}})};
 const zuA=()=>{orig=kopie=null;satz=ziehe(stufe);ctx.pass(P[A()].name,sprechen,'Alle anderen halten sich die Ohren zu.')};
 // Aufnahme durch Gedrückthalten
 function knopf(ok){const b=q('.rw-halt'),st=q('.rw-st');
  const ruhe=t=>{b.classList.remove('an');b.style.setProperty('--l',0);b.textContent='Halten und sprechen';if(t)st.textContent=t};
  b.addEventListener('contextmenu',e=>e.preventDefault());
  b.addEventListener('pointerdown',async e=>{e.preventDefault();if(halt||strom||rec?.state==='recording')return;halt=true;still();audio();try{b.setPointerCapture(e.pointerId)}catch{}st.textContent='Moment …';
   let s;try{s=strom=await holen()}catch(x){halt=false;if(!ctx.dead)ruhe(fehl(x));return}
   if(!halt||!b.isConnected){micAus();if(b.isConnected)ruhe('Länger drücken und dabei sprechen.');return}
   const teile=[],r=rec=new MediaRecorder(s),t0=performance.now();r.ondataavailable=e=>teile.push(e.data);
   r.onstop=async()=>{micAus();clearTimeout(uhr);if(ctx.dead||!b.isConnected)return;if(performance.now()-t0<450)return ruhe('Zu kurz. Länger drücken und sprechen.');ruhe('Wird umgedreht …');
    try{const f=fertig(await ac.decodeAudioData(await new Blob(teile,{type:r.mimeType}).arrayBuffer()));if(ctx.dead||!b.isConnected)return;if(!f)return ruhe('Nichts gehört. Sprich näher am Handy.');ruhe('Im Kasten!');sound.pop();ok(f)}catch{if(!ctx.dead&&b.isConnected)ruhe('Das hat nicht geklappt. Nochmal bitte.')}};
   r.start();b.classList.add('an');b.textContent='Sprich jetzt!';st.textContent='Loslassen, wenn du fertig bist.';uhr=setTimeout(los,8000);
   try{const an=ac.createAnalyser(),d=new Uint8Array(an.fftSize=256);ac.createMediaStreamSource(s).connect(an);(function f(){if(!b.isConnected||strom!==s)return;an.getByteTimeDomainData(d);let m=0;for(const x of d)m=Math.max(m,Math.abs(x-128));b.style.setProperty('--l',Math.min(1,m/70).toFixed(2));raf=requestAnimationFrame(f)})()}catch{}});
  const los=()=>{halt=false;clearTimeout(uhr);if(rec?.state==='recording')rec.stop()};
  for(const t of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,los)}
 function sprechen(){show(`<h2 class="center">Sprich ${wort()?'dieses Wort':'diesen Satz'} ein</h2><div class="rw-satz"><p class="big" data-s>${esc(satz)}</p></div><button class="link" data-n>Etwas anderes</button><button class="rw-halt">Halten und sprechen</button><p class="rw-st" role="status">Nicht zu schnell, deutlich sprechen.</p><button class="btn" data-w disabled>Weiter an ${nm(B())}</button>`);
  knopf(f=>{orig=f;q('[data-n]').hidden=true;q('[data-w]').disabled=false});
  on('[data-n]',()=>{satz=ziehe(stufe);q('[data-s]').textContent=satz;q('h2').textContent=`Sprich ${wort()?'dieses Wort':'diesen Satz'} ein`});
  on('[data-w]',()=>ctx.pass(P[B()].name,nachmachen,duo?'Du hörst es gleich rückwärts.':`${P[C()].name} hört weiter weg.`))}
 function nachmachen(){show(`<h2 class="center">Mach es nach</h2><div style="width:190px;margin:auto">${band()}</div><div class="row"><button class="btn btn2" data-p="1">Anhören</button><button class="btn btn2" data-p=".7">Langsam</button></div><button class="rw-halt">Halten und sprechen</button><p class="rw-st" role="status">So oft anhören, wie du willst.</p><button class="btn" data-w disabled>Fertig</button>`);
  R.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{if(!strom)spiel(orig.r,+b.dataset.p)});
  knopf(f=>{kopie=f;q('[data-w]').disabled=false});on('[data-w]',raten)}
 function raten(){show(`<h2 class="center">${nm(C())}, was war das?</h2><p class="center">Alle hören zu, ${nm(C())} rät laut.</p><div class="fill">${band()}<button class="btn btn2" data-p>Abspielen</button></div><button class="btn" data-w disabled>Auflösen</button>`);
  on('[data-p]',()=>{spiel(kopie.r);q('[data-w]').disabled=false});on('[data-w]',loesung)}
 function loesung(){show(`<h2 class="center">${wort()?'Das Wort':'Der Satz'} war</h2><div class="rw-satz"><p class="big">${esc(satz)}</p></div>${band()}<div class="row"><button class="btn btn2" data-o>Original</button><button class="btn btn2" data-k>Nachgemacht</button></div><div style="flex:1"></div><h3 class="center">Hat ${nm(C())} es erraten?</h3><div class="row"><button class="btn" data-j>Ja</button><button class="btn btn2" data-x>Nein</button></div>`);
  fx.stamp(q('.rw-satz'));on('[data-o]',()=>spiel(orig.v));on('[data-k]',()=>spiel(kopie.r));
  (async()=>{const o=orig,k=kopie;await spiel(o.v);if(!ctx.dead&&q('[data-j]')&&kopie===k&&!src)spiel(k.r)})();
  const w=ja=>{still();kiste.push({s:satz,o:orig.v,k:kopie.r,b:B()});if(kiste.length>6)kiste.shift();if(ja){S.pts[B()]++;if(!duo)S.pts[C()]++;sound.good()}else sound.bad();S.t++;orig=kopie=null;ctx.save(S);S.t>=turns?ende():stand()};on('[data-j]',()=>w(true));on('[data-x]',()=>w(false))}
 const liste=()=>`<ul class="rw-pl">${P.map((p,i)=>i).sort((a,b)=>S.pts[b]-S.pts[a]).map(i=>`<li style="--c:${P[i].color}"><span>${nm(i)}</span><span>${S.pts[i]} ${S.pts[i]===1?'Punkt':'Punkte'}</span></li>`).join('')}</ul>`;
 function stand(){show(`<h2 class="center">Zwischenstand</h2>${liste()}<div style="flex:1"></div><button class="btn" data-w>Runde ${S.t+1} von ${turns}</button>`);on('[data-w]',next)}
 function ende(){still();const m=Math.max(...S.pts);ctx.ergebnis(m?[...S.pts]:null);ctx.siegerehrung({werte:S.pts,text:i=>S.pts[i]===1?'1 Punkt':S.pts[i]+' Punkte',titel:m?null:'Niemand hat etwas verstanden',unter:m?'Versteht rückwärts am besten':'Lustig war es trotzdem.',extra:kiste.length?`<button class="btn2" data-best>Alle Versuche nochmal hören</button><p class="rw-st" role="status"></p>`:''});
  on('[data-best]',async()=>{const st=q('.rw-st'),b=q('[data-best]');b.disabled=true;for(const x of kiste){if(ctx.dead||!st.isConnected)return;st.textContent=`„${x.s}“ von ${P[x.b].name}`;await spiel(x.k);await new Promise(r=>setTimeout(r,450))}if(!st.isConnected)return;st.textContent='';b.disabled=false})}
 next();
}});
})();
