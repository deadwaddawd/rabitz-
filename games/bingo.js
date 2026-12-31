// Party-Bingo: läuft nebenbei. Jede Person hat ein Haus mit neun Türchen.
(()=>{
const {esc,shuffle,draw,sound,beep,buzz,fx,store}=Rabatz;
const KEY='bingo.lauf',KEEP=3*864e5;
// | = erlaubte Trennstelle. In „…“ heißt: Jemand muss es sagen.
const L=s=>s.trim().split('\n').map(x=>x.trim());
const PACKS={
silvester:{n:'Silvester',l:L(`
„Guten Rutsch!“
„Was sind deine Vor|sätze?“
„Ich mache keine Vor|sätze.“
„Früher war alles besser.“
„Wie lange noch bis zwölf?“
„Nächstes Jahr wird alles anders.“
„Das Jahr ging so schnell rum.“
„Ab morgen mache ich Sport.“
„Wer räumt das morgen alles weg?“
„Bis nächstes Jahr!“ als Witz
„Ich bin so satt.“
„War das schon ein Böller?“
„Wo sind die Wunder|kerzen?“
„Hat jemand Feuer?“
„Ich schaffe es nicht bis zwölf.“
„Dinner for One“ wird erwähnt
Jemand spricht einen Satz aus „Dinner for One“ mit
Jemand gähnt vor 22 Uhr
Jemand gähnt und steckt jemanden an
Jemand schläft fast auf dem Sofa ein
Es knallt draußen und jemand zuckt zusammen
Eine Rakete fliegt lange vor Mitter|nacht
Alle rennen gleich|zeitig ans Fenster
Jemand vergleicht zwei Uhren
Jemand zählt zu früh runter
Der Raclette-Käse ist alle
Etwas fällt ins Fondue
Ein Raclette-Pfännchen wird vertauscht
Ein Glücks|schwein taucht auf
Jemand verschenkt einen Glücks|bringer
Jemand trägt etwas mit Glitzer
Glitzer oder Konfetti klebt im Gesicht
Jemand trägt ein Party|hütchen
Es gibt Streit um die letzte Wunder|kerze
Jemand schreibt mit einer Wunder|kerze in die Luft
Ein Horoskop fürs neue Jahr wird vorgelesen
Blei, Wachs oder Zinn wird gegossen
Alle deuten dieselbe Figur anders
Jemand verrät einen Vorsatz
Jemand hat den Vorsatz vom letzten Jahr gebrochen
Jemand sagt aus Versehen das falsche Jahr
Neujahrs|grüße gehen schon vor zwölf raus
Eine Nachricht kommt wegen vollem Netz nicht an
Jemand ruft Oma oder Opa an
Jemand stößt mit Wasser oder Saft an
Beim Anstoßen schwappt etwas über
Ein Korken fliegt durch den Raum
Zwei stoßen an und schauen sich nicht an
Jemand macht sich Sorgen um ein Haustier
Jemand steht ohne Jacke draußen
Jemand sucht seine zweite Socke oder den Schuh
Im Fernsehen läuft eine Silvester|show
Ein Lied von ABBA läuft
„The Final Countdown“ wird gespielt oder gesungen
Jemand zeigt den Jahres|rückblick auf dem Handy
„Weißt du noch, im Sommer?“
Jemand erzählt vom schlimmsten Silvester
Ein Gruppen|foto braucht mehr als drei Versuche
Berliner oder Krapfen: Die Namens|frage kommt auf
Jemand befürchtet Senf im Berliner
Jemand plant schon den Sommer|urlaub
Eine Polonaise startet
`)},
geburtstag:{n:'Geburtstag',l:L(`
„Und, wie fühlt man sich so?“
„Wie alt wirst du nochmal?“
„Das wäre doch nicht nötig gewesen!“
„Man ist so alt, wie man sich fühlt.“
„Der Kassen|zettel liegt bei.“
„Nur eine Klein|igkeit.“
„Wir wollten doch nichts schenken!“
„Du hast dich gar nicht verändert.“
„Für mich nur ein kleines Stück.“
„Wer möchte noch Kuchen?“
„Rede! Rede!“
„Vorsicht, die Kerzen!“
Das Geburtstags|lied startet in zwei Tonlagen
Beim Ständchen singt jemand Quatsch|text
Das Geburtstags|kind wird beim Ständchen verlegen
Eine Kerze geht nicht aus
Jemand filmt das Auspusten
Ein Geschenk steckt in einer Geschenk|tüte
Geschenk|papier wird fürs nächste Mal gefaltet
Jemand reißt Papier wild auf
Jemand schüttelt ein Geschenk und rät
Zwei Leute schenken fast das Gleiche
Es gibt einen Gutschein
Eine Karte wird laut vorgelesen
Eine Karte hat Geld drin
Jemand hat das Geschenk zu Hause vergessen
Jemand unter|schreibt noch schnell die Karte
Ein Luft|ballon platzt
Jemand spielt mit einem Luft|ballon
Jemand macht eine Quietsch|stimme nach
Eine Girlande fällt runter
Jemand ruft während der Feier an
Das Telefon wird herum|gereicht
Ein altes Foto wird gezeigt
Eine peinliche Kinder|geschichte wird erzählt
Jemand rechnet das Alter falsch aus
Jemand vergleicht Schuh|größe mit Alter
Ein Kuchen|stück kippt um
Jemand isst zuerst die Deko
Jemand nimmt das dritte Stück Kuchen
Es fehlt eine Kuchen|gabel
Jemand hat Sahne im Gesicht
Jemand kommt mehr als 30 Minuten zu spät
Jemand sagt kurzfristig ab
Jemand gratuliert schon zum zweiten Mal
Jemand hat selbst gebacken und entschuldigt sich dafür
Ein Rezept wird verlangt
Alle stehen in der Küche
Jemand bekommt Socken
Jemand trägt eine Krone oder ein Hütchen
`)},
spieleabend:{n:'Spieleabend',l:L(`
„Das steht so nicht in der Regel!“
„Wer ist eigentlich dran?“
„Ich habe die Regeln noch nicht ver|standen.“
„Das war doch nur eine Probe|runde.“
„Reine Glückssache!“
„Ihr verbündet euch gegen mich!“
„Ich verliere immer.“
„Noch eine Runde!“
„Bei uns zu Hause spielt man das anders.“
„Das habe ich genau gesehen!“
„Sag jetzt nichts!“
„Warte, ich überlege noch.“
„Ich hatte es auf der Zunge!“
„Wer fängt an?“
„Das zählt nicht!“
„Lass das Handy weg!“
Ein Würfel rollt vom Tisch
Jemand sucht etwas unter dem Tisch
Jemand pustet auf den Würfel
Zweimal hinter|einander wird eine Sechs gewürfelt
Jemand zeigt aus Versehen seine Karten
Eine Spielfigur wird mit etwas anderem ersetzt
In einer Schachtel fehlt ein Teil
Jemand liest die Anleitung laut vor
Die Anleitung wird von zwei Leuten verschieden ver|standen
Eine Regel wird im Internet nachge|schaut
Jemand will die Farbe, die schon weg ist
Jemand jubelt mit den Armen in der Luft
Jemand macht einen Sieges|tanz
Jemand verlangt sofort Revanche
Jemand nimmt einen Zug zurück
Jemand hilft jemandem, der gar nicht gefragt hat
Alle reden gleich|zeitig
Jemand lacht so sehr, dass er nicht reden kann
Jemand wird beim Bluffen sofort erwischt
Jemand blufft und alle fallen darauf rein
Jemand hält das Handy verkehrt herum
Ein Getränk kippt fast auf das Spiel
Ein Getränk kippt wirklich um
Krümel landen auf den Karten
Die Chips|tüte raschelt im span|nendsten Moment
Jemand holt Snacks, obwohl er dran ist
Jemand muss aufs Klo und alle warten
Die Punkte werden nachge|rechnet
Jemand hat sich ver|rechnet
Ein Team streitet unter|einander
Jemand schlägt schon das nächste Spiel vor
Jemand erinnert an eine alte Niederlage
Der letzte Platz wird plötzlich Erster
Jemand gewinnt zweimal hinter|einander
`)},
familie:{n:'Familienfeier',l:L(`
„Bist du groß geworden!“
„Früher war alles besser.“
„Iss doch noch was!“
„Und, was macht die Schule? Oder die Arbeit?“
„Das Rezept ist von Oma.“
„Zieh dir was an, es ist kalt.“
„Wir müssen uns öfter sehen!“
„Als ich so alt war wie du …“
„Setz dich doch endlich mal hin!“
„Es ist noch genug da!“
„Wo hast du denn geparkt?“
„Wie seid ihr gefahren?“
„So jung kommen wir nicht mehr zusammen.“
„Von wem hat er das nur?“
„Wir wollten schon vor einer Stunde los.“
„Schmeckt’s?“
Jemand sagt zu jemandem den falschen Namen
Eine Person zählt drei Namen auf, bis der richtige kommt
Staus und Strecken werden ausführlich besprochen
Das Wetter ist Thema
Benzin- oder Strom|preise sind Thema
Jemand zeigt Urlaubs|fotos
Ein Handy muss von den Jüngeren erklärt werden
Jemand tippt mit nur einem Zeige|finger
Jemand macht aus Versehen ein Selfie
Beim Video|anruf sieht man nur eine Stirn
Ein altes Foto|album kommt auf den Tisch
Dieselbe Geschichte wird zum zweiten Mal erzählt
Zwei erinnern sich an dieselbe Sache ganz anders
Jemand verteilt Reste in Dosen
Alu|folie kommt zum Einsatz
Ein Kind will nicht aufessen
Ein Kind rennt durchs Bild
Das Gruppen|foto dauert ewig
Auf dem Foto hat jemand die Augen zu
Jemand döst im Sessel
Jemand macht einen Ver|dauungs|spazier|gang
Jemand räumt ab, obwohl noch gegessen wird
Zwei streiten sich, wer zahlen oder abwaschen darf
Jemand räumt die Spül|maschine um
Es gibt einen Kinder|tisch
Ein Stuhl passt nicht zu den anderen
„So, wir müssen dann mal.“ Und alle bleiben sitzen
Abschied an der Tür dauert über zehn Minuten
Jemand winkt dem Auto hinterher
Jemand erklärt, wer mit wem verwandt ist
Ein Witz kommt, den alle schon kennen
Jemand steckt jemandem Geld oder Süßes zu
Die Decke hat einen Soßen|fleck
Der Hund oder die Katze bettelt am Tisch
`)},
wg:{n:'WG-Party',l:L(`
„Wer wohnt hier eigentlich?“
„Kann ich hier irgendwo laden?“
„Wo ist denn das Klo?“
„Wem gehört die Jacke?“
„Und woher kennst du die Leute hier?“
„Was machst du so?“
„Mach mal lauter!“
„Die Nachbarn!“
„Hat jemand einen Flaschen|öffner?“
„Ich gehe gleich.“ Und bleibt
„Ich kenn hier niemanden.“
„Ist das deine Tasse?“
„Hast du kurz WLAN für mich?“
„Wir wollten schon lange mal aufräumen.“
„Kann ich mal ein Lied anmachen?“
Die Küche ist voller als das Wohn|zimmer
Jemand sitzt auf der Arbeits|platte
Jemand sitzt auf dem Boden
Es gibt keine sauberen Gläser mehr
Jemand trinkt aus einem Mess|becher oder einer Vase
Jemand beschriftet seinen Becher
Jemand verliert seinen Becher
Das Klo|papier ist alle
Vor dem Bad gibt es eine Schlange
Jemand liest den Putz|plan
Am Kühl|schrank hängt etwas Lustiges
Jemand öffnet den Kühl|schrank nur zum Gucken
Nudeln werden nach 22 Uhr gekocht
Eine Tief|kühl|pizza wird geteilt
Jemand hat Chips als Haupt|gericht
Die Musik geht mitten im Lied aus
Jemand übernimmt ungefragt die Playlist
Werbung läuft mitten in der Musik
Alle können einen Refrain mitsingen
Jemand tanzt allein und glücklich
Jemand erklärt sein Studien|fach oder seinen Beruf zu lange
Zwei stellen fest, dass sie die|selbe Person kennen
Jemand hat zwei ver|schiedene Socken an
Eine Lichter|kette ist an
Eine Pflanze sieht durstig aus
Jemand gießt eine Pflanze oder redet mit ihr
Jemand kommt mit Leuten, die keiner kennt
Jemand steht mit Jacke da und redet noch ewig weiter
Es klingelt und keiner weiß, wer das ist
Jemand sucht sein Handy und hat es in der Hand
Ein Stuhl oder Bett kracht ver|dächtig
Jemand hält eine WG-Katze oder ein Kissen im Arm
Jemand spült freiwillig ab
Ein Schuh|berg liegt vor der Tür
Ein tiefes Gespräch im Flur
`)},
urlaub:{n:'Urlaub',l:L(`
„Sind wir bald da?“
„Zu Hause ist es jetzt kälter.“
„Hast du den Schlüssel?“
„Habe ich den Herd ausge|macht?“
„Hier könnte ich wohnen.“
„Das kostet bei uns die Hälfte.“
„Ich habe viel zu viel ein|gepackt.“
„Gibt es hier WLAN?“
„Sollen wir links oder rechts?“
„Das ist aber ein Touristen|laden.“
„Da waren wir gestern schon.“
„Ich brauche erstmal einen Kaffee.“
„Nur noch ein Foto!“
„Wer hat die Sonnen|creme?“
„Im Internet sah das anders aus.“
„Hast du meinen Lade|stecker?“
Jemand hat etwas Wichtiges zu Hause vergessen
Jemand trägt Socken in Sandalen
Jemand hat eine Bauch|tasche um
Ein Handtuch reserviert eine Liege
Ein Schild wird sehr falsch ausge|sprochen
Jemand sagt „Danke“ in der Landes|sprache
Jemand bestellt mit Händen und Füßen
Es kommt etwas anderes als bestellt
Jemand bestellt Pommes
Jemand foto|grafiert sein Essen
Jemand foto|grafiert den Sonnen|unter|gang
Fremde bitten euch um ein Foto
Ihr trefft andere Leute aus eurer Heimat
Ihr hört unerwartet Deutsch
Jemand kauft einen Kühl|schrank|magneten
Jemand probiert einen Hut auf
Ihr lauft im Kreis
Das Navi will euch ins Nichts schicken
Zwei Karten-Apps sind sich uneinig
Eine Möwe, Katze oder Taube will euer Essen
Jemand hat Sand an unmög|lichen Stellen
Jemand hat einen Sonnen|brand mit Muster
Jemand wird von einer Mücke zerstochen
Jemand schläft unter|wegs mit offenem Mund
Jemand schreibt eine echte Post|karte
Ein Koffer geht nur mit Drauf|setzen zu
Jemand sucht den Reise|pass und hat ihn dabei
Ein Laden hat aus|gerechnet heute zu
Es regnet genau beim Losgehen
Ihr verpasst knapp einen Bus oder eine Bahn
Die Dusche ist nur heiß oder nur kalt
Jemand testet, ob das Meer kalt ist, und quiekt
Jemand rechnet aus, wie viele Tage noch bleiben
Jemand plant schon den nächsten Urlaub
`)},
film:{n:'Filmabend',l:L(`
„Wer war das nochmal?“
„Woher kenne ich den?“
„Das Buch ist besser.“
„Geh da nicht rein!“
„Ich wusste es!“
„Kann mal jemand pausieren?“
„Was hat er gesagt?“
„Mach mal lauter.“
„Psst!“
„Wie lange geht der noch?“
„Das ist doch unlogisch.“
„Jetzt kommt die beste Stelle!“
„Den habe ich schon gesehen.“
„Gibt es davon einen zweiten Teil?“
„So was gibt’s im echten Leben nie.“
„Ist der echt schon so alt?“
Die Filmwahl dauert länger als 15 Minuten
Der Trailer gefällt allen, der Film wird nicht genommen
Jemand schläft ein
Jemand wacht auf und tut so, als wäre nichts
Jemand spricht einen Satz mit
Jemand summt die Film|musik mit
Jemand erschreckt sich sichtbar
Jemand hält sich die Augen zu
Jemand hat feuchte Augen
Jemand weint nicht, es ist „nur Staub“
Jemand schaut nach, wer mit|spielt
Jemand ist am Handy und fragt dann, was passiert ist
Jemand verrät fast das Ende
Popcorn landet auf dem Boden
Die Schüssel ist vor dem Vor|spann leer
Zwei greifen gleich|zeitig in die Schüssel
Jemand knistert in der leisesten Szene
Jemand klaut eine Decke
Es wird um den besten Platz ver|handelt
Jemand beschwert sich über kalte Füße
Die Fern|bedienung ist ver|schwunden
Die Fern|bedienung liegt unter jemandem
Der Film lädt oder ruckelt
Die falsche Sprache ist einge|stellt
Es gibt eine Klo|pause
Ein Handy klingelt oder brummt mitten im Film
Jemand im Film rennt nach oben statt raus
Im Film explodiert etwas
Im Film regnet es genau im traurigen Moment
Im Film isst jemand nur einen Bissen und geht
Im Film legt jemand auf, ohne Tschüss zu sagen
Ein Auto springt im Film nicht an
Jemand findet einen Film|fehler
Jemand schaut den Abspann bis zum Schluss
`)}};
const PK=Object.keys(PACKS);
// Aufgaben für alle anderen, %s = Name der Person mit Bingo
const TASKS=L(`
Applaudiert für %s, als wäre es ein Konzert.
Jubelt %s in Zeit|lupe zu.
Macht eine Welle wie im Stadion, zweimal rum.
Ruft im Chor: „%s hat es geahnt!“
Jede Person macht %s ein ehrliches Kompliment.
Bis zum nächsten Türchen nennt ihr %s nur „Hoheit“.
Summt gemeinsam eine Sieger|hymne für %s.
Trommelt zehn Sekunden auf den Tisch.
Macht alle dasselbe Tier nach. %s sucht es aus.
Friert ein, bis %s „Weiter“ sagt.
Bringt %s etwas zu trinken oder zu knabbern.
Gebt %s der Reihe nach ein High Five.
Tauscht alle einen Platz weiter.
Redet eine Minute lang nur flüsternd.
Macht ein Gruppen|foto mit %s in der Mitte. Alle anderen staunen.
%s bestimmt das nächste Lied.
%s bestimmt das nächste Spiel.
Verneigt euch so tief ihr könnt.
Sagt reihum, was heute bisher das Beste war.
Moderiert zusammen %s an wie einen Super|star. Jede Person ein Wort.
Lacht zehn Sekunden lang ohne Grund.
Haltet zehn Sekunden Blick|kontakt mit %s. Wer grinst, fliegt.
Macht alle den gleichen Tanz|schritt. %s macht ihn vor.
Steht auf einem Bein, bis %s bis zehn gezählt hat.
Zeigt euer bestes Foto|gesicht. %s wählt das schönste.
Baut aus Dingen vom Tisch eine Trophäe für %s.
Sagt bis zum nächsten Türchen statt „ja“ immer „jawohl“.
Singt „Bingo“ reihum, jede Person einen Ton höher.
Räumt zusammen drei Dinge vom Tisch. %s schaut zu.
Überreicht %s einen un|sicht|baren Pokal mit kurzer Rede.
Macht mit dem Mund zusammen ein Schlag|zeug.
Jede Person sagt voraus, was %s nächstes Jahr erlebt.
Klatscht einen Rhythmus, den %s vorgibt.
Dreht euch einmal um die eigene Achse und ruft „Bingo!“.
Erfindet einen Werbe|spruch für %s.
Macht das Geräusch einer startenden Rakete, von leise nach laut.
`);
const FULL=L(`
Große Ehre für %s: Alle stehen auf und applau|dieren eine halbe Minute.
Bildet ein Spalier. %s schreitet hindurch.
Singt für %s ein Lied. Der Text besteht nur aus dem Namen.
%s bekommt für den Rest des Abends den besten Platz.
Jede Person erfüllt %s heute noch einen kleinen Wunsch.
Startet eine Polonaise. %s führt an.
`);
const TODO=(l,k,name)=>draw('bingo.'+k,l).replace(/%s/g,()=>name);
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const hy=s=>esc(s).replace(/\|/g,'&shy;'),pl=s=>s.replace(/\|/g,'');
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// Kleine Überraschungen hinter den Türchen
const K='stroke="#1c0a12" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"',F='<g fill="#1c0a12" stroke="none">';
const ICONS=[
`<path d="M30 6l7 16 17 2-13 11 4 17-15-9-15 9 4-17L6 24l17-2z" fill="#fff"/>${F}<circle cx="25" cy="30" r="2"/><circle cx="35" cy="30" r="2"/></g><path d="M26 36q4 4 8 0" fill="none"/>`,
`<path d="M30 6l15 38H15z" fill="#ff4f79"/><path d="M22 27l13-8M18 37l22-12" stroke="#fff"/><circle cx="30" cy="8" r="5" fill="#fff"/><path d="M11 46h38" stroke-width="6"/>`,
`<ellipse cx="30" cy="24" rx="15" ry="18" fill="#e4173a"/><path d="M27 42h6l-3-3zM30 42q-6 6 0 12" fill="none"/><path d="M22 18q2-6 7-7" stroke="#fff" fill="none"/>`,
`<circle cx="30" cy="33" r="19" fill="#bfe3ff"/><path d="M30 3v11M12 27h36M12 39h36M30 14q-13 19 0 38M30 14q13 19 0 38" fill="none"/>`,
`<path d="M10 30h40v20H10z" fill="#fff"/><path d="M10 34q5 8 10 0 5 8 10 0 5 8 10 0 5 8 10 0v-6H10z" fill="#ff4f79"/><path d="M30 28V16" stroke-width="5"/><path d="M30 14q-5-4 0-10 5 6 0 10z" fill="#ff7a00"/>`,
`<path d="M8 14q22-12 44 0L30 54z" fill="#ffb224"/><path d="M8 14q22-12 44 0" fill="none" stroke="#a24a10" stroke-width="6"/><circle cx="24" cy="24" r="4" fill="#d3142e"/><circle cx="36" cy="26" r="4" fill="#d3142e"/><circle cx="30" cy="38" r="3.500" fill="#d3142e"/>`,
`<path d="M8 46V18l12 11L30 12l10 17 12-11v28z" fill="#fff"/><circle cx="30" cy="36" r="4" fill="#d3142e"/><path d="M8 46h44" stroke-width="5"/>`,
`<path d="M12 50V14l12 9h12l12-9v36q-18 7-36 0z" fill="#2d2f45"/><circle cx="23" cy="33" r="4" fill="#c6f135"/><circle cx="37" cy="33" r="4" fill="#c6f135"/><path d="M27 42l3 2 3-2M4 38l12 2M56 38l-12 2" stroke="#1c0a12" fill="none"/>`,
`<g fill="none" stroke-width="4"><path d="M30 8v12M30 40v12M8 30h12M40 30h12" stroke="#d3142e"/><path d="M14 14l9 9M37 37l9 9M46 14l-9 9M23 37l-9 9" stroke="#1440b8"/></g><circle cx="30" cy="30" r="5" fill="#fff"/>`,
`<circle cx="30" cy="32" r="20" fill="#ff9dbb"/><path d="M13 20l1-11 10 6M47 20l-1-11-10 6" fill="#ff9dbb"/><ellipse cx="30" cy="36" rx="9" ry="7" fill="#ff6f98"/>${F}<circle cx="27" cy="36" r="1.800"/><circle cx="33" cy="36" r="1.800"/><circle cx="21" cy="27" r="2"/><circle cx="39" cy="27" r="2"/></g>`,
`<path d="M20 44V14l28-6v30" fill="none" stroke-width="5"/><ellipse cx="14" cy="45" rx="8" ry="6" fill="#1440b8"/><ellipse cx="42" cy="39" rx="8" ry="6" fill="#1440b8"/>`,
`<path d="M30 6q14 10 14 28H16Q16 16 30 6z" fill="#fff"/><path d="M16 26L6 42l12-3M44 26l10 16-12-3" fill="#d3142e"/><circle cx="30" cy="22" r="5" fill="#5ec7ff"/><path d="M23 37q7 24 14 0z" fill="#ff7a00"/>`
].map(s=>`<svg viewBox="0 0 60 60" aria-hidden="true"><g ${K}>${s}</g></svg>`);
const face=m=>`<svg class="fc" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="#ffd60a" stroke="#1c0a12" stroke-width="4"/><g fill="none" stroke="#1c0a12" stroke-width="4" stroke-linecap="round">${
 m==='schlaf'?'<path d="M15 28q4 4 9 0M36 28q5 4 9 0"/><circle cx="30" cy="42" r="3"/>':m==='wow'?'<path d="M20 24v1M40 24v1" stroke-width="8"/><ellipse cx="30" cy="42" rx="6" ry="8" fill="#a30010"/>':m==='star'?'<path d="M9 23h42l-3 12H34l-4-9-4 9H12z" fill="#1c0a12"/><path d="M20 44q10 8 20 0"/>':'<path d="M20 25v1M40 25v1" stroke-width="6"/><path d="M18 37q12 13 24 0"/>'}</g></svg>`;

if(!document.getElementById('css-bingo')){const st=document.createElement('style');st.id='css-bingo';st.textContent=`
.g-bingo .names{display:flex;gap:8px;overflow-x:auto;margin:0 -16px;padding:4px 16px;scrollbar-width:none;flex:none}
.g-bingo .names button{flex:1 0 auto;min-width:84px;max-width:170px;min-height:48px;background:var(--c);color:#fff;font-size:19px;opacity:.72;display:flex;align-items:center;justify-content:center;gap:8px;border:3px solid transparent}
.g-bingo .names span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g-bingo .names i{font-style:normal;font-size:15px;background:#fff;color:#1c0a12;border-radius:8px;padding:0 7px}
.g-bingo .names [aria-pressed=true]{opacity:1;border-color:#fff}
.g-bingo.playing{gap:10px;padding-bottom:16px}
.g-bingo .roof{position:relative;height:60px;margin:0 -4px -10px}
.g-bingo .roof>svg.r{position:absolute;inset:0;width:100%;height:100%}
.g-bingo .roof .fc{position:absolute;left:50%;top:8px;width:44px;height:44px;margin-left:-23px}
.g-bingo .roof b{position:absolute;bottom:10px;font-size:16px;color:#fff;width:32%;text-align:center}
.g-bingo .roof b:first-of-type{left:11%}.g-bingo .roof b:last-of-type{right:11%}
.g-bingo .house{background:var(--c);border:3px solid #fff;border-radius:0 0 12px 12px;padding:8px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
.g-bingo .d{position:relative;padding:0;min-height:clamp(110px,16vh,136px);border-radius:8px;perspective:460px;background:#ffd60a;color:#1c0a12}
.g-bingo .d .in{position:absolute;inset:0;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 0 0 3px #1c0a12;background:#ffd60a}
.g-bingo .d .in svg{width:62%;height:auto;transform:scale(.3);transition:transform .35s .2s cubic-bezier(.3,1.7,.5,1)}
.g-bingo .d .leaf{position:absolute;inset:0;border-radius:8px;background:#fff6e2;transform-origin:left;transition:transform .55s cubic-bezier(.3,1.3,.5,1);display:flex;align-items:center;justify-content:center;text-align:center;padding:5px 6px;font-size:15px;line-height:1.16;font-weight:600;hyphens:manual;overflow-wrap:break-word;letter-spacing:-.01em;backface-visibility:visible;border:2px solid #1c0a12}
.g-bingo .d .leaf>span{min-width:0;max-width:100%;transition:opacity .2s}
.g-bingo .d .leaf:after{content:"";position:absolute;right:5px;bottom:6px;width:8px;height:8px;border-radius:50%;background:#e09a00}
.g-bingo .d.o .leaf{transform:rotateY(-79deg)}.g-bingo .d.o .leaf>span{opacity:0}
.g-bingo .d.o .in svg{transform:none}
.g-bingo .d.l .in{background:#c6f135}
.g-bingo .swap .d:not(.o){animation:gbw .5s infinite alternate ease-in-out}.g-bingo .swap .d:nth-child(even){animation-delay:-.25s}.g-bingo .swap .d.o{opacity:.45}
@keyframes gbw{from{transform:rotate(-1.4deg)}to{transform:rotate(1.4deg)}}
.g-bingo .d.hit .leaf{background:#ffe88a}
.g-bingo .msg{min-height:44px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:16px;gap:4px;flex-wrap:wrap}
.g-bingo .msg button{text-decoration:underline;min-height:44px;padding:0 8px}
.g-bingo .bar{display:flex;gap:8px}.g-bingo .bar button{flex:1 1 0;padding:8px 4px;font-size:16px;min-height:52px}
.g-bingo .minis{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:10px}
.g-bingo .mini{background:var(--c);color:#fff;border:3px solid #fff;padding:8px;display:flex;flex-direction:column;gap:6px;text-align:center;font-size:16px;line-height:1.2}
.g-bingo .mini span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g-bingo .mini small{font-size:15px;font-weight:500}
.g-bingo .mini i{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
.g-bingo .mini u{aspect-ratio:1;border-radius:4px;background:rgba(255,255,255,.28)}.g-bingo .mini u.o{background:#ffd60a}.g-bingo .mini u.l{background:#c6f135}
.g-bingo details .ev{display:flex;width:100%;gap:10px;align-items:center;justify-content:space-between;text-align:left;font-weight:500;border-top:1px solid #cfcfd8;border-radius:0;padding:8px 0}
.g-bingo .ev em{display:flex;gap:4px;flex:none;font-style:normal;flex-wrap:wrap;justify-content:flex-end;max-width:45%}.g-bingo .ev em s{text-decoration:none;background:var(--c);color:#fff;border-radius:6px;padding:0 7px;font-size:15px;font-weight:700}
.g-bingo .ov{position:fixed;inset:0;z-index:50;background:#111d4a;color:#fff;display:flex;flex-direction:column;padding:calc(24px + env(safe-area-inset-top,0px)) 16px calc(24px + env(safe-area-inset-bottom));overflow:auto}
.g-bingo .ov>*{width:100%;max-width:588px;margin-left:auto;margin-right:auto}
.g-bingo .ov .btn{flex:none}
.g-bingo .ov.b{background:#ffd60a;color:#1c0a12}.g-bingo .ov.b .btn{background:#111d4a;color:#fff}
.g-bingo .ov.b h1{font-size:clamp(70px,24vw,120px)}.g-bingo .ov.b .fc{width:110px;align-self:center}
.g-bingo .sheet{background:rgba(8,12,34,.72);justify-content:flex-end}
.g-bingo .sheet .panel{display:grid;gap:14px;text-align:center}.g-bingo .sheet .panel>svg{width:80px;margin:auto}
.g-bingo .sheet .btn2{background:#e3e6f2}
.g-bingo .cd{font:400 clamp(58px,20vw,110px)/1 Anton,Impact,sans-serif;font-variant-numeric:tabular-nums}
.g-bingo .cd.z{font-size:min(68vw,320px);color:#ffd60a}
.g-bingo .fw canvas{position:absolute;inset:0;width:100%;height:100%;max-width:none}.g-bingo .fw>div,.g-bingo .fw>button{position:relative}
.g-bingo .fw .yr{font:400 min(38vw,190px)/1 Anton,Impact,sans-serif;color:#ffd60a}
.g-bingo .rk{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:12px;background:var(--c);color:#fff;font-weight:700;font-size:18px}
.g-bingo .rk span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.g-bingo .rk small{font-size:15px;font-weight:500}
.g-bingo .spark{position:absolute;left:50%;top:50%;width:9px;height:9px;border-radius:2px;pointer-events:none;z-index:3}
.g-bingo .packs .chip{flex:1 1 calc(50% - 8px);min-height:54px;font-size:18px;background:#fff}.g-bingo .packs [aria-pressed=true]{background:#ffd60a;color:#1c0a12}
.g-bingo .packs .chip:first-child{flex-basis:100%}
`;document.head.append(st)}

function start(ctx){
const root=ctx.root;let S=null,busy=false,swap=false,cd=null,seenYear=new Date().getFullYear(),lock=null,pick;
const valid=s=>s&&PACKS[s.pack]&&Array.isArray(s.p)&&Array.isArray(s.c)&&s.c.length===s.p.length&&s.c.every(c=>c.length===9&&c.every(x=>PACKS[s.pack].l[x.e]));
const save=()=>{S.t=Date.now();ctx.save(S);store.set(KEY,S)};
const text=x=>PACKS[S.pack].l[x.e];
const lines=c=>LINES.filter(l=>l.every(i=>c[i].o)),opens=c=>c.filter(x=>x.o).length;
const pts=c=>opens(c)+5*lines(c).length+(opens(c)===9?10:0);
const near=c=>LINES.some(l=>l.filter(i=>c[i].o).length===2);
const P=n=>n===1?'1 Punkt':n+' Punkte';
const later=(ms,f)=>setTimeout(()=>{if(!ctx.dead)f()},ms);

// Karten: selten benutzte Ereignisse zuerst, dann möglichst wenig Überschneidung mit jeder anderen Karte
function dealOne(list,cards,old,taken=[]){const cnt=list.map(()=>0);cards.forEach(c=>c.forEach(x=>cnt[x.e]++));
 const mine=taken.slice(),ov=cards.map(c=>c.filter(x=>mine.includes(x.e)).length),want=taken.length?1:9,out=[];
 while(out.length<want){let best=-1,bs=1e9;for(let e=0;e<list.length;e++){if(mine.includes(e))continue;let m=0;cards.forEach((c,i)=>{if(c.some(x=>x.e===e))m=Math.max(m,ov[i]+1)});
   const s=cnt[e]*10+m*m*4+(old.has(e)?6:0)+Math.random()*3;if(s<bs){bs=s;best=e}}
  mine.push(best);out.push(best);cards.forEach((c,i)=>{if(c.some(x=>x.e===best))ov[i]++})}
 return out}
function card(list,cards,old){const ic=shuffle(ICONS.map((_,i)=>i));return shuffle(dealOne(list,cards,old)).map((e,i)=>({e,o:0,i:ic[i]}))}
function deal(pack,people){ctx.neu();const list=PACKS[pack].l,lk='bingo.alt.'+pack,old=new Set(store.get(lk,[])),c=[];people.forEach(()=>c.push(card(list,c,old)));
 store.set(lk,[...new Set(c.flat().map(x=>x.e))]);
 S={id:Date.now(),pack,p:people,c,sw:people.map(()=>0),cur:0,scr:'card',b:null,t:0};swap=false;save();
 show();sound.pop();if(!calm())root.querySelectorAll('.d').forEach((d,i)=>d.animate([{transform:'scale(0)'},{transform:'scale(1.08)',offset:.7},{transform:'none'}],{duration:320,delay:i*45,fill:'backwards'}))}

function show(){cd=null;root.classList.toggle('playing',S.scr==='card');if(S.scr==='all')all();else if(S.scr==='end')end();else {S.scr='card';view()}if(S.b)bingo();scrollTo(0,0)}
function setup(){pick=pick||(()=>{const d=new Date(),m=d.getMonth(),t=d.getDate();return m===11&&t>27||m===0&&t===1?'silvester':'spieleabend'})();root.classList.remove('playing');
 root.innerHTML=`<h2>Was feiert ihr?</h2><div class="chips packs">${PK.map(k=>`<button class="chip" data-pack="${k}" aria-pressed="${k===pick}">${PACKS[k].n}</button>`).join('')}</div><div class="fill"></div><button class="btn" data-a="deal">Karten austeilen</button>`}
const minis=(st,tag)=>`<div class="minis">${st.p.map((p,i)=>{const c=st.c[i],l=new Set(lines(c).flat()),n=pts(c);return `<${tag} class="mini" ${tag==='button'?`data-p="${i}"`:''} style="--c:${p.color};border-radius:12px"><span>${esc(p.name)}</span><i aria-hidden="true">${c.map((x,k)=>`<u class="${l.has(k)?'o l':x.o?'o':''}"></u>`).join('')}</i><small>${P(n)}</small></${tag}>`}).join('')}</div>`;
function resume(old){root.classList.remove('playing');const neu=ctx.players.filter(p=>!old.p.some(q=>q.name===p.name));
 root.innerHTML=`<h2>Euer Bingo läuft noch</h2><p>${PACKS[old.pack].n}, ${old.c.reduce((a,c)=>a+opens(c),0)} Türchen sind offen.</p>${neu.length?`<p><b>Neu dabei:</b> ${neu.map(p=>esc(p.name)).join(', ')}. Eine Karte liegt bereit.</p>`:''}${minis(old,'div')}<div class="fill"></div>
<button class="btn" data-a="resume" style="position:sticky;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2">Weiter mit eurem Bingo</button><button class="btn2" data-a="new">Neues Bingo starten</button>`;
 root._go=()=>{S=old;const list=PACKS[S.pack].l;neu.forEach(p=>{S.c.push(card(list,S.c,new Set()));S.p.push({name:p.name,color:p.color});S.sw.push(0)});S.scr='card';save();show()}}

const roofSVG='<svg class="r" viewBox="0 0 340 66" preserveAspectRatio="none" aria-hidden="true"><path d="M262 8h26v34h-26z" fill="#fff"/><path d="M2 62L62 8h216l60 54z" fill="var(--c)" stroke="#fff" stroke-width="3"/><path d="M58 11q6-8 16-7h192q12-1 16 7-9 9-20 3-12 11-24 1-14 9-26 0-14 10-28 0-14 9-28 0-12 10-26 0-14 9-26 0-14 8-24-1-12 6-22-3z" fill="#fff"/></svg>';
const mood=c=>lines(c).length?'star':near(c)?'wow':opens(c)?'froh':'schlaf';
function roof(){const c=S.c[S.cur],l=lines(c).length;return `${roofSVG}<b>${P(pts(c))}</b>${face(mood(c))}<b>${l===1?'1 Bingo':l?l+' Bingos':opens(c)+' von 9'}</b>`}
const namesHTML=()=>S.p.map((p,i)=>`<button data-p="${i}" aria-pressed="${i===S.cur}" style="--c:${p.color}"><span>${esc(p.name)}</span><i>${pts(S.c[i])}</i></button>`).join('');
const base=()=>{const c=S.c[S.cur];return opens(c)===9?'Haus voll! Alle neun Türchen sind offen.':near(c)?'Achtung, ein Türchen fehlt zum nächsten Bingo.':opens(c)?'Vertippt? Offenes Türchen antippen.':'Passiert etwas davon? Dann tipp es auf.'};
function msg(h){const m=root.querySelector('.msg');if(m)m.innerHTML=h}
function dHTML(x,i,l){const t=pl(text(x));return `<button class="d ${x.o?'o':''} ${l.has(i)?'l':''}" data-d="${i}" aria-label="${esc(t)}${x.o?', offen':''}"><span class="in">${ICONS[x.i]}</span><span class="leaf"><span>${hy(text(x))}</span></span></button>`}
function view(){const c=S.c[S.cur],l=new Set(lines(c).flat()),can=!S.sw[S.cur]&&opens(c)<9;
 root.innerHTML=`<div class="names" role="group" aria-label="Karte wählen">${namesHTML()}</div>
<div style="--c:${S.p[S.cur].color}"><div class="roof">${roof()}</div><div class="house">${c.map((x,i)=>dHTML(x,i,l)).join('')}</div></div>
<p class="msg" role="status">${base()}</p>
<div class="bar"><button class="btn2" data-a="all">Alle Karten</button>${can?'<button class="btn2" data-a="swap">Tauschen</button>':''}${S.pack==='silvester'?'<button class="btn2" data-a="cd" style="background:#ffd60a">Countdown</button>':''}</div>`;center()}
function center(){const b=root.querySelector('.names'),a=b?.querySelector('[aria-pressed=true]');if(a)b.scrollLeft=a.offsetLeft-b.offsetLeft-(b.clientWidth-a.offsetWidth)/2}
function refresh(){const c=S.c[S.cur],l=new Set(lines(c).flat());root.querySelector('.roof').innerHTML=roof();const n=root.querySelector('.names'),x=n.scrollLeft;n.innerHTML=namesHTML();n.scrollLeft=x;
 root.querySelectorAll('.d').forEach((d,i)=>{d.classList.toggle('o',!!c[i].o);d.classList.toggle('l',l.has(i));d.setAttribute('aria-label',pl(text(c[i]))+(c[i].o?', offen':''))});
 if(opens(c)===9)root.querySelector('[data-a=swap]')?.remove();fx.pop(root.querySelector('.fc'))}
function go(i){if(busy)return;const dir=i<S.cur?-1:1,same=i===S.cur&&S.scr==='card';S.cur=i;S.scr='card';swap=false;save();if(same)return view();show();
 if(!calm())root.querySelector('.house').parentNode.animate([{transform:`translateX(${dir*60}px)`,opacity:0},{transform:'none',opacity:1}],{duration:220,easing:'ease-out'})}
function sparks(d){if(calm())return;const C=['#fff','#ff4f79','#c6f135','#5ec7ff'];for(let i=0;i<12;i++){const s=document.createElement('span');s.className='spark';s.style.background=C[i%4];d.append(s);const a=i/12*6.28,r=50+Math.random()*30;
 s.animate([{transform:'translate(-50%,-50%)'},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) rotate(200deg)`,opacity:0}],{duration:620,easing:'ease-out'}).onfinish=()=>s.remove()}}
const creak=()=>{[150,190,240,320].forEach((f,i)=>setTimeout(()=>beep(f,60,'triangle',.12),i*55));setTimeout(sound.pop,260)};

function tapDoor(i){if(busy)return;const me=S.cur,c=S.c[me],x=c[i],d=root.querySelectorAll('.d')[i];
 if(swap){if(x.o)return msg('Das ist schon offen. Nimm ein geschlossenes.');
  const e=dealOne(PACKS[S.pack].l,S.c.filter((_,k)=>k!==me),new Set(),c.map(y=>y.e))[0];x.e=e;S.sw[me]=1;swap=false;save();view();msg('Getauscht. Das war dein einziges Mal.');sound.pop();
  const n=root.querySelectorAll('.d')[i];n.classList.add('hit');if(!calm())n.animate([{transform:'rotateY(180deg)'},{transform:'none'}],{duration:450,easing:'ease-out'});return}
 if(x.o)return sheet(i);
 const before=lines(c).map(String);x.o=1;const now=lines(c),neu=now.filter(l=>!before.includes(String(l))),full=opens(c)===9;
 const name=S.p[me].name;if(neu.length||full)S.b={p:me,full,n:neu.length,t:full?TODO(FULL,'voll',name):TODO(TASKS,'auf',name)};
 save();creak();buzz(40);refresh();sparks(d);
 const also=S.p.map((p,k)=>k).filter(k=>k!==me&&S.c[k].some(y=>y.e===x.e&&!y.o));
 msg(also.length?`Steht auch bei ${also.slice(0,3).map(k=>`<button data-j="${k}" data-e="${x.e}">${esc(S.p[k].name)}</button>`).join('')}`:base());
 if(S.b){busy=true;const seq=[...new Set(neu.flat())],ds=root.querySelectorAll('.d');
  later(600,()=>{seq.forEach((k,j)=>setTimeout(()=>{if(ctx.dead)return;beep(440+j*110,140,'triangle',.16);if(!calm())ds[k].animate([{transform:'none'},{transform:'scale(1.16) rotate(4deg)'},{transform:'none'}],320)},j*170));
   later(seq.length*170+150,()=>{busy=false;bingo(true)})})}}
function overlay(cls,html){root.querySelectorAll('.ov').forEach(o=>o.remove());const o=document.createElement('div');o.className='ov '+cls;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.innerHTML=html;root.append(o);return o}
function closeOv(){root.querySelectorAll('.ov').forEach(o=>o.remove());cd=null;try{lock?.release()?.catch?.(()=>{})}catch{}lock=null;if(S?.b)bingo()}
function bingo(fresh){if(root.querySelector('.fw'))return;if(!S.b)return;const b=S.b,n=S.p[b.p]?.name;if(!n){S.b=null;return}
 const o=overlay('b',`<div class="fill center">${face('star')}<h1>${b.full?'Haus voll!':b.n>1?'Doppelt!':'Bingo!'}</h1><p class="big" style="font-size:28px">${esc(n)} ${b.full?'hat alle neun Türchen offen':b.n>1?`holt ${b.n} Reihen auf einmal`:'hat drei in einer Reihe'}</p><div class="panel"><b>Für alle anderen:</b><p style="font-size:21px;line-height:1.3;margin-top:6px">${hy(b.t)}</p></div></div><button class="btn" data-a="bok" style="margin-top:16px">Erledigt, weiter feiern</button>`);
 if(fresh){fx.stamp(o.querySelector('h1'));fx.confetti(b.full?160:100);sound.win();buzz([80,60,80,60,200])}}
function sheet(i){const x=S.c[S.cur][i];overlay('sheet',`<div class="panel">${ICONS[x.i]}<p style="font-size:21px;font-weight:700;line-height:1.25">${hy(text(x))}</p><button class="btn" data-a="x">Bleibt offen</button><button class="btn2" data-close="${i}">Türchen wieder schließen</button></div>`)}

function all(){const m=new Map();S.c.forEach((c,k)=>c.forEach(x=>{if(!x.o)m.set(x.e,[...(m.get(x.e)||[]),k])}));
 const ev=[...m].sort((a,b)=>pl(PACKS[S.pack].l[a[0]]).replace('„','').localeCompare(pl(PACKS[S.pack].l[b[0]]).replace('„',''),'de'));
 root.innerHTML=`<h2>Alle Karten</h2>${ctx.danach?'<p>Ist etwas passiert? Karte antippen und das Türchen öffnen.</p>':''}${minis(S,'button')}
<details class="panel"><summary>Was kann noch passieren?</summary>${ev.map(([e,ks])=>`<button class="ev" data-j="${ks[0]}" data-e="${e}"><span>${hy(PACKS[S.pack].l[e])}</span><em>${ks.map(k=>`<s style="--c:${S.p[k].color}">${esc(S.p[k].name)}</s>`).join('')}</em></button>`).join('')||'<p>Nichts mehr. Alles ist passiert!</p>'}</details>
<div class="fill"></div><button class="btn" ${ctx.danach?'data-a="danach"':`data-p="${S.cur}"`} style="position:sticky;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2">${ctx.danach?`Weiter mit ${esc(ctx.danach.titel)}`:'Zurück zur Karte'}</button><div class="row"><button class="btn2" data-a="pause">Anderes Spiel</button><button class="btn2" data-a="end">Abend auswerten</button></div><p class="hint center">Euer Bingo bleibt gespeichert, auch wenn ihr etwas anderes spielt.</p>`}
function jump(k,e){if(busy)return;go(k);const i=S.c[k].findIndex(x=>x.e===e),d=root.querySelectorAll('.d')[i];if(!d)return;d.classList.add('hit');fx.shake(d);msg('Hier ist es. Tippen zum Öffnen.')}
function end(){const r=S.p.map((p,i)=>({...p,n:pts(S.c[i]),b:lines(S.c[i]).length,o:opens(S.c[i])}));ctx.ergebnis(r.some(x=>x.n)?r.map(x=>x.n*100+x.b):null,S.p.map(p=>p.name),S.id&&'b'+S.id);r.sort((a,b)=>b.n-a.n||b.b-a.b);const w=r.filter(x=>x.n===r[0].n),leer=!r[0].n;
 root.innerHTML=`<div class="center" style="display:grid;gap:8px;justify-items:center"><div style="width:84px">${face(leer?'schlaf':'star')}</div><h1 style="font-size:clamp(34px,11vw,56px)">${leer?'Ganz ruhiger Abend':w.length===r.length?'Alle gleich vorn':Rabatz.und(w.map(x=>esc(x.name)))+(w.length>1?' gewinnen':' gewinnt')}</h1><p>${leer?'Kein einziges Türchen ist auf.':'Den Abend am besten geahnt.'}</p></div>
<div style="display:grid;gap:8px">${r.map(x=>`<div class="rk" style="--c:${x.color}"><b class="big">${r.filter(y=>y.n>x.n).length+1}</b><span>${esc(x.name)}<br><small>${x.o} Türchen, ${x.b===1?'1 Bingo':x.b+' Bingos'}</small></span><b class="big" style="font-size:26px" data-n="${x.n}">${x.n}</b></div>`).join('')}</div>
<div class="fill"></div><button class="btn" data-a="again" style="position:sticky;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2">Nochmal</button><div class="row"><button class="btn2" data-a="exit">Anderes Spiel</button><button class="btn2" data-a="back">Doch weiterspielen</button></div>`;
 root.querySelectorAll('[data-n]').forEach(e=>fx.count(e,+e.dataset.n))}

// Countdown und Mitternacht
const newYear=()=>new Date(new Date().getFullYear()+1,0,1).getTime();
function countdown(probe){cd={to:probe?Date.now()+10900:newYear(),probe,last:null};
 overlay('',`<div class="fill center"><p class="big cdt" style="font-size:28px">${probe?'Vorfeiern':'Bis Mitternacht'}</p><p class="cd" role="timer"></p><p class="cds"></p></div>${probe?'':'<button class="btn" data-a="probe">Vorfeiern: Countdown ab 10</button>'}<button class="btn2" data-a="x" style="margin-top:12px">Zurück</button>`);
 navigator.wakeLock?.request?.('screen').then(l=>{if(cd&&!ctx.dead)lock=l;else l.release()}).catch(()=>{});tick()}
function tick(){if(ctx.dead)return;const y=new Date().getFullYear();
 if(y>seenYear){seenYear=y;if(new Date().getHours()<1&&new Date().getMonth()===0){fireworks(y);return}}
 if(!cd)return;const ms=cd.to-Date.now(),s=Math.floor(ms/1000);if(ms<=(cd.probe?900:0)){if(cd.probe)fireworks(0);return}
 const n=cd.probe?s:Math.ceil(ms/1000);if(n===cd.last)return;cd.last=n;const e=root.querySelector('.cd'),q=root.querySelector('.cds');if(!e)return;
 const z=n<=10;e.classList.toggle('z',z);if(z){e.textContent=n;q.textContent='Alle laut mitzählen!';root.querySelector('[data-a=probe]')?.remove();beep(n<4?880:520,160,'square',.14);buzz(60);fx.stamp(e)}
 else{const D=Math.floor(n/86400),h=Math.floor(n/3600)%24,m=Math.floor(n/60)%60,p=x=>String(x).padStart(2,'0');e.textContent=`${p(h)}:${p(m)}:${p(n%60)}`;q.textContent=D?`und ${D===1?'ein Tag':D+' Tage'}`:n<=60?'Gleich! Alle aufstehen!':n<=600?'Holt schon mal alle zusammen.':'Handy liegen lassen, das Feuerwerk startet von selbst.'}}
function fireworks(year){cd=null;const o=overlay('fw',`<canvas aria-hidden="true"></canvas><div class="fill center"><h1>Frohes neues Jahr!</h1>${year?`<p class="yr">${year}</p>`:''}<p style="font-size:20px">${year?'Drückt euch, wünscht euch was, und dann weiter mit dem Bingo.':'Vorgefeiert zählt auch.'}</p></div><button class="btn" data-a="x">Weiter feiern</button>`);
 if(year)sound.win();buzz([200,80,200,80,400]);const cv=o.querySelector('canvas');if(calm()){sound.boom();return}
 const W=cv.width=innerWidth,H=cv.height=innerHeight,g=cv.getContext('2d'),C=['#ffd60a','#ff4f79','#5ec7ff','#c6f135','#ffffff','#ff8a1f'];let R=[],Q=[],next=0,t0=performance.now(),lt=t0;
 (function f(t){if(!cv.isConnected||ctx.dead)return;const k=Math.min(3,Math.max(.2,(t-lt)/16.7));lt=t;g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.16)';g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';
  if(t>next&&R.length<5){const y=H*(.12+Math.random()*.4);R.push({x:W*(.12+Math.random()*.76),y:H,to:y,vy:-(H-y)/48,c:C[Math.floor(Math.random()*6)]});if(t-t0<20000)beep(500+Math.random()*500,260,'sine',.05);next=t+(t-t0<12000?420:950)}
  R=R.filter(r=>{r.y+=r.vy*k;g.fillStyle='#ffe9b0';g.fillRect(r.x-1.5,r.y,3,9);if(r.y>r.to)return true;if(t-t0<20000&&Math.random()<.6)sound.boom();const n=54,ring=Math.random()<.35;for(let i=0;i<n;i++){const a=i/n*6.283,v=ring?4:1+Math.random()*4.4;Q.push({x:r.x,y:r.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:Math.random()<.15?'#fff':r.c})}return false});
  Q=Q.filter(p=>{p.x+=p.vx*k;p.y+=p.vy*k;p.vy+=.045*k;p.vx*=.985;p.l-=.013*k;if(p.l<=0)return false;g.globalAlpha=p.l;g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,2.3,0,7);g.fill();return true});g.globalAlpha=1;requestAnimationFrame(f)})(t0)}

const onClick=e=>{const b=e.target.closest('button');if(!b){if(e.target.classList?.contains('sheet'))closeOv();return}const t=b.dataset;
 if(t.pack){pick=t.pack;root.querySelectorAll('[data-pack]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
 if(t.d)return tapDoor(+t.d);if(t.p)return go(+t.p);if(t.j)return jump(+t.j,+t.e);
 if(t.close){S.c[S.cur][+t.close].o=0;save();closeOv();refresh();beep(200,120,'triangle',.18);return msg('Wieder zu.')}
 switch(t.a){
 case'deal':return deal(pick,ctx.players.map(p=>({name:p.name,color:p.color})));
 case'resume':return root._go();case'new':return setup();
 case'all':if(!busy){S.scr='all';swap=false;save();show()}return;
 case'swap':if(busy)return;swap=!swap;root.querySelector('.house').classList.toggle('swap',swap);b.textContent=swap?'Abbrechen':'Tauschen';return msg(swap?'Welches Türchen soll weg? Geht nur einmal.':base());
 case'cd':if(!busy)countdown();return;case'probe':return countdown(true);case'x':return closeOv();
 case'bok':S.b=null;save();closeOv();if(S.scr==='card')msg(base());return;
 case'pause':return ctx.exit();case'danach':return ctx.danach.los();
 case'end':S.scr='end';save();root.innerHTML='<div class="fill center"><h2>Und den Abend gewinnt …</h2></div>';sound.drum(1200);later(1300,()=>show());return;
 case'back':S.scr='card';save();return show();
 case'again':return deal(S.pack,S.p);case'exit':return ctx.exit()}};
root.addEventListener('click',onClick);
const iv=setInterval(tick,200);ctx.onEnd(()=>{clearInterval(iv);cd=null;try{lock?.release()?.catch?.(()=>{})}catch{}});
if(valid(ctx.saved)){S=ctx.saved;if(ctx.danach)S.scr='all';return show()}
const old=store.get(KEY,null);if(valid(old)&&old.scr!=='end'&&Date.now()-old.t<KEEP)resume(old);else setup()}

Rabatz.register({id:'bingo',daten:()=>[['Ereignisse',PK.map(k=>[null,PACKS[k].l])],['Belohnungen',[['bingo.voll',FULL],['bingo.auf',TASKS]]]],title:'Party-Bingo',tag:'Läuft nebenbei: Was passiert heute noch alles?',min:2,max:16,words:'silvester abend nebenbei türchen party trinken',
color:'#111d4a',ink:'#ffffff',accent:'#ffd60a',on:'#1c0a12',
rules:['Jede Person hat ein Haus mit neun Türchen. Darauf steht, was heute passieren könnte.','Passiert es wirklich, tippst du dein Türchen auf. Steht es in „Anführungszeichen“, muss es jemand sagen. Absichtlich nachhelfen gilt nicht.','Jedes Türchen bringt 1 Punkt. Drei in einer Reihe sind Bingo: 5 Punkte extra und eine Aufgabe für die anderen.','Alle neun offen heißt Haus voll: 10 Punkte extra.','Spielt zwischendurch ruhig etwas anderes. Nach jedem Spiel fragt Zack, ob etwas passiert ist, ein Tipp führt zu euren Karten.'],
art:`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M140 22h22v44h-22z" fill="#fff"/><path d="M16 78L62 26h76l46 52z" fill="#d3142e" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M56 32q4-12 16-10h56q12-2 16 10-8 8-18 1-10 9-20 0-10 8-20 0-12 8-30-1z" fill="#fff"/><path d="M26 78h148v112H26z" fill="#d3142e" stroke="#fff" stroke-width="5"/>
<g fill="#fff6e2" stroke="#1c0a12" stroke-width="3"><path d="M36 88h36v27H36zM82 88h36v27H82zM128 88h36v27h-36zM36 121h36v27H36zM128 121h36v27h-36zM36 154h36v27H36zM82 154h36v27H82z"/></g>
<g fill="#ffd60a" stroke="#1c0a12" stroke-width="3" stroke-linejoin="round"><path d="M82 121h36v27H82zM128 154h36v27h-36z"/><g class="m" style="--t:scaleX(.45);--o:128px 170px;--d:3.6s"><path d="M128 154l-14 7v29l14-9z" fill="#fff6e2"/></g><g class="m" style="--t:scale(1.25) rotate(20deg);--o:146px 167px;--d:3.6s"><path d="M146 158l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="#fff"/></g></g>
<g stroke="#1c0a12" stroke-width="4" stroke-linecap="round" fill="none"><path d="M93 130v1M107 130v1M92 138q8 8 16 0"/></g><g fill="#e09a00"><circle cx="66" cy="102" r="3"/><circle cx="112" cy="102" r="3"/><circle cx="158" cy="102" r="3"/><circle cx="66" cy="135" r="3"/><circle cx="158" cy="135" r="3"/><circle cx="66" cy="168" r="3"/><circle cx="112" cy="168" r="3"/></g>
<g fill="#ffd60a"><g class="m" style="--t:rotate(30deg) scale(1.12);--o:22px 26px;--d:4s"><path d="M22 14l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"/></g><g class="m" style="--a:m-licht;--l:.2;--d:2.4s"><circle cx="184" cy="20" r="5"/><circle cx="190" cy="60" r="3"/><circle cx="8" cy="60" r="3"/></g></g></svg>`,
start});
})();
