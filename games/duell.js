(()=>{
const {esc,shuffle,draw,sound,buzz,beep}=Rabatz;
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],now=()=>performance.now();
const sec=ms=>(ms/1000).toFixed(2).replace('.',',');
// Schrift so groß, dass das Wort in eine Zeile der Fläche passt
const mess=document.createElement('canvas').getContext('2d');
const breit=t=>{mess.font='100px Anton,Impact,sans-serif';return Math.max(...t.split('\n').map(x=>mess.measureText(x).width))/100};
const word=(t,max=76,extra='')=>`<div class="w" style="font-size:${Math.floor(Math.min(max,(Math.min(innerWidth,620)-56)/breit(t)))}px;${extra}">${esc(t).replace(/\n/g,'<br>')}</div>`;

const SH={
 stern:'<path d="M50 6l13 29 31 4-23 21 6 32-27-16-27 16 6-32L6 39l31-4z"/>',
 herz:'<path d="M50 90C10 60 6 42 10 28 16 8 42 8 50 28 58 8 84 8 90 28c4 14 0 32-40 62z"/>',
 dreieck:'<path d="M50 10l42 78H8z"/>',
 quadrat:'<path d="M14 14h72v72H14z"/>',
 kreis:'<circle cx="50" cy="50" r="40"/>',
 mond:'<path d="M66 8a43 43 0 1 0 0 84 48 48 0 0 1 0-84z"/>',
 kreuz:'<path d="M36 8h28v28h28v28H64v28H36V64H8V36h28z"/>',
 blitz:'<path d="M60 4L18 56h26l-8 40 46-56H54z"/>',
 tropfen:'<path d="M50 6c22 30 30 42 30 56a30 30 0 0 1-60 0c0-14 8-26 30-56z"/>',
 pfeil:'<path d="M50 6l38 42H64v46H36V48H12z"/>',
 lachen:'<path fill-rule="evenodd" d="M50 6a44 44 0 1 0 0 88 44 44 0 0 0 0-88zM34 32a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm32 0a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM24 58h52q-6 24-26 24T24 58z"/>',
 schmollen:'<path fill-rule="evenodd" d="M50 6a44 44 0 1 0 0 88 44 44 0 0 0 0-88zM34 32a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm32 0a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM24 80h52q-6-22-26-22T24 80z"/>'};
const sym=(k,tf='')=>`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"${tf?` style="transform:${tf}"`:''}>${SH[k]}</svg>`;
const ODD=[['lachen','','schmollen',''],['schmollen','','lachen',''],['mond','','mond','scaleX(-1)'],['blitz','','blitz','scaleX(-1)'],['tropfen','','tropfen','rotate(180deg)'],['pfeil','','pfeil','rotate(90deg)'],['herz','','herz','rotate(180deg)'],['stern','','stern','rotate(36deg)'],['dreieck','','dreieck','rotate(180deg)']];
const FARB=[['ROT','#ff5a5a'],['BLAU','#5c9bff'],['GRÜN','#35d05f'],['GELB','#ffe14d'],['WEISS','#ffffff']];
const LAND=[['Australien','Canberra','Sydney'],['Kanada','Ottawa','Toronto'],['Türkei','Ankara','Istanbul'],['Brasilien','Brasília','Rio de Janeiro'],['USA','Washington','New York'],['China','Peking','Shanghai'],['Marokko','Rabat','Casablanca'],['Neuseeland','Wellington','Auckland'],['Italien','Rom','Mailand'],['Spanien','Madrid','Barcelona'],['Polen','Warschau','Krakau'],['Indien','Neu-Delhi','Mumbai'],['Portugal','Lissabon','Porto'],['Österreich','Wien','Salzburg'],['Schottland','Edinburgh','Glasgow'],['Ägypten','Kairo','Alexandria'],['Griechenland','Athen','Thessaloniki'],['Japan','Tokio','Osaka'],['Russland','Moskau','St. Petersburg'],['Pakistan','Islamabad','Karatschi'],['Ecuador','Quito','Guayaquil'],['Nigeria','Abuja','Lagos'],['Kasachstan','Astana','Almaty'],['Schweden','Stockholm','Göteborg'],['Norwegen','Oslo','Bergen'],['Kroatien','Zagreb','Split']];
const JA=['Käsekuchen','Brezel','Maultasche','Radieschen','Leberkäse','Götterspeise','Kaiserschmarrn','Blumenkohl','Erdnuss','Schnitzel','Pfannkuchen','Bärlauch','Kohlrabi','Lakritz','Rollmops','Spiegelei','Zwieback','Kalter Hund','Falscher Hase','Handkäse','Windbeutel','Bienenstich','Fleischpflanzerl','Stockbrot'];
const NEIN=['Klobrille','Kuchengabel','Eierbecher','Nudelholz','Käsereibe','Brotdose','Pfannenwender','Suppenkelle','Kartoffelsack','Eselsohr','Hühnerauge','Muskelkater','Butterdose','Salzstreuer','Gurkenhobel','Drahtesel','Pudelmütze','Milchstraße','Erdbeben','Backpfeife','Lampenfieber','Zitronenpresse','Fußpilz','Teekessel','Käsefuß','Wurstfinger','Tomatenmesser','Spiegelschrank','Bierdeckel','Salatschleuder'];
const stapel=a=>{let s=[];return()=>s.pop()??(s=shuffle(a)).pop()};

// Punkte ohne Überlappung auf einem lockeren Raster
const dots=n=>{const c=shuffle([...Array(20).keys()]).slice(0,n);return`<svg class="dots" viewBox="0 0 250 200" fill="currentColor" aria-hidden="true">${c.map(i=>`<circle cx="${25+i%5*50+rnd(17)-8}" cy="${25+Math.floor(i/5)*50+rnd(17)-8}" r="15"/>`).join('')}</svg>`};
const grid=(cols,cells)=>`<div class="gr" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${cells.map((c,i)=>`<button type="button" data-k="${i}">${c}</button>`).join('')}</div>`;

// Laufband: Bilder wechseln, getippt werden darf nur beim passenden.
// Wer in den ersten 100 ms nach dem Wechsel tippt, hat noch auf das vorige Bild reagiert.
function seq(G,o){let prev=null,at=0,since=0,miss=0;G.cur=null;
 const next=()=>{if(G.judging)return;if(G.cur?.ok&&++miss>=3)return G.finish(-2,'Keiner hat getippt. Seid ihr noch da?');
  const ok=since>=1&&(since>=5||Math.random()<.34);since=ok?0:since+1;prev=G.cur;const it=o.make(ok);it.ok=ok;G.cur=it;G.set(o.html(it),o.dark);at=now();if(prev)beep(520,30,'square',.04);
  const e=typeof o.every==='function'?o.every():o.every;G.later(ok?Math.max(2600,e):e,next)};
 next();
 return(h,k,ts)=>{const early=ts-at<(prev?.ok?250:100),it=early?prev:G.cur;if(!it)return;
  G.judge(h,it.ok,ts,it.ok?(early?`${G.N[h]} war gerade noch schnell genug.`:`${G.N[h]} brauchte ${sec(ts-at)} Sekunden.`):`${G.N[h]} hat zu früh getippt. ${o.no(it)}`)}}
// Gitter: wer zuerst die richtige Zelle trifft
function find(G,html,ans,msg){const block=[0,0];G.ans=ans;G.set(html);G.later(20000,()=>G.finish(-2,'Keiner hat es gefunden.'));
 return(h,k,ts)=>{if(k==null||ts<block[h])return;if(+k===ans){G.cell(h,k).classList.add('hit');G.judge(h,true,ts,msg(h))}else{block[h]=ts+1200;G.lock(h,1200);beep(200,120,'sawtooth',.1)}}}

const M={
gruen:{t:'Bei Grün',r:'Tippe, sobald die Fläche grün wird. Wer vorher zuckt, schenkt den Punkt her.',run:G=>{let l=-1;const no=[['#d3142e','WARTEN'],['#b34700','GLEICH'],['#1440b8','NOCH NICHT'],['#d3142e','GRÜN?'],['#7a22b5','RUHIG'],['#5b3a1e','JETZT NICHT']];
 return seq(G,{every:()=>900+rnd(1500),make:ok=>{if(ok)return{c:'#1fdc5a',t:'JETZT!'};let i;do i=rnd(no.length);while(i===l);l=i;return{c:no[i][0],t:no[i][1]}},html:i=>`<div class="full" style="background:${i.c};color:${i.ok?'#1f0a00':'#fff'}">${word(i.t,84)}</div>`,no:()=>'Da war noch nichts grün.'})}},
rechnen:{t:'Stimmt das?',r:'Rechnungen ziehen vorbei. Tippe nur, wenn das Ergebnis stimmt.',run:G=>seq(G,{every:2100,make:ok=>{let a,b,s,e;if(rnd(3)){a=6+rnd(40);b=4+rnd(30);if(rnd(2)){s=`${a} + ${b}`;e=a+b}else{a+=b;s=`${a} − ${b}`;e=a-b}}else{a=3+rnd(7);b=3+rnd(7);s=`${a} · ${b}`;e=a*b}
 let f=e;if(!ok)do f=e+pick([-10,-2,-1,1,2,10]);while(f<1);return{s,e,f}},html:i=>word(`${i.s}\n= ${i.f}`,70),no:i=>`${i.s} ist ${i.e}, nicht ${i.f}.`})},
farbe:{t:'Farbe bekennen',r:'Tippe, wenn das Wort in genau der Farbe geschrieben ist, die es nennt.',run:G=>{let l='';return seq(G,{dark:1,every:1250,make:ok=>{let w,c;do{w=rnd(5);c=ok?w:(w+1+rnd(4))%5}while(w+'_'+c===l);l=w+'_'+c;return{w,c}},html:i=>word(FARB[i.w][0],96,`color:${FARB[i.c][1]}`),no:i=>`${FARB[i.w][0]} stand da in ${FARB[i.c][0]}.`})}},
zwilling:{t:'Zwillinge',r:'Tippe, wenn beide Symbole gleich sind.',run:G=>{const ks=['stern','herz','dreieck','quadrat','kreis','mond','kreuz','blitz','tropfen','pfeil'];return seq(G,{every:1050,make:ok=>{const [a,b]=shuffle(ks);return{a,b:ok?a:b}},html:i=>`<div class="two">${sym(i.a)}${sym(i.b)}</div>`,no:()=>'Die zwei waren verschieden.'})}},
fuenf:{t:'Gib mir fünf',r:'Tippe, wenn genau fünf Punkte zu sehen sind. Nicht vier, nicht sechs.',run:G=>seq(G,{every:1300,make:ok=>{const n=ok?5:pick([3,4,4,6,6,7]);return{n}},html:i=>dots(i.n),no:i=>`Das waren ${i.n} Punkte.`})},
essbar:{t:'Kann man das essen?',r:'Wörter ziehen vorbei. Tippe, sobald etwas Essbares auftaucht.',run:G=>{const j=stapel(JA),n=stapel(NEIN);return seq(G,{every:1500,make:ok=>({w:ok?j():n()}),html:i=>word(i.w,64),no:i=>`„${i.w}“ isst man nicht.`})}},
stadt:{t:'Hauptstadt?',r:'Tippe, wenn die Stadt wirklich die Hauptstadt des Landes ist.',run:G=>{const n=stapel(LAND);return seq(G,{every:2100,make:ok=>{const l=n();return{l,c:l[ok?1:2]}},html:i=>`<p class="sub">${i.l[0]}</p>${word(i.c,64)}`,no:i=>`Die Hauptstadt ${{USA:'der USA','Türkei':'der Türkei'}[i.l[0]]||'von '+i.l[0]} ist ${i.l[1]}.`})}},
schnell:{t:'Tippgewitter',r:'Sieben Sekunden lang tippen, so schnell du kannst. Mehr Tipper gewinnt.',mash:1,run:G=>{const n=[0,0];let sd=false,left=7;G.set('<p class="sub" data-t>Noch 7</p><div class="w" data-n style="font-size:110px">0</div>');
 const t=()=>{left--;if(left>0){G.all('[data-t]',e=>e.textContent='Noch '+left);return G.later(1000,t)}
  if(n[0]!==n[1])return G.finish(n[0]>n[1]?0:1,`${G.N[0]} ${n[0]}, ${G.N[1]} ${n[1]} Tipper.`);sd=true;G.all('[data-t]',e=>e.textContent='Gleichstand! Nächster Tipp gewinnt')};G.later(1000,t);
 return(h,k,ts)=>{if(sd)return G.judge(h,true,ts,`Gleichstand bei ${n[h]}, dann war ${G.N[h]} schneller.`);n[h]++;G.half(h,'[data-n]').textContent=n[h]}}},
platz:{t:'Platz da!',r:'Tippe wie wild und schieb die Grenze zum anderen rüber.',mash:1,run:G=>{let d=0,end=false;const Z=22;G.set('<div class="w" style="font-size:72px">DRÜCK!</div>',2);G.push(0);
 G.later(12000,()=>{if(d)return G.finish(d>0?0:1,'Zeit um, und die Grenze steht klar auf einer Seite.');end=true});
 return(h,k,ts)=>{if(G.judging)return;d+=h?-1:1;G.push(d/Z);if(end)return G.judge(h,true,ts,`${G.N[h]} schob im allerletzten Moment.`);if(Math.abs(d)>=Z)G.finish(d>0?0:1,`${G.N[d>0?0:1]} hat alles plattgemacht.`)}}},
uhr:{t:'Innere Uhr',r:'Tippe genau 5 Sekunden nach dem Start. Eine Uhr gibt es nicht. Wer näher dran ist, gewinnt.',run:G=>{G.set(word('LÄUFT',84)+'<p class="sub">Tippe nach genau 5 Sekunden</p>');const s=now(),v=[null,null];
 const done=()=>{const a=v.map(x=>x==null?1e6:Math.abs(x-5000)),x=v.map((q,h)=>`${G.N[h]} ${q==null?'gar nicht':sec(q)}`).join(', ');if(v[0]==null&&v[1]==null)return G.finish(-2,'Keiner hat getippt.');G.finish(Math.round(a[0]/10)===Math.round(a[1]/10)?-1:a[0]<a[1]?0:1,x+'.')};
 G.later(10000,done);return(h,k,ts)=>{if(v[h]!=null||ts-s<400)return;v[h]=ts-s;G.half(h,'.st').innerHTML=word('GESTOPPT',64);beep(500,60,'square',.08);if(v[1-h]!=null)G.later(500,done)}}},
zahl:{t:'Such die Zahl',r:'Beide haben die gleichen Zahlen. Wer die gesuchte zuerst antippt, gewinnt. Falsch getippt heißt kurz gesperrt.',run:G=>{const z=12+rnd(8)*10+rnd(7),mir=z%10*10+Math.floor(z/10),s=new Set([z]);if(mir>9)s.add(mir);while(s.size<20)s.add(10+rnd(90));const c=shuffle([...s]);return find(G,`<p class="sub">Such die <b>${z}</b></p>`+grid(5,c),c.indexOf(z),h=>`${G.N[h]} hat die ${z} entdeckt.`)}},
anders:{t:'Einer tanzt aus der Reihe',r:'Ein Symbol ist anders als alle anderen. Tippe es zuerst an. Falsch getippt heißt kurz gesperrt.',run:G=>{const o=pick(ODD),a=rnd(24);return find(G,grid(6,[...Array(24)].map((_,i)=>i===a?sym(o[2],o[3]):sym(o[0],o[1]))),a,h=>`${G.N[h]} hat die besseren Augen.`)}},
ordnen:{t:'Der Reihe nach',r:'Tippe die Zahlen von 1 bis 9 der Reihe nach an. Wer zuerst fertig ist, gewinnt.',run:G=>{const c=shuffle([1,2,3,4,5,6,7,8,9]),n=[1,1],b=[0,0];G.ans=c;G.set(grid(3,c));G.later(20000,()=>G.finish(n[0]===n[1]?-2:n[0]>n[1]?0:1,'Zeit um.'));
 return(h,k,ts)=>{if(k==null||ts<b[h]||n[h]>9||c[k]<n[h])return;if(c[k]!==n[h]){b[h]=ts+700;G.lock(h,700);return beep(200,120,'sawtooth',.1)}G.cell(h,k).classList.add('off');beep(400+n[h]*50,40,'square',.06);if(++n[h]>9)G.judge(h,true,ts,`${G.N[h]} war bis 9 durch, ${G.N[1-h]} erst bei ${n[1-h]-1}.`)}}},
merken:{t:'Nachmachen',r:'Vier Felder leuchten nacheinander auf. Tippe die gleiche Reihenfolge. Wer patzt, verliert sofort.',run:G=>{const L=5,q=[];while(q.length<L){const x=rnd(4);if(q.at(-1)!==x)q.push(x)}G.ans=q;const F=['#d3142e','#1440b8','#0a7a4b','#b34700'],n=[0,0];let on=false;
 G.set('<p class="sub" data-t>Zuschauen</p>'+grid(2,['stern','mond','herz','blitz'].map(k=>sym(k))));G.all('[data-k]',e=>{e.style.background=F[e.dataset.k];e.style.color='#fff'});
 const lit=(i)=>{if(i===L){on=true;G.on=1;G.all('[data-t]',e=>e.textContent='Jetzt du!');return G.later(12000,()=>G.finish(n[0]===n[1]?-2:n[0]>n[1]?0:1,'Zeit um.'))}
  G.all(`[data-k="${q[i]}"]`,e=>e.classList.add('lit'));beep(330+q[i]*110,260,'triangle',.2);G.later(430,()=>{G.all('.lit',e=>e.classList.remove('lit'));G.later(170,()=>lit(i+1))})};G.later(500,()=>lit(0));
 return(h,k,ts)=>{if(!on||k==null||n[h]>=L)return;const e=G.cell(h,k);e.classList.add('lit');G.later(130,()=>e.classList.remove('lit'));if(+k!==q[n[h]]){n[h]=L;return G.judge(h,false,ts,`${G.N[h]} hat danebengetippt.`)}if(++n[h]===L)G.judge(h,true,ts,`${G.N[h]} hat alle ${L} behalten.`)}}},
mitte:{t:'Punktlandung',r:'Der Balken saust hin und her. Stoppe ihn mit einem Tipp möglichst genau in der Mitte. Ein Versuch.',run:G=>{const T=1300+rnd(700),s=now(),v=[null,null];G.set('<p class="sub">Stopp in der Mitte</p><div class="bar"><u></u><i></i></div><p class="sub" data-r>&nbsp;</p>');
 const pos=t=>{const x=(t-s)/T%2;return(x<1?x:2-x)*100};const m=[0,1].map(h=>G.half(h,'.bar i'));
 const f=()=>{const p=pos(now());m.forEach((e,h)=>{if(v[h]==null)e.style.left=p+'%'});G.frame(f)};f();
 const done=()=>{if(v[0]==null&&v[1]==null)return G.finish(-2,'Keiner hat gestoppt.');const a=v.map(x=>x==null?999:Math.round(Math.abs(x-50)*10));G.finish(a[0]===a[1]?-1:a[0]<a[1]?0:1,'Abstand zur Mitte: '+a.map((x,h)=>`${G.N[h]} ${x===999?'gar nicht gestoppt':(x/10).toFixed(1).replace('.',',')}`).join(', ')+'.')};
 G.later(9000,done);return(h,k,ts)=>{if(v[h]!=null||ts-s<250)return;v[h]=pos(ts);m[h].style.left=v[h]+'%';G.half(h,'[data-r]').textContent='Gestoppt';beep(700,60,'square',.08);if(v[1-h]!=null)G.later(700,done)}}},
blick:{t:'Blitzblick',r:'Punkte blitzen kurz auf. Tippe zuerst an, wie viele es waren. Falsch heißt Punkt für den anderen.',run:G=>{const n=6+rnd(6);let c=null;G.set(dots(n));
 G.later(1400,()=>{const lo=n-rnd(4);c=[0,1,2,3].map(i=>lo+i);G.ans=c.indexOf(n);G.set('<p class="sub">Wie viele Punkte?</p>'+grid(2,c));G.later(9000,()=>G.finish(-2,'Keiner wollte raten.'))});
 return(h,k,ts)=>{if(!c||k==null)return;G.judge(h,c[k]===n,ts,`Es waren ${n} Punkte.`)}}}
};
const IDS=Object.keys(M);

const css=`.g-duell .tisch{align-self:center;width:160px;height:236px;border:8px solid #1f0a00;border-radius:28px;overflow:hidden;display:flex;flex-direction:column;background:#1f0a00;gap:4px}
.g-duell .tisch div{flex:1;display:flex;align-items:center;justify-content:center;color:#fff;background:var(--c);font:400 26px/1.1 Anton,Impact,sans-serif;padding:8px;text-align:center;overflow-wrap:anywhere}
.g-duell .tisch div:first-child,.g-duell .hf.o{transform:rotate(180deg)}
.g-duell .vw{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;background:#1f0a00;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;overscroll-behavior:none}
.g-duell .vw *{touch-action:none}
.g-duell .hf{flex:1 1 0;min-height:0;overflow:hidden;background:var(--c);color:#fff;display:flex;flex-direction:column;padding:0 10px max(10px,env(safe-area-inset-top),env(safe-area-inset-bottom))}
.g-duell .kopf{height:46px;flex:none;display:flex;align-items:center;justify-content:space-between;gap:64px;font-weight:700}
.g-duell .kopf>*{flex:1 1 0}.g-duell .kopf b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g-duell .pip{display:flex;gap:4px;justify-content:flex-end}.g-duell .pip i{width:14px;height:14px;border:2px solid #fff;border-radius:50%}.g-duell .pip .v{background:#ffe14d;border-color:#ffe14d}
.g-duell .st{flex:1;min-height:0;background:#fff;color:#1f0a00;border-radius:18px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:10px;text-align:center;position:relative}
.g-duell .st.dk{background:#1f0a00;color:#fff}.g-duell .st.no{background:none;color:#fff}
.g-duell .w{font-family:Anton,Impact,sans-serif;line-height:1.12;font-variant-numeric:tabular-nums}
.g-duell .sub{font-size:19px;font-weight:700}.g-duell .sub b{font:400 30px/1 Anton,Impact,sans-serif}
.g-duell .rg{font-size:18px;max-width:460px}
.g-duell .full{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.g-duell .rdy{background:var(--c);color:#fff;font-size:22px;min-height:64px;width:100%;max-width:420px;margin-top:4px}
.g-duell .rdy.ok{background:#ffe14d;color:#1f0a00}
.g-duell .two{display:flex;gap:26px;width:86%;max-width:400px;justify-content:center}.g-duell .two svg{flex:1;max-width:150px;max-height:100%}
.g-duell .dots{width:100%;height:100%}
.g-duell .gr{flex:1;width:100%;min-height:0;display:grid;grid-auto-rows:minmax(0,1fr);gap:5px}
.g-duell .gr button{min-height:0;padding:0;background:#ffe9de;color:#1f0a00;font:400 27px/1 Anton,Impact,sans-serif;display:flex;align-items:center;justify-content:center;border-radius:10px}
.g-duell .gr svg{height:70%;max-width:70%}
.g-duell .gr .hit{background:#1fdc5a}.g-duell .gr .off{background:none;color:#8a7468}.g-duell .gr .lit{background:#ffe14d!important;color:#1f0a00!important}
.g-duell .zu .gr{opacity:.25}
.g-duell .bar{width:100%;height:76px;background:#ffe9de;border-radius:12px;position:relative;overflow:hidden}
.g-duell .bar u{position:absolute;left:calc(50% - 14px);width:28px;top:0;bottom:0;background:#1fdc5a}.g-duell .bar i{position:absolute;width:8px;margin-left:-4px;top:0;bottom:0;background:#1f0a00}
.g-duell .st.win{background:#ffe14d;color:#1f0a00;animation:g-duell-pop .3s}.g-duell .st.lose{background:#1f0a00;color:#fff}
.g-duell .psb{position:absolute;left:50%;top:50%;width:48px;height:48px;min-height:0;margin:-24px;padding:0;border-radius:50%;background:#fff;color:#1f0a00;border:3px solid #1f0a00;display:flex;align-items:center;justify-content:center;z-index:2}
.g-duell .psb[hidden]{display:none}
.g-duell .mn{position:absolute;inset:0;z-index:5;background:rgba(31,10,0,.88);display:flex;align-items:center;justify-content:center;padding:20px}
.g-duell .mn .panel{width:100%;max-width:380px;display:flex;flex-direction:column;gap:12px}
.g-duell .mn .btn2{background:#ffe0d1}
@media(max-height:640px){.g-duell .tisch{height:120px;width:110px}.g-duell .tisch div{font-size:18px}.g-duell .st{gap:3px;padding:6px}.g-duell .rg{font-size:16px;line-height:1.3}.g-duell .rdy{min-height:50px}.g-duell .st h2{font-size:28px}.g-duell .st .sub{font-size:16px}.g-duell .ende .rdy{min-height:46px}.g-duell .ende .sieg .w{max-height:84px;font-size:64px!important}}
.g-duell .hf.sieg{flex-grow:2.1;animation:g-duell-sieg .7s cubic-bezier(.2,.9,.2,1)}.g-duell .hf.sieg .st{background:none;color:#fff;overflow:visible}
.g-duell .hf.sieg .w{animation:g-duell-gross .8s cubic-bezier(.2,1.6,.4,1)}
.g-duell .ende .kopf{display:none}.g-duell .ende .hf{padding-top:10px}
.g-duell .ende .rdy{background:#fff;color:#1f0a00;min-height:54px;font-size:19px;margin:0}.g-duell .ende .rdy.ok{background:#ffe14d}.g-duell .ende .raus{color:inherit;text-decoration:underline;min-height:44px;font-size:16px;padding:4px 14px}
.g-duell .kf{position:absolute;inset:0;pointer-events:none;z-index:3;overflow:hidden}.g-duell .kf i{position:absolute;left:50%;top:var(--y);width:12px;height:20px;opacity:0;animation:g-duell-kf 2.2s var(--d) cubic-bezier(.1,.7,.4,1)}
@keyframes g-duell-pop{from{transform:scale(.8)}}
@keyframes g-duell-sieg{from{flex-grow:.4}}
@keyframes g-duell-gross{from{transform:scale(.1) rotate(-14deg)}}
@keyframes g-duell-kf{0%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0;transform:translate(var(--a),var(--b)) rotate(var(--r))}}`;

function start(ctx){
 if(!document.getElementById('g-duell-css')){const s=document.createElement('style');s.id='g-duell-css';s.textContent=css;document.head.append(s)}
 const root=ctx.root,S=ctx.saved||{ph:'setup',ziel:Rabatz.store.get('duell.ziel',5),flip:0,p:[0,0],wins:[0,0],g:null,n:0};
 const save=()=>ctx.save(S);
 // Hälfte 0 = unten, 1 = oben
 const P=h=>ctx.players[S.flip?1-h:h];
 let N,view,G=null,tap=null,ready=null,off=0,ts0=[];
 const later=(ms,f)=>{const t=setTimeout(()=>{if(!ctx.dead)f()},ms);ts0.push(t);return t};
 const stop=()=>{ts0.forEach(clearTimeout);ts0=[];if(G){G.live=false;cancelAnimationFrame(G.raf)}G=null;tap=null;ready=null};
 const de=document.documentElement;
 const onVis=()=>{if(document.hidden)pause()},onRes=()=>{if(innerWidth>innerHeight&&innerHeight<480)pause()};
 document.addEventListener('visibilitychange',onVis);addEventListener('resize',onRes);
 ctx.onEnd(()=>{stop();de.style.overflow='';document.removeEventListener('visibilitychange',onVis);removeEventListener('resize',onRes)});

 function setup(){S.ph='setup';save();
  root.innerHTML=`<h2 class="center">Handy flach auf den Tisch</h2><p class="center">Setzt euch gegenüber. Jede Hälfte gehört einem von euch.</p>
<div class="tisch"><div style="--c:${P(1).color}">${esc(P(1).name)}</div><div style="--c:${P(0).color}">${esc(P(0).name)}</div></div>
<button class="link" data-flip>Seiten tauschen</button>
<div class="seg"><span>Punkte zum Sieg</span>${[3,5,7].map(n=>`<button data-z="${n}" aria-pressed="${S.ziel===n}">${n}</button>`).join('')}</div>
<button class="btn" data-los>Duell starten</button>`}
 root.addEventListener('click',e=>{const q=s=>e.target.closest(s);
  if(q('[data-flip]')){S.flip=S.flip?0:1;setup()}
  else if(q('[data-z]')){S.ziel=+q('[data-z]').dataset.z;Rabatz.store.set('duell.ziel',S.ziel);setup()}
  else if(q('[data-los]')){sound.good();match()}
  else if(q('.psb'))pause();
  else if(q('[data-weiter]')){q('.mn').remove();S.ph==='end'?ende():ansage()}
  else if(q('[data-neu]')){q('.mn').remove();match()}
  else if(q('[data-aus]'))ctx.exit();
  else if(e.detail===0&&q('.hf'))press(q('.hf'),e.target,now())});

 function board(){N=[0,1].map(h=>esc(P(h).name));de.style.overflow='hidden';
  root.innerHTML=`<div class="vw">${[1,0].map(h=>`<section class="hf ${h?'o':'u'}" data-h="${h}" style="--c:${P(h).color}" aria-label="${N[h]}"><div class="kopf"><b>${N[h]}</b><span class="pip"></span></div><div class="st"></div></section>`).join('')}<button class="psb" aria-label="Pause"><svg viewBox="0 0 24 24" width="22" fill="currentColor" aria-hidden="true"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg></button></div>`;
  view=root.firstElementChild;
  // Alles in den Hälften läuft über Pointer-Events, damit gleichzeitige Finger zählen
  view.addEventListener('pointerdown',e=>{const s=e.target.closest('.hf');if(s){const n=now();press(s,e.target,Math.abs(n-e.timeStamp)<1000?e.timeStamp:n)}});
  view.addEventListener('touchstart',e=>{if(e.target.closest('.hf'))e.preventDefault()},{passive:false});
  view.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
  view.addEventListener('contextmenu',e=>e.preventDefault());view.addEventListener('gesturestart',e=>e.preventDefault());pips()}
 const hf=h=>view.querySelector(`[data-h="${h}"]`),st=h=>hf(h).querySelector('.st');
 const pips=()=>[0,1].forEach(h=>{const p=hf(h).querySelector('.pip');p.setAttribute('aria-label',`${S.p[h]} von ${S.ziel}`);p.innerHTML=[...Array(S.ziel)].map((_,i)=>`<i class="${i<S.p[h]?'v':''}"></i>`).join('')});
 const put=(html,mode)=>[0,1].forEach(h=>{const e=st(h);e.className='st'+(mode===1?' dk':mode===2?' no':'');e.innerHTML=typeof html==='function'?html(h):html});
 const grow=x=>{const c=Math.max(-.85,Math.min(.85,x*.85));hf(0).style.flexGrow=x?1+c:'';hf(1).style.flexGrow=x?1-c:''};

 function press(s,target,ts){const h=+s.dataset.h;
  if(view.querySelector('.mn'))return;
  if(ready){if(now()<off)return;if(target.closest('[data-raus]'))return ctx.exit();const b=target.closest('[data-rdy]');if(!b||ready.v[h])return;ready.v[h]=1;b.classList.add('ok');b.textContent=ready.v[1-h]?'Los!':`Warte auf ${P(1-h).name}`;beep(600,70,'square',.1);
   if(ready.v[1-h]){const f=ready.go;ready=null;later(250,f)}return}
  if(tap){const c=target.closest('[data-k]');tap(h,c?c.dataset.k:null,ts)}}

 function match(){ctx.neu();S.ph='play';S.p=[0,0];S.n=0;S.g=null;naechstes()}
 function naechstes(){S.g=draw('duell.spiele',IDS);S.n++;save();ansage()}
 function ansage(){stop();if(!M[S.g])S.g=pick(IDS);const m=M[S.g];board();
  put(h=>`<p class="sub">${Math.max(...S.p)===S.ziel-1?(S.p[0]===S.p[1]?'Alles oder nichts':`Matchball für ${N[S.p[0]>S.p[1]?0:1]}`):`Runde ${S.n}`}</p>${m.t.length>18?`<h3>${m.t}</h3>`:`<h2>${m.t}</h2>`}<p class="rg">${m.r}</p><button type="button" class="rdy" data-rdy>Bereit</button>`);
  off=now()+350;ready={v:[0,0],go:zaehlen}}
 function zaehlen(){let n=3;view.querySelector('.psb').hidden=!!M[S.g].mash;const t=()=>{if(!n)return lauf();put(`<div class="w" style="font-size:130px">${n}</div>`);beep(440,80,'square',.12);n--;later(550,t)};t()}

 function lauf(){beep(880,160,'square',.12);const J=[null,null];
  const g=G={live:true,judging:false,raf:0,N,set:put,push:grow,
   later:(ms,f)=>later(ms,()=>{if(g.live)f()}),frame:f=>{g.raf=requestAnimationFrame(()=>{if(g.live&&!ctx.dead)f()})},
   half:(h,s)=>hf(h).querySelector(s),all:(s,f)=>view.querySelectorAll(s).forEach(f),cell:(h,k)=>hf(h).querySelector(`[data-k="${k}"]`),
   lock:(h,ms)=>{const e=st(h);e.classList.add('zu');g.later(ms,()=>e.classList.remove('zu'))},
   // Entscheidung erst nach 40 ms, damit echte Gleichzeitigkeit nach Zeitstempel statt nach Reihenfolge der Ereignisse zählt
   judge(h,ok,ts,why){if(!g.live||J[h])return;J[h]={ok,ts,why};if(g.judging)return;g.judging=true;g.later(40,()=>{const[a,b]=J;
     if(a&&b){if(a.ok&&b.ok){const d=a.ts-b.ts;if(Math.abs(d)<1.5)return g.finish(-1,'Auf die Millisekunde gleichzeitig!');const w=d<0?0:1;return g.finish(w,J[w].why)}
      if(!a.ok&&!b.ok)return g.finish(-1,'Beide daneben.');const w=a.ok?0:1;return g.finish(w,J[w].why)}
     const x=a?0:1;g.finish(J[x].ok?x:1-x,J[x].why,!J[x].ok)})},
   finish(w,why,gift){if(!g.live)return;stop();ergebnis(w,why,gift)}};
  const f=M[S.g].run(g);if(g.live)tap=(h,k,ts)=>{if(g.live)f(h,k,ts)}}

 function ergebnis(w,why,gift){grow(0);view.querySelector('.psb').hidden=false;
  if(w<0){put(`${word(w===-1?'UNENTSCHIEDEN':'KEIN PUNKT',56)}<p class="rg">${why}</p>${w===-1?'<p class="sub">Gleich nochmal!</p>':''}`,1);sound.bad();return later(2300,w===-1?ansage:naechstes)}
  S.p[w]++;const fin=S.p[w]>=S.ziel;if(fin){S.ph='end';S.wins[w]++}else{S.g=draw('duell.spiele',IDS);S.n++}save();pips();
  const lose=gift?pick(['DANEBEN!','EIGENTOR!','ZU GIERIG!']):pick(['ZU LANGSAM','AUTSCH','TJA']),win=gift?'GESCHENKT!':pick(['PUNKT!','JAWOLL!','DEINER!']);
  put(h=>`${word(h===w?win:lose,h===w?80:54)}<p class="rg">${why}</p>`);st(w).classList.add('win');st(1-w).classList.add('lose');
  sound.good();buzz(60);later(fin?1900:2500,fin?()=>ende(true):ansage)}

 function ende(neu){stop();board();ctx.ergebnis([...S.p]);const w=S.p[0]>S.p[1]?0:1,d=S.p[w]-S.p[1-w];view.classList.add('ende');view.querySelector('.psb').hidden=true;
  const spott=d>=S.ziel?'Zu null. Das bleibt unter euch. Vielleicht.':d===1?'So knapp, dass es wehtut.':d>=3?'Das war ein Spaziergang.':'Verdient ist verdient.';
  const knopf='<button type="button" class="rdy" data-rdy>Revanche</button><button type="button" class="raus" data-raus>Anderes Spiel</button>';
  const serie=S.wins[0]+S.wins[1]>1?`<p class="sub">Partien: ${N[0]} ${S.wins[0]}, ${N[1]} ${S.wins[1]}</p>`:'';
  hf(w).classList.add('sieg');put(h=>h===w?`${word(P(h).name,120)}${word('GEWINNT!',90,'color:#ffe14d')}<p class="sub">${S.p[w]} zu ${S.p[1-w]}. ${spott}</p>${serie}${knopf}`:`<h3>Verloren, ${N[h]}</h3>${knopf}`);
  st(1-w).classList.add('lose');off=now()+1200;ready={v:[0,0],go:match};
  if(neu){const k=document.createElement('div');k.className='kf';const F=['#ffe14d','#fff','#1fdc5a','#ff5a1f','#5c9bff'];k.innerHTML=[...Array(54)].map((_,i)=>{const a=Math.random()*6.283,r=140+rnd(330);return`<i style="background:${F[i%5]};--y:${w?33:67}%;--a:${Math.round(Math.cos(a)*r)}px;--b:${Math.round(Math.sin(a)*r)}px;--r:${rnd(1400)-700}deg;--d:${rnd(350)}ms"></i>`}).join('');view.append(k);later(3000,()=>k.remove());
   sound.boom();buzz([120,60,120,60,300]);[523,659,784,1047].forEach((f,i)=>later(250+i*140,()=>beep(f,220,'square',.14)))}}

 // Pause bricht das laufende Minispiel ab, danach geht es mit der Ansage der Runde weiter
 function pause(){if(S.ph!=='play'||!view||!view.isConnected||view.querySelector('.mn'))return;stop();grow(0);
  const m=document.createElement('div');m.className='mn';m.innerHTML=`<div class="panel"><h2 class="center">Pause</h2><div class="hilf">${Rabatz.ton()}</div><p class="center">${N[0]} ${S.p[0]}, ${N[1]} ${S.p[1]}</p><button class="btn" data-weiter>Weiter</button><button class="btn btn2" data-neu>Von vorn</button><button class="btn btn2" data-aus>Beenden</button></div>`;view.append(m);m.querySelector('button').focus({preventScroll:true})}

 if(S.ph==='play'&&S.g){board();ansage()}else if(S.ph==='end')ende();else setup()}

Rabatz.register({id:'duell',daten:()=>[['Minispiele',[['duell.spiele',IDS]]]],title:'Duell',tag:'Zwei Leute, ein Handy, kein Erbarmen.',words:'minispiele reaktion geschicklichkeit wettkampf tippen schnell zu zweit gegeneinander',min:2,max:2,color:'#ff5a1f',ink:'#1f0a00',accent:'#1f0a00',on:'#ffffff',
rules:['Legt das Handy flach zwischen euch. Jeder spielt auf seiner Hälfte.','Es kommen kurze Minispiele: schnell sein, genau hinschauen, nicht reinfallen.','Tippt beide auf „Bereit“, dann geht es gleichzeitig los.','Wer zu früh oder falsch tippt, verschenkt oft den Punkt.','Wer zuerst genug Punkte hat, gewinnt. Revanche geht sofort.'],
art:`<svg viewBox="0 0 200 200" aria-hidden="true"><g transform="rotate(-12 100 100)"><rect x="56" y="22" width="88" height="156" rx="15" fill="#1f0a00"/><path d="M63 98V37q0-8 8-8h58q8 0 8 8v45z" fill="#1440b8"/><path d="M63 104v59q0 8 8 8h58q8 0 8-8V88z" fill="#ffe14d"/></g>
<g class="m" style="--a:m-zwei;--t:scale(1.16);--o:102px 100px;--d:3.6s"><path d="M112 52L72 108h24l-10 42 46-60h-26z" fill="#fff" stroke="#1f0a00" stroke-width="5" stroke-linejoin="round"/></g>
<g stroke="#1f0a00" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><g><g class="m" style="--a:m-zwei;--t:translate(5px,7px);--d:3.6s;--w:.12s"><path d="M4 0h52l-2 26 22 28q6 9-2 14-7 4-14-4L44 48q-24 4-36-14z" fill="#ffd0a8"/><path d="M30 46l8 14q5 8-3 12-7 3-12-5L12 44" fill="#ffd0a8"/><path d="M0-6h62v14H0z" fill="#d3142e"/></g></g><g transform="rotate(180 100 100)"><g class="m" style="--a:m-zwei;--t:translate(5px,7px);--d:3.6s"><path d="M4 0h52l-2 26 22 28q6 9-2 14-7 4-14-4L44 48q-24 4-36-14z" fill="#8a5230"/><path d="M30 46l8 14q5 8-3 12-7 3-12-5L12 44" fill="#8a5230"/><path d="M0-6h62v14H0z" fill="#0a7a4b"/></g></g></g>
<g stroke="#1f0a00" stroke-width="6" stroke-linecap="round"><g class="m" style="--a:m-licht;--l:.15;--d:1.8s"><path d="M92 26l6-12M170 66l14-6M30 134l-14 6M106 178l-6 12"/></g></g></svg>`,start});
})();
