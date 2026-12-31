// Kritzeln: malen und raten auf einem Handy
(()=>{
const {esc,draw,sound,buzz,store}=Rabatz;
const L=s=>s.split(',').map(x=>x.trim());
const WORDS=[
L(`Sonne,Haus,Baum,Katze,Fisch,Regenschirm,Pizza,Auto,Brille,Schneemann,Herz,Stern,Blume,Apfel,Banane,Kerze,Schlüssel,Uhr,Hut,Schuh,Tasse,Löffel,Gabel,Stuhl,Tisch,Bett,Lampe,Tür,Fenster,Leiter,Hammer,Schere,Ball,Drachen,Luftballon,Kuchen,Eis am Stiel,Ei,Käse,Brezel,Möhre,Kirsche,Erdbeere,Ananas,Kaktus,Pilz,Wolke,Blitz,Regenbogen,Mond,Berg,Insel,Zelt,Schiff,Flugzeug,Fahrrad,Zug,Rakete,Ampel,Brücke,Schnecke,Spinne,Schlange,Maus,Hase,Elefant,Giraffe,Pinguin,Krake,Schmetterling,Biene,Marienkäfer,Schildkröte,Igel,Schwein,Ente,Eule,Krokodil,Hai,Wal,Hand,Fuß,Auge,Nase,Mund,Zahn,Bart,Knochen,Gespenst,Roboter,Krone,Schwert,Burg,Ring,Geschenk,Weihnachtsbaum,Kürbis,Socke,Hose,Handschuh,Mütze,Buch,Bleistift,Fernseher,Handy,Gitarre,Trommel,Glocke,Würfel,Anker,Flasche,Eimer,Besen,Zahnbürste,Toilette,Badewanne,Briefumschlag,Fahne,Zaun,Rad,Säge,Lutscher,Donut,Hamburger,Pommes,Spiegelei,Wassermelone,Birne,Seestern,Qualle,Vogel,Nest,Hufeisen`),
L(`Vulkan,Leuchtturm,Windmühle,Wasserfall,Achterbahn,Riesenrad,Seilbahn,Hängematte,Lagerfeuer,Schatzkarte,Piratenschiff,Meerjungfrau,Einhorn,Drache,Zauberer,Hexe,Vampir,Mumie,Ritter,Außerirdischer,Astronaut,Taucher,Koch,Clown,Feuerwehrmann,Friseur,Zahnarzt,Angler,Gärtner,Polizist,Cowboy,Ballerina,Bagger,Traktor,Hubschrauber,U-Boot,Heißluftballon,Müllabfuhr,Skateboard,Schlitten,Rollstuhl,Kinderwagen,Parkuhr,Tankstelle,Zebrastreifen,Kreisverkehr,Stau,Schranke,Flughafen,Supermarkt,Schwimmbad,Rutsche,Wippe,Sandburg,Sonnenbrand,Sonnenuntergang,Gewitter,Schneeballschlacht,Iglu,Eisbär,Känguru,Chamäleon,Stinktier,Faultier,Flamingo,Papagei,Specht,Maulwurf,Fledermaus,Seepferdchen,Tintenfisch,Skorpion,Mücke,Ameisenhaufen,Spinnennetz,Bienenstock,Hundehütte,Aquarium,Vogelscheuche,Gartenzwerg,Gießkanne,Rasenmäher,Schubkarre,Kettensäge,Bohrmaschine,Werkzeugkasten,Steckdose,Staubsauger,Waschmaschine,Bügeleisen,Toaster,Mikrowelle,Korkenzieher,Nudelholz,Schneebesen,Käsereibe,Spaghetti,Döner,Sushi,Fondue,Popcorn,Zuckerwatte,Hochzeitstorte,Geburtstag,Osterhase,Nikolaus,Feuerwerk,Konfetti,Schaukelpferd,Jojo,Puzzle,Schachbrett,Kegelbahn,Boxkampf,Tauziehen,Elfmeter,Trampolin,Surfer,Skispringer,Schiedsrichter,Pokal,Dudelsack,Saxofon,Schlagzeug,Kopfhörer,Mikrofon,Dirigent,Kino,Selfie,Lippenstift,Rucksack,Koffer,Hosenträger,Fliege,Perücke,Glatze,Schnurrbart,Muskelkater,Gipsbein,Pflaster,Thermometer,Spritze,Skelett,Friedhof,Gefängnis,Tresor`),
L(`Schwarzfahren,Schnäppchen,Langeweile,Ohrwurm,Jetlag,Montagmorgen,Lampenfieber,Schadenfreude,Muttersprache,Déjà-vu,Heimweh,Fernweh,Eifersucht,Glückspilz,Pechvogel,Angsthase,Streithahn,Bücherwurm,Frechdachs,Partymuffel,Morgenmuffel,Nachteule,Couchpotato,Warteschlange,Eselsbrücke,Katzenjammer,Bärenhunger,Gänsehaut,Hühnerauge,Krähenfüße,Schmetterlinge im Bauch,Tomaten auf den Augen,Elefant im Porzellanladen,Wolf im Schafspelz,Nadel im Heuhaufen,Sturm im Wasserglas,Kuh vom Eis,Katze im Sack,Haar in der Suppe,Kopf in den Wolken,Brett vorm Kopf,Kalte Füße,Rote Ohren,Grüner Daumen,Blauer Montag,Roter Faden,Schwarzes Schaf,Weiße Weste,Goldene Mitte,Dickes Fell,Lange Leitung,Schwerkraft,Echo,Schatten,Stille,Zeitreise,Klimawandel,Evolution,Urknall,Schwarzes Loch,Unendlichkeit,Magnetismus,Ebbe und Flut,Winterschlaf,Mondlandung,Steinzeit,Mittelalter,Völkerwanderung,Weltfrieden,Demokratie,Wahlkampf,Steuererklärung,Mieterhöhung,Kleingedrucktes,Sparschwein schlachten,Bewerbungsgespräch,Feierabend,Mittagspause,Überstunden,Homeoffice,Kündigung,Ruhestand,Vorstellungsrunde,Gruppenarbeit,Spickzettel,Sitzenbleiben,Hitzefrei,Elternabend,Funkloch,Akku leer,Passwort vergessen,Warteschleife,Autokorrektur,Shitstorm,Influencer,Algorithmus,Katzenvideo,Stromausfall,Fortsetzung folgt,Happy End,Doppelgänger,Zwillinge,Schwiegermutter,Stammbaum,Blind Date,Erster Kuss,Liebeskummer,Flitterwochen,Händchenhalten,Mundgeruch,Schluckauf,Schlafwandler,Schnarchen,Albtraum,Sekundenschlaf,Höhenangst,Platzangst,Kitzeln,Schwindel,Blinder Passagier,Falschparker,Fahrerflucht,Umleitung,Parkplatzsuche,Wildwechsel,Handgepäck,Gegenverkehr,Pfandflasche,Mogelpackung,Resteessen,Selbstbedienung,Trinkgeld,Diät,Muttertag,Frühjahrsputz,Umzug,Schlüsseldienst,Nachbarschaftsstreit,Hausmeister,Flohmarkt,Sperrmüll,Kaugummi am Schuh,Notlüge,Geheimnis,Gerücht,Volle Mülltonne,Aprilscherz,Falscher Alarm`)];
const COL=['#14141c','#e0245e','#1b5fd9','#12924a','#ffc800','#8a4b20'],CN=['Schwarz','Rot','Blau','Grün','Gelb','Braun'];
const WID=[9,20,44],WN=['Dünn','Mittel','Dick'],LV=['Leicht','Mittel','Schwer'];
const dat=n=>`${n<0?'−'+-n:n} ${Math.abs(n)===1?'Punkt':'Punkten'}`,signed=n=>n<0?'−'+-n:'+'+n;
const svg=s=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`;
const RULE={
 line:['Eine einzige Linie','Nicht absetzen! Sobald der Finger hochgeht, ist das Bild fertig.',svg('<path d="M5 34c6-26 14-26 15-10s-9 14-4 2 20-20 20-6-8 20 7 14"/>')],
 blind:['Augen zu','Malen mit geschlossenen Augen. Die anderen passen auf, dass nicht geblinzelt wird.',svg('<path d="M5 20q19 20 38 0M10 28l-4 6M20 32l-2 7M30 32l2 7M39 27l4 6"/>')],
 hand:['Falsche Hand','Rechtshänder malen mit links, Linkshänder mit rechts.',svg('<path d="M14 42V24l-6-7q0-4 4-3l6 6V8q3-4 5 0v11V5q3-4 5 0v14V8q3-4 5 0v13-8q3-3 5 0v16q0 8-7 13"/>')],
 flip:['Kopfstand','Die Leinwand steht auf dem Kopf. Malst du oben, erscheint es unten.',svg('<path d="M24 6v13M14 19h20v18H14zM16 6l8-1 8 1M20 27v1M28 27v1M20 33q4-3 8 0"/>')],
 circle:['Nur Kreise','Finger aufsetzen und ziehen: Es kommen nur Kreise raus.',svg('<circle cx="17" cy="19" r="12"/><circle cx="34" cy="30" r="9"/><circle cx="14" cy="39" r="4"/>')],
 rainbow:['Bunter Pinsel','Der Pinsel wechselt die Farbe, wann er will. Du hast da nichts zu melden.',svg('<path d="M8 40q2-10 9-9 7 2 4 8-5 5-13 1zM21 31L38 6q4-3 5 2L27 35"/>')]};

/* ---------- Bilder: Striche als kurze Texte, Breite 1000, 4 Zeichen je Punkt ---------- */
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',IX={};[...AB].forEach((c,i)=>IX[c]=i);
const enc=p=>{let s='';for(const v of p){const n=Math.max(0,Math.min(4095,Math.round(v)));s+=AB[n>>6]+AB[n&63]}return s};
const dec=s=>{const p=[];for(let i=0;i+1<s.length;i+=2)p.push(IX[s[i]]*64+IX[s[i+1]]);return p};
// Strich: [Farbe 0-5 | 6 Radierer | 7 bunt, Breite, Punkte, 1=Kreis]; 'X' = Blatt geleert
const visible=s=>s.slice(s.lastIndexOf('X')+1);
const size=s=>s.reduce((a,k)=>a+(k==='X'?1:k[2].length+12),0);
function squeeze(s,max){for(let n=0;n<8&&size(s)>max;n++)for(const k of s){if(k==='X'||k[3]||k[2].length<24)continue;
 const g=k[2].match(/.{4}/g);k[2]=g.filter((x,i)=>i%2===0||i===g.length-1).join('')}
 while(size(s)>max)s.shift();return s}
function stroke(g,z,c,w,p,circ){
 const lw=(c===6?WID[w]*2.2:WID[w])*z;g.lineCap=g.lineJoin='round';g.lineWidth=lw;
 const off=c===7?(p[0]+p[1])%6:0,tint=d=>c===6?'#fff':c===7?COL[Math.floor(off+d/110)%6]:COL[c];
 g.strokeStyle=g.fillStyle=tint(0);const X=i=>p[2*i]*z,Y=i=>p[2*i+1]*z,n=p.length/2;
 if(circ){g.beginPath();g.arc(X(0),Y(0),Math.max(lw/2,Math.hypot(X(n-1)-X(0),Y(n-1)-Y(0))),0,7);return g.stroke()}
 if(n<2||(n===2&&X(0)===X(1)&&Y(0)===Y(1))){g.beginPath();g.arc(X(0),Y(0),lw/2,0,7);return g.fill()}
 let d=0,col=tint(0);g.beginPath();g.moveTo(X(0),Y(0));
 for(let i=1;i<n;i++){const last=i===n-1,ex=last?X(i):(X(i)+X(i+1))/2,ey=last?Y(i):(Y(i)+Y(i+1))/2;
  g.quadraticCurveTo(X(i),Y(i),ex,ey);
  if(c===7){d+=Math.hypot(X(i)-X(i-1),Y(i)-Y(i-1))/z;const t=tint(d);if(t!==col){g.stroke();g.strokeStyle=col=t;g.beginPath();g.moveTo(ex,ey)}}}
 g.stroke()}
function setup(cv,w,a){const r=Math.min(3,window.devicePixelRatio||1);cv.style.width=w+'px';cv.style.height=Math.round(w*a)+'px';
 cv.width=Math.round(w*r);cv.height=Math.round(Math.round(w*a)*r);return cv.width/1000}
function paint(cv,s,z,upto=1/0){const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);
 for(const k of visible(s)){if(upto<=0)break;let p=dec(k[2]);const n=p.length/2;if(!k[3]&&n>upto)p=p.slice(0,2*Math.ceil(upto));upto-=k[3]?12:n;stroke(g,z,k[0],k[1],p,k[3])}}
const count=s=>visible(s).reduce((a,k)=>a+(k[3]?12:k[2].length/4),0);

const css=`
.g-kritzeln .g-k-sheet{display:block;margin:auto;background:#fff;border:3px solid var(--ink);border-radius:6px;box-sizing:content-box}
.g-kritzeln-draw.g-kritzeln{padding:8px 10px 10px!important;gap:8px!important;min-height:0!important;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;overscroll-behavior:none}
.g-kritzeln-draw canvas{touch-action:none;cursor:crosshair}
.g-kritzeln .g-k-head{display:flex;align-items:center;gap:10px;min-height:46px}
.g-kritzeln .g-k-time{font:400 38px/1 Anton,Impact,sans-serif;min-width:52px;font-variant-numeric:tabular-nums}
.g-kritzeln .g-k-time.low{background:var(--accent);color:var(--on);border-radius:8px;text-align:center;padding:4px 6px}
.g-kritzeln .g-k-who{flex:1;line-height:1.2;font-size:16px;font-weight:700;overflow-wrap:anywhere}
.g-kritzeln .g-k-who small{display:block;font-size:15px;font-weight:500}
.g-kritzeln .g-k-peek{background:var(--ink);color:#fff;font-size:15px;line-height:1.15;touch-action:none;max-width:52%;-webkit-user-select:none;user-select:none}
.g-kritzeln .g-k-stage{position:relative}
.g-kritzeln .g-k-tools{display:flex;gap:5px;justify-content:space-between}
.g-kritzeln .g-k-tools button{flex:1 1 44px;min-width:44px;min-height:44px;padding:0;display:grid;place-items:center;background:var(--soft);color:#06263d}
.g-kritzeln .g-k-tools [aria-pressed=true]{background:var(--ink);color:#fff}
.g-kritzeln .g-k-tools i{display:block;border-radius:50%;background:currentColor}
.g-kritzeln .g-k-tools i.c{width:28px;height:28px;border:2px solid #fff;background:var(--k)}
.g-kritzeln .g-k-tools svg{width:28px;height:28px}
.g-kritzeln .g-k-tools button:disabled{opacity:.35}
.g-kritzeln .g-k-act{display:flex;gap:8px}.g-kritzeln .g-k-act .btn{min-height:54px;flex:2}.g-kritzeln .g-k-act .btn2{flex:1;font-size:16px}
.g-kritzeln .g-k-over{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:16px;background:rgba(143,211,255,.9);border:3px solid var(--ink);border-radius:6px;overflow:auto;text-align:center}
.g-kritzeln .g-k-over .btn2{min-height:52px;font-size:18px}
.g-kritzeln .g-k-names{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}
.g-kritzeln .g-k-names button{color:#fff;background:var(--c);min-height:54px;font-size:18px;overflow-wrap:anywhere}
.g-kritzeln .g-k-word{background:#fff;color:#06263d;display:flex;align-items:center;justify-content:space-between;gap:12px;text-align:left;width:100%;min-height:84px;padding:12px 18px;border:3px solid var(--ink)}
.g-kritzeln .g-k-word .big{font-size:27px;hyphens:auto}.g-kritzeln .g-k-word small{flex:none;font-size:15px;text-align:right;line-height:1.25}
.g-kritzeln .g-k-word small b{display:block;font:400 30px/1 Anton,Impact,sans-serif}
.g-kritzeln .g-k-rule{background:var(--ink);color:#fff;border-radius:18px;padding:18px;display:grid;grid-template-columns:60px 1fr;gap:14px;align-items:center;text-align:left}
.g-kritzeln .g-k-rule svg{width:60px;color:#ffc800}.g-kritzeln .g-k-rule h3{color:#ffc800;font-size:27px;margin-bottom:4px}
.g-kritzeln .g-k-score{display:flex;flex-wrap:wrap;gap:6px 8px;justify-content:center;list-style:none;margin:0;padding:0}
.g-kritzeln .g-k-score li{background:var(--c);color:#fff;border-radius:10px;padding:6px 12px;font-weight:700;font-size:16px;overflow-wrap:anywhere}
.g-kritzeln .g-k-score b{font:400 21px/1 Anton,Impact,sans-serif;margin-left:6px}
.g-kritzeln .g-k-gal{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start}
.g-kritzeln .g-k-gal button{padding:0;text-align:left;line-height:1.25;font-size:15px;font-weight:500;border-radius:6px}
.g-kritzeln .g-k-gal b{display:block;font-size:17px;margin-top:6px;overflow-wrap:anywhere;hyphens:auto}
.g-kritzeln .g-k-big{position:fixed;inset:0;z-index:5;background:var(--bg);display:flex;flex-direction:column;justify-content:center;gap:12px;padding:calc(16px + env(safe-area-inset-top,0px)) 16px calc(16px + env(safe-area-inset-bottom,0px));overflow:auto}
.g-kritzeln .g-k-big .row{flex:none;max-width:588px;width:100%;margin:0 auto}
.g-kritzeln .g-k-pop{animation:g-kritzeln-pop .35s ease-out}
@keyframes g-kritzeln-pop{from{transform:scale(.7) rotate(-5deg)}70%{transform:scale(1.06) rotate(1deg)}}
`;
const ICON={
 rub:svg('<path d="M18 40L6 28q-2-3 0-5L23 7q3-2 5 0l13 13q2 3 0 5L26 40zM15 16l18 17M18 40h24"/>'),
 undo:svg('<path d="M16 8L6 18l10 10M7 18h20a12 12 0 0 1 0 24H16"/>'),
 clear:svg('<path d="M8 13h32M19 13V7h10v6M12 13l3 29h18l3-29M20 21v13M28 21v13"/>')};

Rabatz.register({id:'kritzeln',daten:()=>[['Begriffe',WORDS.map((l,i)=>['kritzeln.w'+i,l])],['Sonderregeln',[['kritzeln.rule',Object.keys(RULE)]]]],title:'Kritzeln',tag:'Schnell gemalt, laut geraten, selten erkannt.',words:'malen zeichnen montagsmaler pictionary bilder stift skizze',min:2,max:8,
color:'#8fd3ff',ink:'#06263d',accent:'#e0245e',on:'#ffffff',
rules:['Wer malt, sucht sich heimlich einen von drei Begriffen aus. Schwere bringen euch beiden mehr Punkte, wenn es jemand errät.','Handy hinlegen, mit dem Finger malen. Die anderen raten laut drauflos.','Reden, Buchstaben und Zahlen sind beim Malen verboten.','Schnell erraten gibt bis zu 2 Punkte extra. Zu zweit sammelt ihr gemeinsam und holt euch Medaillen.','Manchmal funkt eine Sonderregel dazwischen. Am Ende hängen alle Bilder in der Galerie.'],
art:`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M20 38l128-14 16 142-128 14z" fill="#fff" stroke="#06263d" stroke-width="5" stroke-linejoin="round"/><path d="M42 74c10-26 34-24 30-4s-28 22-18 4 40-20 38 0-18 24-8 8 24-10 22 4" fill="none" pathLength="1" class="m" style="--a:m-malt;stroke-dasharray:1;--d:7s;--w:-6s" stroke="#1b5fd9" stroke-width="7" stroke-linecap="round"/><path d="M46 152c14-22 24 8 36-10s16 6 28-12" fill="none" pathLength="1" class="m" style="--a:m-malt;stroke-dasharray:1;--d:7s;--w:-4.4s" stroke="#e0245e" stroke-width="9" stroke-linecap="round"/><g class="m" style="--t:translate(-9px,4px) rotate(3deg);--o:110px 150px;--d:1.7s"><g transform="rotate(38 140 96)" stroke="#06263d" stroke-width="5" stroke-linejoin="round"><path d="M116 32q0-16 24-16t24 16v14h-48z" fill="#e0245e"/><path d="M116 44h48v16h-48z" fill="#dfe8ee"/><path d="M116 60h48v72h-48z" fill="#ffc800"/><path d="M116 132h48l-24 42z" fill="#ffe0b8"/><path d="M132 160h16l-8 14z" fill="#06263d"/><g stroke="none" fill="#06263d"><circle cx="130" cy="82" r="5"/><circle cx="150" cy="82" r="5"/><path d="M126 96h28q-2 18-14 18t-14-18z"/></g><path d="M133 108q7-6 14 0-3 5-7 5t-7-5z" fill="#e0245e" stroke="none"/><path d="M116 92q-22 2-20 22M164 92q20-6 18-26" fill="none" stroke-linecap="round"/></g></g></svg>`,
start(ctx){
 if(!document.getElementById('g-kritzeln-css')){const s=document.createElement('style');s.id='g-kritzeln-css';s.textContent=css;document.head.append(s)}
 const P=ctx.players,N=P.length,two=N===2,el=ctx.root,$=s=>el.querySelector(s),nm=i=>esc(P[i].name);
 let S=ctx.saved,T=null,D=null,raf=0;const save=()=>ctx.save(S);
 ctx.onEnd(()=>cancelAnimationFrame(raf));
 const show=h=>{T?.stop();T=null;D=null;cancelAnimationFrame(raf);el.classList.remove('g-kritzeln-draw');el.innerHTML=h;scrollTo(0,0)};
 const act={};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)act[b.dataset.a]?.(b.dataset.v,b)});
 const total=()=>N*S.o.n,artist=()=>(S.first+S.turn)%N;
 const score=()=>`<ul class="g-k-score">${P.map((p,i)=>i).sort((a,b)=>S.pt[b]-S.pt[a]).map(i=>`<li style="--c:${P[i].color}">${nm(i)}<b>${S.pt[i]<0?'−'+-S.pt[i]:S.pt[i]}</b></li>`).join('')}</ul>`;

 /* Einstellungen */
 function options(){const o=S.o,seg=(k,l,vals)=>`<div class="seg"><span>${l}</span>${vals.map(([v,t])=>`<button data-a="opt" data-v="${k}:${v}" aria-pressed="${o[k]===v}">${t}</button>`).join('')}</div>`;
  show(`<h2>Wie wollt ihr kritzeln?</h2>${seg('sec','Sekunden',[[45,'45'],[60,'60'],[90,'90']])}${seg('n','Bilder pro Person',[[1,'1'],[2,'2'],[3,'3'],[5,'5']])}${seg('wild','Sonderregeln',[[0,'Aus'],[1,'Mal so'],[2,'Immer']])}<div style="flex:1"></div><button class="btn" data-a="begin">Stifte raus!</button>`)}
 act.opt=v=>{const [k,x]=v.split(':');S.o[k]=+x;store.set('kritzeln.opt',S.o);save();options();$(`[data-v="${v}"]`)?.focus({preventScroll:true})};
 act.begin=()=>fresh(Math.floor(Math.random()*N));
 function fresh(first){S={o:S.o,first,turn:0,pt:P.map(()=>0),gal:[],phase:'pass'};deal();next()}
 const deal=()=>{S.words=WORDS.map((l,i)=>draw('kritzeln.w'+i,l))};

 /* Begriff heimlich wählen */
 function next(){S.phase='pass';save();const i=artist();show('');ctx.pass(P[i].name,choose,'Du malst jetzt. Die Begriffe sind nur für deine Augen.')}
 function choose(){show(`<div class="center"><p>Bild ${S.turn+1} von ${total()}</p><h2>Was malst du?</h2></div>${S.words.map((w,i)=>`<button class="g-k-word" data-a="pick" data-v="${i}"><span class="big">${esc(w)}</span><small><b>${i+1}</b>${LV[i]}</small></button>`).join('')}${S.re?'':'<button class="btn btn2" data-a="reroll">Einmal neue Begriffe</button>'}<p class="hint center">Merk ihn dir und sag nichts.</p>`)}
 act.reroll=()=>{S.re=1;deal();save();choose()};
 act.pick=v=>{S.w=S.words[v];S.p=+v+1;S.re=0;S.words=null;
  if(!two||S.turn%N===0)S.spice=S.o.wild===2||(S.o.wild===1&&Math.random()<.5);
  S.rule=S.spice?draw('kritzeln.rule',Object.keys(RULE)):null;S.pic=null;S.left=S.o.sec;S.phase='ready';save();ready()};
 const ruleBox=()=>{const r=RULE[S.rule];return r?`<div class="g-k-rule g-k-pop">${r[2]}<div><h3>${r[0]}</h3><p>${r[1]}</p></div></div>`:''};
 function ready(){const i=artist();show(`<div class="fill center"><h1>${nm(i)} malt</h1>${S.rule?'<p class="big" style="font-size:24px">Pech gehabt, Sonderregel!</p>':''}${ruleBox()}<p>Leg das Handy so hin, dass ${two?nm(1-i):'alle'} zuschauen ${two?'kann':'können'}. Ihr habt ${S.o.sec} Sekunden.</p><button class="g-k-peek" style="align-self:center" data-peek>Begriff vergessen? Gedrückt halten</button></div><button class="btn" data-a="go">Los malen</button>`);peek()}
 function peek(){const b=$('[data-peek]');if(!b)return;const t=b.textContent,on=e=>{e.preventDefault();b.style.minWidth=b.offsetWidth+'px';b.style.minHeight=b.offsetHeight+'px';try{b.setPointerCapture(e.pointerId)}catch{}b.textContent=S.w},off=()=>{b.textContent=t};
  b.addEventListener('pointerdown',on);for(const n of['pointerup','pointercancel','pointerleave','blur','keyup'])b.addEventListener(n,off);
  b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')on(e)});b.addEventListener('contextmenu',e=>e.preventDefault())}
 act.go=()=>{S.phase='draw';easel(false)};

 /* Malen */
 function easel(paused){
  const i=artist(),r=S.rule,one=r==='line';
  show(`<div class="g-k-head"><span class="g-k-time" role="timer">${Math.ceil(S.left)}</span><span class="g-k-who">${nm(i)} malt${r?`<small>${RULE[r][0]}</small>`:''}</span><button class="g-k-peek" data-peek>Begriff halten</button></div>
<div class="g-k-stage"><canvas class="g-k-sheet" aria-label="Leinwand"></canvas></div>
<div class="g-k-tools">${r==='rainbow'?'':COL.map((c,k)=>`<button data-a="col" data-v="${k}" aria-label="${CN[k]}"><i class="c" style="--k:${c}"></i></button>`).join('')}${one||r==='circle'?'':`<button data-a="col" data-v="6" aria-label="Radierer">${ICON.rub}</button>`}${r==='rainbow'?`<button data-a="col" data-v="7" aria-label="Bunter Pinsel">${RULE.rainbow[2]}</button>`:''}</div>
<div class="g-k-tools">${WID.map((w,k)=>`<button data-a="wid" data-v="${k}" aria-label="${WN[k]}"><i style="width:${[6,13,24][k]}px;height:${[6,13,24][k]}px"></i></button>`).join('')}${one?'':`<button data-a="undo" aria-label="Rückgängig">${ICON.undo}</button><button data-a="clear" aria-label="Alles leeren">${ICON.clear}</button>`}</div>
<div class="g-k-act"><button class="btn btn2" data-a="quit">Aufgeben</button><button class="btn" data-a="hit">Erraten!</button></div>`);
  el.classList.add('g-kritzeln-draw');peek();
  const cv=$('canvas'),stage=$('.g-k-stage'),g=cv.getContext('2d'),base=document.createElement('canvas');
  const d=D={cv,cur:null,col:r==='rainbow'?7:0,wid:1,z:1,stop:!!paused};
  const room=()=>{const others=[...el.children].reduce((a,x)=>a+(x===stage?0:x.offsetHeight+8),0);return innerHeight-el.getBoundingClientRect().top-scrollY-others-18-6};
  d.fit=()=>{const w=el.clientWidth-26,h=Math.max(200,room());
   if(!S.pic)S.pic={a:+Math.max(.6,Math.min(1.35,h/w)).toFixed(3),s:[]};
   d.w=Math.floor(Math.min(w,h/S.pic.a));d.z=setup(cv,d.w,S.pic.a);base.width=cv.width;base.height=cv.height;d.redraw()};
  d.redraw=()=>{paint(base,S.pic.s,d.z);d.blit()};
  d.blit=()=>{g.drawImage(base,0,0);if(d.cur)stroke(g,d.z,d.cur.c,d.cur.w,d.cur.tip?[...d.cur.p,...d.cur.tip]:d.cur.p,d.cur.k)};
  d.marks=()=>{el.querySelectorAll('[data-a=col]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===d.col));el.querySelectorAll('[data-a=wid]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===d.wid));const u=$('[data-a=undo]');if(u)u.disabled=!S.pic.s.length;const c=$('[data-a=clear]');if(c)c.disabled=!visible(S.pic.s).length};
  const pos=e=>{const b=cv.getBoundingClientRect(),H=1000*S.pic.a;let x=(e.clientX-b.left-3)/d.w*1000,y=(e.clientY-b.top-3)/d.w*1000;
   x=Math.max(0,Math.min(1000,x));y=Math.max(0,Math.min(H,y));return r==='flip'?[1000-x,H-y]:[x,y]};
  const add=e=>{const c=d.cur,q=pos(e);if(c.k){c.tip=q;return}const n=c.p.length,dist=Math.hypot(q[0]-c.p[n-2],q[1]-c.p[n-1]);if(dist>=7){c.p.push(...q);c.len+=dist;c.tip=null}else c.tip=q};
  d.finish=cancelled=>{const c=d.cur;if(!c)return;d.cur=null;if(c.tip)c.p.push(...c.tip);
   // Einzige Linie: ein versehentlicher Tupfer zählt nicht
   if(one&&c.len<40){d.redraw();return}
   const k=[c.c,c.w,enc(c.p)];if(c.k)k.push(1);S.pic.s.push(k);
   if(one&&!cancelled){S.pic.done=1;$('.g-k-who').innerHTML='Linie fertig!<small>Jetzt nur noch raten.</small>'}
   if(size(S.pic.s)>48e3){squeeze(S.pic.s,40e3);d.redraw()}else{stroke(base.getContext('2d'),d.z,k[0],k[1],dec(k[2]),k[3]);d.blit()}
   d.marks();keep()};
  cv.addEventListener('pointerdown',e=>{if(d.stop||S.pic.done||(e.button>0)||(d.cur&&!e.isPrimary))return;e.preventDefault();d.finish(true);if(S.pic.done)return;
   try{cv.setPointerCapture(e.pointerId)}catch{}d.cur={id:e.pointerId,c:d.col,w:d.wid,p:pos(e),len:0,k:r==='circle'?1:0};d.blit()});
  cv.addEventListener('pointermove',e=>{if(d.cur?.id!==e.pointerId)return;e.preventDefault();const l=e.getCoalescedEvents?.();(l?.length?l:[e]).forEach(add);
   cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{if(D===d)d.blit()})});
  for(const n of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,e=>{if(d.cur?.id===e.pointerId)d.finish(n==='pointercancel')});
  for(const n of['touchstart','touchmove'])cv.addEventListener(n,e=>{if(e.cancelable)e.preventDefault()},{passive:false});
  cv.addEventListener('contextmenu',e=>e.preventDefault());
  d.fit();d.marks();if(S.pic.done)$('.g-k-who').innerHTML='Linie fertig!<small>Jetzt nur noch raten.</small>';
  if(paused)pause();else run();save()}
 const keep=()=>{if(T)S.left=Math.max(1,T.left);save()};
 function run(){const d=D;d.stop=false;$('.g-k-over')?.remove();const o=$('.g-k-time');let t=0;
  const tick=s=>{o.textContent=s;o.classList.toggle('low',s<=10);if(s<=10&&s>0&&t)sound.tick();if(++t%3===0)keep()};
  T=ctx.timer(S.left,tick,()=>{if(D!==d)return;sound.boom();buzz([200,80,200]);done(null,0)})}
 function hold(html){if(!D)return;D.finish(true);D.stop=true;keep();T?.stop();T=null;$('.g-k-over')?.remove();const o=document.createElement('div');o.className='g-k-over';o.innerHTML=html;$('.g-k-stage').append(o)}
 const pause=()=>hold(`<h2>Pause</h2><p>Das Bild ist noch da. ${nm(artist())} malt weiter.</p><button class="btn" data-a="on">Weitermalen</button>`);
 act.on=()=>{if(D&&!T)run()};
 act.hit=()=>{if(!D||D.stop)return;const a=artist();hold(two?`<h2>Stimmt es wirklich?</h2><button class="btn" data-a="won" data-v="${1-a}">Ja, ${nm(1-a)} hat’s!</button><button class="btn2" data-a="on">Nein, weitermalen</button>`
  :`<h2>Wer hat’s erraten?</h2><div class="g-k-names">${P.map((p,i)=>i===a?'':`<button data-a="won" data-v="${i}" style="--c:${p.color}">${nm(i)}</button>`).join('')}</div><button class="btn2" data-a="on">Doch keiner, weitermalen</button>`)};
 act.quit=()=>{if(!D||D.stop)return;hold(`<h2>Wirklich aufgeben?</h2>${two?`<p>Dann gibt es für dieses Bild keine Punkte.</p>`:''}<button class="btn" data-a="lost">Ja, auflösen</button><button class="btn2" data-a="on">Nein, weitermalen</button>`)};
 act.won=v=>{sound.good();buzz(80);done(+v,S.left/S.o.sec)};
 act.lost=()=>{sound.bad();done(null,0)};
 act.col=v=>{if(D){D.col=+v;D.marks()}};act.wid=v=>{if(D){D.wid=+v;D.marks()}};
 act.undo=()=>{if(!D||D.stop)return;D.finish();S.pic.s.pop();D.redraw();D.marks();keep()};
 act.clear=()=>{if(!D||D.stop)return;D.finish();S.pic.s.push('X');D.redraw();D.marks();keep()};
 const onHide=()=>{if(document.hidden&&D&&!D.stop)pause()},onSize=()=>{if(D&&!D.cur)D.fit()},onBye=()=>{if(D){D.finish(true);keep()}};
 document.addEventListener('visibilitychange',onHide);addEventListener('resize',onSize);addEventListener('pagehide',onBye);
 ctx.onEnd(()=>{document.removeEventListener('visibilitychange',onHide);removeEventListener('resize',onSize);removeEventListener('pagehide',onBye)});

 /* Auflösung */
 function done(who,frac){if(S.phase!=='draw')return;D?.finish(true);const a=artist(),g=P.map(()=>0),bonus=frac>=2/3?2:frac>=1/3?1:0;
  if(who!==null){g[who]=S.p+bonus;g[a]=S.p}
  g.forEach((x,i)=>S.pt[i]+=x);S.last={who,g,bonus,a,f:frac>=2/3?2:frac>=1/3?1:0};
  S.gal.push({w:S.w,p:S.p,by:a,who,r:S.rule,a:S.pic.a,s:squeeze(visible(S.pic.s),16e3)});
  S.pic=S.w=S.rule=null;S.phase='result';save();result(true)}
 function result(pop){const q=S.gal.at(-1),l=S.last,end=S.turn+1>=total(),FAIL=['Das hat keiner erkannt.','Moderne Kunst, offenbar.','Hängt es trotzdem auf.','Im Kopf sah es besser aus.','Mutig war es jedenfalls.'];
  show(`<div class="center"><p>Das war</p><h2 class="${pop?'g-k-pop':''}">${esc(q.w)}</h2></div><canvas class="g-k-sheet" role="img" aria-label="Bild von ${nm(q.by)}: ${esc(q.w)}"></canvas>
<p class="center"><b>${q.who===null?FAIL[S.turn%FAIL.length]:`${nm(q.who)} hat’s erraten!`}</b><br>${l.g.map((x,i)=>x?`${nm(i)} ${signed(x)}`:'').filter(Boolean).join(', ')||'Keine Punkte'}${l.bonus?` (davon ${l.bonus} fürs Tempo)`:''}</p>${two?`<p class="center"><b>Zusammen ${S.pt[0]+S.pt[1]} ${S.pt[0]+S.pt[1]===1?'Punkt':'Punkte'}</b></p>`:score()}<div data-gap style="flex:1"></div><button class="btn" data-a="next">${end?'Zur Siegerehrung':`${nm((S.first+S.turn+1)%N)} ist dran`}</button><button class="link" data-a="falsch">Vertippt? Ändern</button>`);
  const cv=$('canvas'),rest=[...el.children].reduce((a,x)=>a+(x===cv?0:(x.dataset.gap===''?0:x.offsetHeight)+16),0);
  const h=Math.max(innerHeight<600?120:210,innerHeight-el.getBoundingClientRect().top-scrollY-rest-60);paint(cv,q.s,setup(cv,Math.floor(Math.min(el.clientWidth-38,h/q.a)),q.a))}
 act.falsch=()=>{const l=S.last;show(`<h2 class="center">Wer hat es erraten?</h2><div class="g-k-names">${P.map((p,i)=>i===l.a?'':`<button data-a="richtig" data-v="${i}" style="--c:${p.color}">${nm(i)}</button>`).join('')}</div><button class="btn2" data-a="richtig" data-v="-1">Niemand</button>`)};
 act.richtig=v=>{const l=S.last,q=S.gal.at(-1);if(S.phase!=='result')return;l.g.forEach((x,i)=>S.pt[i]-=x);const w=+v<0?null:+v,g=P.map(()=>0);l.bonus=w===null?0:l.f;if(w!==null){g[w]=q.p+l.bonus;g[l.a]=q.p}g.forEach((x,i)=>S.pt[i]+=x);l.g=g;l.who=q.who=w;save();result()};
 act.next=()=>{if(S.phase!=='result')return;S.turn++;if(S.turn>=total()){S.phase='end';save();finale(true)}else{deal();next()}};

 /* Ende mit Galerie */
 function finale(snd){const m=Math.max(...S.pt),w=P.map((p,i)=>i).filter(i=>S.pt[i]===m),sum=S.pt.reduce((a,b)=>a+b,0),voll=S.gal.reduce((a,q)=>a+2*q.p+2,0),med=['Gold','Silber','Bronze'].find((_,i)=>sum/voll>=[.7,.45,.25][i]);if(snd)sound.good();ctx.ergebnis(m>0&&!two?[...S.pt]:null);const gal=`<h2>Eure Galerie</h2><p>Tippt ein Bild an, dann malt es sich nochmal von selbst.</p><div class="g-k-gal">${S.gal.map((q,i)=>`<button data-a="open" data-v="${i}"><canvas class="g-k-sheet"></canvas><b>${esc(q.w)}</b>von ${nm(q.by)}${q.r?`, ${RULE[q.r][0]}`:''}<br>${q.who===null?'nicht erraten':`erraten von ${nm(q.who)}`}</button>`).join('')}</div>`;
  if(!two){ctx.siegerehrung({werte:S.pt,text:i=>S.pt[i]===1?'1 Punkt':S.pt[i]+' Punkte',titel:m?null:'Niemand hat gepunktet',nochmal:()=>act.again()});el.insertAdjacentHTML('beforeend',gal)}else show(`<div class="center" ${m>0?'':'data-still'}><h1>${two?med?med+'!':'Kunst ist schwer':w.length===1?`${nm(w[0])} gewinnt!`:'Unentschieden!'}</h1><p>${two?`Zusammen ${sum} von ${voll} möglichen Punkten.`:w.length===1?`Mit ${dat(m)} an der Spitze.`:`${Rabatz.und(w.map(nm))} mit je ${dat(m)}.`}</p></div>
<button class="btn" data-a="again">Nochmal</button><button class="btn btn2" data-a="exit">Anderes Spiel</button>
${gal}`);
  const w2=Math.floor((el.clientWidth-32-12)/2)-6;el.querySelectorAll('.g-k-gal canvas').forEach((c,i)=>{const q=S.gal[i];paint(c,q.s,setup(c,w2,q.a))})}
 let opener=null;
 act.open=(v,b)=>{const q=S.gal[v];opener=b||opener;$('.g-k-big')?.remove();const o=document.createElement('div');o.className='g-k-big';o.setAttribute('role','dialog');o.setAttribute('aria-label',q.w);
  o.innerHTML=`<h2 class="center">${esc(q.w)}</h2><canvas class="g-k-sheet"></canvas><p class="center">von ${nm(q.by)}${q.r?`, ${RULE[q.r][0]}`:''}</p><div class="row"><button class="btn btn2" data-a="replay" data-v="${v}">Nochmal malen</button><button class="btn" data-a="shut">Zu</button></div>`;
  el.append(o);const c=o.querySelector('canvas');c._z=setup(c,Math.floor(Math.min(innerWidth-38,582,(innerHeight-230)/q.a)),q.a);o.querySelector('[data-a=shut]').focus({preventScroll:true});act.replay(v)};
 act.replay=v=>{const q=S.gal[v],c=$('.g-k-big canvas'),s=q.s,n=count(s),ms=Math.min(5000,900+n*8),t0=performance.now();cancelAnimationFrame(raf);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return paint(c,s,c._z);
  const f=t=>{if(!c.isConnected)return;const x=Math.max(0,(t-t0)/ms);paint(c,s,c._z,x>=1?1/0:n*x);if(x<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
 act.shut=()=>{cancelAnimationFrame(raf);$('.g-k-big')?.remove();opener?.focus({preventScroll:true})};
 el.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.g-k-big'))act.shut()});
 act.again=()=>{ctx.neu();fresh((S.first+1)%N)};
 act.exit=()=>ctx.exit();

 if(!S)S={phase:'options',o:{sec:60,wild:1,...store.get('kritzeln.opt',{}),n:two?3:N<5?2:1}};
 ({options,pass:next,ready,draw:()=>easel(true),result,end:finale}[S.phase]||options)();
}});
})();
