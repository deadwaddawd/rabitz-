// Zeig’s mir: überbieten, bis jemand den Beweis sehen will
(()=>{
const R=window.Rabatz,{esc,fx,sound,beep,buzz,store}=R;
// Themen nach Startgebot sortiert. Ab doppeltem Startgebot gibt es zwei Punkte.
const RAW={
3:`Filme mit Tieren in der Hauptrolle|Tiere, die Winterschlaf halten|Dinge, die man nur einmal im Leben macht|Zirkusberufe|Geräusche, die nachts gruselig sind|Flüsse außerhalb Europas|Tiere mit Streifen|Sachen, die man auf dem Mond nicht braucht|Filme, bei denen alle weinen|Tiere, die schneller sind als ein Mensch|Dinge, die nach Regen anders riechen|Lieder über den Sommer|Lieder mit einem Namen im Titel|Lieder mit einer Farbe im Titel|Filme, die im Weltraum spielen|Inseln im Mittelmeer|Wüsten und Gebirge|Komponisten|Maler und Malerinnen|Erfindungen aus Deutschland|Getränke, die man heiß trinkt|Wörter mit drei gleichen Vokalen|Wörter, die vorwärts und rückwärts gleich sind|Tiere mit Geweih oder Hörnern|Redewendungen mit Tieren|Redewendungen mit Körperteilen|Sprichwörter|Zungenbrecher|Knochen im menschlichen Körper|Figuren aus der griechischen Sagenwelt|Sternbilder|Hunderassen mit kurzen Beinen oder langem Fell|Sportarten mit Schläger|Sportarten auf Schnee oder Eis|Brettspiele mit Würfeln|Tänze|Käsesorten|Nudelsorten|Pilze|Nüsse und Kerne|Edelsteine und Schmucksteine|Bäume mit essbaren Früchten|Berühmte Hunde aus Film und Fernsehen|Bücher, die verfilmt wurden|Filmreihen mit mindestens drei Teilen|Nachspeisen aus anderen Ländern|Wörter, die nur ein Teenager benutzt|Wörter, die nur Oma benutzt|Dinge, die erst durch Schütteln funktionieren|Berufe mit Uniform`,
4:`Dinge, die immer im falschen Moment leer sind|Gründe, zu spät zu kommen|Ausreden für fehlende Hausaufgaben|Tiere, die Eier legen, aber keine Vögel sind|Dinge, die man nicht googeln sollte|Dinge mit vier Beinen|Dinge, die man faltet|Dinge, die man aufbläst|Dinge, die man zweimal im Jahr braucht|Dinge, die man nie verleiht|Dinge, die im Sofa verschwinden|Dinge mit Knöpfen|Dinge mit Rädern, aber ohne Motor|Dinge, die ein Loch brauchen|Dinge, die ohne Strom sinnlos sind|Dinge, die größer werden, wenn man wartet|Dinge, die nur zu zweit funktionieren|Dinge, die man im Flugzeug hört|Dinge, die kleben|Dinge, die ticken oder piepen|Dinge, die knistern|Dinge, die man umrühren kann|Dinge, die nass werden dürfen|Dinge, die man im Dunkeln falsch greift|Dinge, die auf einen Hut passen|Dinge, die ein Pirat besitzt|Dinge, die Vampire nicht mögen|Dinge, die Kinder unbedingt haben wollen|Dinge, die Lehrer ständig sagen|Dinge, die Eltern ständig sagen|Dinge, die man beim Friseur sagt|Dinge, die man beim Zahnarzt sieht|Dinge, die im Kino nerven|Dinge, die beim Camping schiefgehen|Dinge, die man im Schlaf tun kann|Dinge, die man mit einer Hand kaum schafft|Sachen, die man mit links können sollte|Sachen, die nach dem Waschen kleiner sind|Superkräfte|Kosenamen für Verliebte|Schimpfwörter, die Oma durchgehen lässt|Zaubersprüche aus Geschichten|Märchen|Märchenfiguren|Comicfiguren|Superhelden und Superheldinnen|Bösewichte aus Filmen und Serien|Zeichentrickfiguren mit Tiergestalt|Serien mit Polizei oder Detektiven|Weihnachtslieder|Kinderlieder|Schlager und Partyhits|Bands mit mindestens drei Mitgliedern|Sängerinnen|Sänger|Rapper und Rapperinnen|Schauspielerinnen|Schauspieler|Videospiele|Kartenspiele|Olympische Sportarten|Fußballvereine außerhalb Deutschlands|Tennisspieler und Tennisspielerinnen|Begriffe aus dem Fußball|Muskeln und Organe|Knobelspiele und Rätselarten|Gewürze und Kräuter|Salatsorten und Blattgemüse|Fische|Insekten|Reptilien und Amphibien|Tiere aus dem Meer, die keine Fische sind|Tiere aus Australien|Tiere aus Afrika|Tierkinder mit eigenem Namen|Wildblumen|Laubbäume und Nadelbäume|Baustile und berühmte Bauwerke|Planeten und Himmelskörper|Chemische Elemente|Maßeinheiten|Währungen von heute und früher|Schriftsteller und Schriftstellerinnen|Erfinder und Entdeckerinnen|Könige und Königinnen|Hauptstädte außerhalb Europas|Seen in Deutschland und Umgebung|Berge|Inseln|Millionenstädte|Bundesstaaten der USA|Schweizer Kantone und österreichische Bundesländer|Fremdwörter, die alle falsch benutzen|Wörter mit Doppel-A, Doppel-E oder Doppel-O|Wörter, die auf „ung“ enden und nett klingen|Wörter, die mit Q beginnen|Wörter, die mit Y oder X beginnen|Verben fürs Lachen und Grinsen|Wörter für Regen und Schnee|Wörter für Geld|Teile eines Fahrrads|Teile eines Schiffs|Teile einer Ritterrüstung|Gegenstände beim Arzt|Handwerkzeuge|Stoffe und Materialien für Kleidung|Muster und geometrische Formen|Frisuren|Schuharten|Hüte und Kopfbedeckungen|Autoteile|Fahrzeuge auf der Baustelle|Boote und Schiffe|Dinge, die fliegen, aber keine Flugzeuge sind`,
5:`Automarken|Sachen im Kühlschrank|Sachen in der Handtasche|Sachen im Handschuhfach|Sachen auf dem Dachboden|Sachen im Badezimmer|Sachen unter dem Bett|Sachen am Strand|Sachen im Schwimmbad|Sachen in der Garage|Sachen im Klassenzimmer|Sachen auf dem Jahrmarkt|Sachen im Büro|Sachen im Krankenhaus|Sachen im Baumarkt|Sachen im Supermarkt, die keiner isst|Sachen auf dem Bauernhof|Sachen, die man im Wald findet|Sachen, die man zum Zelten mitnimmt|Sachen, die man ständig verlegt|Sachen, die man in der Pfanne brät|Sachen, die rund sind|Sachen, die eckig sind|Sachen, die weich sind|Sachen, die kalt sind|Sachen, die heiß werden|Sachen, die stinken|Sachen, die gut duften|Sachen, die leuchten|Sachen, die laut sind|Sachen, die kaputtgehen, wenn sie fallen|Sachen, die schwimmen|Sachen, die sich drehen|Sachen, die man auf- und zumacht|Sachen, die man schneidet|Sachen, die man anziehen kann|Sachen, die ins Paket passen|Sachen aus Holz|Sachen aus Glas|Sachen aus Papier|Sachen aus Metall|Sachen aus Plastik|Sachen aus Gummi|Sachen, die rot sind|Sachen, die grün sind|Sachen, die gelb sind|Sachen, die blau sind|Sachen, die schwarz-weiß sind|Sachen, die kleiner sind als ein Daumen|Sachen, die schwerer sind als ein Auto|Sachen, die weniger als einen Euro kosten|Sachen, die man geschenkt bekommt|Sachen, die man sammeln kann|Sachen, die man an die Wand hängt|Geburtstagsgeschenke, die keiner will|Pizzabeläge|Eissorten|Brotaufstriche|Süßigkeiten|Suppen und Eintöpfe|Kuchen und Torten|Frühstückssachen|Fast-Food-Gerichte|Soßen und Dips|Gerichte mit Kartoffeln|Gerichte mit Käse|Gerichte, die man mit den Händen isst|Zutaten für einen Salat|Kalte Getränke|Beeren und kleines Obst|Tiere im Zoo|Tiere auf dem Bauernhof|Tiere im Wald|Tiere, die kleiner sind als eine Maus|Tiere, die größer sind als ein Mensch|Tiere mit Fell|Tiere, die fliegen|Tiere, die gut klettern|Tiere, die nachts wach sind|Haustiere|Vögel|Hunderassen|Blumen|Bäume|Musikinstrumente|Ballsportarten|Wassersportarten|Sportarten ohne Ball|Sportarten, bei denen man schwitzt|Hobbys für drinnen|Hobbys für draußen|Spiele vom Schulhof|Schulfächer|Berufe mit Tieren|Berufe, die draußen arbeiten|Berufe mit viel Verantwortung|Berufe aus dem Mittelalter|Traumberufe von Kindern|Inselstaaten und Urlaubsländer|Länder in Afrika|Länder in Asien|Länder in Amerika|Sprachen|Hauptstädte Europas|Flüsse in Deutschland und Europa|Fußballvereine|Fußballspieler und Fußballspielerinnen|Zeichentrickfilme|Fernsehsendungen|Serien|Filme aus diesem Jahrtausend|Kinderbücher|Apps auf dem Handy|Webseiten|Kleidermarken|Marken aus dem Supermarkt|Läden in der Innenstadt|Möbel|Küchengeräte|Dinge mit Tasten|Dinge mit Akku|Dinge mit Reißverschluss|Dinge mit Griff|Dinge mit Deckel|Dinge, die man lesen kann|Dinge, die man werfen kann|Dinge, die ein Einbrecher mitnimmt|Dinge, die man vor dem Urlaub erledigt|Dinge, die man mit 18 darf|Dinge, die man am Sonntag macht|Dinge, die man bei Langeweile macht|Dinge, die man im Bett macht, wenn man krank ist|Dinge, die Hunde gern tun|Dinge, die Katzen kaputt machen|Dinge, die nerven|Dinge, die glücklich machen|Dinge, die man auf Hochzeiten sieht|Dinge, die zu Weihnachten gehören|Dinge, die zu Silvester gehören|Dinge, die zu Halloween gehören|Dinge, die im Weltall sind|Wörter für „gut“|Wörter für „schlecht“|Wörter für „gehen“|Wörter für „sagen“|Wörter mit „Hand“ am Anfang|Wörter mit „Haus“ darin|Wörter mit „Wasser“ darin|Wörter mit „Feuer“ darin|Wörter mit „Sonne“ oder „Mond“ darin|Wörter, die mit Z beginnen|Wörter, die mit K beginnen|Begrüßungen in allen Sprachen|Gefühle|Wetterwörter|Nachnamen, die Berufe sind|Familienmitglieder und Verwandte|Verkehrsschilder|Sachen, die man im Restaurant sagt|Sachen, die man zu Babys sagt|Sachen, die man auf dem Amt braucht`,
6:`Obstsorten|Gemüsesorten|Tiere mit vier Beinen|Körperteile|Kleidungsstücke|Farben und Farbtöne|Berufe|Länder in Europa|Länder der Welt|Städte in Deutschland|Städte außerhalb Deutschlands|Jungennamen mit M|Mädchennamen mit L|Vornamen mit A|Vornamen mit J|Vornamen mit höchstens vier Buchstaben|Vornamen aus der Generation deiner Großeltern|Tiere mit S|Tiere mit einem E im Namen|Sportarten|Lebensmittel mit P|Lebensmittel mit B|Sachen in der Küche|Sachen im Schulranzen|Sachen im Koffer|Sachen, die in diesem Raum sind|Sachen, die in eine Hosentasche passen|Verben mit S|Adjektive für einen Menschen|Wörter mit fünf Buchstaben|Wörter mit nur einer Silbe|Wörter, die sich auf „Haus“ reimen|Wörter, die sich auf „Tanne“ oder „Kopf“ reimen|Englische Verben|Wörter mit Sch am Anfang|Dinge mit Bildschirm oder Lautsprecher`
};
const TOPICS=Object.entries(RAW).flatMap(([s,t])=>t.split('|').map(x=>[x,+s]));
// Körperwetten: [Satz mit #, Startgebot, Höchstgebot, Sekunden]. Sekunden 0 = so lange durchhalten wie geboten
const BODY=[
['Ich schaue dir # Sekunden in die Augen, ohne zu lachen',20,90,0],
['Ich stehe # Sekunden auf einem Bein',20,90,0],
['Ich sitze # Sekunden an der Wand, ohne Stuhl',20,60,0],
['Ich halte # Sekunden den Unterarmstütz',15,60,0],
['Ich halte # Sekunden ein Buch am ausgestreckten Arm',20,75,0],
['Ich bleibe # Sekunden ernst, egal was ihr macht',20,90,0],
['Ich spaziere # Sekunden mit einem Buch auf dem Kopf',15,60,0],
['Ich lasse # Sekunden einen Löffel an der Nase hängen',5,40,0],
['Ich halte # Sekunden denselben Ton',5,30,0],
['Ich blinzle # Sekunden nicht',10,40,0],
['Ich rede # Sekunden ohne Pause und ohne „äh“',15,75,0],
['Ich stehe # Sekunden still wie eine Statue',25,90,0],
['Ich balanciere # Sekunden einen Stift auf einem Finger',5,40,0],
['Ich halte # Sekunden beide Arme waagerecht',30,90,0],
['Ich singe # Sekunden, was ich gerade sehe',15,60,0],
['Ich gehe # Sekunden in perfekter Zeitlupe',20,60,0],
['Ich klemme # Sekunden einen Stift zwischen Nase und Oberlippe',15,75,0],
['Ich erzähle # Sekunden von mir, ohne „ich“ zu sagen',10,60,0],
['Ich halte im Sitzen # Sekunden beide Beine gestreckt hoch',15,60,0],
['Ich stehe # Sekunden auf den Zehenspitzen',20,75,0],
['Ich lächle # Sekunden durch, ohne die Zähne zu verstecken',20,75,0],
['Ich lobe dich # Sekunden am Stück, ohne zu lachen',15,60,0],
['Ich moderiere # Sekunden live, was du gerade tust',20,60,0],
['Ich balanciere # Sekunden ein Kissen auf dem Kopf, auf einem Bein',10,60,0],
['Ich stapele # Gegenstände aufeinander',5,20,45],
['Ich schaffe # Kniebeugen',10,30,30],
['Ich schaffe # Hampelmänner',15,45,30],
['Ich schaffe # Liegestütze, Knie am Boden erlaubt',5,25,30],
['Ich treffe # Papierkugeln in einen Topf, zwei Meter entfernt',3,15,45],
['Ich bringe # blaue Dinge hierher',3,12,45],
['Ich werfe einen Stift hoch, klatsche und fange ihn # Mal',5,25,30],
['Ich sage # Mal „Fischers Fritz fischt frische Fische“, ohne Fehler',3,12,30],
['Ich mache # Tierstimmen nach, die du erkennst',4,15,45],
['Ich werfe ein Kissen hoch, tippe den Boden an und fange es # Mal',3,10,30],
['Ich stapele # Münzen mit einer Hand',6,25,30],
['Ich ziehe # völlig verschiedene Grimassen',6,20,30],
['Ich summe # Lieder an, die du erkennst',2,10,60],
['Ich buchstabiere # Wörter rückwärts, die du mir sagst',2,8,45],
['Ich nenne # Zahlen aus der Siebenerreihe',7,20,30],
['Ich hebe # Socken nur mit den Zehen auf',3,12,45],
['Ich erkenne mit geschlossenen Augen # Dinge durch Tasten',3,10,60],
['Ich klemme mir # Wäscheklammern an die Kleidung',6,20,30],
['Ich baue eine Pyramide aus # Bechern',4,15,45],
['Ich setze mich hin und stehe wieder auf, # Mal ohne Hände',8,25,30],
['Ich mache # Knoten in eine Schnur',4,15,30],
['Ich schreibe mit der schwachen Hand # lesbare Wörter',4,15,45],
['Ich stelle # Buchstaben mit dem Körper dar, die du erkennst',4,15,45],
['Ich zeige # verschiedene Tanzschritte',5,15,30],
['Ich berühre # Mal mit dem Ellbogen das andere Knie',12,45,30],
['Ich fange # Mal hintereinander eine zugeworfene Socke',6,25,45],
['Ich male # Tiere, die du sofort erkennst',3,10,60],
['Ich lege # Dinge der Größe nach in eine Reihe',7,20,45],
['Ich spiele pantomimisch # Berufe, die du errätst',3,12,60],
['Ich baue # Stifte zu einem Turm aus Quadraten',6,20,45],
['Ich sage das Alphabet rückwärts, # Buchstaben weit',5,26,45],
['Ich puste # Mal ein Blatt Papier vom Tisch, je ein Atemzug',4,12,45],
['Ich balanciere # Gegenstände gleichzeitig auf mir',3,12,45],
['Ich trage mit zwei Löffeln # kleine Dinge quer durchs Zimmer',3,12,45]
];
const LINES=[['Wer traut sich?','Na? Keiner?','Ich höre nichts.'],['Kein Problem.','Kriege ich hin.','Klingt machbar.'],['Im Halbschlaf.','Aufwärmrunde.','Das ist doch nix.'],['Mit links.','Dafür bin ich geboren.','Schaut gut zu.'],['Nennt mich Legende.','Macht schon mal Fotos.','Ich nehme Autogrammwünsche an.'],['Verneigt euch!','Baut mir ein Denkmal!','Ich bin unbesiegbar!']];
const TEAM=[['Team Pfau','#1440b8'],['Team Gockel','#d3142e']];
const INK='#032416';
// Der Angeber. L 0 bis 5 = Größenwahn, mood: '' | sweat | lose
const fig=(L,shirt='#ff5a3c',mood='',extra='')=>{const w=40+L*7,sad=mood==='lose',sw=mood==='sweat',top=132-L*2,st=`stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`,cool=!mood&&L>=4;
const eyes=cool?`<path d="M58 76h84l-4 20q-2 8-12 8h-10q-9 0-12-13h-8q-3 13-12 13H74q-10 0-12-8z" fill="${INK}"/><path d="M70 82l10 0M112 82l10 0" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`
:`<g fill="#fff" ${st}><ellipse cx="82" cy="88" rx="12" ry="${sw||sad||!L?14:11}"/><ellipse cx="120" cy="88" rx="12" ry="${sw||sad||!L?14:11}"/></g><g fill="${INK}"><circle cx="${sad?80:L?84:89}" cy="${sad?95:90}" r="5"/><circle cx="${sad?118:L?122:127}" cy="${sad?95:90}" r="5"/></g>${!mood&&L>1?`<path d="M69 ${L>2?88:85}a13 12 0 0 1 26 0zM107 ${L>2?88:85}a13 12 0 0 1 26 0z" fill="#f0b685" ${st}/>`:''}`;
const br=sad?'M68 74l20-8M134 74l-20-8':sw?'M68 68l20-6M134 68l-20-6':L>3?'M66 68l24-4M112 56q14-8 26 4':L>1?`M68 74l22 0M110 ${70-L*3}q12-10 24-2`:'M70 70q10-6 20-1M112 69q10-5 20 1';
const mo=sad?'<path d="M84 122q17-16 34 0" fill="none"/>':sw?'<path d="M80 110h42v13H80zM90 110v13M101 110v13M112 110v13" fill="#fff"/>':!L?'<path d="M88 116q6-5 12 0t12 0" fill="none"/>':L===1?'<path d="M84 111q17 14 34 0" fill="none"/>':L===2?'<path d="M84 114q22 8 36-8" fill="none"/>':'<path d="M78 107q26 5 48-5 0 25-22 25-20 0-26-20z" fill="#fff"/><path d="M81 115q22 5 43-3" fill="none"/>';
const crown=L>4&&!sad?`<path d="M66 44l-7-34 21 15 19-23 19 23 21-15-6 34q-34-8-67 0z" fill="#ffe14d" ${st}/><circle cx="99" cy="28" r="5" fill="#ff5a3c"/>`:'';
const arms=L>2&&!mood?`<path d="M${100-w+8} 150q-34 4-24 28l22 12M${100+w-8} 150q34 4 24 28l-22 12" fill="none" stroke="${INK}" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/><path d="M${100-w+8} 150q-34 4-24 28l22 12M${100+w-8} 150q34 4 24 28l-22 12" fill="none" stroke="${shirt}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`:'';
return `<svg viewBox="0 0 200 200" aria-hidden="true">${arms}<path d="M${100-w} 204v-${Math.min(52,44+L*2)}q2-${26+L} ${w-14}-${28+L*2}h28q${w-16} 2 ${w-14} ${28+L*2}v${Math.min(52,44+L*2)}z" fill="${shirt}" ${st}/>${L>2?`<path d="M80 ${top+8}q20 40 40 0" fill="none" stroke="#ffe14d" stroke-width="7"/><circle cx="100" cy="${top+30}" r="9" fill="#ffe14d" ${st}/>`:''}
<g transform="rotate(${sad?9:-L*2.4} 100 120)"><path d="M55 80q-4-44 46-44t46 44q4 54-46 54T55 80z" fill="#ffd0a8" ${st}/><path d="M53 74q-2-${30+L*3} 30-${34+L*4} 34-${8+L*3} 58 ${10-L} 10 12 8 ${24+L} -12-20-32-20-22 14-46 2-14 4-18 18z" fill="#7a3416" ${st}/>${eyes}<path d="${br}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M100 94q8 8 0 11" fill="none" ${st}/><g ${st}>${mo}</g>${L>3&&!mood?'<path d="M124 96l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#ffe14d"/>':''}${crown}${mood?'<path d="M44 56q-10 15 0 18 10-3 0-18zM158 48q-10 15 0 18 10-3 0-18zM36 90q-8 12 0 15 8-3 0-15z" fill="#bfeaff" stroke="#032416" stroke-width="3"/>':''}</g>${extra}</svg>`};
const ART=fig(5,'#ff5a3c','',`<g transform="translate(150 8)"><path d="M0 2h46v34H22l-14 12 2-12H0z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><text class="m" style="--a:m-zwei;--t:scale(1.18);--o:173px 27px;--d:3.2s;transform-box:fill-box;transform-origin:center" x="23" y="28" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="25" fill="${INK}">12!</text></g>`);
const css=()=>{if(document.querySelector('style[data-g=wetten]'))return;const s=document.createElement('style');s.dataset.g='wetten';s.textContent=`
.g-wetten{min-height:calc(100vh - 60px - env(safe-area-inset-top,0px));min-height:calc(100dvh - 60px - env(safe-area-inset-top,0px));padding-bottom:max(20px,env(safe-area-inset-bottom))!important}
.g-wetten.w-bid,.g-wetten.w-cnt{gap:8px}
.g-wetten .w-k{font-weight:700;text-align:center}
.g-wetten .w-k.w-body{align-self:center;background:#ffe14d;border-radius:8px;padding:3px 12px;transform:rotate(-1.5deg)}
.g-wetten .w-t{font-size:clamp(27px,8vw,40px);text-align:center;text-wrap:balance;hyphens:auto}
.g-wetten .w-fig{flex:1 1 110px;min-height:105px;max-height:240px;position:relative;margin-bottom:-8px}
.g-wetten .w-fig svg{position:absolute;inset:0;width:100%;height:100%;transform-origin:50% 100%;animation:w-wetten 2.6s ease-in-out infinite}
.g-wetten .w-say{text-align:center;font-weight:700;background:#fff;color:${INK};border-radius:12px;padding:5px 14px;align-self:center;position:relative;z-index:1}
.g-wetten .w-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;position:relative}
.g-wetten .w-col{background:#fff;color:${INK};border-radius:18px;overflow:hidden;display:flex;flex-direction:column;min-height:226px}
.g-wetten .w-n{background:var(--c);color:#fff;padding:7px 10px;text-align:center;font-weight:700;line-height:1.25}
.g-wetten .w-n span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:19px}.g-wetten .w-n small{font-size:15px;font-weight:500}
.g-wetten .w-in{flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:10px;text-align:center}
.g-wetten .w-col.w-lead{background:var(--c);color:#fff}.g-wetten .w-lead .w-num{font-size:92px;line-height:1}
.g-wetten .w-plus{display:grid;grid-template-columns:1.5fr 1fr;gap:8px;flex:1}
.g-wetten .w-plus button,.g-wetten .w-go{background:var(--c);color:#fff;font:400 32px/1.1 Anton,Impact,sans-serif;padding:6px 2px;min-height:76px}
.g-wetten .w-go{flex:1;font-size:27px}.g-wetten .w-plus small,.g-wetten .w-go small{display:block;font:700 15px Barlow,Arial,sans-serif;margin-top:4px}
.g-wetten .w-show{background:${INK};color:#fff;font:400 23px Anton,Impact,sans-serif;min-height:66px;padding:6px}
.g-wetten .w-show:disabled{opacity:.35}
.g-wetten .link{min-height:44px;padding:4px 10px}
.g-wetten .w-must{text-align:center;display:grid;gap:4px}.g-wetten .w-must .big{font-size:76px;line-height:1}.g-wetten .w-must b{font-size:21px;line-height:1.25}
.g-wetten .w-bar{height:16px;border-radius:8px;background:rgba(255,255,255,.45);overflow:hidden}
.g-wetten .w-bar i{display:block;height:100%;background:${INK};transform-origin:0 0;transition:transform 1s linear}
.g-wetten .w-sec{font-size:44px;text-align:center;line-height:1}
.g-wetten .w-hot .w-bar i{background:#c1001f}.g-wetten .w-hot .w-sec{background:#c1001f;color:#fff;border-radius:12px;align-self:center;padding:2px 18px}
.g-wetten .w-stage{flex:1;display:flex;flex-direction:column;gap:10px}
.g-wetten .w-tap{flex:1;min-height:250px;background:#fff;color:${INK};border-radius:26px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;user-select:none;-webkit-user-select:none;position:relative;overflow:hidden}
.g-wetten .w-tap:active{transform:scale(.98)}
.g-wetten .w-tap::before{content:"";position:absolute;inset:0;background:#ffe14d;transform:scaleY(var(--p,0));transform-origin:0 100%;transition:transform .2s}
.g-wetten .w-tap>*{position:relative}.g-wetten .w-tap .big{font-size:150px;line-height:1}.g-wetten .w-tap .w-of{font-size:30px}
.g-wetten .w-tap.w-hold .big{font-size:120px}
.g-wetten .w-verdict{font-size:clamp(40px,12.5vw,64px);text-align:center;align-self:center;padding:4px 20px;border-radius:16px;background:${INK};color:#fff;transform:rotate(-3deg)}
.g-wetten .w-verdict.w-no{background:#c1001f}
@media(max-height:600px){.g-wetten.w-end .w-fig{display:none}}
.g-wetten .w-rank{display:grid;gap:8px;list-style:none;margin:0;padding:0}
.g-wetten .w-rank li{display:flex;align-items:center;gap:10px;background:#fff;color:${INK};border-radius:12px;padding:8px 14px;font-weight:700}
.g-wetten .w-rank i{width:18px;height:18px;border-radius:50%;background:var(--c);flex:none}.g-wetten .w-rank span{flex:1;overflow-wrap:anywhere}.g-wetten .w-rank .big{font-size:26px}
.g-wetten .w-rank .w-plus1{background:#ffe14d;border-radius:8px;padding:0 8px}
@media(max-height:660px){.g-wetten.w-bid .w-fig{min-height:80px}.g-wetten.w-bid .w-go{min-height:60px}.g-wetten .w-col{min-height:184px}.g-wetten .w-tap{min-height:170px}.g-wetten .w-tap .big{font-size:96px}.g-wetten .w-plus button{min-height:56px}}
@keyframes w-wetten{50%{transform:scale(1.03,.975)}}`;document.head.append(s)};

function start(ctx){css();
const P=ctx.players,N=P.length,el=ctx.root;let S=ctx.saved,T=null,lock=0,waits=[];
const later=(f,ms)=>waits.push(setTimeout(()=>{if(!ctx.dead)f()},ms));
const halt=()=>{T?.stop();T=null;waits.forEach(clearTimeout);waits=[]};ctx.onEnd(halt);
const save=()=>ctx.save(S);
const cls=c=>{el.className='g-wetten'+(c?' '+c:'')};
// Seiten: S.pair = zwei Spielernummern, Punktekonto = Spieler oder Team
const acc=s=>S.team?s:S.pair[s];
const nm=s=>P[S.pair[s]].name,col=s=>S.team?TEAM[s][1]:P[S.pair[s]].color;
const names=()=>S.team?TEAM.map(t=>({name:t[0],color:t[1]})):P;
const pts=n=>n===1?'1 Punkt':n+' Punkte';
const it=()=>S.item,hold=()=>it().body&&!it().sec,stp=()=>hold()?5:1,bonus=()=>it().start*2;
const level=()=>!S.bid?0:S.bid>=bonus()*1.4?5:Math.min(4,1+Math.floor((S.bid-it().start)/(bonus()-it().start)*3));
const phrase=n=>it().text.replace('#',n);
const pair=()=>{if(S.team){const k=S.round;return S.teams.map(t=>t[k%t.length])}
 if(N===2)return[0,1];
 const o=R.shuffle(P.map((_,i)=>i)).sort((a,b)=>S.played[a]-S.played[b]);let c=[o[0],o[1]];
 if(S.pair&&S.pair.includes(c[0])&&S.pair.includes(c[1]))c=[o[0],o[2]];return c};
const topic=()=>{const body=S.body&&S.round%4===3;
 if(body){const b=R.draw('wetten.body',BODY);S.item={body:1,text:b[0],start:b[1],max:b[2],sec:b[3]}}
 else{const t=R.draw('wetten.topics',TOPICS);S.item={text:t[0],start:t[1],max:25,sec:30}}
 S.bid=0;S.lead=-1;S.hist=[];S.line=0};
const round=()=>{S.pair=pair();S.pair.forEach(i=>S.played[i]++);topic();S.phase='bid';S.n=0;S.left=null;save();render()};
const begin=()=>{ctx.neu();Object.assign(S,{score:names().map(()=>0),played:P.map(()=>0),round:0,pair:null});
 if(S.team){const o=R.shuffle(P.map((_,i)=>i));S.teams=[o.filter((_,i)=>i%2===0),o.filter((_,i)=>i%2)]}round()};

const V={
setup(){cls('');const g=(k,v,t)=>`<button data-set="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${t}</button>`;
 el.innerHTML=`<div class="fill"><div class="w-fig">${fig(2)}</div><h2 class="center">Große Klappe?</h2>
<div class="seg"><span>Punkte zum Sieg</span>${[3,5,7].map(v=>g('goal',v,v)).join('')}</div>
${N>3?`<div class="seg"><span>Wer gegen wen</span>${g('team',true,'Teams')}${g('team',false,'Einzeln')}</div>`:''}
<div class="seg"><span>Körperwetten</span>${g('body',true,'An')}${g('body',false,'Aus')}</div></div><button class="btn" data-a="begin">Erstes Thema</button>`},
bid(){cls('w-bid');const L=level(),i=it(),lead=S.lead,st=stp(),big=st*3,n=S.bid||i.start;
 const colm=s=>{const head=`<div class="w-n"><span>${esc(nm(s))}</span><small>${S.team?TEAM[s][0]+': ':''}${S.score[acc(s)]} von ${S.goal}</small></div>`;let inn;
  if(lead<0)inn=`<button class="w-go" data-a="open" data-s="${s}">${i.body?i.start+' schaff ich':'Ich nenne '+i.start}<small>Erstes Gebot</small></button>`;
  else if(lead===s)inn=`<span class="big w-num">${S.bid}</span><b>${i.body?(hold()?'Sekunden!':'schaffe ich!'):'nenne ich!'}</b>`;
  else inn=`<div class="w-plus">${[st,big].map(x=>S.bid+x<=i.max?`<button data-a="up" data-x="${x}" aria-label="Auf ${S.bid+x} erhöhen">+${x}<small>${S.bid+x}</small></button>`:'').join('')||'<b style="grid-column:1/-1;align-self:center">Mehr geht nicht!</b>'}</div><button class="w-show" data-a="show">Zeig’s mir!</button>`;
  return`<div class="w-col${lead===s?' w-lead':''}" style="--c:${col(s)}">${head}<div class="w-in">${inn}</div></div>`};
 el.innerHTML=`<p class="w-k${i.body?' w-body':''}">${i.body?'Körperwette'+(i.sec?`, ${i.sec} Sekunden Zeit`:''):'Wie viele schaffst du in 30 Sekunden?'}</p><h2 class="w-t">${esc(i.body?phrase(n):i.text)}</h2>
<div class="w-fig">${fig(L,lead<0?undefined:col(lead))}</div><p class="w-say" aria-live="polite">${LINES[L][S.line%3]}</p>
<p class="hint center">${S.bid>=bonus()?'<b>Jetzt geht es um 2 Punkte!</b>':`Ab ${bonus()} gibt es 2 Punkte.`}</p>
<div class="w-cols">${colm(0)}${colm(1)}</div>
${lead<0?'<button class="link" data-a="skip">Anderes Thema</button>':'<button class="link" data-a="undo">Letztes Gebot zurück</button>'}`;
 },
ready(){cls('');const w=S.lead,o=1-w,i=it(),paused=S.left!=null;
 el.innerHTML=`<div class="fill"><div class="w-fig">${fig(level(),col(w),'sweat')}</div><h1 class="center">Zeig’s mir!</h1>
<div class="panel w-must"><b>${esc(nm(w))} muss liefern</b>${i.body?`<b>${esc(phrase(S.bid))}</b>`:`<span class="big">${S.bid}</span><b>${esc(i.text)}</b>`}${i.sec?`<span>in ${paused?'noch '+S.left:i.sec} Sekunden${paused?`, ${S.n} hast du schon`:''}</span>`:paused?`<span>noch ${S.left} Sekunden</span>`:''}</div>
<p class="center"><b>${esc(nm(o))}</b> ${hold()?'nimmt das Handy und passt auf.':'nimmt das Handy und zählt.'}</p></div><button class="btn" data-a="go">${paused?'Weiter':'Los, Zeit läuft'}</button>${paused?'':'<button class="link" data-a="zurueck">Doch weiterbieten</button>'}`},
three(){halt();cls('w-cnt');let k=3;const f=()=>{if(!k)return V.count();el.innerHTML=`<div class="fill center" aria-live="assertive"><span class="big" style="font-size:210px">${k}</span><b>${esc(nm(S.lead))}, mach dich bereit</b></div>`;fx.stamp(el.querySelector('.big'));beep(330+(3-k)*90,130,'square',.12);k--;later(f,750)};f()},
count(){cls('w-cnt');S.phase='count';const h=hold(),i=it(),tot=h?S.bid:i.sec;S.left??=tot;save();
 el.innerHTML=`<p class="center"><b>${esc(h?phrase(S.bid):i.body?phrase(S.bid):i.text)}</b></p><div class="w-stage">
${h?'':'<span class="big w-sec" role="timer"></span>'}<div class="w-bar"><i></i></div>
<button class="w-tap${h?' w-hold':''}" data-a="${h?'fail':'tap'}"><span class="big">${h?'':S.n}</span><span class="w-of big" style="font-size:30px">${h?`von ${S.bid} Sekunden`:`von ${S.bid}`}</span><b>${h?'Sofort tippen, wenn es schiefgeht':'Bei jedem Treffer tippen'}</b></button></div>
${h?'':'<div class="row"><button class="btn2" data-a="minus">Einen zurück</button><button class="btn2" data-a="fail">Gibt auf</button></div>'}`;
 const stage=el.querySelector('.w-stage'),bar=el.querySelector('.w-bar i'),sec=el.querySelector('.w-sec'),tap=el.querySelector('.w-tap'),num=tap.querySelector('.big');
 bar.style.transform=`scaleX(${S.left/tot})`;if(!h)tap.style.setProperty('--p',S.n/S.bid);
 beep(1100,260,'square',.13);
 T=ctx.timer(S.left,r=>{S.left=r;save();bar.style.transform=`scaleX(${Math.max(0,r-1)/tot})`;
  if(h){num.textContent=tot-r;tap.style.setProperty('--p',(tot-r)/tot)}else sec.textContent=r;
  if(r<=5&&r>0){stage.classList.add('w-hot');sound.tick();buzz(30);fx.pop(h?num:sec)}else if(h&&r%5===0&&r!==tot)sound.tick()},
  ()=>finish(h))},
drum(){cls('');el.innerHTML=`<div class="fill center"><div class="w-fig">${fig(level(),col(S.lead),'sweat')}</div><h1>${S.quit?'Schluss!':S.left>0?'Stopp!':'Zeit!'}</h1><p><b>Hat ${esc(nm(S.lead))} das wirklich geschafft?</b></p></div>`;sound.drum(1200);later(()=>{S.phase='result';save();render(true)},1350)},
result(fresh){cls('');const w=S.lead,ok=S.ok,win=ok?w:1-w,p=award(),sc=total(),i=it(),over=sc[acc(win)]>=S.goal;
 const l=names().map((x,k)=>({...x,k,s:sc[k]})).filter(x=>S.team||N===2||x.k===acc(0)||x.k===acc(1));
 el.innerHTML=`<div class="fill"><div class="w-fig">${ok?fig(5,col(w)):fig(level(),col(w),'lose')}</div><h1 class="w-verdict${ok?'':' w-no'}">${ok?'Geschafft!':'Reingefallen!'}</h1>
<p class="center">${ok?`<b>${esc(nm(w))}</b> hat geliefert${p>1?' und kassiert doppelt':''}.`:i.body&&!i.sec?`<b>${esc(nm(w))}</b> hat die ${S.bid} Sekunden nicht geschafft.`:S.n>=S.bid?'Einspruch stattgegeben. Das zählt nicht.':`<b>${esc(nm(w))}</b> kam auf ${S.n} von ${S.bid}.`}</p>
<ul class="w-rank">${l.map(x=>`<li style="--c:${x.color}"><i></i><span>${esc(x.name)}</span>${x.k===acc(win)?`<b class="w-plus1">+${p}</b>`:''}<span class="big" style="flex:none">${x.s}</span></li>`).join('')}</ul></div>
<button class="btn" data-a="next">${over?'Zur Siegerehrung':'Nächste Wette'}</button><button class="link" data-a="flip">${ok?'Einspruch, das galt nicht':'Einspruch, das war geschafft'}</button>`;
 if(fresh){fx.stamp(el.querySelector('.w-verdict'));if(ok){sound.good();fx.confetti(45);buzz([60,40,60])}else{sound.bad();buzz(300);fx.shake(el.querySelector('.fill'))}}},
end(){cls('w-end');ctx.ergebnis(P.map((_,i)=>S.score[S.team?S.teams.findIndex(t=>t.includes(i)):i]));const l=names().map((x,k)=>({...x,k,s:S.score[k]})).sort((a,b)=>b.s-a.s),t=l[0];
 el.innerHTML=`<div class="fill"><div class="w-fig">${fig(5,t.color)}</div><h1 class="center">${esc(t.name)} ${S.team?'siegt':'gewinnt'}!</h1><p class="center">${S.team?esc(S.teams[t.k].map(i=>P[i].name).join(', '))+'. ':''}Ab jetzt offiziell zum Angeben berechtigt.</p>
<ul class="w-rank">${l.map(x=>`<li style="--c:${x.color}"><i></i><span>${esc(x.name)}</span><span class="big" style="flex:none">${pts(x.s)}</span></li>`).join('')}</ul></div>
<button class="btn" data-a="begin">${N===2?'Revanche':'Nochmal'}</button><button class="btn2" data-a="exit">Anderes Spiel</button>`}};
const award=()=>S.ok&&S.bid>=bonus()?2:1;
const total=()=>{const a=[...S.score];a[acc(S.ok?S.lead:1-S.lead)]+=award();return a};
const finish=ok=>{halt();S.ok=ok;S.phase='drum';save();render()};
const render=f=>{halt();lock=performance.now();V[S.phase](f)};
const bidTo=(s,n)=>{S.hist.push([S.lead,S.bid]);S.lead=s;S.bid=n;S.line=Math.floor(Math.random()*3);save();const old=level();render();const f=el.querySelector('.w-fig svg');f?.animate&&fx.pop(f);fx.stamp(el.querySelector('.w-num'));
 const x=Math.min(1,(n-it().start)/bonus());beep(380+x*520,90,'triangle',.16);later(()=>beep(570+x*780,130,'triangle',.15),80);if(old>3)fx.shake(el.querySelector('.w-say'))};
const A={
begin(){store.set('wetten.opt',{goal:S.goal,body:S.body,team:S.team});begin()},
open(b){bidTo(+b.dataset.s,it().start)},
up(b){bidTo(1-S.lead,S.bid+ +b.dataset.x)},
undo(){const h=S.hist.pop();if(!h)return;[S.lead,S.bid]=h;save();render()},
skip(){topic();save();render()},
show(){S.phase='ready';S.n=0;S.left=null;S.quit=false;save();render();fx.stamp(el.querySelector('h1'));sound.boom();buzz([80,40,160])},
go(){V.three()},zurueck(){S.phase='bid';save();render()},
tap(){S.n++;const t=el.querySelector('.w-tap');t.style.setProperty('--p',S.n/S.bid);const n=t.querySelector('.big');n.textContent=S.n;fx.pop(n);buzz(20);beep(440+S.n/S.bid*620,80,'triangle',.16);save();if(S.n>=S.bid)finish(true)},
minus(){if(!S.n)return;S.n--;const t=el.querySelector('.w-tap');t.style.setProperty('--p',S.n/S.bid);t.querySelector('.big').textContent=S.n;save()},
fail(){S.quit=true;finish(false)},
flip(){S.ok=!S.ok;save();render(true)},
next(){S.score=total();S.round++;if(Math.max(...S.score)>=S.goal){S.phase='end';save();render()}else round()},
exit(){ctx.exit()}};
let lastTap=0;
el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.set){S[d.set]=d.set==='goal'?+d.v:d.v==='true';save();return render()}
 if(!d.a)return;const now=performance.now();
 // Doppeltipper und gleichzeitiges Drücken abfangen
 if(d.a==='tap'){if(now-lastTap<140)return;lastTap=now}else if(now-lock<280&&!(ctx.schnell&&S.phase==='setup'))return;
 A[d.a](b)});
