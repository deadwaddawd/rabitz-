(()=>{
const {esc,shuffle,draw,sound,fx,buzz,beep,mic,micStop,MIC,store}=Rabatz;
// Format: Wort|vages Hinweiswort für Imposter
const P={
essen:['Essen',`Pizza|teilen
Döner|spät abends
Spaghetti|Kleckern
Pommes|Salz
Sushi|roh
Brezel|Knoten
Currywurst|Imbiss
Pfannkuchen|wenden
Lasagne|Schichten
Käsefondue|gemeinsam
Rührei|morgens
Popcorn|laut
Wassermelone|Sommer
Ananas|stachelig
Avocado|teuer
Knoblauch|Abstand
Zwiebel|Tränen
Gurke|grün
Banane|krumm
Erdbeere|Feld
Kokosnuss|harte Schale
Honig|klebrig
Senf|Tube
Nutella|Streit
Müsli|Schüssel
Eiswürfel|kalt
Kaugummi|lange
Lakritz|Geschmackssache
Gummibärchen|bunt
Zuckerwatte|Jahrmarkt
Lebkuchen|Winter
Schwarzwälder Kirschtorte|Sonntag
Kartoffelsalat|Familienrezept
Rosenkohl|Kinderschreck
Chili|scharf
Kaffee|wach
Knödel|rund
Maultaschen|versteckt
Toast|knusprig
Raclette|Geduld`],
orte:['Orte',`Flughafen|Warten
Schwimmbad|nass
Supermarkt|Liste
Bibliothek|leise
Krankenhaus|weiß
Friseursalon|Spiegel
Kino|dunkel
Zoo|Gehege
Museum|nicht anfassen
Campingplatz|Nachbarn
Bahnhof|Durchsage
Tankstelle|teuer
Schule|Gong
Gefängnis|Schlüssel
Leuchtturm|hoch
Wüste|trocken
Nordpol|weit weg
Raumstation|eng
Friedhof|ruhig
Bauernhof|früh aufstehen
Freizeitpark|Schlange
Strand|Handtuch
Skipiste|bergab
Sauna|schwitzen
Aufzug|peinliche Stille
Keller|Treppe
Dachboden|Staub
Baumarkt|Projekt
Flohmarkt|handeln
Kirche|Bänke
Schloss|alt
Eiffelturm|Foto
Vulkan|gefährlich
Insel|abgeschieden
Autobahn|schnell
Parkhaus|Etage
Waschsalon|Münzen
Fitnessstudio|Vorsatz
Zahnarztpraxis|Termin
Möbelhaus|verlaufen`],
berufe:['Berufe',`Feuerwehrmann|Leiter
Pilotin|Uniform
Bäcker|früh
Lehrerin|rot
Zahnärztin|Angst
Polizist|Streife
Kellner|Tablett
Friseurin|Smalltalk
Detektiv|beobachten
Astronautin|schwerelos
Gärtner|Erde
Clown|geschminkt
Richterin|Entscheidung
Taxifahrer|Rückbank
Tätowiererin|für immer
Schornsteinfeger|Silvester
Metzger|Messer
Imkerin|Geduld
Müllwerker|Tonne
Busfahrer|Haltestelle
Bestatterin|schwarz
Dolmetscher|zuhören
Optikerin|scharf
Klempner|Rohre
Schiedsrichter|unbeliebt
Bademeisterin|Pfeife
Souffleuse|unsichtbar
Zauberer|Ablenkung
Koch|Hitze
Influencerin|Werbung
Hausmeister|Schlüsselbund
Archäologin|graben
Kapitän|Verantwortung
Paketbote|klingeln
Postbotin|täglich
Synchronsprecher|Kabine
Dachdeckerin|schwindelfrei
Model|posieren
Programmierer|Bildschirm
Tierärztin|Transportbox`],
tiere:['Tiere',`Elefant|Gedächtnis
Pinguin|watscheln
Giraffe|Überblick
Löwe|Chef
Igel|Garten
Faultier|langsam
Känguru|hüpfen
Schildkröte|Panzer
Krokodil|Zähne
Papagei|nachmachen
Eule|nachts
Fledermaus|kopfüber
Maulwurf|Hügel
Biene|fleißig
Mücke|nervig
Spinne|Ecke
Hai|Panik
Delfin|freundlich
Wal|riesig
Tintenfisch|viele Arme
Qualle|durchsichtig
Chamäleon|Zunge
Zebra|Muster
Hamster|Kinderzimmer
Kuh|Wiese
Schwein|Schlamm
Ziege|klettern
Hahn|Wecker
Taube|Stadt
Möwe|dreist
Storch|Dach
Schwan|elegant
Frosch|Teich
Schnecke|Schleim
Eichhörnchen|Vorrat
Biber|bauen
Waschbär|Maske
Fuchs|schlau
Hirsch|Wald
Kamel|Durst
Lama|Wolle
Stinktier|Abstand
Wolf|Rudel
Goldfisch|Glas`],
filme:['Filme und Serien',`Titanic|Untergang
Harry Potter|Brille
Star Wars|Familie
Der König der Löwen|Afrika
Findet Nemo|Suche
Shrek|grün
Die Eiskönigin|Geschwister
Jurassic Park|Zaun
Der Herr der Ringe|lange Wanderung
Spider-Man|Fassade
Batman|Nacht
Fluch der Karibik|Rum
Matrix|Sonnenbrille
Zurück in die Zukunft|Auto
E.T.|Heimweh
Der weiße Hai|Musik
Kevin allein zu Haus|Fallen
Drei Haselnüsse für Aschenbrödel|Winter
Der Schuh des Manitu|Western
Fack ju Göhte|Unterricht
Rocky|Treppe
James Bond|Anzug
Toy Story|Kinderzimmer
Ratatouille|Küche
Oben|Ballons
Barbie|pink
Avatar|blau
Forrest Gump|Bank
Die Simpsons|Sofa
SpongeBob|Meer
Friends|Café
The Big Bang Theory|Nachbarin
Stranger Things|Lichter
Squid Game|Kinderspiele
Haus des Geldes|Maske
Game of Thrones|Stuhl
Breaking Bad|Chemie
Dark|Höhle
Tatort|Sonntag
Sendung mit der Maus|orange
Sherlock|Hut
Wednesday|Zöpfe`],
alltag:['Alltag',`Regenschirm|vergessen
Zahnbürste|zweimal
Wecker|unbeliebt
Fernbedienung|Sofaritze
Handyladekabel|zu kurz
Klopapier|vorrätig
Staubsauger|laut
Kühlschrank|Licht
Waschmaschine|drehen
Socken|einzeln
Schlüssel|suchen
Brille|putzen
Kopfkissen|weich
Spiegel|kritisch
Mülleimer|voll
Bügeleisen|heiß
Rucksack|schleppen
Sonnencreme|Geruch
Taschentuch|Nase
Pflaster|abziehen
Schere|scharf
Klebeband|Anfang finden
Kugelschreiber|geklaut
Kalender|Wand
Briefkasten|Rechnung
Klingel|Besuch
Teppich|Flecken
Badewanne|Schaum
Fön|Lärm
Kerze|gemütlich
Einkaufswagen|Rolle
Pfandflasche|Automat
Selfie|Winkel
Passwort|vergessen
Rolltreppe|rechts
Ampel|Geduld
Stau|Hupen
Steuererklärung|aufschieben
Mittagsschlaf|Sofa
Umzug|Kisten
Geschirrspüler|einräumen
Gießkanne|Balkon`],
sport:['Sport',`Fußball|Diskussionen
Handball|Halle
Basketball|Größe
Tennis|gelb
Tischtennis|Keller
Volleyball|Netz
Golf|Wiese
Boxen|Ecke
Judo|Respekt
Fechten|Maske
Bogenschießen|zielen
Schwimmen|Bahn
Turmspringen|Mut
Surfen|Balance
Segeln|Wind
Rudern|Takt
Tauchen|Luft
Klettern|Seil
Marathon|durchhalten
Stabhochsprung|Anlauf
Speerwerfen|weit
Hürdenlauf|Rhythmus
Skispringen|fliegen
Snowboard|quer
Eiskunstlauf|Kostüm
Eishockey|Prügelei
Curling|gemütlich
Biathlon|Puls
Bobfahren|eng
Reiten|Sattel
Radfahren|Kette
Skateboard|Rampe
Yoga|Matte
Bowling|Leihschuhe
Billard|Kneipe
Darts|Zahlen
Schach|still
Minigolf|Urlaub
Seilspringen|Pausenhof
Trampolin|oben
Bodybuilding|Spiegel
Formel 1|Runden`],
party:['Party',`Karaoke|Mut
Luftballon|platzen
Konfetti|Aufräumen
Discokugel|Decke
DJ|Wünsche
Geburtstagstorte|pusten
Feuerwerk|Mitternacht
Lagerfeuer|Gitarre
Grillen|Garten
Polonaise|Schlange
Kostüm|verkleidet
Türsteher|streng
Garderobe|Nummer
Nachbar|Beschwerde
Nudelsalat|mitbringen
Bowle|Früchte
Flaschendrehen|Kreis
Reise nach Jerusalem|Musik
Topfschlagen|blind
Piñata|zuschlagen
Hochzeit|Rede
Junggesellenabschied|peinlich
Klassenfahrt|kaum Schlaf
Oktoberfest|Zelt
Karneval|laut
Festival|Matsch
Silvester|Vorsätze
Halloween|klingeln
Überraschungsparty|verstecken
Mottoparty|Aufwand
Einladung|zusagen
Gastgeschenk|Höflichkeit
Partyhut|Gummiband
Seifenblasen|schweben
Fotobox|Grimassen
Limbo|tief
Dancefloor|voll
Playlist|Streit
Lichterkette|Stecker
Chipstüte|leer
Kater|Morgen
Heimweg|müde`]};
// Modus "Fast gleiches Wort": Paare, nah beieinander, aber mit Nachfragen zu unterscheiden
const Z={
essen:`Kaffee|Tee,Pizza|Flammkuchen,Döner|Burger,Spaghetti|Lasagne,Pommes|Kroketten,Sushi|Frühlingsrolle,Brezel|Brötchen,Pfannkuchen|Waffel,Popcorn|Chips,Wassermelone|Honigmelone,Erdbeere|Himbeere,Zitrone|Orange,Honig|Marmelade,Ketchup|Mayonnaise,Müsli|Cornflakes,Gummibärchen|Lakritz,Eis|Pudding,Lebkuchen|Spekulatius,Raclette|Fondue,Knoblauch|Zwiebel,Brokkoli|Blumenkohl,Gulasch|Linsensuppe`,
orte:`Schwimmbad|Strand,Flughafen|Bahnhof,Bibliothek|Buchhandlung,Krankenhaus|Apotheke,Kino|Theater,Zoo|Aquarium,Campingplatz|Jugendherberge,Schule|Universität,Schloss|Ritterburg,Leuchtturm|Windmühle,Wüste|Savanne,Nordpol|Südpol,Raumstation|U-Boot,Friedhof|Kirche,Freizeitpark|Jahrmarkt,Sauna|Whirlpool,Aufzug|Rolltreppe,Keller|Dachboden,Baumarkt|Möbelhaus,Flohmarkt|Wochenmarkt,Tankstelle|Waschanlage,Dschungel|Wald,Restaurant|Kantine`,
berufe:`Feuerwehrmann|Polizist,Pilotin|Busfahrerin,Bäcker|Konditor,Lehrerin|Erzieherin,Friseurin|Kosmetikerin,Detektiv|Spion,Astronautin|Taucherin,Gärtner|Förster,Clown|Zauberer,Richterin|Anwältin,Dachdecker|Schornsteinfeger,Koch|Kellner,Paketbote|Pizzabote,Sänger|Rapper,Influencerin|Model,Architektin|Bauarbeiterin,Kapitän|Pirat,Tierärztin|Tierpflegerin,Schauspieler|Stuntman,Schiedsrichter|Trainer,Journalistin|Schriftstellerin,Programmierer|Hacker`,
tiere:`Elefant|Nashorn,Pinguin|Möwe,Löwe|Tiger,Igel|Stachelschwein,Faultier|Koala,Känguru|Hase,Krokodil|Schlange,Papagei|Kanarienvogel,Eule|Fledermaus,Maulwurf|Maus,Biene|Wespe,Mücke|Fliege,Hai|Orca,Tintenfisch|Qualle,Zebra|Pferd,Hamster|Meerschweinchen,Ziege|Schaf,Storch|Flamingo,Schwan|Ente,Frosch|Eidechse,Wolf|Fuchs,Kamel|Lama,Eichhörnchen|Waschbär,Schmetterling|Libelle`,
filme:`Titanic|Fluch der Karibik,Harry Potter|Der Herr der Ringe,Star Wars|Star Trek,Findet Nemo|Arielle,Shrek|Die Schöne und das Biest,Die Eiskönigin|Rapunzel,Jurassic Park|King Kong,Spider-Man|Batman,Superman|Iron Man,Matrix|Terminator,Der weiße Hai|Godzilla,Kevin allein zu Haus|Der Grinch,James Bond|Mission: Impossible,Toy Story|Cars,Ratatouille|Paddington,Barbie|Natürlich blond,Rocky|Karate Kid,Die Simpsons|Family Guy,Friends|How I Met Your Mother,Stranger Things|Dark,Squid Game|Die Tribute von Panem,Game of Thrones|Vikings,Sherlock|Tatort,Wednesday|Twilight`,
alltag:`Regenschirm|Sonnenschirm,Zahnbürste|Haarbürste,Wecker|Armbanduhr,Fernbedienung|Spielecontroller,Klopapier|Küchenrolle,Staubsauger|Besen,Kühlschrank|Gefriertruhe,Waschmaschine|Geschirrspüler,Socken|Handschuhe,Schlüssel|Geldbeutel,Brille|Kontaktlinsen,Kopfkissen|Kuscheltier,Spiegel|Fenster,Bügeleisen|Toaster,Rucksack|Koffer,Sonnencreme|Zahnpasta,Pflaster|Verband,Schere|Messer,Klebeband|Büroklammer,Kugelschreiber|Bleistift,Badewanne|Dusche,Kerze|Taschenlampe,Ampel|Zebrastreifen,Sofa|Bett`,
sport:`Skateboard|Roller,Fußball|Handball,Basketball|Volleyball,Tennis|Badminton,Golf|Minigolf,Boxen|Ringen,Judo|Karate,Bogenschießen|Darts,Schwimmen|Tauchen,Surfen|Wasserski,Segeln|Rudern,Klettern|Wandern,Marathon|Sprint,Hochsprung|Weitsprung,Speerwerfen|Kugelstoßen,Skifahren|Snowboarden,Eiskunstlauf|Ballett,Eishockey|Hockey,Bobfahren|Schlittenfahren,Yoga|Bodybuilding,Bowling|Boule,Schach|Dame,Seilspringen|Trampolinspringen,Formel 1|Kartfahren`,
party:`Karaoke|Luftgitarre,Luftballon|Seifenblasen,Konfetti|Luftschlangen,DJ|Liveband,Geburtstagstorte|Muffins,Feuerwerk|Lagerfeuer,Grillen|Picknick,Polonaise|Limbo,Flaschendrehen|Wahrheit oder Pflicht,Topfschlagen|Blinde Kuh,Hochzeit|Taufe,Klassenfahrt|Zeltlager,Oktoberfest|Weihnachtsmarkt,Karneval|Halloween,Festival|Konzert,Silvester|Geburtstag,Partyhut|Krone,Kater|Muskelkater,Gästeliste|Einladung,Fotobox|Selfie,Discokugel|Lichterkette,Pyjamaparty|Filmabend,Schnitzeljagd|Escape Room`};
const L={};for(const k in P){L[k]=P[k][1].split('\n').map(z=>z.split('|'));Z[k]=Z[k].split(',').map(z=>z.split('|'))}

const css=document.createElement('style');css.textContent=`
.g-imposter .im-card{position:relative;flex:1;min-height:340px;width:100%;border-radius:20px;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;animation:im-wob 2.6s infinite}
.g-imposter .im-card *{pointer-events:none}
.g-imposter .im-card.im-held,.g-imposter .im-card.im-seen{animation:none}
.g-imposter .im-flip{position:absolute;inset:0;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;transform:perspective(900px) rotateY(0deg);transition:transform .16s ease-out}
.g-imposter .im-held .im-flip{transform:perspective(900px) rotateY(180deg);transition:transform .34s cubic-bezier(.3,1.5,.5,1)}
.g-imposter .im-in,.g-imposter .im-cov{position:absolute;inset:0;padding:20px;border-radius:20px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.g-imposter .im-in{background:#fff;color:#1c0a12;transform:rotateY(180deg);display:grid;grid-template-rows:1fr 150px 1fr;text-align:center}
.g-imposter .im-in>*{align-self:center}
.g-imposter .im-in>:first-child{align-self:end}
.g-imposter .im-in .big{font-size:42px;hyphens:auto}
.g-imposter .im-in small{font-size:18px;font-weight:600;align-self:start}
.g-imposter .im-cov{background:var(--accent);color:var(--on);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px}
.g-imposter .im-cov svg{width:170px}
.g-imposter .im-cov .big{font-size:34px}
.g-imposter .im-look{animation:im-look 3.4s infinite}
@keyframes im-look{0%,20%,100%{transform:none}30%,50%{transform:translateX(-7px)}60%,85%{transform:translateX(7px)}}
@keyframes im-wob{0%,70%,100%{transform:none}76%{transform:rotate(-1.6deg)}82%{transform:rotate(1.6deg)}88%{transform:rotate(-1deg)}94%{transform:rotate(.7deg)}}
.g-imposter .im-line{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}
.g-imposter .im-line b{background:var(--c);color:#fff;border-radius:9px;padding:5px 10px;font-size:15px;max-width:8em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;transition:opacity .25s,transform .25s}
.g-imposter .im-line .im-dark{opacity:.16;transform:scale(.9)}
.g-imposter .im-stage{position:relative;display:grid;justify-items:center;align-items:end}
.g-imposter .im-stage>svg{width:min(66vw,250px);height:auto;overflow:visible;display:block}
.g-imposter .im-stage.im-wait>svg{animation:im-beat .7s infinite}
.g-imposter .im-mask{transform-box:fill-box;transform-origin:50% 90%;transition:transform .6s cubic-bezier(.5,-.3,.9,.6),opacity .15s .5s}
.g-imposter .im-fall{transform:translate(50px,170px) rotate(100deg);opacity:0}
.g-imposter .im-stage .im-st{position:absolute;bottom:4px;margin:0;white-space:nowrap}
.g-imposter .im-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px;text-align:center}
.g-imposter .im-pair b{display:block;font:400 25px/1.15 Anton,Impact,sans-serif;hyphens:auto;overflow-wrap:anywhere}
.g-imposter .im-pair span{font-size:15px}
.g-imposter .im-pair>:last-child b{color:#c8170c}
.g-imposter .im-stick{position:sticky;bottom:calc(12px + env(safe-area-inset-bottom,0px));margin-top:auto}
.g-imposter .im-time{font-size:clamp(90px,32vw,140px);font-variant-numeric:tabular-nums}
.g-imposter .im-sus{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.g-imposter .im-sus button{background:var(--c);color:#fff;min-height:58px;font-size:19px;border:4px solid transparent;overflow:hidden;text-overflow:ellipsis}
.g-imposter .im-sus [aria-pressed=true]{border-color:var(--accent);background:#fff;color:#1c0a12}
.g-imposter .im-st{display:inline-block;align-self:center;padding:10px 20px;border-radius:12px;font-size:clamp(40px,13vw,60px);transform:rotate(-6deg);animation:im-stamp .35s cubic-bezier(.2,1.6,.4,1)}
.g-imposter .im-bad{background:var(--accent);color:var(--on)}
.g-imposter .im-ok{background:#fff;color:#1c0a12}
.g-imposter .im-beat{animation:im-beat 1s infinite}
@keyframes im-stamp{from{transform:scale(2.4) rotate(9deg);opacity:0}}
@keyframes im-beat{30%{transform:scale(1.05)}}
@media(prefers-reduced-motion:reduce){.g-imposter .im-card,.g-imposter .im-look,.g-imposter .im-stage.im-wait>svg{animation:none}}
.g-imposter .im-rank{list-style:none;margin:0;padding:0;display:grid;gap:2px}
.g-imposter .im-rank li{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid #ccc;font-weight:700}
.g-imposter .im-rank li:last-child{border:0}
.g-imposter .im-rank i{flex:none;width:14px;height:14px;border-radius:50%;background:var(--c)}
.g-imposter .im-rank span{flex:1;overflow-wrap:anywhere}
.g-imposter .im-rank em{font-style:normal;font-weight:500;font-size:15px}
.g-imposter .chip[aria-pressed=true],.g-imposter .seg [aria-pressed=true]{background:var(--accent);color:var(--on)}
.g-imposter .seg{gap:6px}.g-imposter .seg>span{flex:1 1 90px}
.g-imposter .im-links{display:flex;justify-content:center;flex-wrap:wrap}
.g-imposter .im-f{display:flex;gap:8px}.g-imposter .im-f button{flex:none;background:#fff;color:#1c0a12}
.g-imposter .im-f button.rec{background:var(--accent)}
.g-imposter .im-own{display:flex;flex-direction:column;gap:12px}`;
document.head.append(css);

const art=`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M22 200q2-58 52-62h40q50 4 54 62z" fill="#ff3b30"/><path d="M74 138l20 24 20-24z" fill="#1c0a12"/><circle cx="92" cy="84" r="54" fill="#ffd0a8"/><path d="M36 82q-4-60 56-62 62 0 56 64-14-32-54-34-40 0-58 32z" fill="#1c0a12"/><path d="M50 74l28 10M112 82l20-8" stroke="#1c0a12" stroke-width="7" stroke-linecap="round"/><g class="m auf" style="--d:4.8s"><ellipse cx="68" cy="94" rx="11" ry="8" fill="#fff"/><circle cx="73" cy="94" r="6" fill="#1c0a12"/></g><path d="M58 116q18 14 36 4" fill="none" stroke="#1c0a12" stroke-width="6" stroke-linecap="round"/><g class="m" style="--a:m-kurz;--t:rotate(11deg) translate(3px,-3px);--o:150px 196px;--d:5.5s"><path d="M140 128l8 66" stroke="#fff" stroke-width="9" stroke-linecap="round"/><g transform="rotate(10 138 84)"><circle cx="138" cy="84" r="46" fill="#ffe14d" stroke="#1c0a12" stroke-width="5"/><circle cx="122" cy="74" r="7" fill="#1c0a12"/><circle cx="154" cy="74" r="7" fill="#1c0a12"/><path d="M112 92h52q-4 24-26 24t-26-24z" fill="#1c0a12"/></g><circle cx="148" cy="168" r="17" fill="#ffd0a8"/><path d="M136 164h24M137 173h22" stroke="#1c0a12" stroke-width="3" stroke-linecap="round"/></g></svg>`;
const MASK=look=>`<circle cx="100" cy="76" r="54" fill="#ffe14d" stroke="#1c0a12" stroke-width="5"/><g${look?' class="im-look"':''} fill="#1c0a12"><circle cx="81" cy="66" r="8"/><circle cx="119" cy="66" r="8"/></g><path d="M70 88h60q-5 28-30 28t-30-28z" fill="#1c0a12"/>`;
const COVER=`<svg viewBox="40 16 120 120" aria-hidden="true">${MASK(1)}</svg>`;
const FACE={
bad:'<path d="M68 58l24 10M132 58l-24 10" stroke="#1c0a12" stroke-width="7" stroke-linecap="round"/><circle cx="82" cy="78" r="6" fill="#1c0a12"/><circle cx="118" cy="78" r="6" fill="#1c0a12"/><path d="M70 92q30 34 60 0z" fill="#fff" stroke="#1c0a12" stroke-width="5" stroke-linejoin="round"/>',
ok:'<ellipse cx="100" cy="14" rx="32" ry="8" fill="none" stroke="#ffe14d" stroke-width="6"/><circle cx="81" cy="70" r="11" fill="#fff"/><circle cx="119" cy="70" r="11" fill="#fff"/><circle cx="81" cy="72" r="6" fill="#1c0a12"/><circle cx="119" cy="72" r="6" fill="#1c0a12"/><path d="M84 106q16-16 32 0" fill="none" stroke="#1c0a12" stroke-width="6" stroke-linecap="round"/><path d="M128 84q12 16 0 18-11-2 0-18z" fill="#6ec6ff"/>'};
const FIG=c=>`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M18 200q4-62 60-64h44q56 2 60 64z" fill="${c}" stroke="#fff" stroke-width="4"/><circle cx="100" cy="78" r="48" fill="#ffd0a8"/><path d="M53 70q0-44 47-44t47 44q-16-18-47-18t-47 18z" fill="#1c0a12"/><g class="im-face"></g><g class="im-mask">${MASK(0)}</g></svg>`;

function start(ctx){
 const {root,players:pl}=ctx,n=pl.length,maxK=Math.floor((n-1)/2);
 let T=null,own=store.get('imposter.own',[]),opt={packs:['essen','orte','alltag'],k:1,hint:true,min:4,twin:false,...store.get('imposter.opt',{})};
 opt.packs=opt.packs.filter(p=>P[p]||p==='own');if(!opt.packs.length)opt.packs=['essen','orte','alltag'];opt.k=Math.min(Math.max(1,opt.k),maxK);
 let S=ctx.saved||{ph:'set',rnd:0,pts:pl.map(()=>0)};
 const save=()=>ctx.save(S),go=(ph,x)=>{Object.assign(S,{ph},x);save();render()};
 const saveOpt=()=>store.set('imposter.opt',opt),saveOwn=()=>store.set('imposter.own',own);
 const nm=i=>esc(pl[i].name),list=a=>a.map(nm).join(a.length===2?' und ':', ');
 const html=(h,keep)=>{root.innerHTML=h;if(!keep)scrollTo(0,0)};
 let close=null,tm=[];
 const stop=()=>{T?.stop();T=null;close=null;tm.forEach(clearTimeout);tm=[]},later=(f,ms)=>tm.push(setTimeout(()=>{if(!ctx.dead)f()},ms));ctx.onEnd(stop);
 const vis=()=>{if(document.hidden)close?.()};document.addEventListener('visibilitychange',vis);ctx.onEnd(()=>document.removeEventListener('visibilitychange',vis));

 function deal(){
  const std=opt.packs.filter(p=>P[p]),useOwn=!opt.twin&&opt.packs.includes('own')&&own.length>0;
  if(!std.length&&!useOwn){S.ph='set';save();render();root.querySelector('.err').textContent='Wählt mindestens ein Thema.';return}
  let w,h,t,tw=null,a=-1;
  if(useOwn&&(!std.length||Math.random()<.5)){const o=own.splice(Math.floor(Math.random()*own.length),1)[0];saveOwn();w=o.w;h=o.h||'selbst ausgedacht';t='Eigene Wörter';a=pl.findIndex(p=>p.name===o.a)}
  else{const p=std[Rabatz.topf(std.map(k=>opt.twin?['imposter.zwei.'+k,Z[k]]:['imposter.'+k,L[k]]))];t=P[p][0];if(opt.twin){[w,tw]=shuffle(draw('imposter.zwei.'+p,Z[p]));h=''}else[w,h]=draw('imposter.'+p,L[p])}
  const imp=shuffle(pl.map((_,i)=>i).filter(i=>i!==a)).slice(0,opt.k);
  // Der Imposter fängt seltener an, denn ohne ein gehörtes Wort ist er sofort verraten. Ganz ausgeschlossen wäre auch verräterisch
  let first=Math.floor(Math.random()*n);if(!tw&&imp.includes(first)&&Math.random()<.75)first=shuffle(pl.map((_,i)=>i).filter(i=>!imp.includes(i)))[0]??first;
  [0,70,140,210].forEach(x=>later(sound.tick,x));go('deal',{rnd:S.rnd+1,w,h,t,tw,imp,hint:opt.hint,min:opt.min,di:0,back:null,wr:1,first,picks:[],spur:[],ri:0,left:null,ok:null,add:null});
 }
 function card(i){
  const im=S.imp.includes(i),tw=!!S.tw,fake=im&&!tw;
  // Alle Karten: gleicher Aufbau, gleiche Farben, gleiche Schrift, gleiche Töne. Im Modus mit zwei Wörtern verrät nichts den Imposter
  const inner=`<b>${fake?'Du bist':'Dein Wort'}</b><span class="big" lang="de">${fake?'Imposter':esc(im?S.tw:S.w)}</span><small>${fake?(S.hint?'Hinweis: '+esc(S.h):'Kein Hinweis, viel Glück'):'Thema: '+esc(S.t)}</small>`;
  html(`<p class="center"><b>${nm(i)}</b>, nur für dich</p><div class="im-card" role="button" tabindex="0" aria-label="Karte, zum Aufdecken halten"><div class="im-flip"><div class="im-in" aria-live="polite"></div><div class="im-cov">${COVER}<span class="big">Halten</span></div></div></div><button class="btn" data-a="next" disabled>Erst ansehen</button>`);
  const c=root.querySelector('.im-card'),inn=c.querySelector('.im-in'),nx=root.querySelector('[data-a=next]');
  let open=false,seen=false,t0=0,pid=null;
  const show=()=>{if(open)return;open=true;t0=performance.now();inn.innerHTML=inner;c.classList.add('im-held');nx.disabled=true;[240,400,620].forEach((f,k)=>later(()=>beep(f,70,'triangle',.13),k*55));buzz(25)};
  close=()=>{if(!open)return;open=false;pid=null;inn.innerHTML='';c.classList.remove('im-held');beep(200,70,'triangle',.12);
   if(performance.now()-t0>450)seen=true;
   if(seen){c.classList.add('im-seen');nx.disabled=false;nx.textContent=S.back||S.di===n-1?'Fertig':'Weiter'}else{nx.textContent='Etwas länger halten';fx.shake(c)}};
  c.onpointerdown=e=>{if(open)return;e.preventDefault();pid=e.pointerId;try{c.setPointerCapture(pid)}catch{}show()};
  c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{if(e.pointerId===pid)close?.()};
  c.oncontextmenu=e=>e.preventDefault();
  c.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)show()}};
  c.onkeyup=e=>{if(e.key===' '||e.key==='Enter')close?.()};c.onblur=()=>close?.();
 }
 function dealView(){ctx.pass(pl[S.di].name,()=>card(S.di),S.back?'Alle anderen gucken weg.':`Karte ${S.di+1} von ${n}. Alle anderen gucken weg.`)}

 function settings(keep){
  const m=[1,2,3,4,5,6,7].slice(0,maxK),b=(k,v,t)=>`<button data-o="${k}" data-v="${v}" aria-pressed="${String(opt[k])===String(v)}">${t}</button>`,more=keep&&root.querySelector('.more')?.open;
  html(`<h2>Worüber wird gelogen?</h2><div class="chips">${Object.keys(P).map(p=>`<button class="chip" data-pack="${p}" aria-pressed="${opt.packs.includes(p)}">${P[p][0]}</button>`).join('')}</div>
<div class="seg"><span>Imposter</span>${m.map(x=>b('k',x,x)).join('')}</div>
<details class="more" ${more?'open':''}><summary>Mehr Einstellungen</summary>
<div class="seg"><span style="flex-basis:100%">Modus</span>${b('twin',false,'Klassisch')}${b('twin',true,'Fast gleiches Wort')}</div>
<p class="hint">${opt.twin?'Der Imposter bekommt ein ähnliches Wort und weiß nichts davon.':'Der Imposter weiß, dass er es ist, aber kennt das Wort nicht.'}</p>
${opt.twin?'':`<div class="seg"><span>Hinweis für Imposter</span>${b('hint',true,'An')}${b('hint',false,'Aus')}</div>`}
<div class="seg"><span>Minuten zum Reden</span>${[0,2,4,6].map(x=>b('min',x,x||'Aus')).join('')}</div>
${opt.twin?'':`<button class="btn2" data-a="own">Eigene Wörter${own.length?` (${own.length})`:''}</button>`}</details>
<p class="err" role="alert"></p><div class="im-stick"><button class="btn" data-a="deal">Karten verteilen</button></div>`,keep);
 }
 let author=0;
 function ownView(){
  html(`<h2>Eigene Wörter</h2><p>Heimlich eintragen. Wer ein Wort schreibt, ist dabei nie Imposter.</p>
<div class="chips">${pl.map((p,i)=>`<button class="chip" data-au="${i}" aria-pressed="${i===author}">${esc(p.name)}</button>`).join('')}</div>
<form class="im-own"><div class="im-f"><input id="im-w" maxlength="30" autocomplete="off" placeholder="Geheimes Wort" aria-label="Geheimes Wort"><button type="button" data-mic="im-w" aria-label="Wort einsprechen">${MIC}</button></div>
<div class="im-f"><input id="im-h" maxlength="30" autocomplete="off" placeholder="Hinweis (freiwillig)" aria-label="Hinweis"><button type="button" data-mic="im-h" aria-label="Hinweis einsprechen">${MIC}</button></div><p class="hint" id="im-m" role="status"></p><button class="btn">Dazulegen</button></form>
${own.length?`<div class="chips">${own.map((o,i)=>`<button class="chip" data-del="${i}" aria-label="Wort von ${esc(o.a)} entfernen">Wort von ${esc(o.a)} ×</button>`).join('')}</div>`:''}
<button class="btn btn2" data-a="set">Zurück</button>`);
 }
 function talk(){
  const k=S.imp.length,w=S.wr||1;
  html(`<div class="fill center"><p><b>Runde ${w}${w<3?' von 2':''}</b></p><h1>${nm(S.first)}</h1><p class="big" style="font-size:26px">fängt an</p><p>Jeder sagt reihum <b>${w>1?'noch ein Wort':'ein Wort'}</b> dazu. Nicht zu deutlich!</p><p>${S.tw?(k===1?'Einer von euch hat ein anderes Wort. Vielleicht du?':k+' von euch haben ein anderes Wort. Vielleicht du?'):k===1?'Ein Imposter hört mit.':k+' Imposter hören mit.'}</p></div>${w<2?'<button class="btn" data-a="mehr">Alle dran? Runde 2</button>':`${w<3?'<button class="btn btn2" data-a="mehr">Noch eine 3. Runde</button>':''}<button class="btn" data-a="vote">Abstimmen</button>`}<div class="im-links">${w>1&&S.min?`<button class="link" data-a="disc">Erst ${S.min} Minuten reden</button>`:''}<button class="link" data-a="peek">Wort vergessen?</button></div>`);
 }
 function disc(fresh){
  const f=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  html(`<div class="fill center"><h2 id="im-t">Wer war’s?</h2><div class="big im-time" role="timer">${f(S.left)}</div><p>Fragt nach. Redet euch raus.</p></div>${S.left?`<button class="btn btn2" data-a="pause">${fresh?'Pause':'Weiterreden'}</button>`:''}<button class="btn" data-a="vote">Abstimmen</button>`);
  if(!S.left)return root.querySelector('#im-t').textContent='Zeit ist um!';
  const mk=()=>{T=ctx.timer(S.left,s=>{S.left=s;save();root.querySelector('.im-time').textContent=f(s);if(s&&s<=5)sound.tick()},()=>{S.left=0;save();T=null;sound.bad();buzz([200,100,200]);root.querySelector('#im-t').textContent='Zeit ist um!';root.querySelector('[data-a=pause]')?.remove()})};
  if(fresh)mk();
  root.querySelector('[data-a=pause]').onclick=e=>{const b=e.currentTarget;if(T){T.stop();T=null;save();b.textContent='Weiterreden'}else{mk();b.textContent='Pause'}};
 }
 function vote(keep){
  const k=S.imp.length;
  html(`<h2>Wer ist der Imposter?</h2><p>${S.noch===(S.rnd||1)?'<b>Letzte Chance:</b> Redet kurz und stimmt nochmal ab. Bei Gleichstand entkommt der Imposter.':`Auf drei zeigen alle. Tippt an, wer die meisten Stimmen hat${k>1?` (bis zu ${k})`:''}.`}</p>
<div class="im-sus">${pl.map((p,i)=>`<button data-sus="${i}" style="--c:${p.color}" aria-pressed="${S.picks.includes(i)}">${esc(p.name)}</button>`).join('')}</div>
<div class="im-stick"><button class="btn" data-a="reveal" ${S.picks.length?'':'disabled'}>Enthüllen</button></div><button class="link" data-a="none">${S.noch===(S.rnd||1)?'Wieder keine Einigung':'Gleichstand, nochmal abstimmen'}</button>`,keep);
 }
 const caught=()=>S.picks.filter(i=>S.imp.includes(i));
 function reveal(){
  const i=S.picks[S.ri],im=S.imp.includes(i);
  html(`<div class="fill center"><div class="im-line">${pl.map((p,j)=>`<b data-l="${j}" style="--c:${p.color}">${esc(p.name)}</b>`).join('')}</div><div class="im-stage im-wait">${FIG(pl[i].color)}</div><h2>${nm(i)}</h2><p id="im-r" role="status">ist …</p></div><button class="btn im-stick" data-a="rnext" disabled>Trommelwirbel …</button>`);
  const st=root.querySelector('.im-stage'),oth=shuffle(pl.map((_,j)=>j).filter(j=>j!==i));
  sound.drum(2500);buzz([40,160,40,160,40,140,40,120,40,100,40,80,40,60,40,40,40]);
  oth.forEach((j,x)=>later(()=>root.querySelector(`[data-l="${j}"]`).classList.add('im-dark'),300+1700*x/oth.length));
  later(()=>{st.classList.remove('im-wait');st.querySelector('.im-face').innerHTML=FACE[im?'bad':'ok'];st.querySelector('.im-mask').classList.add('im-fall');beep(520,90,'triangle',.12);later(()=>beep(300,140,'triangle',.12),200)},2600);
  later(()=>{st.insertAdjacentHTML('beforeend',`<p class="big im-st ${im?'im-bad':'im-ok'}">${im?'Imposter':'Unschuldig'}</p>`);
   root.querySelector('#im-r').textContent=im?'ist Imposter!':'ist unschuldig!';
   im?sound.good():sound.bad();buzz(im?[80,60,200]:300);
   const b=root.querySelector('[data-a=rnext]');b.disabled=false;b.textContent=S.ri<S.picks.length-1?'Nächster Verdacht':'Weiter'},3350);
 }
 const words=()=>S.tw?`<div class="im-pair" lang="de"><div><span>Alle anderen</span><b>${esc(S.w)}</b></div><div><span>Imposter</span><b>${esc(S.tw)}</b></div></div>`:'';
 function guess(){
  const c=caught(),one=c.length===1;
  html(`<div class="fill center"><p>Letzte Chance für</p><h1>${list(c)}</h1><p>${S.tw?(one?'Welches Wort hatten die anderen? Sag es laut.':'Welches Wort hatten die anderen? Einigt euch und sagt es laut.'):one?'Wie heißt das Wort? Sag es laut.':'Wie heißt das Wort? Einigt euch und sagt es laut.'}</p>${S.shown?`<div class="panel">${words()||`<p>Das Wort war</p><h2>${esc(S.w)}</h2>`}</div>`:''}</div>
${S.shown?'<p class="center"><b>Richtig geraten?</b></p><div class="row"><button class="btn btn2" data-a="wrong">Falsch</button><button class="btn" data-a="right">Richtig</button></div>':'<button class="btn" data-a="show">Wort aufdecken</button>'}`);
 }
 // Runde: 2 Punkte, wenn alle Imposter erwischt sind, sonst 1 für einen Teil. Imposter: 3 unentdeckt, 2 fürs Erraten.
 function finish(ok){
  const c=caught(),all=c.length===S.imp.length;
  const add=pl.map((_,i)=>S.imp.includes(i)?(c.includes(i)?(ok?2:0):3):all?2:c.length?1:0);
  add.forEach((x,i)=>S.pts[i]+=x);S.fr=S.rnd;ok||!all?sound.boom():sound.good();
  go('score',{ok,add});
 }
 const rank=add=>{const o=pl.map((_,i)=>i).sort((a,b)=>S.pts[b]-S.pts[a]);return`<ol class="im-rank">${o.map(i=>`<li style="--c:${pl[i].color}"><i></i><span>${nm(i)}</span>${add&&add[i]?`<em>+${add[i]}</em>`:''}<b>${S.pts[i]}</b></li>`).join('')}</ol>`};
 function score(){
  const c=caught(),k=S.imp.length,all=c.length===k,one=k===1;
  const t=!c.length?(one?'Der Imposter entkommt!':'Die Imposter entkommen!'):!all?'Nur halb geschnappt!':S.ok?'Erwischt, aber schlau!':'Erwischt!';
  html(`<h2>${t}</h2><p>${one?'Imposter war':'Imposter waren'} <b>${list(S.imp)}</b>.${S.tw?'':` Das Wort: <b>${esc(S.w)}</b>.`}</p>${S.tw?`<div class="panel">${words()}</div>`:''}<p class="center"><b>Wer hat auf ${one?'den Imposter':'einen Imposter'} gezeigt?</b> Je 1 Punkt extra.</p><div class="chips" style="justify-content:center">${pl.map((p,i)=>S.imp.includes(i)?'':`<button class="chip" data-spur="${i}" aria-pressed="${!!S.spur?.includes(i)}">${nm(i)}</button>`).join('')}</div><div class="panel" data-rang>${rank(S.add)}</div>
<div class="im-stick"><button class="btn" data-a="deal">Nächste Runde</button></div><button class="btn2" data-a="end">Zur Siegerehrung</button><div class="im-links"><button class="link" data-a="set">Einstellungen</button></div>`);
 }
 ctx.beimBeenden(()=>{if(!S.fr||S.ph==='end'||!Math.max(...S.pts))return false;go('end');return true});
 function end(){
  const m=Math.max(...S.pts);if(m)ctx.ergebnis([...S.pts]);
  ctx.siegerehrung({werte:S.pts,text:i=>S.pts[i]===1?'1 Punkt':S.pts[i]+' Punkte',titel:m?null:'Niemand hat gepunktet',unter:`Nach ${S.fr??S.rnd} ${(S.fr??S.rnd)===1?'Runde':'Runden'}`});
 }
 function render(){stop();micStop();({set:settings,own:ownView,deal:dealView,peek(){html(`<h2>Wer will nachsehen?</h2><div class="im-sus">${pl.map((p,i)=>`<button data-pk="${i}" style="--c:${p.color}">${esc(p.name)}</button>`).join('')}</div><button class="btn btn2" data-a="talk">Zurück</button>`)},talk,disc:()=>disc(false),vote,reveal,guess,score,end}[S.ph]||settings)()}
 const act={deal,own:()=>go('own'),set:()=>go('set'),talk:()=>go('talk'),peek:()=>go('peek'),
  next(){if(S.back)return go('talk',{back:null});if(S.di<n-1)go('deal',{di:S.di+1});else go('talk')},
  mehr(){sound.pop();go('talk',{wr:(S.wr||1)+1})},
  disc(){S.ph='disc';S.left=S.min*60;save();stop();disc(true)},
  vote:()=>go('vote'),reveal:()=>go('reveal',{ri:0}),none:()=>{S.picks=[];if(S.noch!==(S.rnd||1)){S.noch=S.rnd||1;save();sound.tick();return vote()}S.noch=0;finish(false)},
  rnext(){if(S.ri<S.picks.length-1)go('reveal',{ri:S.ri+1});else if(caught().length)go('guess',{shown:false});else finish(false)},
  show:()=>go('guess',{shown:true}),right:()=>finish(true),wrong:()=>finish(false),end:()=>go('end'),again:()=>ctx.again(),exit:()=>ctx.exit()};
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled||!root.contains(b))return;const d=b.dataset;
  if(d.a&&act[d.a])act[d.a]();
  else if(d.pack){opt.packs=opt.packs.includes(d.pack)?opt.packs.filter(x=>x!==d.pack):[...opt.packs,d.pack];saveOpt();settings(true)}
  else if(d.o){opt[d.o]=JSON.parse(d.v);saveOpt();settings(true)}
  else if(d.spur){const i=+d.spur,an=S.spur.includes(i);S.spur=an?S.spur.filter(x=>x!==i):[...S.spur,i];const v=an?-1:1;S.pts[i]+=v;S.add[i]+=v;b.setAttribute('aria-pressed',!an);save();sound.tick();root.querySelector('[data-rang]').innerHTML=rank(S.add)}
  else if(d.sus){const i=+d.sus,k=S.imp.length;S.picks=S.picks.includes(i)?S.picks.filter(x=>x!==i):[...S.picks,i].slice(-k);save();vote(true)}
  else if(d.pk)go('deal',{back:1,di:+d.pk});
  else if(d.au){author=+d.au;root.querySelectorAll('[data-au]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
  else if(d.del){own.splice(+d.del,1);saveOwn();ownView()}
  else if(d.mic)mic(b,root.querySelector('#'+d.mic),root.querySelector('#im-m'));
 });
 root.addEventListener('submit',e=>{e.preventDefault();const w=root.querySelector('#im-w').value.trim(),h=root.querySelector('#im-h').value.trim(),m=root.querySelector('#im-m');
  if(!w)return m.textContent='Da fehlt noch das Wort.';
  if(own.some(o=>o.w.toLowerCase()===w.toLowerCase()))return m.textContent='Das Wort liegt schon im Stapel.';
  micStop();own.push({w,h,a:pl[author].name});saveOwn();if(!opt.packs.includes('own')){opt.packs.push('own');saveOpt()}
  author=(author+1)%n;ownView();root.querySelector('#im-m').textContent=`Liegt im Stapel. Jetzt ist ${pl[author].name} dran, oder ihr geht zurück.`});
 render();
}
Rabatz.register({id:'imposter',daten:()=>[['Wörter mit Hinweis',Object.keys(P).map(k=>['imposter.'+k,L[k]])],['Wortpaare',Object.keys(P).map(k=>['imposter.zwei.'+k,Z[k]])]],title:'Imposter',tag:'Alle kennen das Wort. Einer tut nur so.',words:'among us spion undercover lügen bluffen verräter geheimes wort agent wer lügt',min:3,max:16,color:'#17171f',ink:'#ffffff',accent:'#ff3b30',on:'#1c0a12',art,
rules:['Alle sehen heimlich dasselbe Wort. Nur der Imposter nicht.','Reihum sagt jeder ein Wort dazu, um zu zeigen, dass er das Wort kennt. Der Imposter blufft mit. So geht es zweimal reihum. Danach entscheidet ihr: noch eine dritte Runde oder abstimmen.','Dann stimmt ihr ab. Wer erwischt wird, darf das Wort noch raten. Wer auf den Imposter gezeigt hat, bekommt 1 Punkt extra.','Für Profis: Im Modus „Fast gleiches Wort“ weiß der Imposter selbst nicht, dass er es ist.'],start});
})();
