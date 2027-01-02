// Peilung: Eine Person kennt die geheime Stelle auf einer Skala und gibt einen Hinweis, die anderen drehen ihre Zeiger dorthin
(()=>{
const R=window.Rabatz,{esc,sound,fx,buzz,store}=R,INK='#1c0a12';
const D=`kalt|heiß
überbewertet|unterbewertet
macht man allein|macht man zusammen
peinlich|cool
harmlos|lebensgefährlich
spießig|wild
riecht schlimm|riecht himmlisch
schlechtes erstes Date|perfektes erstes Date
macht müde|macht wach
sagt man der Oma|verschweigt man der Oma
geht kaputt|hält ewig
für Kinder|für Erwachsene
unnützes Talent|nützliches Talent
Trennungsgrund|Heiratsgrund
leise|ohrenbetäubend
Flop|Kult
legal|streng verboten
glaubt jeder|glaubt keiner
einfach zu merken|vergisst man sofort
schmeckt pur nicht|schmeckt pur am besten
Snack|ganze Mahlzeit
ein Hauch|viel zu viel
Kellerkind|Rampensau
schlechter Mitbewohner|Traum-Mitbewohner
Montagmorgen|Freitagabend
Anfänger|Profi
kann man googeln|muss man erleben
trägt man zu Hause|trägt man auf dem roten Teppich
Zeitverschwendung|beste Zeit des Lebens
unauffällig|alle drehen sich um
Notlüge|dreiste Lüge
passt in die Hosentasche|braucht einen Lkw
Geheimtipp|kennt jeder
altmodisch|futuristisch
macht dick|macht fit
unromantisch|hochromantisch
Kleinkram|Staatsaffäre
würde ich nie tun|habe ich schon getan
Kitsch|Kunst
kurz und schmerzlos|endloses Drama
schlechte Superkraft|gute Superkraft
lernt man nie|kann man von Geburt an
gehört in den Müll|gehört ins Museum
völlig normal|völlig daneben
nervt im Zug|stört im Zug niemanden
ungemütlich|urgemütlich
trockener Witz|Lachkrampf
Hund|Katze
Morgenmensch|Nachteule
billiges Vergnügen|Luxus
fehlt auf keiner Party|ruiniert jede Party
bloß nicht wählen|sofort zum Präsidenten machen
schlechte Ausrede|geniale Ausrede
verzeiht man sofort|verzeiht man nie
macht nervös|beruhigt
erfindet man auf der Toilette|erfindet man im Labor
guter Bandname|furchtbarer Bandname
schlechtes Tattoo|gutes Tattoo
Geheimnis|weiß schon das ganze Dorf
weich|steinhart
glatt|stachelig
sauer|süß
mild|höllisch scharf
trocken|klitschnass
winzig|gigantisch
federleicht|tonnenschwer
lahme Ente|Rakete
kurzlebig|unsterblich
rund|eckig
bunt|farblos
Flachland|Gipfel
Wüste|Dschungel
Stadt|Land
Strand|Berge
Winter|Sommer
Kopfsache|Bauchgefühl
Arbeit|Vergnügen
Pflicht|Kür
Sparfuchs|Geld zum Fenster raus
Held|Bösewicht
Gentleman|Rüpel
Streber|Klassenclown
Chaos|Ordnung
Bauchlandung|Triumph
hässlich und lieb|schön und gemein
unheimlich|niedlich
kann weg|nur über meine Leiche
schlechtes Geschenk für den Chef|gutes Geschenk für den Chef
darf man im Büro|darf man nur zu Hause
fragt man beim ersten Treffen|fragt man nach zehn Jahren
macht man nüchtern|macht man nur übermütig
schlimmster Beruf|Traumberuf
schlecht bezahlt|unverschämt gut bezahlt
schlechtes Haustier|perfektes Haustier
könnte ich auch|unmöglich nachzumachen
passiert nie|passiert täglich
Kindergeburtstag|Staatsempfang
Jogginghose|Abendkleid
Stehimbiss|Sternerestaurant
Zahnarzt|Wellness
Schulhof|Chefetage
Tagebuch|Titelseite
flüstert man|brüllt man
Flirt-Killer|Flirt-Garantie
ignoriert man im Chat|beantwortet man sofort
löscht man sofort|hebt man für immer auf
würde ich essen, wenn ich müsste|würde ich jeden Tag essen
schlecht zum Verstecken|perfektes Versteck
hilft bei Zombies nicht|rettet dich vor Zombies
Ohrwurm zum Hassen|Ohrwurm zum Lieben
schlechter Filmabend|perfekter Filmabend
Flohmarkt|Juwelier
verdirbt in einem Tag|überlebt den Weltuntergang
schlecht gegen Liebeskummer|heilt jeden Liebeskummer
lässt man im Auto|nimmt man mit ins Bett
macht man mit links|braucht volle Konzentration
harmloser Streich|Polizeieinsatz
unwichtig|kriegsentscheidend
Schmusekurs|Streit garantiert
Smalltalk|tiefes Gespräch
Eintagsfliege|Klassiker
sieht man kommen|trifft einen wie der Blitz
guter Name für ein Baby|guter Name für ein Boot
mag nur ich|mag die ganze Welt
schlecht kopiert|einzigartig
schlecht für die Nachbarn|gut für die Nachbarn
erträgt man eine Minute|erträgt man ein Leben lang
Grund zum Weinen|Grund zum Feiern
steht jedem|steht keinem
einmal im Leben|dreimal am Tag
vor dem Frühstück|nach Mitternacht
Kleingedrucktes|Schlagzeile
macht arm|macht reich
unsportlich|olympisch
völlig logisch|reine Magie
sicherer Tipp|reines Glücksspiel
ganz nah|am Ende der Welt
unterste Schublade|oberste Liga
feige|tollkühn
verständlich|versteht kein Mensch
bescheiden|größenwahnsinnig
Schlafanzugparty|Abschlussball
Fehlkauf|bester Kauf des Jahres
Schwiegermutter begeistert|Schwiegermutter entsetzt
hätte man sich sparen können|hat sich total gelohnt
typisch deutsch|überhaupt nicht deutsch
nur für Mutige|für absolut jeden
kann man verleihen|gibt man nie aus der Hand
macht Dreck|blitzsauber
sagt man im Streit|sagt man zur Versöhnung
schlechter Spitzname|guter Spitzname
langweiliger Urlaub|legendärer Urlaub
lenkt beim Lernen ab|hilft beim Lernen
guter Rat|schlechter Rat`.split('\n');
// Skala: 0 links, 100 rechts auf einem Halbkreis. Wertung nach Abstand zur Mitte des Ziels
const X=160,Y=168,RAD=146,ort=(p,r)=>{const a=Math.PI*(1-p/100);return[X+r*Math.cos(a),Y-r*Math.sin(a)].map(v=>v.toFixed(1)).join(' ')};
const STUFEN=[[18,'#ffb02e',2],[11,'#ff6b3d',3],[4,'#d3142e',4]],wert=d=>{const a=Math.abs(d);return a<=4?4:a<=11?3:a<=18?2:0};
const keil=(a,b,f)=>{a=Math.max(0,a);b=Math.min(100,b);return`<path d="M${X} ${Y}L${ort(a,RAD)}A${RAD} ${RAD} 0 0 1 ${ort(b,RAD)}z" fill="${f}"/>`};
const ziel=z=>`<g class="ziel">${STUFEN.map(([w,f])=>keil(z-w,z+w,f)).join('')}${STUFEN.map(([w,,n],i)=>{const m=i<2?(w+STUFEN[i+1][0])/2:0;return(m?[z-m,z+m]:[z]).filter(p=>p>1.5&&p<98.5).map(p=>{const[x,y]=ort(p,RAD-15).split(' ');return`<text x="${x}" y="${+y+5}" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="15" fill="${n===2?INK:'#fff'}">${n}</text>`}).join('')}).join('')}</g>`;
const zeiger=(p,f,i,kurz)=>`<g class="zg" data-z="${i}" style="transform:rotate(${(p-50)*1.8}deg)"><path d="M${X-5} ${Y}L${X-3} ${kurz?52:36}h6L${X+5} ${Y}z" fill="${f}" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"/><circle cx="${X}" cy="${kurz?50:36}" r="${kurz?8:11}" fill="${f}" stroke="${INK}" stroke-width="3"/></g>`;
const rad=(innen,zu)=>`<svg class="rad" viewBox="0 0 320 190" aria-hidden="true"><path d="M6 ${Y}a154 154 0 0 1 308 0z" fill="${INK}"/><path d="M${X-RAD} ${Y}a${RAD} ${RAD} 0 0 1 ${2*RAD} 0z" fill="#fff"/><g stroke="#d9cfd3" stroke-width="2">${[10,20,30,40,50,60,70,80,90].map(p=>`<path d="M${ort(p,RAD)}L${ort(p,RAD-(p===50?16:9))}"/>`).join('')}</g>${zu?'<clipPath id="pe-halb"><path d="M0 0h320v168H0z"/></clipPath><g clip-path="url(#pe-halb)"><path class="deckel" d="M26 168a134 134 0 0 1 268 0z" fill="#2f6f5e"/><text class="deckel" x="160" y="112" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="44" fill="#fff" fill-opacity=".28">?</text></g>':''}${innen}<circle cx="${X}" cy="${Y}" r="19" fill="${INK}"/><path d="M0 ${Y+1}h320" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></svg>`;
const ART=`<svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M16 118a84 84 0 0 1 168 0z" fill="#fff"/><path d="M100 118L133 41A84 84 0 0 1 176 83z" fill="#ffb02e"/><path d="M100 118L147 48A84 84 0 0 1 167 68z" fill="#d3142e"/><path d="M28 78l10 6M58 46l7 10M100 34v12" fill="none"/><g class="m" style="--a:m-zwei;--t:rotate(-17deg);--o:100px 118px;--d:4.4s"><path d="M96 118l52-62 7 6-46 64z" fill="#1440b8"/><circle cx="153" cy="57" r="9" fill="#1440b8"/></g><path d="M12 118h176v34q0 30-30 30H42q-30 0-30-30z" fill="#2fb58c"/><circle cx="100" cy="118" r="11" fill="${INK}"/><circle cx="66" cy="146" r="13" fill="#fff"/><circle cx="134" cy="146" r="13" fill="#fff"/><path d="M84 166q16 12 32 0" fill="none"/></g><g class="m" style="--a:m-zwei;--t:translate(-5px,0);--d:4.400s" fill="${INK}"><circle cx="71" cy="143" r="5.500"/><circle cx="139" cy="143" r="5.500"/></g></svg>`;
const css=()=>{if(document.querySelector('style[data-g=peilung]'))return;const s=document.createElement('style');s.dataset.g='peilung';s.textContent=`
.g-peilung .fig{height:min(180px,26vh)}.g-peilung .fig svg{height:100%;display:block;margin:auto}
.g-peilung .rad{width:100%;max-width:min(560px,62vh);display:block;margin:auto;touch-action:none}.g-peilung .rad.frei{cursor:grab}
.g-peilung .zg{transform-origin:${X}px ${Y}px;transform-box:view-box}
.g-peilung .enden{display:flex;justify-content:space-between;gap:18px;font:400 clamp(19px,5.8vw,27px)/1.12 Anton,Impact,sans-serif}.g-peilung .enden span{flex:1;overflow-wrap:break-word;hyphens:auto}.g-peilung .enden span:last-child{text-align:right}
.g-peilung .wer{color:#fff;background:var(--c);border-radius:14px;padding:8px 16px;text-align:center;font:400 25px/1.15 Anton,Impact,sans-serif;overflow-wrap:anywhere}
.g-peilung .pte{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.g-peilung .pte span{background:var(--c);color:#fff;border-radius:10px;padding:4px 10px;font-weight:700;font-size:16px;max-width:100%;overflow-wrap:anywhere}.g-peilung .pte b{font:400 20px/1.2 Anton,Impact,sans-serif;margin-left:7px;color:#ffe14d}
.g-peilung [hidden]{display:none}
@media(prefers-reduced-motion:no-preference){.g-peilung .auf .deckel{animation:pe-auf .55s cubic-bezier(.5,0,.8,.4) both}@keyframes pe-auf{to{transform:rotate(180deg)}}.g-peilung .deckel{transform-box:view-box;transform-origin:${X}px ${Y}px}}`;document.head.append(s)};
R.register({id:'peilung',daten:()=>[['Skalen',[['peilung',D]]]],title:'Peilung',tag:'Ein Hinweis, ein Zeiger. Wie gut lest ihr Gedanken?',min:2,max:10,color:'#f0569f',ink:INK,accent:'#ffe14d',on:INK,words:'skala wavelength wellenlänge zeiger gedanken lesen hinweis drehen einschätzen team',art:ART,
rules:['Eine Person sieht heimlich, wo das Ziel auf der Skala liegt, zum Beispiel zwischen kalt und heiß.','Sie gibt einen Hinweis, der genau dort hinpasst. Ein Wort oder ein kurzer Satz, keine Zahlen und keine Wörter von der Skala.','Die anderen drehen nacheinander ihren Zeiger dorthin, wo sie das Ziel vermuten. Reden ist erlaubt, nur die Person mit dem Hinweis schweigt.','Je näher am Ziel, desto mehr: 4, 3 oder 2 Punkte. Für den Hinweis gibt es so viel wie für den besten Tipp.','Zu zweit sammelt ihr die Punkte gemeinsam und holt euch Medaillen.'],
start(ctx){css();const el=ctx.root,P=ctx.players,N=P.length,zwei=N===2,gk=zwei?'n2':N<5?'n4':'n10',cfg=store.get('peilung.cfg',{});let S=ctx.saved?.v===1?ctx.saved:{v:1,ph:'setup',n:cfg[gk]??(zwei?3:N<5?2:1)},uhren=[],seit=0;
 const save=()=>ctx.save(S),$=s=>el.querySelector(s),calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,bald=(ms,f)=>uhren.push(setTimeout(()=>{if(!ctx.dead)f()},ms));
 const geber=()=>S.k%N,rater=()=>P.map((_,j)=>(geber()+1+j)%N).slice(0,N-1),alle=()=>S.n*N,nm=i=>esc(P[i].name),pt=n=>n===1?'1 Punkt':n+' Punkte';
 const kopf=()=>`<p class="center"><b>Hinweis ${S.k+1} von ${alle()}</b></p>`,enden=()=>{const[a,b]=S.t.split('|');return`<div class="enden" lang="de"><span>${esc(a)}</span><span>${esc(b)}</span></div>`};
 const neu=()=>{S.t=R.draw('peilung',D);S.z=4+Math.floor(Math.random()*93);S.p=[];S.g=0;S.gz=0;S.jetzt=null;S.nach=0;S.ph='geheim'};
 const V={
 setup(){el.innerHTML=`<div class="fig">${ART}</div><h2 class="center">Auf einer Wellenlänge?</h2><div class="seg"><span>Hinweise pro Person</span>${[1,2,3].map(v=>`<button data-n="${v}" aria-pressed="${S.n===v}">${v}</button>`).join('')}</div><p class="hint">${zwei?'Zu zweit spielt ihr gemeinsam um Medaillen.':'Jede Person gibt reihum Hinweise, die anderen peilen.'}</p><div style="flex:1"></div><button class="btn" data-a="begin">Zeiger frei</button>`},
 geheim(){const i=geber();ctx.pass(P[i].name,()=>{seit=performance.now();el.innerHTML=`<p class="center"><b>Nur für ${nm(i)}</b></p><div class="fill">${rad(ziel(S.z))}${enden()}<p class="center">${S.nach?'Hier liegt das Ziel.':'Was passt genau dorthin, wo die 4 steht? Denk dir einen Hinweis aus, ohne Zahlen.'}</p></div><button class="btn" data-a="zu">Ziel verdecken</button>${S.nach?'':'<button class="link" data-a="andere">Andere Skala</button>'}`},S.nach?'Du schaust kurz nach.':'Du gibst den Hinweis. Niemand sonst schaut hin.')},
 tipp(){const i=rater()[S.g],erst=!S.g&&S.jetzt==null;el.innerHTML=`${kopf()}<div class="fill">${rad(S.p.map((p,j)=>zeiger(p,P[rater()[j]].color,j,1)).join('')+zeiger(S.jetzt??50,P[i].color,'x'),1).replace('class="rad"','class="rad frei" role="slider" tabindex="0" aria-label="Zeiger" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(S.jetzt??50)+'"').replace(' aria-hidden="true"','')}${enden()}<p class="center" data-h>${erst?`${nm(geber())} sagt jetzt laut den Hinweis.`:`Hinweis von ${nm(geber())}. Wo liegt das Ziel?`}</p><div class="wer" style="--c:${P[i].color}">${nm(i)}, dreh den Zeiger</div></div><button class="btn" data-a="fest" ${S.jetzt==null?'disabled':''}>${zwei?'Aufdecken':'Festlegen'}</button>${S.g?'':'<button class="link" data-a="nach">Ziel vergessen?</button>'}`;
  const r=$('.rad'),n=$('[data-z=x]');let an=null,raste=Math.round((S.jetzt??50)/5);
  const setz=p=>{S.jetzt=Math.max(0,Math.min(100,p));n.style.transform=`rotate(${(S.jetzt-50)*1.8}deg)`;r.setAttribute('aria-valuenow',Math.round(S.jetzt));const q=Math.round(S.jetzt/5);if(q!==raste){raste=q;sound.tick();buzz(8)}$('[data-a=fest]').disabled=false};
  const zug=e=>{const m=r.getScreenCTM().inverse(),q=new DOMPoint(e.clientX,e.clientY).matrixTransform(m),dx=q.x-X,dy=Math.max(0,Y-q.y);if(Math.hypot(dx,dy)<14)return;setz(100*(1-Math.atan2(dy,dx)/Math.PI))};
  r.addEventListener('pointerdown',e=>{if(an!==null)return;an=e.pointerId;try{r.setPointerCapture(an)}catch{}e.preventDefault();zug(e)});r.addEventListener('pointermove',e=>{if(e.pointerId===an)zug(e)});
  for(const t of['pointerup','pointercancel'])r.addEventListener(t,e=>{if(e.pointerId===an){an=null;save()}});
  r.addEventListener('keydown',e=>{const d={ArrowLeft:-2,ArrowDown:-2,ArrowRight:2,ArrowUp:2}[e.key];if(d){e.preventDefault();setz((S.jetzt??50)+d);save()}})},
 auf(){const alt=S.gz,w=S.p.map(p=>wert(p-S.z)),best=Math.max(...w),r=rater(),nadeln=S.p.map((p,j)=>zeiger(p,P[r[j]].color,j,!zwei)).join('');
  el.innerHTML=`${kopf()}<div class="fill">${rad(nadeln,1)}${enden()}<h2 class="center" data-s>${alt?'':'Und das Ziel liegt …'}</h2><div class="pte" hidden>${zwei?'':r.map((i,j)=>`<span style="--c:${P[i].color}">${nm(i)}<b>${w[j]?'+'+w[j]:'0'}</b></span>`).join('')+`<span style="--c:${P[geber()].color}">${nm(geber())}, Hinweis<b>${best?'+'+best:'0'}</b></span>`}</div></div><button class="btn" data-a="weiter" ${alt?'':'disabled'}>${S.k+1>=alle()?zwei?'Zur Medaille':'Zur Siegerehrung':'Nächster Hinweis'}</button>`;
  const zeig=()=>{const s=$('.rad');if(!s)return;s.querySelector('[stroke="#d9cfd3"]').insertAdjacentHTML('afterend',ziel(S.z));if(!alt&&!calm()){s.classList.add('auf');bald(600,()=>s.querySelectorAll('.deckel').forEach(x=>x.remove()))}else s.querySelectorAll('.deckel').forEach(x=>x.remove())};
  const fertig=()=>{if(!S.gz){S.gz=1;if(zwei)S.sum+=best;else{r.forEach((i,j)=>S.sc[i]+=w[j]);S.sc[geber()]+=best}save()}const h=$('[data-s]');h.textContent=best===4?'Volltreffer!':best===3?'Ganz knapp!':best===2?'Gar nicht schlecht':'Voll daneben';if(zwei)h.textContent+=best?` +${best}`:'';$(".pte").hidden=zwei;$('[data-a=weiter]').disabled=false;if(!alt){fx.stamp(h);if(best===4){sound.win();buzz([60,40,120]);fx.confetti(50)}else best?sound.good():sound.bad()}};
  if(alt){zeig();return fertig()}sound.drum(calm()?400:1300);bald(calm()?400:1400,()=>{zeig();sound.pop();bald(calm()?100:750,fertig)})},
 ende(){if(!zwei){ctx.ergebnis([...S.sc]);return ctx.siegerehrung({werte:S.sc,text:i=>pt(S.sc[i])})}
  ctx.ergebnis(null);const q=S.sum/alle(),m=[[3,'Gold','#ffd60a'],[2.2,'Silber','#d5dde2'],[1.5,'Bronze','#e0a36a']].find(x=>q>=x[0]);if(!S.rek){const r=store.get('peilung.rek',{}),alt=r[S.n]??null;S.rek={alt,neu:S.sum>(alt??0)};if(S.rek.neu){r[S.n]=S.sum;store.set('peilung.rek',r)}save()}
  el.innerHTML=`<div class="fill center" ${m?'':'data-still'}><div class="fig">${ART}</div><h1>${m?m[1]+'!':'Funkstille'}</h1><p class="big" style="font-size:36px"><span style="background:${m?m[2]:'#fff'};color:${INK};border-radius:14px;padding:4px 18px;display:inline-block">${S.sum} von ${alle()*4}</span></p><p><b>${S.rek.neu?S.rek.alt==null?'Euer erster Rekord.':`Neuer Rekord! Vorher ${S.rek.alt}.`:`Euer Rekord: ${S.rek.alt??0}`}</b></p></div><button class="btn" data-a="nochmal">Nochmal</button><button class="btn2" data-a="raus">Anderes Spiel</button>`}};
 const show=()=>{uhren.forEach(clearTimeout);uhren=[];seit=performance.now();save();V[S.ph]();scrollTo(0,0)},zu=ph=>{S.ph=ph;show()};
 const A={begin(){store.set('peilung.cfg',{...store.get('peilung.cfg',{}),[gk]:S.n});S.k=0;S.sum=0;S.sc=P.map(()=>0);S.rek=null;neu();show()},andere(){neu();V.geheim();$('[data-pass]')?.click();save()},zu(){S.nach=0;zu('tipp')},nach(){S.nach=1;zu('geheim')},
  fest(){if(S.jetzt==null)return;S.p.push(S.jetzt);S.jetzt=null;S.g++;zu(S.g>=N-1?'auf':'tipp')},weiter(){S.k++;if(S.k>=alle())S.ph='ende';else neu();show()},nochmal:()=>ctx.again(),raus:()=>ctx.exit()};
 ctx.onEnd(()=>uhren.forEach(clearTimeout));
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;if(d.n){S.n=+d.n;return show()}if(d.a){if(d.a!=='begin'&&performance.now()-seit<400)return;A[d.a]?.()}});
 show()}});
})();
