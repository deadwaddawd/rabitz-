// Werwolf für Rabatz: die App ist der Spielleiter, alle spielen mit.
(()=>{
const {esc,shuffle,draw,sound,buzz,beep,fx,store}=Rabatz;
const W='wolf',S_='seherin',H='hexe',J='jaeger',D='dorf',B='depp',A_='amor',G='heiler',M='maedchen',O='alter',EXTRA=[S_,H,J,A_,G,M,O,B];
// Figuren: gemeinsamer Körper, je Rolle eigener Kopf
const FO='stroke="#0b1b2b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const fig=(coat,p)=>`<svg viewBox="0 0 80 90" aria-hidden="true"><g ${FO}><path d="M10 92q0-28 20-30h20q20 2 20 30z" fill="${coat}"/>${p}</g></svg>`;
const face=c=>`<circle cx="40" cy="42" r="20" fill="${c}"/>`,eyes='<path d="M33 41v2M47 41v2" fill="none" stroke-width="4"/>';
const ROLE={
 wolf:{n:'Werwolf',m:'Werwölfe',t:'Fresst nachts das Dorf und lüg am Tag.',i:fig('#d94a3a','<path d="M18 10l14 12h16l14-12 3 32-9 16-16 12-16-12-9-16z" fill="#8296a8"/><path d="M40 40l12 9-3 11-9 8-9-8-3-11z" fill="#f4efe4"/><path d="M28 36l8 4M52 36l-8 4" fill="none" stroke-width="4"/><path d="M35 50h10l-5 5z" fill="#0b1b2b"/><path d="M33 60l3 5 4-3 4 3 3-5" fill="#fff"/>')},
 seherin:{n:'Seherin',t:'Schau jede Nacht einer Person ins Herz.',i:fig('#1f8a8a','<path d="M14 66q-4-54 26-54t26 54z" fill="#2fb0a6"/>'+face('#f3bd8b')+'<path d="M22 36q18-22 36 0-18 5-36 0z" fill="#ffd166"/><circle cx="40" cy="31" r="4" fill="#fff"/><path d="M31 44q4-4 7 0M42 44q4-4 7 0M35 53q5 4 10 0" fill="none"/>')},
 hexe:{n:'Hexe',t:'Du hast einen Heiltrank und einen Gifttrank.',i:fig('#33415c','<path d="M20 34q-6 20-2 32h44q4-12-2-32z" fill="#e0662f"/>'+face('#a9d18e')+eyes+'<path d="M40 43l6 7h-6M32 54q9 6 15 0" fill="none"/><path d="M8 33q32-10 64 0l-3 5q-29-8-58 0zM24 29L46 2l11 27q-16-5-33 0z" fill="#26324a"/><path d="M23 28q17-5 34 0" fill="none" stroke="#ffd166" stroke-width="5"/>')},
 jaeger:{n:'Jäger',t:'Stirbst du, darfst du jemanden mitnehmen.',i:fig('#7a5230','<path d="M59 58L74 12" stroke-width="7"/>'+face('#ffd0a8')+eyes+'<path d="M21 45q19 8 38 0-2 22-19 24-17-2-19-24z" fill="#8a4a22"/><path d="M34 53q6 4 12 0" fill="none"/><path d="M12 33h56l-12-6-6-14H30l-6 14z" fill="#3f8a4a"/><path d="M50 22L62 6l-1 17z" fill="#ff6b57"/>')},
 dorf:{n:'Dorfbewohner',t:'Finde die Wölfe, bevor sie dich finden.',i:fig('#e0a030','<path d="M28 63v29M52 63v29" stroke="#1440b8" stroke-width="7"/>'+face('#e8ab7c')+eyes+'<path d="M33 52q7 7 14 0" fill="none"/><path d="M10 32q30 8 60 0l-12-6q-2-14-18-14T22 26z" fill="#ffe08a"/>')},
 depp:{n:'Dorfdepp',t:'Verurteilt man dich, bleibst du einmal am Leben.',i:fig('#d8508a','<path d="M22 66l9 8 9-8 9 8 9-8" fill="#ffd166"/>'+face('#ffd0a8')+'<circle cx="33" cy="42" r="5" fill="#fff"/><circle cx="48" cy="42" r="5" fill="#fff"/><path d="M35 42v.1M46 42v.1" stroke-width="4"/><path d="M31 51h18l-5 1v7q-4 4-7 0v-7z" fill="#ff6b57"/><path d="M20 32V12h40v20zM60 18h13" fill="#9fb2c2"/>')},
 amor:{n:'Amor',t:'Verkuppel in der ersten Nacht zwei Leute.',i:fig('#ff9ec4','<path d="M20 74Q2 66 6 48q12 2 18 14zM60 74q18-8 14-26-12 2-18 14z" fill="#fff"/>'+face('#ffd0a8')+eyes+'<path d="M33 51q7 7 14 0" fill="none"/><path d="M20 38q-4-24 20-26 24 2 20 26-6-12-20-12T20 38z" fill="#ffd166"/><path d="M40 88q-16-10-9-17 6-4 9 3 3-7 9-3 7 7-9 17z" fill="#d9304a"/>')},
 heiler:{n:'Heiler',t:'Beschütze jede Nacht jemanden vor den Wölfen.',i:fig('#f4f7fa',face('#a8683c')+eyes+'<path d="M34 52q6 5 12 0" fill="none"/><path d="M18 34q2-22 22-22t22 22q-22-8-44 0z" fill="#fff"/><path d="M40 16v10M35 21h10" stroke="#d9304a" stroke-width="5"/><path d="M40 68v18M31 77h18" stroke="#d9304a" stroke-width="7"/>')},
 maedchen:{n:'Kleines Mädchen',t:'Blinzle nachts heimlich zu den Wölfen.',i:fig('#c4527a','<path d="M20 40Q4 46 10 66M60 40q16 6 10 26" fill="none" stroke="#7a3a1a" stroke-width="9"/>'+face('#ffd9b8')+'<path d="M30 43q4 3 7 0" fill="none"/><path d="M47 40v4" stroke-width="5"/><path d="M36 53h8" fill="none"/><path d="M20 40q-2-26 20-26t20 26q-8-14-20-14T20 40z" fill="#a8532a"/><circle cx="14" cy="42" r="5" fill="#ffd166"/><circle cx="66" cy="42" r="5" fill="#ffd166"/>')},
 alter:{n:'Dorfältester',t:'Den ersten Angriff der Wölfe überlebst du.',i:fig('#6b7a4a',face('#e8bd98')+'<circle cx="32" cy="42" r="6" fill="#fff"/><circle cx="48" cy="42" r="6" fill="#fff"/><path d="M38 42h4M32 42v.1M48 42v.1" stroke-width="4"/><path d="M23 50q17 6 34 0 0 28-17 30-17-2-17-30z" fill="#eef2f5"/><path d="M21 34q3-20 19-20t19 20q-19-7-38 0z" fill="#cfd6dc"/>')}
};
/* ---------- Texte ---------- */
const NIGHT=['Irgendwo knurrt etwas, das kein Magen ist.','Die Hunde wollen heute nicht vor die Tür.','Nebel kriecht durch die Gassen.','Es riecht nach Regen und nassem Fell.','Der Nachtwächter geht heute lieber früher heim.','Im Wald knackt ein Ast, dann noch einer.','Selbst die Eule schweigt.','Alle Türen sind zu, aber die Wölfe haben einen Schlüssel.','Der Wetterhahn hat Angst.','Unter dem Mond wirft jemand einen Schatten mit zu vielen Zähnen.','Sogar der Stammtisch traut sich nach Hause.','Kerzen aus, Decke hoch.','Eine Wolke schiebt sich vor den Mond, und jemand schmatzt.','Die Schafe schauen alle in dieselbe Richtung.'];
const DEAD=['Vor der Tür von {n} liegt nur noch ein Pantoffel.','{n} kommt nie wieder zum Frühstück.','Das Bett von {n} ist leer, das Fenster steht offen.','Am Brunnen liegt der Hut von {n}, ohne {n} darunter.','Die Brötchen von {n} bleiben heute übrig.','Die Hühner sind verstört, denn {n} ist tot.','Vom Haus von {n} führt eine Spur in den Wald und keine zurück.','{n} wollte nur kurz nach dem Rechten sehen.','Bei {n} brennt noch die Kerze, aber sonst rührt sich nichts.','Im Garten von {n} sind die Rosen platt.','{n} ist tot, und der Kater trägt bereits Schwarz.','Die Suppe von {n} ist kalt, {n} leider auch.','Um sechs läutet die Glocke für {n}.','Man ruft nach {n}, aber nur das Echo hat Zeit.','{n} hinterlässt eine offene Rechnung im Wirtshaus.','Der Brief für {n} geht zurück an den Absender.'];
const CALM=['Niemand ist gestorben, alle Köpfe sitzen.','Alle leben und beschweren sich über den Hahn.','Kratzspuren an einer Tür, aber alle leben.','Das Dorf zählt zweimal durch, und niemand fehlt.','Heute gibt es frisches Brot und keine Beerdigung.','Irgendwer hatte großes Glück: Alle leben noch.','Die Totengräberin trinkt gelangweilt Kaffee, denn alle leben.','Das ganze Dorf steht vollzählig am Brunnen.'];
const WOLFOUT=['Unter dem Mantel kommt Fell zum Vorschein!','Ein letztes Heulen, dann ist Ruhe.','Die Krallen waren also keine Frage der Maniküre.','Bei {n} geht der Mond im Gesicht auf.','So lange Zähne, und niemand hat gefragt.','Aus dem Hosenbein ragt ein Schwanz!'];
const INNOCENT=['Kein Fell, keine Krallen, nur ein sehr enttäuschter Blick.','Das Dorf schweigt betreten.','Irgendwo unterdrückt jemand ein Grinsen.','{n} hatte bis zuletzt recht.','Die Mistgabeln sinken, und die Stille ist peinlich.','In der Tasche sind nur Krümel und ein gutes Gewissen.'];
const WEG=['{n} geht erhobenen Hauptes. Mehr erfährt das Dorf nicht.','{n} lächelt nur und schweigt.','War das richtig? Das Dorf wird es noch merken.','{n} nimmt das Geheimnis mit ins Grab.','Alle schauen {n} nach. Niemand ist sich noch sicher.'];
const NOBODY=['Das Dorf geht maulend nach Hause.','Viel Geschrei, kein Ergebnis, und die Wölfe freut es.','Der Richtplatz bleibt heute leer.','Alle zeigen auf alle, dann ist Feierabend.','Gnade oder Ratlosigkeit, wer weiß das schon.'];
const SHOT=['Ein Schuss hallt über den Marktplatz. {n} fällt.','Der letzte Pfeil findet {n}.','Die Hand zittert, das Ziel nicht. {n} geht mit.','{n} duckt sich. Leider in die falsche Richtung.','Ein letzter Gruß aus der Armbrust, adressiert an {n}.'];
const NOSHOT=['Die Armbrust bleibt gesenkt.','Der letzte Pfeil geht in den Himmel.','Ein Kopfschütteln, dann ist es vorbei.'];
const HARMLESS=['Wer schnarcht heute Nacht am lautesten?','Bei wem würdest du dich vor einem Gewitter verstecken?','Wem würdest du deine Hühner anvertrauen?','Wer hat bestimmt noch Kuchen im Schrank?','Wer würde sich im Wald als Erstes verlaufen?','Wen würdest du nachts um drei um Hilfe bitten?','Wer kennt die besten Dorfgerüchte?','Wer hätte die gemütlichste Hütte?','Wer würde im Schlaf reden?','Wer könnte einen Bären mit Reden vertreiben?','Wer müsste das Dorffest organisieren?','Wer hat heimlich Angst vor Gänsen?','Wem würdest du den Dorfschlüssel geben?','Wer würde beim Wacheschieben einschlafen?','Wer kocht die beste Suppe gegen kalte Nächte?','Wer würde einen Geist zuerst zum Tee einladen?','Wer hat das ehrlichste Lachen im Dorf?','Wer würde ein entlaufenes Schwein einfangen?'];
const FLAVOR=['Du liegst wach und lauschst.','Draußen klappert ein Eimer.','Die Decke ist kurz, die Nacht ist lang.','War das der Wind?','Du zählst Schafe, eins fehlt.','Dein Kissen riecht nach Heu und Sorgen.','Die Katze starrt in eine leere Ecke.','Hinter der Wand raschelt es.'];
const WISDOM=['Wer am lautesten „Wolf“ ruft, sollte seine Zähne zeigen.','Wer nie etwas sagt, hat Hunger oder Angst.','Vertraue niemandem, der bei Vollmond gut gelaunt ist.','Merk dir, wer heute wen verteidigt.','Ein guter Verdacht braucht einen Grund.','Frag nach, denn wer lügt, muss sich mehr merken.','Wer schnell die Meinung wechselt, hat oft zwei Gesichter.','Die Wölfe reden gern über die Hexe.','Achte darauf, wer beim Abstimmen auf andere wartet.','Schlaf ist wichtig, Aufwachen auch.'];
const FOOL=['{n} bleibt, darf aber nie wieder mit abstimmen.','{n} grinst, bleibt am Leben und verliert die Stimme.','Wer {n} kennt, kann nicht böse sein, nur die Stimme ist weg.'];
const ENDTXT={
 dorf:['Der letzte Wolf ist enttarnt.','Kein Heulen mehr im Wald.','Die Schafe stehen wieder normal herum.'],
 wolf:['Die Wölfe legen die Verkleidung ab.','Das Dorf gehört jetzt dem Rudel.','Aus den Häusern heult es im Chor.'],
 liebe:['Die beiden packen einen Koffer und ziehen ans Meer.','Alle anderen sind tot, aber die Blumen sind schön.'],
 leer:['Nur der Kater ist übrig und wird Bürgermeister.','Der Wetterhahn dreht sich allein.']};
const T=(k,l,n)=>draw('werwolf.'+k,l).replaceAll('{n}',n??'');

/* ---------- Spiellogik ohne Oberfläche ---------- */
const L={
 maxWolves:n=>Math.floor((n-2)/2),
 platz:(c,n)=>n-c.w-EXTRA.filter(k=>c[k]).length,
 defaults:n=>({w:n>=12?3:n>=8?2:1,seherin:true,hexe:n>=6,jaeger:n>=8,amor:false,heiler:false,maedchen:false,alter:false,depp:false,hm:false,auf:false,sec:6}),
 deck(c,n){const r=Array(c.w).fill(W);EXTRA.forEach(k=>{if(c[k]&&r.length<n)r.push(k)});while(r.length<n)r.push(D);return r},
 // Mehrheit der Wölfe; bei Gleichstand zählt der letzte Wolf, der für eine der führenden Personen war
 victim(v){v=v.filter(x=>x>=0);if(!v.length)return -1;const c={};v.forEach(x=>c[x]=(c[x]||0)+1);const m=Math.max(...Object.values(c));return v.filter(x=>c[x]===m).pop()},
 winner(roles,alive,paar){let w=0,r=0;roles.forEach((x,i)=>{if(alive[i])x===W?w++:r++});
  // Verliebte aus beiden Lagern gewinnen nur zu zweit. Solange sie leben, endet das Spiel nicht vorher
  if(paar&&alive[paar[0]]&&alive[paar[1]]&&(roles[paar[0]]===W)!==(roles[paar[1]]===W)){if(w+r===2)return 'liebe';if(r>1||w>1)return null}
  return !w?(r?'dorf':'leer'):w>=r?'wolf':null},
 wishes:S=>S.order.filter(i=>S.roles[i]===W&&S.ans[i]?.a!=null).map(i=>({by:i,on:S.ans[i].a})),
 // Alles in der Nacht geschieht gleichzeitig. Gift wirkt immer, der Heiltrank nur gegen den Wolfsangriff.
 resolve(S){let v=L.victim(L.wishes(S).map(x=>x.on)),h=S.roles.indexOf(H),a=h>=0&&S.alive[h]?S.ans[h]:null,out=[];
  const da=k=>{const i=S.roles.indexOf(k);return i>=0&&S.alive[i]?i:-1},g=da(G),m=da(M),schutz=g>=0?S.ans[g]?.a??-1:-1;S.schutz=schutz;
  // Ein erwischtes Mädchen wird statt des Opfers angegriffen. Reihenfolge des Schutzes: Heiler, Heiltrank, zweites Leben des Dorfältesten
  if(v>=0&&m>=0&&S.ans[m]?.erw)v=m;
  if(v>=0&&v!==schutz){if(a&&S.heal&&a.a===v)S.heal=false;else if(S.roles[v]===O&&!S.alt)S.alt=true;else out.push(v)}
  if(a&&S.gift&&a.b>=0){S.gift=false;if(!out.includes(a.b))out.push(a.b)}
  return shuffle(out)},
 // Der Dorfdepp übersteht genau ein Urteil. Antwort: stirbt die Person?
 lynch(S,i){if(S.roles[i]===B&&S.spared!==i){S.spared=i;return false}S.alive[i]=false;return true},
 whisper(S){const c={};S.order.forEach(i=>{const x=S.ans[i];if(x&&x.sus&&x.b>=0)c[x.b]=(c[x.b]||0)+1});const m=Math.max(0,...Object.values(c)),t=Object.keys(c).filter(k=>c[k]===m);return t.length===1?+t[0]:-1}
};

/* ---------- Oberfläche ---------- */
const CSS=`.g-werwolf{--line:rgba(255,255,255,.28);--earth:#08182a;--win:#ffd166}
.g-werwolf.ww-day{--earth:#1f5a3a;--win:#cfeaf7}
.g-werwolf .ww-card{background:#0b2740;color:#fff;border:2px solid var(--line);border-radius:18px;padding:16px;display:grid;gap:10px}
.g-werwolf .ww-role{display:flex;align-items:center;gap:12px;font-weight:700}
.g-werwolf .ww-role svg{width:46px;height:52px;flex:none}
.g-werwolf .ww-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.g-werwolf .ww-grid button{background:#e9f0f6;color:#0b2740;min-height:46px;padding:4px 8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g-werwolf .ww-grid button:disabled{background:none;border:2px solid var(--line);color:#c4d3e0;cursor:default}
.g-werwolf .ww-grid button[aria-pressed=true]{background:#ffd166;color:#1c0a12;box-shadow:inset 0 0 0 3px #1c0a12}
.g-werwolf .ww-grid .ww-wide{grid-column:1/-1}
.g-werwolf .ww-foot{position:sticky;bottom:env(safe-area-inset-bottom,0px);margin-top:auto;padding:8px 0 10px;background:var(--bg)}
.g-werwolf .ww-list .sieg b{color:#ffd166}.g-werwolf .ww-rudel{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-top:14px}.g-werwolf .ww-rudel .ww-flip{margin:0}.g-werwolf .ww-rudel.v .ww-flip{width:calc(50% - 7px);max-width:170px}
.g-werwolf .ww-foot .btn:disabled{opacity:1;background:#46637c;color:#fff}
.g-werwolf h2.ww-q{font-size:27px}
.g-werwolf .ww-cast{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.g-werwolf .ww-fig{position:relative;background:#f4e3bd;color:#1c0a12;border-radius:14px;padding:7px 2px 6px;text-align:center;font-weight:700;font-size:15px;line-height:1.15;hyphens:auto}
.g-werwolf .ww-fig svg{display:block;width:100%;height:clamp(34px,7vh,74px);margin-bottom:3px}
.g-werwolf button.ww-fig[aria-pressed=false]{background:none;color:#fff;box-shadow:inset 0 0 0 2px var(--line)}.g-werwolf button.ww-fig[aria-pressed=false] svg{opacity:.45}
.g-werwolf button.ww-fig[aria-pressed=true]{box-shadow:inset 0 0 0 4px #ffd166}
.g-werwolf .ww-n{flex-wrap:nowrap}.g-werwolf .ww-n h2{font-size:30px}.g-werwolf .ww-n>span{flex:1}.g-werwolf .ww-n b{font-size:30px;min-width:34px;text-align:center}.g-werwolf .ww-n button{font-size:24px}.g-werwolf .ww-mehr button{min-height:44px;padding:6px}
.g-werwolf .ww-fig i{position:absolute;top:6px;right:6px;min-width:30px;padding:3px 6px;border-radius:9px;background:#1c0a12;color:#fff;font-style:normal}
.g-werwolf .ww-flip{perspective:900px;width:min(100%,230px);height:290px;margin:0 auto}
.g-werwolf .ww-flip.ww-s{width:170px;height:190px}
.g-werwolf .ww-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;transition:transform .6s cubic-bezier(.3,.9,.4,1)}
.g-werwolf .ww-open .ww-in{transform:rotateY(180deg)}
.g-werwolf .ww-f,.g-werwolf .ww-b{position:absolute;inset:0;border-radius:18px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:12px;text-align:center}
.g-werwolf .ww-b{background:#b32c2c;border:7px solid #f4e3bd}.g-werwolf .ww-b svg{width:64%}
.g-werwolf .ww-f{background:#f4e3bd;color:#1c0a12;transform:rotateY(180deg)}.g-werwolf .ww-f svg{flex:1;min-height:0;width:100%}
.g-werwolf .ww-f .big{font-size:32px}.g-werwolf .ww-s .big{font-size:23px}
.g-werwolf .ww-flip:not(.ww-open){animation:g-ww-shiver .16s linear infinite}
@keyframes g-ww-shiver{0%,100%{transform:rotate(-.7deg)}50%{transform:rotate(.7deg)}}
.g-werwolf .ww-late{visibility:hidden}.g-werwolf .ww-hide .ww-late{display:none}
.g-werwolf .ww-fill{flex:1;display:flex;flex-direction:column;justify-content:center;gap:12px;text-align:center}
.g-werwolf .ww-scene{display:block;width:calc(100% + 32px);height:200px;margin:auto -16px -17px;flex:none}
.g-werwolf .ww-scene.ww-low{height:160px}
.g-werwolf .ww-orb{transition:transform 1.8s ease-in-out;transform:translateY(0)}
.g-werwolf .ww-sun{transform:translateY(190px)}
.g-werwolf.ww-day .ww-sun{transform:none}.g-werwolf.ww-day .ww-luna{transform:translateY(-190px)}
.g-werwolf .ww-stars{transition:opacity 1s}.g-werwolf.ww-day .ww-stars{opacity:0}
.g-werwolf .ww-earth{fill:var(--earth);transition:fill 1.6s}.g-werwolf .ww-win{fill:var(--win);transition:fill 1.6s}
.g-werwolf .ww-ground{background:var(--earth);transition:background 1.6s;margin:0 -16px -40px;padding:8px 16px 26px;box-shadow:0 0 0 100vmax var(--earth);clip-path:inset(0 -100vmax -100vmax)}
.g-werwolf .ww-say{align-self:center;display:inline-flex;align-items:center;gap:8px;min-height:44px;font-size:16px}
.g-werwolf .ww-say[hidden]{display:none}
.g-werwolf .ww-clock{font-size:76px;font-variant-numeric:tabular-nums}
.g-werwolf .ww-list{list-style:none;margin:0;padding:0}
.g-werwolf .ww-list li{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line)}
.g-werwolf .ww-list li:last-child{border:0}
.g-werwolf .ww-list svg{width:40px;height:45px;flex:none}
.g-werwolf .ww-list b{display:block;overflow-wrap:anywhere}
.g-werwolf .ww-list small{font-size:15px}
.g-werwolf .ww-ende{padding:4px 10px}.g-werwolf .ww-ende .ww-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:12px}.g-werwolf .ww-ende li{padding:5px 0;gap:6px;border:0;line-height:1.2}.g-werwolf .ww-ende svg{width:30px;height:34px}.g-werwolf .ww-ende b{font-size:15px}
.g-werwolf .seg button:disabled{opacity:.45}
.g-werwolf details details summary{text-decoration:underline}
.g-werwolf details ul{margin:0;padding-left:20px;display:grid;gap:8px}`;
// Der Himmel ist die Seite selbst, das Dorf steht auf dem Boden, auf dem auch der Hauptknopf liegt
const scene=(low,blood)=>`<svg class="ww-scene ${low?'ww-low':''}" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<g class="ww-stars" fill="#fff"><circle cx="40" cy="60" r="2"/><circle cx="96" cy="86" r="1.500"/><circle cx="150" cy="58" r="2"/><circle cx="352" cy="72" r="2"/><circle cx="214" cy="80" r="1.500"/><circle cx="380" cy="112" r="1.500"/><circle cx="20" cy="112" r="1.500"/></g>
<g class="ww-orb ww-luna"><circle cx="284" cy="92" r="33" fill="${blood?'#ff7a5c':'#ffe9a8'}"/><g fill="${blood?'#d95038':'#e8c766'}"><circle cx="272" cy="82" r="6"/><circle cx="296" cy="100" r="8"/><circle cx="294" cy="76" r="3.500"/></g></g>
<g class="ww-orb ww-sun"><g stroke="#ffc42e" stroke-width="7" stroke-linecap="round"><path d="M284 42v-1M320 58l3-3M248 58l-3-3M334 92h3M234 92h-3"/></g><circle cx="284" cy="92" r="35" fill="#ffd23d"/></g>
<path class="ww-earth" d="M0 202v-42l14-26 14 26h10v-34l24-22 24 22v26h16v-14l20-18 20 18v18h12V96l4-26 12-24 12 24 4 26v44h18v-24l22-20 22 20v28h22v-14l18-16 18 16v12h16l12-30 12 30h14l16-34 14 30h12v64z"/>
<g class="ww-win"><path d="M54 126h16v16H54zM114 146h14v14h-14zM166 84h8v14h-8zM216 142h14v15h-14zM280 152h12v12h-12z"/></g>
<path d="M170 32v14M163 38h14" stroke="#08182a" stroke-width="3"/></svg>`;
const PAW='<svg viewBox="0 0 80 80" fill="#f4e3bd" aria-hidden="true"><path d="M40 36q18 6 20 22 0 12-12 10-8-3-16 0-12 2-12-10 2-16 20-22z"/><ellipse cx="14" cy="38" rx="8" ry="11"/><ellipse cx="31" cy="21" rx="8" ry="12"/><ellipse cx="50" cy="21" rx="8" ry="12"/><ellipse cx="66" cy="38" rx="8" ry="11"/></svg>';
const SAY='<svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.500 9q2 3 0 6M19.500 6q4 6 0 12"/></svg>';
const REGELN=`<ul>${['Nachts beantworten alle zwei Fragen und warten gleich lang, damit niemand auffällt.','<b>Rollen der Toten:</b> Bei „Geheim“ erfahrt ihr erst am Ende, wer was war. Der offizielle Klassiker deckt sie auf, das geht mit „Zeigen“.','<b>Wölfe:</b> Die Mehrheit bestimmt das Opfer, bei Gleichstand der letzte Wolf.','<b>Seherin:</b> Sie erfährt, ob jemand ein Wolf ist.','<b>Hexe:</b> Ein Heiltrank, ein Gifttrank. Weil das Handy reihum geht, sieht sie das Opfer nicht. Der Heiltrank ist erst weg, wenn er rettet.','<b>Jäger:</b> Stirbt er, darf er eine Person mitnehmen. Dabei gibt er sich zu erkennen.','<b>Amor:</b> Sein Paar erfährt in der zweiten Nacht voneinander. Ab dann stirbt mit einer Person auch die andere. Sind es Wolf und Dorf, gewinnen sie nur als letzte Überlebende. Die Seite des anderen verrät das Spiel ihnen nicht.','<b>Heiler:</b> Schützt jede Nacht jemanden vor den Wölfen, nie zweimal nacheinander dieselbe Person.','<b>Kleines Mädchen:</b> Blinzelt es einen Wolf an, erkennt es ihn in gut der Hälfte der Fälle. In einem Drittel wird es erwischt und gefressen.','<b>Dorfältester:</b> Überlebt den ersten Angriff der Wölfe, sonst nichts.','<b>Dorfdepp:</b> Das erste Urteil überlebt er und zeigt sich, stimmt dann aber nicht mehr mit.','<b>Hauptmann:</b> Wird am ersten Tag gewählt, zählt doppelt und bestimmt beim Tod die Nachfolge. Überlebt der Dorfdepp als Hauptmann ein Urteil, gibt er das Amt ab.','<b>Sieg:</b> Das Dorf gewinnt ohne Wölfe. Die Wölfe gewinnen, sobald sie mindestens die Hälfte sind. Stirbt wirklich jeder, gewinnt niemand.'].map(x=>`<li>${x}</li>`).join('')}</ul>`;
const SKY={night:['#123a5c','#ffffff'],day:['#9fd8f5','#1c0a12']};

function start(ctx){
 if(!document.getElementById('css-werwolf')){const s=document.createElement('style');s.id='css-werwolf';s.textContent=CSS;document.head.append(s)}
 const el=ctx.root,P=ctx.players,N=P.length,nm=i=>esc(P[i].name);
 let S=ctx.saved,tm=null,shown=0,pick=null,late=[],wahl='',tts=null,said='',talk=0,isDay=false;
 if(!S||!S.ph){const d=L.defaults(N),o=store.get('werwolf.cfg2.'+N,{});S={ph:'setup',c:{...d,...o}};S.c.w=Math.min(Math.max(1,S.c.w|0),L.maxWolves(N))}
 else if(S.ph==='setup'&&!('depp'in S.c)){S.c.depp=false;S.c.sec=6}
 const save=()=>ctx.save(S);
 const hush=()=>{talk++;try{tts?.stop?.()?.catch?.(()=>{})}catch{}};
 const stop=()=>{tm?.stop();tm=null;late.forEach(clearTimeout);late=[];hush()};
 ctx.onEnd(stop);
 const later=(f,ms)=>late.push(setTimeout(()=>{if(!ctx.dead)f()},ms));
 const show=h=>{stop();pick=null;el.innerHTML=h;scrollTo(0,0);shown=performance.now()};
 // Klänge: nur nach dem ersten Tippen, sonst staut der Browser sie an
 const loud=()=>navigator.userActivation?.hasBeenActive!==false;
 const notes=(l,type,vol)=>{if(loud())l.forEach(([at,f,ms])=>later(()=>beep(f,ms,type,vol),at))};
 const howl=()=>notes(Array.from({length:22},(_,i)=>[i*75,i<7?270+i*45:i<14?585+(i%2)*10:585-(i-13)*28,260]),'triangle',.09);
 const cock=()=>notes([[0,620,120],[150,830,120],[300,740,110],[440,1040,170],[530,1110,190],[640,1060,190],[750,940,190],[860,800,240]],'sawtooth',.06);
 const drum=ms=>{if(loud())sound.drum(ms)};
 // Himmel = Seitenfarbe. mix: sichtbarer Übergang über Abendrot oder Morgenrot
 const sky=(day,mix)=>{const r=document.documentElement.style,[bg,ink]=SKY[day?'day':'night'],from=SKY[isDay?'day':'night'][0],set=()=>r.setProperty('--ink',ink);
  if(mix&&isDay!==day&&!matchMedia('(prefers-reduced-motion:reduce)').matches){document.body.animate([{background:from},{background:'#d9785f',offset:.5},{background:bg}],{duration:1800});later(set,800)}else set();
  isDay=day;r.setProperty('--bg',bg);el.classList.toggle('ww-day',day)};
 // Vorlesen: nur öffentliche Bildschirme rufen sayBtn auf
 const sayBtn=(text,cls='')=>{said=text;return `<button class="btn2 ww-say ${cls}" data-say ${tts?'':'hidden'}>${SAY}Vorlesen</button>`};
 (async()=>{try{tts=await window.claude?.use?.('tts')??null}catch{}if(tts&&!ctx.dead)el.querySelectorAll('[data-say]').forEach(b=>b.hidden=false)})();
 const speak=async b=>{const on=b.dataset.say;hush();const me=talk,off=t=>{if(me===talk&&b.isConnected){b.dataset.say='';b.lastChild.data=t}};if(on)return off('Vorlesen');b.dataset.say='1';b.lastChild.data='Stopp';
  try{await tts.speak(said,{language:'de'});off('Vorlesen')}catch{off('Ging nicht, nochmal?')}};
 // Karte mit dem Rücken nach oben; Inhalt kommt erst beim Umdrehen in die Seite
 const card=(s='')=>`<div class="ww-flip ${s}"><div class="ww-in"><div class="ww-b">${PAW}</div><div class="ww-f"></div></div></div>`;
 const flip=(c,r,n)=>{c.querySelector('.ww-f').innerHTML=`${ROLE[r].i}${n?`<b>${n}</b>`:''}<span class="big">${ROLE[r].n}</span>`;c.offsetWidth;c.classList.add('ww-open')};
 const unveil=()=>el.querySelectorAll('.ww-late').forEach(x=>x.classList.remove('ww-late'));
 const mainBtn=()=>el.querySelector('.ww-foot .btn');
 const foot=(a,t,dis,g='')=>`<div class="ww-foot ${g}"><button class="btn" data-a="${a}" ${dis?'disabled':''}>${t}</button></div>`;
 // Der Knopf „Ich bin …“ liegt dort, wo eben „weitergeben“ war: kurz sperren, damit kein Doppeltipp Geheimes öffnet
 const guard=()=>{const b=el.querySelector('[data-pass]');b.disabled=true;setTimeout(()=>{b.disabled=false},500)};
 const alive=()=>P.map((p,i)=>i).filter(i=>S.alive[i]);
 const go=ph=>{S.ph=ph;save();render()};
 const lock=(sec,label)=>{const b=el.querySelector('.ww-foot .btn');b.disabled=true;tm=ctx.timer(sec,s=>{if(s>0)b.textContent=`Noch ${s} s`},()=>{b.disabled=false;b.textContent=label})};
 const grid=(none,off=()=>false)=>`<div class="ww-grid">${alive().map(i=>`<button data-p="${i}" aria-pressed="false" ${off(i)?'disabled':''}>${nm(i)}</button>`).join('')}${none?`<button class="ww-wide" data-p="-1" aria-pressed="false">${none}</button>`:''}</div>`;
 const ground=(a,t,o={})=>scene(o.low,o.blood)+foot(a,t,o.dis,'ww-ground');
 const kill=(i,when)=>{S.alive[i]=false;S.fate[i]=when;const p=partner(i);if(p>=0&&S.alive[p]){S.alive[p]=false;S.fate[p]='Aus Liebeskummer gestorben';S.leid=p}};
 // Amors Paar gilt ab der zweiten Nacht, dann wissen beide davon
 const partner=i=>S.paar&&S.night>1&&S.paar.includes(i)?S.paar[S.paar[0]===i?1:0]:-1;
 const leidTxt=()=>S.leid>=0?` ${P[S.leid].name} stirbt aus Liebeskummer mit.`:'';
 // Voreinstellung: Rollen der Toten bleiben bis zum Ende geheim
 const tot=i=>S.c.auf?`${P[i].name} war ${ROLE[S.roles[i]].n}.`:'';
 const cast=()=>{const c=S.c,v=L.platz(c,N);return [[W,c.w],...EXTRA.map(k=>[k,c[k]?1:0]),[D,v]].filter(x=>x[1]>0)};
 const comp=()=>cast().map(([r,k])=>`${k} ${k>1&&ROLE[r].m||ROLE[r].n}`).join(', ');
 function beginNight(){S.night++;if(S.night===2&&S.paar&&!S.paar.every(i=>S.alive[i]))S.paar=null;S.txt=T('night',NIGHT);S.ans={};S.step=0;S.idx=0;const a=alive(),k=(S.night-1)%a.length;S.order=[...a.slice(k),...a.slice(0,k)];
  S.hq={};S.order.forEach(i=>S.hq[i]=[T('harm',HARMLESS),T('flav',FLAVOR),T('wis',WISDOM)]);go('dusk')}
 // Nach einem Todesfall: erst der Jäger, dann die Siegprüfung
 function after(dead,from){S.from=from;if(dead.some(i=>S.roles[i]===J)&&alive().length)return go('hunter');check()}
 function check(){const w=L.winner(S.roles,S.alive,S.night>1?S.paar:null);if(w){S.win=w;S.txt=T('end.'+w,ENDTXT[w]);S.fresh=1;return go('end')}if(S.hm>=0&&(!S.alive[S.hm]||S.spared===S.hm))return go('erbe');S.from==='night'?go(S.c.hm&&!(S.hm>=0)?'wahl':'day'):beginNight()}

 // Fragen eines Nachtzugs. Alle Rollen: zwei Fragen, gleiches Raster, gleich viele Tipper.
 function question(me){const r=S.roles[me],[hq,fl]=S.hq[me],q1=S.step===0;
  if(q1&&r===W){const mates=S.roles.map((x,i)=>i).filter(i=>S.roles[i]===W&&i!==me&&S.alive[i]),w=L.wishes(S);
   return{q:'Wen fresst ihr heute?',i:mates.length?mates.map(i=>{const x=w.find(y=>y.by===i);return `${nm(i)} ${x?'will '+(x.on<0?'niemanden':nm(x.on)):'wählt noch'}`}).join(', ')+'.':'Du jagst allein.',none:'Enthaltung',off:i=>S.roles[i]===W||i===partner(me)}}
  if(r===A_&&S.night===1)return q1?{q:'Wen trifft dein erster Pfeil?',i:'Du darfst auch dich selbst verlieben.',none:'Kein Pfeil',off:()=>false}:{q:'Und in wen?',i:S.ans[me].a>=0?`${nm(S.ans[me].a)} verliebt sich in …`:'Ohne ersten Pfeil passiert nichts.',none:'Doch kein Paar',off:i=>i===S.ans[me].a};
  if(q1&&r===G)return{q:'Wen beschützt du heute?',i:S.schutz>=0?`Zuletzt ${nm(S.schutz)}, das geht nicht zweimal nacheinander.`:'Auch dich selbst, aber nie zweimal nacheinander.',none:'Niemanden',off:i=>i===S.schutz};
  if(q1&&r===M)return{q:'Zu wem blinzelst du?',i:'Vielleicht siehst du Fell. Einen Wolf anzublinzeln ist gefährlich.',none:'Augen zu lassen',off:i=>i===me};
  if(q1&&r===S_)return{q:'Wem schaust du ins Herz?',i:S.seen.length?'Bisher: '+S.seen.map(([i,x])=>`${nm(i)} ${x?'Wolf':'kein Wolf'}`).join(', ')+'.':fl,none:'Niemandem',off:i=>i===me};
  if(q1&&r===H&&S.heal)return{q:'Wen soll dein Heiltrank schützen?',i:'Er ist erst weg, wenn er jemanden rettet.',none:'Niemanden',off:()=>false};
  if(!q1&&r===H&&S.gift)return{q:'Wen vergiftest du?',i:'Das geht nur einmal im Spiel.',none:'Niemanden',off:i=>i===me||i===partner(me)||(S.heal&&i===S.ans[me].a)};
  if(q1)return{q:hq,i:r===H?'Dein Heiltrank ist verbraucht.':S.night===1?'Nur zur Tarnung, damit niemand merkt, wer nachts zu tun hat. Tipp irgendwen an.':fl,none:'Keine Ahnung',off:()=>false};
  return{q:'Wen verdächtigst du?',i:'Der häufigste Name wird morgens anonym verraten.',none:'Noch niemanden',off:i=>i===me,sus:1}}
 function info(me){const r=S.roles[me],a=S.ans[me];
  if(r===W){const v=L.victim(L.wishes(S).map(x=>x.on)),more=S.order.slice(S.idx+1).some(i=>S.roles[i]===W);return['Das Rudel',v<0?`${more?'Noch':'Heute'} kein Opfer.`:`${more?'Bisher trifft es':'Es trifft'} ${nm(v)}.`]}
  if(r===S_&&a.a>=0){const x=S.roles[a.a]===W;return['Deine Vision',`${nm(a.a)} ist ${x?'ein Werwolf!':'kein Werwolf.'}`]}
  if(r===H&&(S.heal||S.gift))return['Dein Kessel',[S.heal&&(a.a>=0?`Schutz für ${nm(a.a)}`:'Kein Schutz'),S.gift&&(a.b>=0?`Gift für ${nm(a.b)}`:'kein Gift')].filter(Boolean).join(', ').replace(/^k/,'K')+'.'];
  if(r===A_&&S.night===1)return['Dein Pfeil',a.a>=0&&a.b>=0?`${nm(a.a)} und ${nm(a.b)} erfahren es in der zweiten Nacht.`:'Heute bleibt der Köcher voll.'];
  if(r===G&&a.a>=0)return['Deine Wache',`Die Wölfe können ${nm(a.a)} heute nichts tun.`];
  if(r===M&&a.a>=0)return['Durch die Finger',a.sah?`Bei ${nm(a.a)} hast du Fell gesehen!`:`Bei ${nm(a.a)} war es zu dunkel. Du hast nichts erkannt.`];
  return['Alte Dorfweisheit',S.hq[me][2].replace('Alte Dorfweisheit: ','')]}
 function turn(me){const lieb=partner(me);
  const left=()=>Math.max(1,turn.min-(performance.now()-turn.t0)/1000);
  const head=`<div class="ww-role">${ROLE[S.roles[me]].i}<span>${ROLE[S.roles[me]].n}${lieb>=0?`<br>Verliebt in ${nm(lieb)}`:''}</span></div>`;
  if(S.step<2){const q=question(me);show(`${head}<h2 class="ww-q">${q.q}</h2><p class="hint">${q.i}</p>${grid(q.none,q.off)}${foot('next','Weiter',1)}`);return}
  const[h,t]=info(me);show(`${head}<div class="fill"><div class="ww-card"><h3>${h}</h3><p style="font-size:20px">${t}</p></div></div>${foot('done','Weitergeben',1)}`);lock(left(),'Weitergeben')}

 function render(){const ph=S.ph;sound.nacht(ph==='dusk'||ph==='night');
  if(ph!=='morning'&&ph!=='dusk')sky(['hunter','shot','day','vote','verdict','wahl','erbe'].includes(ph)||(ph==='end'&&S.win==='dorf'));
  if(ph==='setup'){const c=S.c,frei=L.platz(c,N);
   show(`<div class="seg ww-n"><h2>Werwölfe</h2><span></span><button data-w="-1" aria-label="Weniger Wölfe" ${c.w<=1?'disabled':''}>−</button><b class="big" aria-live="polite">${c.w}</b><button data-w="1" aria-label="Mehr Wölfe" ${c.w>=L.maxWolves(N)||frei<1?'disabled':''}>+</button></div>
<div class="ww-cast">${EXTRA.map(k=>`<button class="ww-fig" data-rolle="${k}" aria-pressed="${!!c[k]}">${ROLE[k].i}${ROLE[k].n}</button>`).join('')}<div class="ww-fig">${frei?`<i>${frei}x</i>`:''}${ROLE.dorf.i}Dorfbewohner</div></div><p class="hint center" data-info role="status">${wahl?`<b>${ROLE[wahl].n}:</b> ${ROLE[wahl].t}`:'Passt so. Wer mag, tippt weitere Rollen an.'}</p>
<div class="row ww-mehr"><button class="btn2" data-mehr>Mehr</button><button class="btn2" data-genau>Genaue Regeln</button></div>${foot('deal','Rollen verteilen')}`)}
  // Für alle Rollen gleicher Ablauf, gleiche Klänge, gleiche Dauer
  else if(ph==='reveal'){const i=S.idx;stop();ctx.pass(P[i].name,()=>{const r=S.roles[i],m=S.roles.map((x,k)=>k).filter(k=>S.roles[k]===W&&k!==i);
    show(`<div class="ww-fill">${card()}<p class="ww-late" style="font-size:20px" data-t></p></div>${foot('seen','Pst …',1)}`);drum(1000);
    later(()=>{flip(el.querySelector('.ww-flip'),r);sound.pop();const t=el.querySelector('[data-t]');t.innerHTML=r===W&&m.length?`Dein Rudel: <b>${m.map(nm).join(', ')}</b>`:ROLE[r].t;unveil();lock(3,'Gemerkt, weitergeben')},1100)},'Hier wartet deine geheime Rolle.');guard()}
  else if(ph==='dusk'){show(`<div class="ww-fill"><h1>Nacht ${S.night}</h1><p style="font-size:20px">${S.txt}</p>${sayBtn(`Nacht ${S.night}. ${S.txt} Ab jetzt redet niemand mehr.`)}</div>${ground('night','Alle still, los geht’s')}`);sky(false,true);howl()}
  else if(ph==='night'){const i=S.order[S.idx];stop();ctx.pass(P[i].name,()=>{turn.t0=performance.now();turn.min=S.c.sec+Math.random()*2;turn(i)},'Schaut alle weg.');guard()}
  else if(ph==='dawn')show(`<div class="ww-fill"><h1>Die Nacht ist um</h1><p style="font-size:20px">Legt das Handy in die Mitte.</p>${sayBtn('Die Nacht ist um. Legt das Handy in die Mitte.')}</div>${ground('morning','Sonne aufgehen lassen')}`);
  else if(ph==='morning'){const d=S.dead,l=S.lines;sky(false);
   show(`<div class="ww-fill ww-hide"><h2 data-h>Wer fehlt heute?</h2>${d.length&&S.c.auf?`<div class="row" style="justify-content:center">${d.map(()=>card('ww-s')).join('')}</div>`:''}${(d.length?d.map((i,k)=>`${esc(l[k])}`):[esc(l[0])]).map(x=>`<p class="ww-late" style="font-size:20px">${x}</p>`).join('')}${d.length&&!S.c.auf?`<p class="ww-late hint">${d.length>1?'Ihre Rollen bleiben':'Die Rolle bleibt'} geheim.</p>`:''}${sayBtn([...l,...d.map(tot)].join(' '),'ww-late')}</div>${ground('postnight','Weiter',{dis:1,low:1})}`);
   // Anzahl der Karten nicht schon vor dem Trommelwirbel verraten
   const row=el.querySelector('.ww-fill .row');if(row)row.classList.add('ww-late');
   later(()=>{sky(true,true);cock()},150);later(()=>drum(1100),1500);
   later(()=>{unveil();el.querySelector('[data-h]').textContent=d.length>1?`${d.length} Leute sind tot`:d.length?`${P[d[0]].name} ist tot`:'Alle leben!';
    const wait=d.length?650:0;if(d.length){sound.boom();buzz(200);fx.shake(el.querySelector('.ww-fill'));later(()=>{el.querySelectorAll('.ww-flip').forEach((c,k)=>flip(c,S.roles[d[k]],nm(d[k])));sound.pop()},wait)}else sound.good();
    later(()=>{mainBtn().disabled=false},wait+300)},2700)}
  else if(ph==='hunter'){const h=S.roles.indexOf(J);show(`<h2>${nm(h)} war der Jäger</h2><p>Wen nimmst du mit?</p>${sayBtn(`${P[h].name} war der Jäger. Wen nimmst du mit?`)}${grid('Niemanden')}${foot('shoot','Entscheiden',1)}`)}
  else if(ph==='shot'||ph==='verdict'){const x=ph==='shot',h=S.hit,hit=h>=0,safe=hit&&S.alive[h],zeig=hit&&S.c.auf;
   show(`<div class="ww-fill"><h2>${hit?(x?nm(h)+' fällt':nm(h)+' muss gehen'):x?'Niemand muss mit':'Niemand muss gehen'}</h2>${zeig?card('ww-s'):''}<p class="${hit?'ww-late':''}" style="font-size:20px">${esc(S.line)}</p>${hit&&!safe&&!S.c.auf?'<p class="ww-late hint">Die Rolle bleibt vorerst geheim.</p>':''}${sayBtn(S.line+(hit?safe?` ${P[h].name} ist der Dorfdepp.`:' '+tot(h)+(S.c.auf?'':' Die Rolle bleibt geheim.'):''),hit?'ww-late':'')}</div>${foot(x?'postshot':'postvote','Weiter',hit)}`);
   if(hit){drum(1300);later(()=>{const r=S.roles[h];if(safe&&!zeig)el.querySelector('h2').insertAdjacentHTML('afterend',card('ww-s'));const k=el.querySelector('.ww-flip');if(k)flip(k,r);unveil();mainBtn().disabled=false;if(safe){el.querySelector('h2').textContent=P[h].name+' darf bleiben';sound.pop()}else if(S.c.auf)r===W?sound.good():sound.bad();else sound.boom()},1400)}}
  else if(ph==='day'){const w=S.whis,t=w>=0?S.alive[w]?['Nachts fiel oft der Name <b>','</b>.']:['Nachts verdächtigt wurde ausgerechnet <b>','</b>.']:['Die Nacht hat keinen klaren Verdacht.',''],line=t[0]+(w>=0?nm(w):'')+t[1];
   show(`<h2>Wer ist der Wolf?</h2><p>${line}</p>${sayBtn(t[0].replace('<b>','')+(w>=0?P[w].name+'.':''))}
<div class="ww-card center"><p class="big ww-clock" data-clock role="timer">Redet!</p><div class="row" data-tb>${[2,3,5].map(m=>`<button class="btn2" data-min="${m}">${m} Min</button>`).join('')}</div></div>
<button class="btn2 sg" data-lebt style="align-self:center">Wer lebt noch?</button>${foot('vote','Zur Abstimmung')}`)}
  else if(ph==='wahl')show(`<h2>Wählt einen Hauptmann</h2><p>Eine Stimme zählt ab jetzt doppelt. Zeigt auf drei auf jemanden und tippt den Namen an.</p>${sayBtn('Wählt einen Hauptmann. Zeigt auf drei auf jemanden.')}${grid('')}${foot('wahl','Ist gewählt',1)}`);
  else if(ph==='erbe')show(`<h2>${nm(S.hm)} war Hauptmann</h2><p>${nm(S.hm)} bestimmt, wer das Amt übernimmt.</p>${sayBtn(`${P[S.hm].name} war Hauptmann und bestimmt, wer das Amt übernimmt.`)}${grid('',i=>i===S.hm||i===S.spared)}${foot('erbe','Amt übergeben',1)}`);
  else if(ph==='vote'){const f=S.spared;show(`<h2>Wer muss gehen?</h2><p>Zählt bis drei, zeigt auf jemanden und tippt den häufigsten Namen an.</p>${sayBtn('Wer muss gehen? Zählt bis drei und zeigt auf jemanden.')}${f>=0&&S.alive[f]?`<p class="hint">${nm(f)} stimmt nicht mit.</p>`:''}${S.hm>=0?`<p class="hint">Hauptmann ${nm(S.hm)} zählt doppelt.</p>`:''}${grid('Niemand (Gleichstand)')}${foot('lynch','Urteil fällen',1)}`)}
  else if(ph==='end'){if(S.fresh){S.fresh=0;save();return rudel()}
   const sieg=S.win==='leer'?null:P.map((_,i)=>+(S.win==='liebe'?S.paar.includes(i):S.paar?.includes(i)&&(S.roles[S.paar[0]]===W)!==(S.roles[S.paar[1]]===W)?0:(S.roles[i]===W)===(S.win==='wolf')));ctx.ergebnis(sieg);const t={dorf:'Das Dorf gewinnt',wolf:'Die Wölfe gewinnen',liebe:'Die Verliebten gewinnen',leer:'Niemand gewinnt'}[S.win];
   show(`<h1 class="center" style="font-size:44px">${t}</h1><p class="center" style="font-size:19px">${S.txt}</p>${sayBtn(`${t}. ${S.txt}`)}${N<8&&innerHeight>740?scene(true,S.win==='wolf'):''}<div class="ww-card ww-ende"><ul class="ww-list">${P.map((p,i)=>`<li${sieg?.[i]?' class="sieg"':''}>${ROLE[S.roles[i]].i}<span><b>${nm(i)}${sieg?.[i]?' ★':''}</b><small>${ROLE[S.roles[i]].n}<br>${S.fate[i]||'Hat überlebt'}</small></span></li>`).join('')}</ul></div><button class="btn" data-a="again">Nochmal</button><button class="btn2" data-a="exit">Anderes Spiel</button>`);
   if(neuEnde){neuEnde=0;if(S.win==='wolf')later(howl,900)}}
 }
 // Vor dem Sieger wird das Rudel enttarnt, eine Karte nach der anderen
 let neuEnde=0;
 function rudel(){const w=P.map((_,i)=>i).filter(i=>S.roles[i]===W);show(`<div class="ww-fill center"><h1 style="font-size:40px">${w.length>1?'Das Rudel war …':'Der Wolf war …'}</h1><div class="ww-rudel${w.length>1?' v':''}">${w.map(()=>card('ww-s')).join('')}</div></div>`);drum(1200);
  const c=[...el.querySelectorAll('.ww-flip')];c.forEach((x,k)=>later(()=>{flip(x,W,nm(w[k]));sound.boom();buzz(80)},1300+k*1100));later(()=>{neuEnde=1;render()},1300+c.length*1100+1100)}
 function mehr(){const c=S.c,h=()=>`<div class="seg" style="margin-bottom:16px"><span style="flex-basis:100%">Rollen der Toten bis zum Ende</span>${[[0,'Geheim'],[1,'Zeigen']].map(([v,t])=>`<button data-auf="${v}" aria-pressed="${!!c.auf===!!v}">${t}</button>`).join('')}</div><div class="seg"><span style="flex-basis:100%">Hauptmann (Stimme zählt doppelt)</span>${[[1,'Dabei'],[0,'Ohne']].map(([v,t])=>`<button data-hm="${v}" aria-pressed="${!!c.hm===!!v}">${t}</button>`).join('')}</div><div class="seg" style="margin:16px 0 20px"><span style="flex-basis:100%">Tempo der Nacht</span>${[[6,'Flott'],[9,'Mittel'],[12,'Ruhig']].map(([s,t])=>`<button data-tempo="${s}" aria-pressed="${c.sec===s}">${t}</button>`).join('')}</div>`;
  const w=Rabatz.fenster('Mehr Einstellungen',`<div class="mehr">${h()}</div>`);
  w.addEventListener('click',e=>{const b=e.target.closest('[data-hm],[data-tempo],[data-auf]');if(!b)return;if(b.dataset.auf)c.auf=b.dataset.auf==='1';else if(b.dataset.hm)c.hm=b.dataset.hm==='1';else c.sec=+b.dataset.tempo;save();w.querySelector('.mehr').innerHTML=h()})}
 const act={
  deal(){store.set('werwolf.cfg2.'+N,S.c);S={ph:'reveal',c:S.c,roles:shuffle(L.deck(S.c,N)),alive:P.map(()=>true),fate:P.map(()=>''),heal:!!S.c.hexe,gift:!!S.c.hexe,night:0,idx:0,seen:[],schutz:-1,hm:-1,leid:-1,paar:null,alt:false};go('reveal')},
  seen(){if(++S.idx<N)go('reveal');else beginNight()},
  night(){go('night')},
  next(){const me=S.order[S.idx];const A=S.ans[me]??={};if(S.step===0){A.a=pick;if(S.roles[me]===S_&&pick>=0){S.seen=S.seen.filter(x=>x[0]!==pick);S.seen.push([pick,S.roles[pick]===W])}if(S.roles[me]===M&&pick>=0&&S.roles[pick]===W){A.sah=Math.random()<.6;A.erw=Math.random()<.33}}else{A.sus=question(me).sus||0;A.b=pick;if(S.roles[me]===A_&&S.night===1&&A.a>=0&&pick>=0)S.paar=[A.a,pick]}S.step++;save();turn(me)},
  done(){S.step=0;if(++S.idx<S.order.length)return go('night');
   S.whis=L.whisper(S);S.dead=L.resolve(S);S.leid=-1;S.lines=S.dead.length?S.dead.map(i=>T('dead',DEAD,P[i].name)):[T('calm',CALM)];S.dead.forEach(i=>{S.alive[i]=false});S.dead.forEach(i=>kill(i,`Gestorben in Nacht ${S.night}`));if(S.leid>=0){S.dead.push(S.leid);S.lines.push(leidTxt().trim())}go('dawn')},
  morning(){go('morning')},
  postnight(){after(S.dead,'night')},
  shoot(){S.hit=pick;S.leid=-1;if(pick>=0){kill(pick,'Vom Jäger mitgenommen');S.line=T('shot',SHOT,P[pick].name)+leidTxt();sound.boom();buzz(200)}else S.line=T('noshot',NOSHOT);go('shot')},
  postshot(){check()},
  vote(){go('vote')},
  lynch(){S.hit=pick;S.leid=-1;if(pick>=0){const w=S.roles[pick]===W,n=P[pick].name;if(L.lynch(S,pick)){kill(pick,`Verurteilt an Tag ${S.night}`);S.line=(S.c.auf?T(w?'wolfout':'inno',w?WOLFOUT:INNOCENT,n):T('weg',WEG,n))+leidTxt()}else S.line=T('fool',FOOL,n)}else S.line=T('nobody',NOBODY);go('verdict')},
  postvote(){after(S.hit>=0&&!S.alive[S.hit]?[S.hit,S.leid].filter(i=>i>=0):[],'day')},
  wahl(){S.hm=pick;sound.good();go('day')},
  erbe(){S.hm=pick;sound.pop();S.from==='night'?go('day'):beginNight()},
  again(){ctx.again()},exit(){ctx.exit()}
 };
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||ctx.dead)return;const d=b.dataset;
  if(d.p!=null){pick=+d.p;el.querySelectorAll('[data-p]').forEach(x=>x.setAttribute('aria-pressed',x===b));el.querySelector('.ww-foot .btn').disabled=false;return}
  if(d.say!=null)return void speak(b);
  const redo=()=>{const y=scrollY;save();render();scrollTo(0,y)};
  if(d.w){S.c.w=Math.min(L.maxWolves(N),Math.max(1,S.c.w+ +d.w));return redo()}
  if(d.rolle){const k=d.rolle;if(!S.c[k]&&L.platz(S.c,N)<1){sound.bad();fx.shake(b);el.querySelector('[data-info]').textContent='Alle Plätze sind vergeben. Nehmt erst eine Rolle oder einen Wolf raus.';return}S.c[k]=!S.c[k];wahl=k;return redo()}
  if(d.lebt!=null)return void Rabatz.fenster('Wer lebt noch?',`<p>${alive().map(i=>nm(i)+(S.hm===i?' (Hauptmann)':'')).join(', ')}</p><p class="hint" style="margin:12px 0 18px">Am Anfang: ${comp()}</p>`);
  if(d.genau!=null)return void Rabatz.fenster('Genaue Regeln',REGELN);
  if(d.mehr!=null)return mehr();
  if(d.set){S.c[d.set]=d.v==='1';return redo()}
  if(d.sec){S.c.sec=+d.sec;return redo()}
  if(d.min){stop();const c=el.querySelector('[data-clock]'),t=el.querySelector('[data-tb]');t.innerHTML='<button class="btn2" data-pause>Pause</button><button class="btn2" data-off>Timer aus</button>';
   tm=ctx.timer(d.min*60,s=>{c.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;if(s<=5&&s>0)sound.tick()},()=>{c.textContent='Zeit um';t.innerHTML='';sound.boom();buzz([200,100,200])});return}
  if(d.pause!=null){if(b.textContent==='Pause'){tm.pause();b.textContent='Weiter'}else{b.textContent='Pause';tm.resume()}return}
  if(d.off!=null)return render();
  // Schutz gegen versehentliches Doppeltippen über Bildschirmwechsel hinweg
  if(d.a&&performance.now()-shown>300)act[d.a]()});
 save();render()
}
const art=`<svg viewBox="0 0 200 200" aria-hidden="true"><g class="m" style="--t:scale(1.035);--o:100px 92px;--d:5s"><circle cx="100" cy="92" r="84" fill="#ffd166"/></g><g fill="#e8b442"><circle cx="42" cy="66" r="11"/><circle cx="160" cy="58" r="8"/><circle cx="168" cy="112" r="12"/></g>
<path d="M42 200q-2-40 24-52h68q26 12 24 52z" fill="#d94a3a" stroke="#0b1b2b" stroke-width="5"/>
<path d="M48 26l34 26h36l34-26 6 66 14 16-18 8 2 18-22 2-34 34-34-34-22-2 2-18-18-8 14-16z" fill="#5f7386" stroke="#0b1b2b" stroke-width="5" stroke-linejoin="round"/>
<g class="m" style="--a:m-zwei;--t:translateY(2px);--d:4.4s"><path d="M56 44l18 16-15 16zM144 44l-18 16 15 16z" fill="#f2a7a0"/></g>
<path d="M100 88l30 22-4 24-26 28-26-28-4-24z" fill="#f4efe4"/>
<g class="m auf" style="--d:4.4s"><path d="M62 84l30 12q-6 14-18 12-10-4-12-24zM138 84l-30 12q6 14 18 12 10-4 12-24z" fill="#fff2a8" stroke="#0b1b2b" stroke-width="4" stroke-linejoin="round"/><circle cx="80" cy="99" r="4.500" fill="#0b1b2b"/><circle cx="120" cy="99" r="4.500" fill="#0b1b2b"/></g>
<path d="M87 116h26l-13 14z" fill="#0b1b2b" stroke="#0b1b2b" stroke-width="4" stroke-linejoin="round"/>
<path d="M76 134q24 16 48 0-6 24-24 26-18-2-24-26z" fill="#0b1b2b"/><path d="M82 138l5 11 6-8zM118 138l-5 11-6-8z" fill="#fff"/><g class="m" style="--t:translateY(4px);--d:1.4s"><path d="M90 154q10-8 20 0-10 9-20 0z" fill="#e8574a"/></g>
<path d="M54 176q46 26 92 0" fill="none" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/><g class="m" style="--t:translateX(4px);--d:2.2s"><circle cx="100" cy="190" r="8" fill="#ffd166" stroke="#0b1b2b" stroke-width="4"/></g></svg>`;
Rabatz.register({id:'werwolf',daten:()=>[['Erzähltexte',[['werwolf.night',NIGHT],['werwolf.dead',DEAD],['werwolf.calm',CALM],['werwolf.wolfout',WOLFOUT],['werwolf.inno',INNOCENT],['werwolf.weg',WEG],['werwolf.nobody',NOBODY],['werwolf.shot',SHOT],['werwolf.noshot',NOSHOT],['werwolf.fool',FOOL]]],['Nachtfragen und Sprüche',[['werwolf.harm',HARMLESS],['werwolf.flav',FLAVOR],['werwolf.wis',WISDOM]]],['Rollen',[[null,Object.keys(ROLE)]]]],title:'Werwolf',tag:'Nachts wird gefressen, tagsüber wird gelogen.',words:'werwölfe among us mafia düsterwald rollenspiel lügen nacht dorf hexe seherin bluffen große runde',min:5,max:16,color:'#123a5c',ink:'#ffffff',accent:'#ffd166',on:'#1c0a12',art,
 rules:['Jede Person bekommt geheim eine Rolle: Wölfe gegen Dorf.',
 'Nachts geht das Handy reihum, und alle beantworten zwei Fragen.',
 'Am Tag redet ihr und stimmt ab, wer gehen muss. Die Rolle bleibt geheim, bis das Spiel vorbei ist, wenn ihr es nicht umstellt.',
 'Das Dorf gewinnt, wenn alle Wölfe tot sind. Die Wölfe gewinnen, sobald sie mindestens die Hälfte sind.'],
 start,logic:L});
})();