// Handy gesperrt oder App gewechselt: Uhr anhalten
const vis=()=>{if(document.hidden&&S.phase==='count'){S.phase='ready';save();render()}};
document.addEventListener('visibilitychange',vis);ctx.onEnd(()=>document.removeEventListener('visibilitychange',vis));
if(!S){const o=store.get('wetten.opt',{});S={phase:'setup',goal:N===3?3:[3,5,7].includes(o.goal)?o.goal:N>4&&o.team===false?3:5,body:o.body!==false,team:N>3&&o.team!==false}}
if(S.phase==='count')S.phase='ready';if(S.phase==='drum')S.phase='result';
render()}

R.register({id:'wetten',daten:()=>[['Themen',[['wetten.topics',TOPICS]]],['Körperaufgaben',[['wetten.body',BODY]]]],title:'Zeig’s mir',tag:'Überbietet euch, bis jemand den Beweis sehen will.',min:2,max:12,color:'#10b26c',ink:INK,accent:INK,on:'#ffffff',words:'wetten bieten aufzählen angeben begriffe kategorie nenne quiz',art:ART,
rules:['Ein Thema erscheint. Zwei von euch überbieten sich: Wie viele fallen dir ein?','Glaubst du es nicht mehr? Drück auf „Zeig’s mir!“','Wer zuletzt geboten hat, muss liefern. Die andere Person zählt mit. Doppelte zählen nicht.','Geschafft gibt 1 Punkt, bei sehr hohem Gebot 2. Sonst geht der Punkt an die andere Person.'],
start,_n:{topics:TOPICS,body:BODY}});
})();
