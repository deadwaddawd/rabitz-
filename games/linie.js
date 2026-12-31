// Auf einer Linie: Alle haben heimlich Zahlen von 1 bis 100, umschreiben sie zum Thema und ordnen sich gemeinsam
(()=>{
const R=window.Rabatz,{esc,sound,fx,buzz,store}=R,INK='#1c0a12';
const D=`Tiere|harmlos|gefährlich
Tiere|winzig|riesig
Tiere|langsam|schnell
Tiere|hässlich|niedlich
Haustiere|pflegeleicht|macht nur Arbeit
Essen|gesund|ungesund
Essen|eklig|köstlich
Essen|mild|höllisch scharf
Essen|für den Alltag|fürs Festmahl
Pizzabelag|geht gar nicht|muss drauf
Süßigkeiten|langweilig|unwiderstehlich
Getränke|macht wach|macht müde
Gerüche|Duft|Gestank
Geräusche|leise|ohrenbetäubend
Geräusche|angenehm|kaum auszuhalten
Geschenke|peinlich|perfekt
Geschenke|billig|unbezahlbar
Geschenke für Oma|Katastrophe|Volltreffer
Dinge im Haushalt|unwichtig|geht nicht ohne
Dinge im Haushalt|leicht|schwer
Dinge im Badezimmer|privat|darf jeder benutzen
Dinge im Keller|kann weg|bleibt für immer
Dinge in der Handtasche|nutzlos|lebenswichtig
Dinge aus Papier|wertlos|wertvoll
Dinge am Strand|nervig|herrlich
Dinge im Supermarkt|günstig|teuer
Dinge, die fliegen|langsam|schnell
Dinge, die rollen|klein|groß
Dinge, die man sammelt|normal|schräg
Dinge, die kaputtgehen|egal|Weltuntergang
Dinge, die man verleiht|gern|niemals
Dinge, die man verliert|halb so schlimm|Panik
Dinge auf dem Schreibtisch|nützlich|reine Deko
Dinge, die glitzern|Kitsch|Luxus
Dinge für die einsame Insel|sinnlos|rettet dein Leben
Dinge im Weltall|klein|gewaltig
Kleidung|bequem|unbequem
Kleidung|für das Sofa|für den roten Teppich
Kleidung|völlig out|total angesagt
Schuhe|hässlich|wunderschön
Frisuren|brav|wild
Berufe|langweilig|aufregend
Berufe|ungefährlich|lebensgefährlich
Berufe|schlecht bezahlt|macht reich
Berufe|will keiner|Traumjob
Berufe|braucht Muskeln|braucht Hirn
Sportarten|gemütlich|knallhart
Sportarten|öde zum Zuschauen|spannend zum Zuschauen
Hobbys|normal|merkwürdig
Hobbys|kostet nichts|frisst das ganze Geld
Urlaubsorte|kalt|heiß
Urlaubsorte|Erholung|Abenteuer
Städte|verschlafen|schläft nie
Länder|klein|groß
Länder|nah|weit weg
Orte für ein erstes Date|schrecklich|romantisch
Orte zum Einschlafen|unbequem|himmlisch
Orte zum lauten Lachen|streng verboten|gern gesehen
Orte in der Nacht|gemütlich|gruselig
Fahrzeuge|lahm|rasend schnell
Fahrzeuge|peinlich|cool
Verkehrsmittel|umweltfreundlich|Dreckschleuder
Filme|kindgerecht|Albtraum
Filme|zum Heulen|zum Totlachen
Filmfiguren|böse|gut
Serien|nach einer Folge aus|ganze Nacht durch
Lieder|zum Einschlafen|zum Ausrasten
Lieder|nervt sofort|für immer schön
Musikinstrumente|leicht zu lernen|sehr schwer
Berühmte Leute|kennt kaum jemand|kennt die ganze Welt
Berühmte Leute|zum Weglaufen|zum Heiraten
Superkräfte|nutzlos|weltbewegend
Superhelden|schwach|unbesiegbar
Märchenfiguren|lieb|böse
Monster|kuschelig|furchtbar
Schulfächer|unnötig|wichtig fürs Leben
Schulfächer|leicht|schwer
Ausreden|glaubt niemand|klappt immer
Lügen|harmlos|unverzeihlich
Komplimente|lauwarm|umwerfend
Beleidigungen|niedlich|tut richtig weh
Kosenamen|zum Weglaufen|zum Dahinschmelzen
Namen für einen Hund|passt nie|perfekt
Vornamen|altmodisch|modern
Streiche|harmlos|zu weit gegangen
Mutproben|Kindergarten|Wahnsinn
Verbrechen|Kleinigkeit|lebenslänglich
Ängste|unbegründet|berechtigt
Schmerzen|merkt man kaum|unerträglich
Peinliche Momente|halb so wild|auswandern
Schlechte Angewohnheiten|liebenswert|Trennungsgrund
Gründe, Schluss zu machen|albern|verständlich
Gründe, zu spät zu kommen|faule Ausrede|sofort verziehen
Gründe zu feiern|an den Haaren herbeigezogen|Pflichttermin
Eigenschaften eines Partners|egal|muss sein
Eigenschaften eines Nachbarn|Traum|Albtraum
Wetter|bleibt im Bett|raus mit euch
Feiertage|überbewertet|das Beste im Jahr
Partyspiele|lahm|legendär
Partygäste|nie wieder|immer einladen
Tänze|kann jeder|nur für Profis
Kinderspiele|ruhig|Chaos
Erfindungen|überflüssig|hat die Welt verändert
Apps|Zeitverschwendung|unverzichtbar
Beschäftigungen im Wartezimmer|ganz normal|alle starren
Sätze beim ersten Date|geht gar nicht|sofort verliebt
Sätze zum Chef|harmlos|Kündigung
Was man nachts um drei macht|vernünftig|völlig verrückt
Was man mit einer Million macht|sparsam|verprasst
Was man im Aufzug tut|höflich|unmöglich
Was man sich für einen Tag vornimmt|locker|nie im Leben
Was im Kühlschrank liegt|ganz frisch|lebt schon
Fußballvereine|unbeliebt|beliebt
Historische Ereignisse|lange her|gerade erst
Wörter|kurz|endlos lang
Tätigkeiten im Haushalt|entspannend|Strafe
Insekten|nützlich|braucht kein Mensch
Tiere|dumm|schlau
Tiere als Reittier|lieber laufen|Traum
Gemüse|igitt|Lieblingsessen
Frühstück|karg|königlich
Snacks|kein Krümel|große Sauerei
Dinge, die man essen kann|weich|steinhart
Dinge, die nass sind|feucht|triefend
Dinge aus der Kindheit|vergessen|für immer im Herzen
Dinge in der Küche|harmlos|gefährlich
Dinge im Krankenhaus|beruhigend|gruselig
Dinge, die man heimlich macht|macht jeder|besser nie erzählen
Dinge, die man auf einem Bein kann|leicht|unmöglich
Dinge, die man erbt|Schrott|Hauptgewinn
Bauwerke|niedrig|hoch
Wege zur Arbeit|lahm|spektakulär
Reiseandenken|Staubfänger|Schatz
Verspätungen|merkt keiner|Skandal
Haustiernamen für einen Goldfisch|passt nie|perfekt
Gründe zu weinen|albern|sehr verständlich
Gründe, nachts aufzustehen|muss nicht sein|sofort raus
Rekorde|kann jeder|unschlagbar
Gefühle|kribbelt kaum|haut dich um
Sprachen|leicht|schwer
Familienmitglieder auf der Feier|unauffällig|Hauptattraktion
Geschäftsideen|sofort pleite|Milliarden
Trends|vergessen|kommt wieder
Verkleidungen|billig|preisverdächtig
Wörter zum Rufen|flüstern|brüllen
Vorsätze fürs neue Jahr|hält bis Januar|hält für immer`.split('\n');
const mann=(x,c,h,z)=>`<g class="m" style="--a:m-kurz;--t:translateY(-7px);--d:3.6s;--w:-${(x/60).toFixed(1)}s"><path d="M${x-22} 164v-14q0-22 22-22t22 22v14z" fill="${c}"/><circle cx="${x}" cy="108" r="19" fill="${h}"/><path d="M${x-7} 107v1M${x+7} 107v1"/><path d="M${x-20} 40h40v34h-13l-7 9-7-9h-13z" fill="#fff"/><text x="${x}" y="66" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="23" stroke="none" fill="${INK}">${z}</text></g>`;
const ART=`<svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${mann(42,'#d3142e','#ffd0a8',7)}${mann(100,'#1440b8','#a8683c',48)}${mann(158,'#0a7a4b','#f3bd8b',93)}<path d="M14 166h172" stroke-width="9"/><path d="M42 158v16M100 158v16M158 158v16" stroke-width="7"/></g></svg>`;
const css=()=>{if(document.querySelector('style[data-g=linie]'))return;const s=document.createElement('style');s.dataset.g='linie';s.textContent=`
.g-linie .fig{height:min(180px,26vh)}.g-linie .fig svg{height:100%;display:block;margin:auto}
.g-linie .th{background:#fff;color:${INK};border-radius:20px;padding:12px 16px;text-align:center}.g-linie .th b{display:block;font:400 clamp(24px,7.4vw,34px)/1.12 Anton,Impact,sans-serif;overflow-wrap:anywhere}
.g-linie .enden{display:flex;justify-content:space-between;gap:14px;margin-top:6px;font-weight:700;font-size:16px;line-height:1.2;text-align:left}.g-linie .enden span:last-child{text-align:right}.g-linie .enden i{display:block;font:400 21px Anton,Impact,sans-serif}
.g-linie .strich{height:12px;border-radius:6px;background:linear-gradient(90deg,#ffd60a,#d3142e);margin-top:8px;border:2px solid ${INK}}
.g-linie .zl{display:flex;justify-content:center;gap:14px}.g-linie .zl div{background:var(--c);color:#fff;border:5px solid #fff;border-radius:22px;padding:6px 18px 10px;min-width:130px;text-align:center}.g-linie .zl b{display:block;font:400 clamp(56px,18vw,88px)/1.05 Anton,Impact,sans-serif}.g-linie .zl span{font-weight:700}
.g-linie .wer{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.g-linie .wer.viel{grid-template-columns:repeat(3,minmax(0,1fr))}.g-linie .wer button{background:#fff;color:${INK};border:4px solid var(--c);min-height:54px;padding:6px 8px;font:400 20px/1.1 Anton,Impact,sans-serif;overflow:hidden;text-overflow:ellipsis}.g-linie .wer.viel button{font-size:17px}.g-linie .wer [aria-pressed=true]{background:var(--c);color:#fff}.g-linie .wer i{font-style:normal;background:#ffd60a;color:${INK};border-radius:8px;padding:0 7px;margin-right:6px}
.g-linie ol{list-style:none;margin:0;padding:0;display:grid;gap:5px}.g-linie li{display:flex;align-items:center;gap:12px;background:var(--c);color:#fff;border-radius:12px;padding:5px 14px;min-height:42px;font:400 20px/1.1 Anton,Impact,sans-serif}.g-linie li b{margin-left:auto;font-weight:400;font-size:28px}.g-linie li em{font:700 14px Barlow,sans-serif;background:#fff;color:${INK};border-radius:8px;padding:2px 8px}.g-linie li em[hidden]{display:none}.g-linie li.zu b{opacity:.4}
.g-linie .dicht li{min-height:32px;padding:2px 12px;font-size:17px}.g-linie .dicht li b{font-size:21px}`;document.head.append(s)};
R.register({id:'linie',daten:()=>[['Themen',[['linie',D]]]],title:'Auf einer Linie',tag:'Geheime Zahlen, ein Thema. Findet ihr die richtige Reihenfolge?',min:2,max:10,color:'#ff9d5c',ink:INK,accent:'#1440b8',on:'#ffffff',words:'zahlen ordnen reihenfolge skala gemeinsam team schätzen ito wavelength',art:ART,
rules:['Alle sehen heimlich eine Zahl von 1 bis 100. Zu zweit und zu dritt bekommt jeder zwei.','Das Thema hat zwei Enden, zum Beispiel: Tiere, harmlos bis gefährlich.','Nennt reihum etwas, das zu eurer Zahl passt. Bei 30 vielleicht einen Dackel. Zahlen sagen ist verboten.','Redet miteinander und tippt die Namen dann der Reihe nach an, von klein nach groß.','Das Handy deckt auf. Jede Zahl, die richtig in der Reihe steht, gibt 1 Punkt für euch alle.'],
start(ctx){css();const el=ctx.root,P=ctx.players,N=P.length,je=N<4?2:1,M=N*je,cfg=store.get('linie.cfg',{});let S=ctx.saved?.v===1?ctx.saved:{v:1,ph:'setup',n:cfg.n??3},an=null,seit=0;
 const save=()=>ctx.save(S),$=s=>el.querySelector(s),kopf=()=>`<p class="center"><b>Runde ${S.k+1} von ${S.n}</b></p>`,nm=k=>esc(P[S.c[k].i].name)+(je>1?` ${S.c[k].a?'B':'A'}`:''),
 thema=()=>{const[t,a,b]=S.t.split('|');return`<div class="th"><b>${esc(t)}</b><div class="strich"></div><div class="enden"><span><i>1</i>${esc(a)}</span><span><i>100</i>${esc(b)}</span></div></div>`},
 // Zahlen liegen mindestens drei auseinander, sonst wäre die Reihenfolge reines Glück
 karten=()=>{const z=[];while(z.length<M){const x=1+Math.floor(Math.random()*100);if(z.every(y=>Math.abs(x-y)>=3))z.push(x)}S.c=z.map((x,k)=>({i:Math.floor(k/je),a:k%je,z:x}))},
 neu=()=>{S.t=R.draw('linie',D);S.o=[];S.g=0;S.nach=null;S.gz=0;karten();S.ph='thema'},
 zahl=i=>`<div class="zl">${S.c.filter(c=>c.i===i).map(c=>`<div style="--c:${P[i].color}">${je>1?`<span>${c.a?'B':'A'}</span>`:''}<b>${c.z}</b></div>`).join('')}</div>`;
 // Wer steht richtig? Die längste aufsteigende Reihe bleibt stehen, nur der Rest gilt als falsch einsortiert
 const richtig=()=>{const z=S.o.map(k=>S.c[k].z),d=z.map(()=>[1,-1]);for(let i=0;i<M;i++)for(let j=0;j<i;j++)if(z[j]<z[i]&&d[j][0]+1>d[i][0])d[i]=[d[j][0]+1,j];let i=d.reduce((b,x,k)=>x[0]>d[b][0]?k:b,0);const r=new Set;while(i>=0){r.add(i);i=d[i][1]}return r},
 // So viele stehen im Schnitt schon durch Raten richtig, je nach Zahl der Karten
 raten=je>1?{4:2.9,6:3.7}[M]:.9+.38*M;
 const V={
 setup(){el.innerHTML=`<div class="fig">${ART}</div><h2 class="center">Alle in eine Reihe</h2><div class="seg"><span>Runden</span>${[1,3,5].map(v=>`<button data-n="${v}" aria-pressed="${S.n===v}">${v}</button>`).join('')}</div><p class="hint">Ihr spielt gemeinsam. ${je>1?'Bei so wenigen Leuten bekommt jeder zwei Zahlen.':'Jeder bekommt eine Zahl.'}</p><div style="flex:1"></div><button class="btn" data-a="begin">Aufstellen</button>`},
 thema(){el.innerHTML=`${kopf()}<div class="fill"><h2 class="center">Euer Thema</h2>${thema()}<p class="center">Gleich sehen alle heimlich ${je>1?'ihre zwei Zahlen':'ihre Zahl'}.</p></div><button class="btn" data-a="teilen">Zahlen verteilen</button><button class="link" data-a="andere">Anderes Thema</button>`},
 geheim(){const i=S.nach??S.g;ctx.pass(P[i].name,()=>{seit=performance.now();el.innerHTML=`<p class="center"><b>Nur für ${esc(P[i].name)}</b></p><div class="fill">${zahl(i)}${thema()}<p class="center">Überleg dir ${je>1?'zu jeder Zahl':'dazu'} etwas Passendes. Nicht verraten!</p></div><button class="btn" data-a="gemerkt">Gemerkt</button>`},S.nach!=null?'Du schaust kurz nach.':'Niemand sonst schaut hin.')},
 reden(){el.innerHTML=`${kopf()}${thema()}<div class="fill center"><h2>${esc(P[S.k%N].name)} fängt an</h2><p>Nennt reihum etwas Passendes${je>1?', erst für A, dann für B':''}. Fragt nach, vergleicht. Zahlen sind verboten.</p></div><button class="btn" data-a="ordnen">Reihenfolge festlegen</button><button class="link" data-a="nach">Zahl vergessen?</button>`},
 wernach(){el.innerHTML=`<h2 class="center">Wer will nachsehen?</h2><div class="wer">${P.map((p,i)=>`<button data-w="${i}" style="--c:${p.color}">${esc(p.name)}</button>`).join('')}</div><div style="flex:1"></div><button class="btn2" data-a="reden">Zurück</button>`},
 ordnen(){const voll=S.o.length>=M;el.innerHTML=`${kopf()}${thema()}<h3 class="center">Tippt an, von klein nach groß</h3><div class="wer ${M>6?'viel':''}">${S.c.map((c,k)=>{const o=S.o.indexOf(k);return`<button data-c="${k}" style="--c:${P[c.i].color}" aria-pressed="${o>=0}">${o>=0?`<i>${o+1}</i>`:''}${nm(k)}</button>`}).join('')}</div><div style="flex:1"></div><button class="btn" data-a="auf" ${voll?'':'disabled'}>${voll?'Aufdecken':`Noch ${M-S.o.length} antippen`}</button><button class="link" data-a="reden">Nochmal reden</button>`},
 auf(){const alt=S.gz,ok=richtig(),r=ok.size;
  el.innerHTML=`${kopf()}<ol class="${M>6?'dicht':''}">${S.o.map((c,k)=>`<li class="${alt?'':'zu'}" style="--c:${P[S.c[c].i].color}"><span>${nm(c)}</span>${ok.has(k)?'':`<em ${alt?'':'hidden'}>falsch einsortiert</em>`}<b>${alt?S.c[c].z:'?'}</b></li>`).join('')}</ol><div class="fill center"><h2 data-s></h2></div><button class="btn" data-a="weiter" ${alt?'':'disabled'}>${S.k+1>=S.n?'Zur Medaille':'Nächste Runde'}</button>`;
  const li=[...el.querySelectorAll('li')],fertig=()=>{if(!S.gz){S.gz=1;S.sum+=r;save()}li.forEach((x,k)=>{const e=x.querySelector('em');if(e){e.hidden=false;if(!alt)fx.shake(x)}});$('[data-s]').textContent=r===M?'Perfekte Reihe!':`${r} von ${M} stehen richtig`;$('[data-a=weiter]').disabled=false};if(alt)return fertig();
  let k=0;const schritt=()=>{if(ctx.dead||!li[0].isConnected)return;if(k>=M){fertig();if(r===M){sound.win();fx.confetti()}return}
   const x=li[k];x.classList.remove('zu');x.querySelector('b').textContent=S.c[S.o[k]].z;fx.pop(x);if(k&&S.c[S.o[k]].z<S.c[S.o[k-1]].z){sound.bad();buzz(60)}else sound.pop();k++;an=setTimeout(schritt,k<M?M>6?550:800:600)};an=setTimeout(schritt,500)},
 ende(){ctx.ergebnis(null);const mx=S.n*M,q=(S.sum/S.n-raten)/(M-raten),m=[[.85,'Gold','#ffd60a'],[.6,'Silber','#d5dde2'],[.35,'Bronze','#e0a36a']].find(x=>q>=x[0]),key=S.n+'.'+M;if(!S.rek){const r=store.get('linie.rek2',{}),alt=r[key]??null;S.rek={alt,neu:S.sum>(alt??0)};if(S.rek.neu){r[key]=S.sum;store.set('linie.rek2',r)}save()}
  el.innerHTML=`<div class="fill center"><div class="fig">${ART}</div><h1>${m?m[1]+'!':'Da geht noch was'}</h1><p class="big" style="font-size:36px"><span style="background:${m?m[2]:'#fff'};color:${INK};border-radius:14px;padding:4px 18px;display:inline-block">${S.sum} von ${mx}</span></p><p><b>${S.rek.neu?S.rek.alt==null?'Euer erster Rekord.':`Neuer Rekord! Vorher ${S.rek.alt}.`:`Euer Rekord: ${S.rek.alt??0}`}</b></p></div><button class="btn" data-a="nochmal">Nochmal</button><button class="btn2" data-a="raus">Anderes Spiel</button>`}};
 const show=()=>{clearTimeout(an);seit=performance.now();save();V[S.ph]();scrollTo(0,0)},zu=ph=>{S.ph=ph;show()};
 const A={begin(){store.set('linie.cfg',{n:S.n});S.k=0;S.sum=0;S.rek=null;neu();show()},andere(){neu();show()},teilen(){S.g=0;zu('geheim')},
  gemerkt(){if(S.nach!=null){S.nach=null;return zu('reden')}zu(++S.g>=N?'reden':'geheim')},nach:()=>zu('wernach'),reden:()=>zu('reden'),ordnen:()=>zu('ordnen'),auf:()=>zu('auf'),
  weiter(){S.k++;if(S.k>=S.n)S.ph='ende';else neu();show()},nochmal:()=>ctx.again(),raus:()=>ctx.exit()};
 ctx.onEnd(()=>clearTimeout(an));
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;if(d.n){S.n=+d.n;return show()}
  if(d.w){S.nach=+d.w;return zu('geheim')}
  if(d.c){const c=+d.c,i=S.o.indexOf(c),t=seit;i<0?S.o.push(c):S.o.splice(i,1);sound.tick();show();seit=t;return}
  if(d.a){if(d.a!=='begin'&&performance.now()-seit<400)return;A[d.a]?.()}});
 show()}});
})();
