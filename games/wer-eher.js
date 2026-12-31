// Wer würde eher: ab 3 offen mit Fingerzeig oder geheim reihum, zu zweit gleichzeitig am geteilten Schirm
(()=>{
const R=window.Rabatz,{esc,shuffle}=R;
const L=s=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean);
const PACKS={
typisch:['Typisch du',L(`
den Schlüssel in der eigenen Hand suchen
„Ich hab keinen Hunger“ sagen und dann vom anderen Teller essen
bei einer Spinne auf den Tisch springen
drei Tage lang dieselbe Jogginghose tragen
eine Diskussion über Nudelsorten gewinnen wollen
für ein Foto vom Essen das Essen kalt werden lassen
nach einem Schnupfen das Testament machen
nachts den Kühlschrank plündern und es leugnen
nur noch eine Folge schauen und um vier ins Bett gehen
beim Gewinnen einen Siegestanz aufführen
beim Verlieren „War nur Übung“ sagen
einen Streit googeln, um recht zu haben
im Auto den falschen Text lauthals mitsingen
die Bettdecke komplett für sich beanspruchen
immer zehn Minuten zu spät kommen
am Automaten die falsche Nummer drücken
für fünf Meter ein Taxi rufen wollen
ein Tier vom Straßenrand mit nach Hause bringen
im Möbelhaus nichts brauchen und mit zehn Kerzen heimkommen
das letzte Stück Kuchen heimlich essen
bei Hitze meckern, dass es warm ist, und bei Kälte auch
nach dem Friseur eine Woche Mütze tragen
einen Tag ohne Handy nicht überstehen
die Pointe vom eigenen Witz vergessen
mitten im Satz einschlafen
dem Paketboten im Bademantel öffnen
mit fremden Babys Grimassen schneiden
nachts an einer leeren Straße brav auf Grün warten
einen Zombiefilm keine zehn Minuten überleben
beim Kochen jede Schüssel im Haus benutzen
sich bei einem Möbelstück entschuldigen
eine Nachricht im Kopf beantworten und nie abschicken
`)],
harmlos:['Harmlos',L(`
einer Zimmerpflanze einen Vornamen geben
drei Stunden Tiervideos schauen und es Recherche nennen
beim Memory gegen ein Kindergartenkind verlieren
im Kino schon vor dem Hauptfilm das ganze Popcorn aufessen
einen Pullover tragen, nur weil ein Dackel drauf ist
eine Biene mit Zuckerwasser retten und sie danach vermissen
sich mit einer Ente im Park anfreunden
beim Puzzeln heimlich das letzte Teil verstecken
eine Hüpfburg nur unter Protest wieder verlassen
mit Socken in Sandalen glücklich sein
ein ganzes Gespräch nur mit Filmzitaten führen
beim Bäcker „wie immer“ sagen, obwohl dort niemand Bescheid weiß
einen Kuchen backen und nur den Teig essen
im Sommer schon Plätzchen kaufen
einem Saugroboter gute Nacht sagen
eine Kissenburg bauen und dort übernachten
bei einem Zeichentrickfilm heulen
im Supermarkt zur Hintergrundmusik tanzen
eine Sammlung schöner Steine besitzen
beim Vorlesen allen Figuren eigene Stimmen geben
eine Schneeballschlacht anzetteln und als Erstes frieren
den Wecker zwölfmal verschieben
Pommes mit Messer und Gabel essen
einen Regenwurm vom Gehweg tragen
Quizshows anschreien, weil die Antwort doch klar ist
bei jedem Spiel zuerst die ganze Anleitung vorlesen
ein Glas Gurken nicht aufbekommen und beleidigt sein
den Geburtstag vom Haustier mit Torte feiern
sich über neue Schwämme für die Küche freuen
im Freizeitpark zuerst zum Kinderkarussell rennen
einen Schneemann bauen und ihm den eigenen Schal überlassen
bei Regen absichtlich in jede Pfütze springen
eine Liste über andere Listen schreiben
beim Versteckspielen im Schrank einschlafen
für ein Eis einen Umweg von 20 Kilometern fahren
einem Navi laut widersprechen
drei Kuscheltiere mit in den Urlaub nehmen
beim Karaoke eine Ballade mit geschlossenen Augen singen
eine Taube für ihren Mut loben
sich ein Schaf wünschen und den passenden Namen schon kennen
nach einer Folge Kochshow Trüffelöl kaufen
jeden Hund auf der Straße begrüßen, aber nicht den Menschen dazu
mit dem Kühlschrank reden
einen Stein mit nach Hause nehmen, weil er nett aussieht
sich im Zoo mit einem Pinguin verbrüdern
beim Mensch ärgere dich nicht wirklich sauer werden
den Weihnachtsbaum bis Ostern stehen lassen
`)],
peinlich:['Peinlich',L(`
die Lehrkraft aus Versehen „Mama“ nennen
zurückwinken, obwohl jemand ganz anderes gemeint war
mit offenem Hosenstall eine wichtige Rede halten
gegen eine blitzsaubere Glastür laufen
eine Lästernachricht genau an die Person schicken, um die es geht
in der Videokonferenz das Mikro anlassen und laut singen
nach „Guten Appetit“ vom Service „Danke, gleichfalls“ antworten
in ein fremdes Auto einsteigen und sich anschnallen
beim Stöbern in fremden Profilen ein Foto von 2014 liken
eine Schaufensterpuppe nach dem Weg fragen
mit Klopapier am Schuh durchs Restaurant laufen
beim Angeben über die eigenen Füße stolpern
im Fitnessstudio vom Laufband geworfen werden
einen ganzen Tag lang Spinat zwischen den Zähnen haben
bei einer Beerdigung einen Lachanfall bekommen
den eigenen Namen am Telefon falsch sagen
im stillen Zugabteil laut Schlager starten
fünf Minuten an einer Tür ziehen, auf der „Drücken“ steht
eine fremde Person umarmen, weil die Jacke bekannt aussah
sich beim Probieren in einem zu engen Kleidungsstück verkeilen
dreimal „Wie bitte?“ fragen und dann einfach nicken
auf einer Hochzeit den Namen des Paares verwechseln
beim Selfie posieren, während alle zuschauen
im Aufzug laut pupsen, bevor zwölf Leute einsteigen
die Sprachnachricht mit dem Gesang in die Familiengruppe schicken
bei der Polonaise als Einzelperson übrig bleiben
beim Bezahlen den Büchereiausweis hinhalten
den Pullover den ganzen Tag falsch herum tragen
eine Statue fotografieren, die sich dann bewegt und lebt
beim ersten Kennenlernen den gleichen Witz zweimal erzählen
in der Umkleide die falsche Kabine aufreißen
nach dem Abschied in dieselbe Richtung laufen wie alle anderen
beim High Five komplett danebenhauen
vor der ganzen Klasse den eigenen Suchverlauf zeigen
Handyalarm mitten im Theater bekommen, und zwar mit Hahnenschrei
mit Zahnpasta am Kinn zum Vorstellungsgespräch gehen
beim Niesen ein Stück Kuchen über den Tisch schießen
auf der Tanzfläche ausrutschen und es als Move verkaufen
Selbstgespräche führen und dabei erwischt werden
„Ich liebe dich“ zum Kundenservice sagen
am Buffet das Dekogemüse essen
eine Stunde mit dem Preisschild am Ärmel herumlaufen
beim Tanzen im Wohnzimmer vom Postboten erwischt werden
sich selbst im Spiegelbild grüßen
beim Date die Sauce auf dem Hemd verteilen
im Restaurant den eigenen Stuhl verfehlen
bei „Ruhe bitte“ einen Schluckauf bekommen
`)],
chaos:['Chaos',L(`
beim Nudelkochen die Feuerwehr auf den Plan rufen
das Handy in den Kühlschrank legen und es dort nie wiederfinden
aus Versehen eine Demo anführen
drei Verabredungen gleichzeitig zusagen und zu keiner erscheinen
eine Ziege im Internet kaufen und sie vergessen
nachts um drei anfangen, das Wohnzimmer zu streichen
mit einem Einkaufswagen im Gartenteich landen
sich selbst auf dem Balkon aussperren
einen Escape Room durch rohe Gewalt lösen
bei Minusgraden den Schlüssel in einen Gully fallen lassen
eine Geburtstagstorte im Rucksack transportieren
einen Schrank ohne Anleitung aufbauen und ein Bett herausbekommen
ein Museum versehentlich in den Alarmzustand versetzen
fünf Minuten vor der Prüfung nach dem Fach fragen
den Grill mit einem Haartrockner anfachen und die Hecke ansengen
einen Streit zwischen zwei Möwen schlichten wollen
Spülmittel in den Geschirrspüler kippen und in Schaum versinken
eine rote Socke mit der weißen Wäsche der ganzen WG waschen
den Notausgang benutzen, weil die Schlange zu lang ist
sich zu Halloween so gut verkleiden, dass die Polizei kommt
mit einem Laubbläser die Wohnung putzen
einen Flashmob starten, bei dem niemand mitmacht
den Hochzeitsstrauß fangen und damit eine Vase umreißen
17 Browserfenster öffnen und keins davon finden, das Musik spielt
ein Zelt im Dunkeln falsch herum aufbauen
auf der Autobahn merken, dass der Kaffee noch auf dem Dach steht
einen Waschbären ins Haus lassen, weil er freundlich geschaut hat
den Feueralarm mit dem Lichtschalter verwechseln
für die Party einladen und das Datum weglassen
eine Drohne im ersten Versuch im Nachbarbaum parken
sich beim Haareschneiden spontan für „Mach einfach“ entscheiden
mit einem Tretboot in eine fremde Regatta geraten
das WLAN der Nachbarschaft lahmlegen
beim Umzug den Karton mit den Schlüsseln ganz unten einladen
ein geliehenes Fahrrad an das falsche Fahrrad anschließen
aus Langeweile die eigenen Haare grün färben
Konfetti in den Ventilator werfen
den Teppich verkehrt herum verlegen und das Kunst nennen
bei einer Auktion am Ohr kratzen und ein Klavier ersteigern
in einer Zombie-Apokalypse zuerst die Tür öffnen, um nachzuschauen
für vier kochen und 40 Portionen herausbekommen
mit Sekundenkleber an der eigenen Bastelei hängen bleiben
die Küche beim Pfannkuchenwenden neu tapezieren
das Handy suchen, während es am Ohr klebt
beim Möbelaufbau drei wichtige Schrauben übrig haben
mit dem Rasenmäher das eigene Kabel erwischen
Salz und Zucker im Geburtstagskuchen vertauschen
`)],
freund:['Freundschaft',L(`
nachts um vier losfahren, um jemanden aus der Runde abzuholen
ein Geheimnis mit „Sag es nicht weiter“ weitersagen
beim Umzug helfen und nur die Pflanze tragen
nach zwei Wochen auf eine Nachricht mit „haha“ antworten
den Geburtstag aller auswendig wissen
sich fünf Euro leihen und es für immer vergessen
das letzte Stück Pizza teilen
beim Trösten selbst mehr weinen als alle anderen
für die ganze Runde kochen, ohne dass jemand gefragt hat
„Bin gleich da“ schreiben und noch unter der Dusche stehen
nach einem Streit mit Kuchen vor der Tür stehen
peinliche Kinderfotos auf der Hochzeitsfeier zeigen
eine Gruppenreise vorschlagen und nie wieder erwähnen
den Lieblingspulli ausleihen und als eigenen ausgeben
beim Horrorfilm die Hand der Person daneben zerquetschen
alle anderen in einem Brettspiel eiskalt verraten
ungefragt Beziehungstipps mit Schaubild geben
ein Foto posten, auf dem alle anderen schrecklich aussehen
jemanden im Wald zurücklassen, wenn ein Bär kommt
sich nach zehn Jahren noch an einen Streit um Kekse erinnern
eine Überraschungsparty planen und sich dabei verplappern
eine zwölfminütige Sprachnachricht ohne Inhalt schicken
in der Prüfung alle abschreiben lassen
bei jedem Treffen denselben alten Urlaub erwähnen
einen gemeinsamen Podcast vorschlagen
in einer fremden Stadt sofort neue Freundschaften schließen
drei Tage beleidigt sein und auf „Was ist?“ mit „Nichts“ antworten
die beste Ausrede für alle anderen erfinden
heimlich eine Rangliste der Runde führen
beim Verlieren einen Spieleabend für beendet erklären
eine Freundschaft mit der Großmutter von jemandem hier anfangen
beim Einladen „Bringt nichts mit“ sagen und es dann übel nehmen
für die Clique einen Rap schreiben und auch vortragen
Geschenke erst auf dem Weg zur Feier an der Tankstelle kaufen
im Notfall als einzige Person ruhig bleiben
einen Insiderwitz so oft bringen, bis ihn niemand mehr mag
beim Spieleabend diskret die Regeln neu erfinden
aussprechen, was sonst niemand zu sagen wagt
alle Screenshots aus dem Gruppenchat aufbewahren
beim Abschied noch eine Stunde im Flur stehen und reden
für jemanden aus der Runde vor Gericht ein Alibi basteln
die Rechnung auf den Cent genau aufteilen
zuerst „Entschuldigung“ sagen
das Geburtstagsgeschenk schon vorher verraten
dem anderen die letzte Pommes klauen
beim gemeinsamen Film nach zehn Minuten schlafen
heimlich eine Folge der gemeinsamen Serie vorgucken
`)],
zukunft:['Zukunft',L(`
in zehn Jahren auf einem Hof mit acht Alpakas leben
mit einer völlig sinnlosen Erfindung reich werden
in die Politik gehen und mehr Ferien versprechen
im Lotto gewinnen und den Schein mitwaschen
als Erstes auf den Mars ziehen und sich über das Wetter beschweren
mit 80 noch auf ein Metal-Festival gehen
eine eigene Sekte gründen, in der es nur um Käse geht
den Nobelpreis bekommen und die Verleihung verschlafen
ein Buch schreiben, in dem alle hier schlecht wegkommen
mit 50 den siebten Studiengang anfangen
mit einem Food-Truck durchs Land fahren
das ganze Leben im selben Ort wohnen und dort alle kennen
von einem Roboter gefeuert werden
in einer Dokumentation über rätselhafte Vorfälle auftauchen
mit 35 zum ersten Mal eine Steuererklärung öffnen
eine Insel kaufen und dort sofort Regeln aufstellen
im Alter Kinder vom Rasen verjagen
heiraten, ohne vorher jemandem Bescheid zu sagen
einen Weltrekord im Stapeln von Waffeln aufstellen
mit einem Tanzvideo über Nacht berühmt werden
im Pflegeheim den Rollatorführerschein verlieren
eine Firma gründen und sich selbst zum Mitglied des Monats wählen
den Beruf wechseln, weil der neue eine schönere Mütze hat
eine Zeitkapsel vergraben und den Ort vergessen
in einer Talkshow komplett die Fassung verlieren
in 20 Jahren immer noch dieselbe Jacke tragen
zwölf Katzen haben und behaupten, es seien nur drei
eine Talentshow gewinnen, und zwar mit Bauchreden
irgendwann allein die Welt umsegeln
eine Villa besitzen und nur ein Zimmer benutzen
als Stimme in der U-Bahn die Haltestellen ansagen
mit einer Zeitmaschine nur zum Mittagessen von gestern reisen
im Ruhestand eine Jugendbande anführen
ein Museum über das eigene Leben eröffnen
durch einen dummen Zufall ein Land regieren
in einem Jahr alle guten Vorsätze noch einhalten
das eigene Kind nach einer Nudelsorte benennen
ein Restaurant eröffnen, in dem es nur Toast gibt
von Aliens entführt und nach einem Tag zurückgebracht werden
mit 70 das erste Tattoo stechen lassen
der künstlichen Intelligenz als Erstes die Weltherrschaft anbieten
eine Straße nach sich benannt bekommen, und zwar eine Sackgasse
mit 60 noch einen Kuscheltierzoo haben
aus Versehen einen Trend starten
den Traumjob nach einem Tag kündigen
im Fernsehen beim Kochen etwas anzünden
`)],
reise:['Reise und Alltag',L(`
am Flughafen merken, dass der Pass zu Hause liegt
für ein Wochenende drei Koffer packen
im falschen Zug sitzen und es erst nach zwei Stunden bemerken
im Ausland aus Versehen Ziegenhirn bestellen und tapfer aufessen
mit einem Handtuch um sechs Uhr früh die Liege sichern
am ersten Urlaubstag einen Sonnenbrand in Brillenform bekommen
ohne Karte und Handy den Weg finden
im Hotel sämtliche Minishampoos mitnehmen
nach der Landung klatschen
im Urlaub Heimweh nach dem eigenen Brot bekommen
beim Zelten nach einer Stunde ins Auto umziehen
mit Händen und Füßen in einer fremden Sprache einen Teppich kaufen
bei der Stadtführung mehr reden als die Person mit dem Schirm
auf einer Wanderung mit Turnschuhen „Das schaffen wir noch“ sagen
eine Weltreise nur mit Handgepäck machen
schon vor der Abfahrt alle Brote für die Fahrt aufessen
im Flugzeug auf der Schulter einer fremden Person einschlafen
aus jedem Urlaub einen hässlichen Magneten mitbringen
den Koffer erst wieder auspacken, wenn die nächste Reise ansteht
von einem Affen die Sonnenbrille geklaut bekommen
eine Kreuzfahrt gewinnen und seekrank am Pool liegen
die Reiseroute in einer Tabelle mit Farbcode planen
das Auto im Parkhaus suchen und schließlich ein Taxi nehmen
ohne Hunger einkaufen und trotzdem mit fünf Tüten Chips heimkommen
Wäsche so lange stapeln, bis der Stuhl darunter verschwindet
die Milch leer trinken und die Packung zurückstellen
sechs Abos bezahlen und keins davon nutzen
jeden Brief mit Fenster ungeöffnet in eine Schublade legen
sich im Fitnessstudio anmelden und nur die Sauna besuchen
montags um sechs freiwillig joggen gehen
mit einer Tüte voller Tüten in der Küche leben
eine Tasse im Zimmer züchten, bis sie Fell bekommt
an der Selbstbedienungskasse mit der Maschine streiten
für den Weg zum Briefkasten das Auto nehmen
zu spät kommen und trotzdem noch Kaffee dabeihaben
ein Regal zwei Jahre lang „morgen“ anschrauben
ein Paket bei den Nachbarn abholen und dort bis abends bleiben
beim Arzttermin alle Zeitschriften lesen und den Aufruf verpassen
einen Kassenzettel von 2011 noch im Portemonnaie haben
die Spülmaschine nach allen anderen noch einmal richtig einräumen
mit nassen Haaren zum Bus rennen und ihn trotzdem verpassen
den Einkaufszettel schreiben und ihn auf dem Tisch liegen lassen
im Urlaub nur das Hotelbuffet besichtigen
das Navi anbrüllen und trotzdem falsch abbiegen
die Koffer erst eine Stunde vor Abfahrt packen
auf einer einsamen Insel nach WLAN fragen
`)]};
const IDS=Object.keys(PACKS),label=p=>p==='eigene'?'Eigene Frage':PACKS[p][0];
// Auszeichnungen: erster Titel je Paket geht an die Person mit den meisten Stimmen darin
const T=s=>L(s).map(x=>x.split('|'));
const AW={
typisch:T(`Original mit Siegel|Kopien sind zwecklos.
Gewohnheitstier mit Diplom|Jeden Tag dasselbe, jeden Tag überrascht.
Weltmacht am Kühlschrank|Regiert nachts und leugnet morgens.
Wiederholungstat in Person|Es war wieder keine Absicht.
Hoheit der Jogginghose|Regiert vom Sofa aus.`),
harmlos:T(`Oberhaupt aller Kuschelwesen|Selbst Zimmerpflanzen fassen hier Vertrauen.
Sonnenschein vom Dienst|Gute Laune, auch ohne Grund.
Fachkraft für Kissenburgen|Statisch fragwürdig, menschlich einwandfrei.
Entenflüsternde Person|Der Stadtpark ist informiert.
Seele von einem Teddybär|Weich, treu, leicht zerknautscht.
Goldmedaille im Nettsein|Die Pfütze wurde trotzdem mitgenommen.
Lizenz zum Kichern|Gültig in allen Freizeitparks.`),
peinlich:T(`Fettnäpfchen-Legende|Kein Napf zu klein, kein Anlauf zu kurz.
Weltrekord im Zurückwinken|Gemeint war allerdings jemand anderes.
Peinlichkeitsbeauftragte Person|Zuständig, sobald es ganz still im Raum wird.
Glastür-Prüfstelle|Jede Scheibe persönlich getestet.
Lebende Blooper-Rolle|Die besten Szenen passieren aus Versehen.
Hoheit der roten Ohren|Leuchtet auch bei Stromausfall.
Talent für falsche Momente|Das Timing ist immer perfekt daneben.`),
chaos:T(`Chaosbeauftragte Person|Ordnung ist nur ein Gerücht.
Naturkatastrophe mit Vornamen|Der Wetterdienst warnt inzwischen persönlich.
Wandelnder Feueralarm|Bitte ruhig zum Ausgang gehen.
Schutzheilige Person der Scherben|Bringt Glück, behaupten zumindest alle.
Fachkraft für schlechte Ideen|Die Umsetzung war dafür tadellos.
Plan B in Menschengestalt|Plan A brennt schon.
Konfetti im Ventilator|Schön anzusehen, schwer wegzuräumen.`),
freund:T(`Herz der Runde|Ohne diese Person wäre es nur ein Gruppenchat.
Notrufnummer mit Humor|Geht auch nachts um vier ran. Meistens.
Lebendes Gruppenarchiv|Vergisst nichts. Wirklich gar nichts.
Kummerkasten mit Kuchen|Erst zuhören, dann Nachtisch.
Diplomatisches Korps der Clique|Schlichtet jeden Streit und beginnt nur jeden zweiten.
Tresor mit kleinem Leck|Geheimnisse sind hier fast sicher.
Klebstoff der Clique|Hält alles zusammen, auch den Flurabschied.`),
zukunft:T(`Legende von morgen|Das Denkmal ist schon bestellt.
Weltherrschaft auf Probe|Der Testzeitraum endet nie.
Visionäre Person mit Alpakas|Der Businessplan hat Fell.
Zukünftige Schlagzeile|Ob vorn oder unter Kurioses, bleibt offen.
Genie mit Verspätung|Der Nobelpreis wartet noch im Paketshop.
Erste Person auf dem Mars|Der Koffer steht schon im Flur.
Sackgasse mit eigenem Straßenschild|Berühmt, aber überschaubar.`),
reise:T(`Oberhaupt der Verpeilung|Der Pass liegt übrigens auf dem Küchentisch.
Außenministerium für Pauschalreisen|Klatscht bei jeder Landung.
Wegweisende Person ohne Weg|Aber sehr überzeugend.
Hüterin oder Hüter der Tütentüte|Die Küche ist in guten Händen.
Bonusmeilen auf zwei Beinen|Heute hier, morgen im falschen Zug.
Wäschestuhl-Architektur|Drei Meter hoch und kein Ende.
Handgepäck mit Persönlichkeit|Leicht über dem erlaubten Gewicht.`),
eigene:T(`Sonderfall der Runde|Für diese Person brauchte es eigene Fragen.
Maßgeschneiderter Verdachtsfall|Die Frage war ganz sicher Zufall.
Insiderwitz auf zwei Beinen|Außenstehende verstehen das nicht.`),
null:T(`Unschuld in Person|Null Stimmen. Das ist verdächtig.
Meisterhaft getarnt|Niemand hat etwas bemerkt. Noch nicht.
Unbeschriebenes Blatt|Oder sehr gut im Radieren.
Geist der Runde|War die ganze Zeit hier. Angeblich.
Weiße Weste, frisch gebügelt|Nicht ein einziger Fleck.
Neutrale Schweiz am Tisch|Hält sich aus allem raus.`),
rest:T(`Geheimtipp des Abends|Unterschätzt und stolz darauf.
Joker der Runde|Passt überall ein bisschen.
Ehrenmitglied im Verdächtigenkreis|Mit eigenem Stuhl.
Dunkles Pferd im Rennen|Beim nächsten Mal wird es ernst.
Allzweckwaffe der Clique|Für jede Frage irgendwie geeignet.
Rätsel mit Beinen|Die Lösung steht auch nicht auf der Rückseite.
Bonuslevel der Runde|Nur wenige haben es freigeschaltet.
Kleingedrucktes des Abends|Wer es liest, ist überrascht.
Stilles Wasser mit Strudel|Tiefer, als es aussieht.
Wundertüte der Runde|Inhalt kann von der Abbildung abweichen.`)};
// Titel für eine einzige Frage
const KT={
typisch:L(`Typisch Hoheit
Klassiker des Abends
Majestät Macke
Wiederholungstat`),harmlos:L(`Hoheit Herzchen
Kuschelkrone
Majestät Mild
Gold im Liebsein`),peinlich:L(`Hoheit Hoppla
Majestät Rotes Ohr
Krone der Scham
Fettnapf in Gold`),chaos:L(`Majestät Murks
Krone aus Scherben
Hoheit Holterdiepolter
Alarmstufe Gold`),freund:L(`Clique in Person
Krone der Kumpel
Majestät Mitgefangen
Hoheit Herzblut`),zukunft:L(`Majestät von morgen
Hoheit Hirngespinst
Krone 3000
Schlagzeile in Gold`),reise:L(`Majestät Falscher Zug
Hoheit Handgepäck
Krone der Verpeilung
Gold im Verlaufen`),eigene:L(`Sonderkrone
Hoheit Hausgemacht
Majestät Maßarbeit`)};
const KS=['Finger lügen nicht.','Leugnen ist zwecklos.','Möchtest du dich äußern?','Das sah man kommen.','Die Beweislage ist erdrückend.','Trag es mit Würde.'];
// Urteile zu zweit, nach Prozent
const DU=[[100,'Ein Gehirn, zwei Köpfe','Unheimlich. Wer von euch ist der Spiegel?'],[80,'Fast Gedankenlesen','Ihr könnt aufhören zu reden. Ihr wisst es ja schon.'],[60,'Eingespieltes Team','Ihr kennt euch gut. Den Rest streitet ihr aus.'],[40,'Halb wahr, halb gelogen','Eine Hälfte stimmt. Nur welche?'],[20,'Zwei Welten','Einer von euch schwindelt. Oder beide.'],[0,'Habt ihr euch gerade erst getroffen?','Stellt euch doch noch mal kurz vor.']];
const JA=['Ganz klar.','Keine Zweifel.','Schuldig, einstimmig.','Da gibt es nichts zu reden.','Das ging schnell.'];
const BEIDE=['Beide wollen es gewesen sein.','Zwei Geständnisse, ein Täter zu viel.','So viel Ehrlichkeit auf einmal.'];
const KEINER=['Ihr schiebt es euch gegenseitig zu.','Keiner will es gewesen sein.','Zwei Finger, zwei Ausreden.'];
// Fragen, die nur in einer Gruppe Sinn ergeben
const GRUPPE=/Runde|Clique|aller |alle anderen|alle zuschauen|Gruppen|jemandem hier|alle hier|alle abschreiben|einzige Person/;
const MOOD={
 norm:'<path d="M34 66q16 12 32 0" fill="none"/>',
 froh:'<path d="M30 60h40q-2 22-20 22t-20-22z" fill="#fff"/>',
 baff:'<ellipse cx="50" cy="70" rx="8" ry="11" fill="#1c0a12"/>',
 sauer:'<path d="M34 74q16-14 32 0M28 30l16 8M72 30l-16 8" fill="none"/>'};
const face=(c,m='norm',crown)=>`<svg class="face" viewBox="0 ${crown?-34:0} 100 ${crown?134:100}" aria-hidden="true"><g stroke="#1c0a12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><circle cx="50" cy="52" r="42" fill="${c}"/><circle cx="35" cy="46" r="9" fill="#fff"/><circle cx="65" cy="46" r="9" fill="#fff"/><g class="mund">${MOOD[m]}</g>${crown?'<path class="krone" d="M18 18l-6-40 22 16 16-24 16 24 22-16-6 40q-32-9-64 0z" fill="#ffe14d"/>':''}</g><circle cx="36" cy="48" r="4" fill="#1c0a12"/><circle cx="64" cy="48" r="4" fill="#1c0a12"/></svg>`;
const hand=(t,c,s)=>`<g transform="${t}"><path d="M-62-17h36v34h-36z" fill="${c}"/><path d="M-30-20h9v40h-9z" fill="#fff"/><path d="M-21-15q12-7 24-4l32 1q8 1 8 8t-8 8l-20 1q6 5 1 10 3 6-3 9-5 5-14 3-13 0-20-5z" fill="${s}"/><path d="M15-1H2M16 9H4" /></g>`;
const art=`<svg viewBox="0 0 200 200" aria-hidden="true"><g class="m" style="--a:m-rund;--d:60s;--o:100px 100px;animation-timing-function:linear"><path d="M100 6l13 25 26-13 1 29 30-1-12 27 30 9-22 20 22 20-30 9 12 27-30-1-1 29-26-13-13 25-13-25-26 13-1-29-30 1 12-27-30-9 22-20-22-20 30-9-12-27 30 1 1-29 26 13z" fill="#ffe14d"/></g>
<g stroke="#1c0a12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M58 200v-14q0-32 42-32t42 32v14z" fill="#d3142e"/><path d="M88 138h24v20q-12 10-24 0z" fill="#e8a878"/><circle cx="61" cy="104" r="9" fill="#f3bd8b"/><circle cx="139" cy="104" r="9" fill="#f3bd8b"/><path d="M62 92q0-38 38-38t38 38v14q0 40-38 40t-38-40z" fill="#f3bd8b"/><path d="M59 92q-6-46 41-48 47 0 41 48-8-4-12-18-22 10-50-2-6 16-20 20z" fill="#1c0a12"/><circle cx="84" cy="98" r="11" fill="#fff"/><circle cx="116" cy="98" r="11" fill="#fff"/><ellipse cx="100" cy="127" rx="9" ry="11" fill="#1c0a12"/><path d="M74 82l12-4M126 82l-12-4" fill="none"/>
<g class="m" style="--a:m-zwei;--t:translate(6px,2px);--d:4s;--w:0s">${hand('translate(24 66) rotate(18)','#0a7a4b','#a8683c')}</g><g class="m" style="--a:m-zwei;--t:translate(-6px,2px);--d:4s;--w:-1s">${hand('translate(176 66) scale(-1 1) rotate(18)','#ff4f79','#ffd0a8')}</g><g class="m" style="--a:m-zwei;--t:translate(6px,-3px);--d:4s;--w:-3s">${hand('translate(26 156) rotate(-24)','#fff','#f3bd8b')}</g><g class="m" style="--a:m-zwei;--t:translate(-6px,-3px);--d:4s;--w:-2s">${hand('translate(174 156) scale(-1 1) rotate(-24)','#ff9a1f','#7a4526')}</g></g>
<g class="m" style="--a:m-kurz;--t:translate(-4px,-4px);--d:4s" fill="#1c0a12"><circle cx="86" cy="99" r="4"/><circle cx="114" cy="99" r="4"/></g></svg>`;
const css=`
.g-wer-eher .lab{font-weight:700;margin-bottom:8px}
.g-wer-eher .modes{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.g-wer-eher .modes button{background:var(--soft);color:#1c0a12;text-align:left;padding:12px;font-weight:500;font-size:15px;line-height:1.3;display:flex;flex-direction:column;justify-content:flex-start}
.g-wer-eher .modes b{font:400 25px/1.15 Anton,Impact,sans-serif;display:block;margin-bottom:4px}
.g-wer-eher .modes [aria-pressed=true]{background:#1c0a12;color:#fff}
.g-wer-eher .foot{position:sticky;bottom:env(safe-area-inset-bottom,0px);margin-top:auto;padding:10px 0 12px;background:var(--bg);display:grid;gap:10px;z-index:1}
.g-wer-eher .meta{display:flex;justify-content:space-between;gap:10px;font-weight:700}
.g-wer-eher .q{font-size:clamp(30px,9.4vw,46px);line-height:1.18;hyphens:auto}
.g-wer-eher .q small{display:block;color:var(--accent);font-size:.72em;margin-bottom:8px}
.g-wer-eher .q.s{font-size:23px}
.g-wer-eher .count{font-size:min(62vw,300px);line-height:1;animation:g-wer-eher-pop .35s ease-out;color:var(--accent)}
.g-wer-eher .count.w{font-size:min(27vw,130px)}
.g-wer-eher .who{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.g-wer-eher .who button{background:#fff;color:#1c0a12;min-height:56px;font-size:18px;text-align:left;display:flex;align-items:center;gap:10px;padding:8px 10px;line-height:1.15}
.g-wer-eher .who i{flex:none;width:28px;height:28px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center}
.g-wer-eher .who svg{width:18px;visibility:hidden}
.g-wer-eher .who span{overflow-wrap:anywhere}
.g-wer-eher .who [aria-pressed=true]{background:var(--accent);outline:4px solid #1c0a12;outline-offset:-4px}
.g-wer-eher .who [aria-pressed=true] svg{visibility:visible}
.g-wer-eher .bars{display:grid;gap:12px}
.g-wer-eher .bars p{display:flex;justify-content:space-between;gap:10px;font-weight:700;line-height:1.25}
.g-wer-eher .bars div div{background:#e3e7f2;border-radius:8px;height:22px;margin-top:4px;overflow:hidden}
.g-wer-eher .bars i{display:block;height:100%;width:var(--w);background:var(--c);border-radius:8px;transform-origin:left;animation:g-wer-eher-grow 1.8s cubic-bezier(.3,0,.2,1) both}
.g-wer-eher .late{animation:g-wer-eher-in .35s 1.8s both}
.g-wer-eher .award{border-left:14px solid var(--c);padding:14px 16px}
.g-wer-eher .award p{line-height:1.35}
.g-wer-eher .award h3{margin:2px 0 4px;font-size:25px}
.g-wer-eher .addown{display:flex;gap:8px}
.g-wer-eher .addown button{flex:none;background:#1c0a12;color:#fff}
@keyframes g-wer-eher-pop{from{transform:scale(1.5);opacity:0}}
@keyframes g-wer-eher-grow{from{transform:scaleX(0)}}
@keyframes g-wer-eher-in{from{opacity:0;transform:translateY(8px)}}
@keyframes g-wer-eher-krone{0%{transform:translateY(-90px) rotate(-25deg);opacity:0}60%{transform:translateY(6px) rotate(4deg);opacity:1}}
@keyframes g-wer-eher-ran{0%{transform:translateX(-90px)}70%{transform:translateX(9px)}}
@keyframes g-wer-eher-auf{to{transform:translateY(-110px) rotate(var(--d));opacity:0}}
@keyframes g-wer-eher-denk{50%{opacity:.35}}
.g-wer-eher .face{display:block;width:100%;height:auto;overflow:visible}
.g-wer-eher .ring{display:block;width:min(100%,340px);max-height:58vh;margin:auto;overflow:visible}
.g-wer-eher .ring .h{transform:rotate(var(--r,0deg));transition:transform .55s cubic-bezier(.3,1.7,.5,1)}
.g-wer-eher .ring.zu .h{transform:translateX(20px);transition:transform .22s cubic-bezier(.3,2.2,.5,1)}
.g-wer-eher .ring text{font:400 104px Anton,Impact,sans-serif;fill:#ffe14d}
.g-wer-eher .ring.zu text{font-size:46px}
.g-wer-eher .thron{position:relative;width:100%;max-width:min(300px,38vh);margin:0 auto}
.g-wer-eher .fill:has(.thron){gap:10px}
.g-wer-eher .more>*+*{margin-top:12px}
.g-wer-eher .thron>svg{display:block;width:100%;overflow:visible}
.g-wer-eher .thron .h{animation:g-wer-eher-ran .4s var(--v) both}
.g-wer-eher .koepfe{position:absolute;inset:0;display:flex;justify-content:center;align-items:center;gap:6px;padding:0 21%}
.g-wer-eher .koepfe .face{flex:0 1 140px}
.g-wer-eher .krone{transform-box:fill-box;transform-origin:50% 100%;animation:g-wer-eher-krone .55s var(--kd,.35s) both}
.g-wer-eher .titel{display:inline-block;background:#ffe14d;color:#1c0a12;border-radius:10px;padding:4px 14px;font:400 25px/1.25 Anton,Impact,sans-serif}
.g-wer-eher .auf{position:absolute;left:50%;top:30%;font:400 28px Anton,Impact,sans-serif;color:#fff;background:#1c0a12;border-radius:10px;padding:2px 12px;z-index:2;pointer-events:none;white-space:nowrap;animation:g-wer-eher-auf 1s ease-out both}
.g-wer-eher .re button{flex:1 1 90px;padding:8px 6px}
.g-wer-eher .late .kopf{display:flex;gap:14px;align-items:center;--kd:1.9s}
.g-wer-eher .late .kopf>svg{flex:none;width:76px}
.g-wer-eher .award{display:flex;gap:14px;align-items:flex-start}
.g-wer-eher .award>svg{flex:none;width:54px}
.g-wer-eher .duo{position:relative;flex:none;height:calc(100vh - 60px - env(safe-area-inset-top,0px));height:calc(100dvh - 60px - env(safe-area-inset-top,0px));min-height:480px;margin:-2px -16px -40px;display:flex;flex-direction:column;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.g-wer-eher .half{flex:1 1 0;min-height:0;padding:14px 16px;display:flex;flex-direction:column;gap:12px;justify-content:space-between;overflow:hidden}
.g-wer-eher .half.o{transform:rotate(180deg);background:#ffe14d;color:#1c0a12;--lab:#1440b8}
.g-wer-eher .half.u{background:#2f6bff;--lab:#ffe14d}
.g-wer-eher .half .q{font-size:clamp(23px,7vw,34px);margin:auto 0}
.g-wer-eher .half .q small{color:var(--lab);margin-bottom:4px}
.g-wer-eher .zwei{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.g-wer-eher .zwei button{background:#fff;color:#1c0a12;min-height:88px;display:flex;align-items:center;gap:10px;padding:8px 10px;text-align:left;font-size:16px;line-height:1.15;touch-action:none}
.g-wer-eher .zwei svg{flex:none;width:44px}
.g-wer-eher .zwei b{display:block;font:400 30px/1.05 Anton,Impact,sans-serif}
.g-wer-eher .zwei span{overflow:hidden;text-overflow:ellipsis}
.g-wer-eher .wart{min-height:88px;display:grid;place-items:center;border:3px solid currentColor;border-radius:12px;font-weight:700;text-align:center}
.g-wer-eher .wart span{animation:g-wer-eher-denk 1.1s infinite}
.g-wer-eher .mitte{flex:none;background:#1c0a12;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 6px 0 16px;font-weight:700;min-height:46px}
.g-wer-eher .mitte button{text-decoration:underline;min-height:44px}
.g-wer-eher .half .res{flex:1;display:flex;align-items:center;justify-content:center;gap:14px;min-height:0}
.g-wer-eher .half .res>.bild{flex:none;width:84px;--kd:.15s}
.g-wer-eher .half .res>.bild.two{display:flex;width:112px}
.g-wer-eher .half .res h2{font-size:clamp(32px,10vw,46px)}
.g-wer-eher .half .res p{font-weight:700;line-height:1.25;margin-top:4px}
.g-wer-eher .half .weiter{background:#1c0a12;color:#fff;min-height:54px;font-size:19px;touch-action:none}
.g-wer-eher .proz{font-size:min(38vw,170px);line-height:1;color:var(--accent)}
.g-wer-eher .zeig{display:flex;align-items:center;gap:14px}.g-wer-eher .zeig svg{flex:none;width:52px}
@media(prefers-reduced-motion:reduce){.g-wer-eher .late,.g-wer-eher .krone,.g-wer-eher .thron .h{animation-delay:0s!important}.g-wer-eher .auf{display:none}}`;
const CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>';
const pick=a=>a[Math.floor(Math.random()*a.length)];

function start(ctx){
 if(!document.getElementById('css-wer-eher')){const s=document.createElement('style');s.id='css-wer-eher';s.textContent=css;document.head.append(s)}
 const el=ctx.root,P=ctx.players,N=P.length,duo=N===2,OPT=duo?'wer-eher.opt2':'wer-eher.opt',o=R.store.get(OPT,{});
 const ZERO={used:false,last:'',turn:0,n:0,q:null,ballots:[],tally:{},line:'',awards:null,tie:null,crown:null,crowns:Array(N).fill(0),hits:0,streak:0,best:0,lost:0,votes:null};
 const fresh=()=>JSON.parse(JSON.stringify(ZERO));
 const S=ctx.saved?{...fresh(),...ctx.saved}:{ph:'setup',mode:o.mode==='geheim'?'geheim':'offen',packs:(o.packs||(duo?['typisch','harmlos','peinlich']:['typisch','peinlich','chaos'])).filter(p=>PACKS[p]),rounds:[10,20,0].includes(o.rounds)?o.rounds:10,self:!!o.self,own:[],...fresh()};
 const DECK='wer-eher.',list=p=>duo?PACKS[p][1].filter(t=>!GRUPPE.test(t)):PACKS[p][1];
 let more=false,multi=false,dv=[null,null],busy=false;
 let sel=[],shown=0;
 const save=()=>ctx.save(S);
 const show=h=>{if(ctx.dead)return;R.micStop();busy=false;el.innerHTML=h;shown=performance.now();scrollTo(0,0)};
 const qH=(s='')=>`<h2 class="q ${s}" lang="de"><small>Wer würde eher</small>${esc(S.q.t)}?</h2>`;
 const meta=(r='')=>`<div class="meta"><span>${S.rounds?`Frage ${Math.min(S.n+(S.used?0:1),S.rounds)} von ${S.rounds}`:`Frage ${S.n+(S.used?0:1)}`}</span>${r||`<span>${esc(label(S.q.p))}</span>`}</div>`;
 const who=l=>`<div class="who">${l.map(p=>`<button data-who="${p.i}" aria-pressed="${sel.includes(p.i)}" style="--c:${p.color}"><i>${CHECK}</i><span>${esc(p.name)}</span></button>`).join('')}</div>`;
 const over=()=>S.rounds&&S.n>=S.rounds;
 function next(){
  const left=S.rounds?S.rounds-S.n:99;let k=S.own.findIndex(x=>x.now);
  if(k<0&&S.own.length&&(S.own.length>=left||Math.random()<.35))k=0;
  if(k>=0)S.q={p:'eigene',t:S.own.splice(k,1)[0].t};
  else{let l=S.packs.filter(p=>p!==S.last);if(!l.length)l=S.packs;const p=S.last=l[R.topf(l.map(x=>[DECK+x,list(x)]))];S.q={p,t:R.draw(DECK+p,list(p))}}
  S.used=false;S.ballots=[];S.turn=0;S.tie=S.crown=S.votes=null;S.ph=duo?'duo':'q';render()}
 const add=(i,v)=>{const t=S.tally[S.q.p]??=Array(N).fill(0);t[i]+=v};
 const count=()=>{const c=Array(N).fill(0);S.ballots.forEach(b=>c[b]++);return c};
 function render(){save();sel=[];multi=false;V[S.ph]()}
 const names=(l,w='und')=>{const a=l.map(i=>P[i].name);return a.length<2?a.join(''):a.slice(0,-1).join(', ')+` ${w} `+a.at(-1)};
 const kick=()=>S.tie?`Stechen: ${S.tie.length>4?S.tie.length+' Leute':names(S.tie,'oder')}`:'Finger bereit!';
 // Kranz aus Händen, alle zeigen zur Mitte
 const SKIN=['#f3bd8b','#a8683c','#ffd0a8','#7a4526'];
 const kranz=(l,rx,ry,sc,cx=160,cy=160,off=0)=>l.map((p,k)=>{const a=(k/l.length*360+off)*Math.PI/180,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry,w=Math.atan2(cy-y,cx-x)*180/Math.PI;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(1)}) scale(${sc})"><g class="h" style="--v:${k*70}ms">${hand(Math.abs(w)>90?'scale(1 -1)':'',p.color,SKIN[k%4])}</g></g>`}).join('');
 const STR='stroke="#1c0a12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
 const V={
 setup(){show(`<div><p class="lab">${duo?'So stimmt ihr ab':'Wie stimmt ihr ab?'}</p>${duo?`<div class="panel zeig">${face(P[0].color,'froh')}<p><b>Gleichzeitig.</b> Handy flach zwischen euch, jeder tippt auf seiner Hälfte.</p>${face(P[1].color,'baff')}</div>`:`<div class="modes"><button data-mode="offen" aria-pressed="${S.mode==='offen'}"><b>Offen</b>Alle zeigen auf drei.</button><button data-mode="geheim" aria-pressed="${S.mode==='geheim'}"><b>Geheim</b>Das Handy geht rum.</button></div>`}</div>
<div><p class="lab">Welche Fragen?</p><div class="chips">${IDS.map(p=>`<button class="chip" data-pack="${p}" aria-pressed="${S.packs.includes(p)}">${PACKS[p][0]}</button>`).join('')}</div></div>
<details class="more" ${more?'open':''}><summary>Mehr Einstellungen</summary><div class="seg"><span>Fragen</span>${[10,20,0].map(r=>`<button data-rounds="${r}" aria-pressed="${S.rounds===r}">${r||'Endlos'}</button>`).join('')}</div>
${!duo&&S.mode==='geheim'?`<div class="seg"><span>Sich selbst wählen</span><button data-self="1" aria-pressed="${S.self}">Erlaubt</button><button data-self="0" aria-pressed="${!S.self}">Verboten</button></div>`:''}
<button class="btn2" data-a="own">Eigene Frage dazu${S.own.length?` (${S.own.length} dabei)`:''}</button></details>
<div class="foot"><button class="btn" data-a="go" ${S.packs.length?'':'disabled'}>${S.packs.length?'Erste Frage':'Wählt ein Paket'}</button></div>`);
  el.querySelector('.more').ontoggle=e=>{more=e.target.open}},
 own(msg=''){show(`<div class="fill"><h2>Eigene Frage</h2><p>Wer würde eher …</p><form class="addown"><input id="we-own" maxlength="110" autocomplete="off" enterkeyhint="done" placeholder="im Schlafanzug einkaufen" aria-label="Eigene Frage"><button type="button" data-a="mic" aria-label="Frage einsprechen">${R.MIC}</button></form><p class="hint" id="we-hint" role="status">${esc(msg)}</p></div>
<div class="foot"><button class="btn" data-a="ownadd">Frage hinzufügen</button><button class="btn2" data-a="back">Zurück</button></div>`)},
 q(){show(`${meta()}<div class="fill">${qH()}</div><div class="foot"><button class="btn" data-a="vote">${S.mode==='offen'?'Auf drei zeigen':'Geheim abstimmen'}</button><div class="row"><button class="btn2" data-a="skip">Überspringen</button><button class="btn2" data-a="own">Eigene Frage</button></div>${S.n?'<button class="link" data-a="end">Auswerten</button>':''}</div>`)},
 pick(){const t=S.tie,l=t?P.filter(p=>t.includes(p.i)):P;show(`${meta()}${qH('s')}<div><h3 data-h>${t?'Wer gewinnt das Stechen?':'Wer hat die meisten Finger?'}</h3></div>${who(l)}<div class="foot"><div class="row">${t?'<button class="btn2" data-a="share">Wieder gleich: alle krönen</button>':'<button class="btn2" data-a="multi">Gleichstand</button>'}<button class="btn2" data-a="again">Nochmal zeigen</button></div>${t?'':'<button class="link" data-a="none">Niemand, weiter</button>'}</div>`)},
 kron(){const c=S.crown,l=c.ids,rest=P.filter(p=>!l.includes(p.i)),h=(rest.length?rest:P).slice(0,6);
  show(`${meta(c.undo?'<button class="link" style="margin:-11px 0;padding:0" data-a="undo">Vertippt? Ändern</button>':'')}${qH('s')}<div class="fill center"><div class="thron"><svg viewBox="0 0 320 190" aria-hidden="true"><g ${STR}>${kranz(h,135,72,.72,160,100,h.length===2?0:30)}</g></svg><div class="koepfe">${l.slice(0,3).map(i=>face(P[i].color,'baff',1)).join('')}</div></div>
<div><h2>${l.length>3?`${l.length} auf einmal`:esc(names(l))}</h2><p style="margin:8px 0"><span class="titel">${esc(c.t)}</span></p><p>${esc(c.s)}</p></div>
<div class="row re"><button class="btn2" data-re="froh">Applaus</button><button class="btn2" data-re="sauer">Buh!</button><button class="btn2" data-re="baff">Lüge!</button></div></div>
<div class="foot"><button class="btn" data-a="next">${over()?'Zur Siegerehrung':'Nächste Frage'}</button></div>`)},
 duo(){dv=[null,null];
  const half=(me,cls)=>{const du=1-me;return `<section class="half ${cls}" data-h="${me}" aria-label="${esc(P[me].name)}">${qH()}<div class="unten"><div class="zwei">${[me,du].map((i,k)=>`<button data-v="${i}">${face(P[i].color,k?'baff':'froh')}<span><b>${k?'Du':'Ich'}</b>${esc(P[i].name)}</span></button>`).join('')}</div></div></section>`};
  show(`<div class="duo">${half(1,'o')}${mitte()}${half(0,'u')}</div>`)},
 duores(){const [a,b]=S.votes,eins=a===b,v=S.line;
  const bild=eins?`<div class="bild">${face(P[a].color,'baff',1)}</div>`:`<div class="bild two">${face(P[0].color,'sauer')}${face(P[1].color,'sauer')}</div>`;
  const zeile=S.streak>1?`<p>${S.streak} in Folge!</p>`:S.lost>1?`<p>Serie gerissen bei ${S.lost}.</p>`:'';
  const half=(me,cls)=>`<section class="half ${cls}" data-h="${me}"><div class="res">${bild}<div><h2>${eins?(a===me?'Einig: du!':`Einig: ${esc(P[a].name)}!`):'Uneinig!'}</h2><p>${esc(v)}</p>${zeile}</div></div><button class="weiter" data-w>${over()?'Zum Urteil':'Weiter'}</button></section>`;
  show(`<div class="duo">${half(1,'o')}${mitte()}${half(0,'u')}</div>`)},
 dend(){ctx.ergebnis(null);const pz=Math.round(S.hits/Math.max(1,S.n)*100),d=DU.find(x=>pz>=x[0]),t=[0,1].map(i=>Object.values(S.tally).reduce((x,y)=>x+y[i],0)),w=t[0]===t[1]?-1:t[0]>t[1]?0:1;
  show(`<div class="fill center"><p class="big" style="font-size:26px">So einig seid ihr euch</p><div class="big proz" data-pz>0 %</div><div data-spaet style="visibility:hidden"><h2>${esc(d[1])}</h2><p style="margin:8px 0 16px">${esc(d[2])}</p>
<div class="panel zeig" style="text-align:left">${face(P[w<0?0:w].color,w<0?'froh':'baff',w>=0)}<p>${w<0?'<b>Gleich viele Stimmen.</b> Ihr seid beide verdächtig.':`<b>${esc(P[w].name)} war es meistens:</b> ${t[w]} von ${t[0]+t[1]} Stimmen.`}<br>${S.hits} von ${S.n} einig, längste Serie ${S.best}.</p></div></div></div><div class="foot" data-fuss></div>`);
  R.sound.drum(1100);R.fx.count(el.querySelector('[data-pz]'),pz,x=>Math.round(x)+' %',1200);
  ctx.timer(1.3,null,()=>{const s=el.querySelector('[data-spaet]'),f=el.querySelector('[data-fuss]');if(!f)return;s.style.visibility='';R.fx.stamp(s.querySelector('h2'));
   f.innerHTML=`<button class="btn" data-a="replay">Nochmal</button><div class="row">${over()?'':'<button class="btn2" data-a="resume">Weiterspielen</button>'}<button class="btn2" data-a="exit">Anderes Spiel</button></div>`})},
 vote(){const p=P[S.turn];ctx.pass(p.name,()=>{if(ctx.dead)return;show(`<p class="lab" style="margin:0">${esc(p.name)} stimmt ab, ${S.turn+1} von ${N}</p>${qH('s')}${who(S.self?P:P.filter(x=>x!==p))}<div class="foot"><button class="btn" data-a="ballot" disabled>Stimme abgeben</button></div>`)},'Niemand sonst schaut hin.')},
 all(){show(`<div class="fill center"><h1>Alle Stimmen sind drin</h1><p>Handy in die Mitte.</p></div><div class="foot"><button class="btn" data-a="reveal">Enthüllen</button></div>`)},
 rev(){const c=count(),m=Math.max(...c),w=P.filter(p=>c[p.i]===m),z=P.filter(p=>!c[p.i]);
  show(`${meta()}${qH('s')}<div class="late"><div class="kopf">${S.crown?face(P[w[0].i].color,'baff',1):''}<div>${S.crown?`<span class="titel" style="font-size:19px">${esc(S.crown.t)}</span>`:''}<h3 style="margin-top:4px">${w.length>3?`Gleichstand zu ${w.length===N?'allen':w.length===4?'viert':w.length===5?'fünft':w.length===6?'sechst':'vielen'}`:esc(w.map(p=>p.name).join(' und '))}</h3><p>${esc(S.line)}</p></div></div></div><div class="panel bars">${P.filter(p=>c[p.i]).map(p=>`<div><p><span>${esc(p.name)}</span><span class="late">${c[p.i]} ${c[p.i]===1?'Stimme':'Stimmen'}</span></p><div><i style="--c:${p.color};--w:${c[p.i]/N*100}%"></i></div></div>`).join('')}</div>
${z.length?`<p class="hint late">Ohne Stimme: ${esc(z.map(p=>p.name).join(', '))}</p>`:''}
<div class="foot">${S.tie?`<button class="btn" data-a="stechen">Stechen mit Fingern</button><button class="btn2" data-a="share">Alle krönen</button>`:`<button class="btn" data-a="next">${over()?'Zur Siegerehrung':'Nächste Frage'}</button>`}</div>`)},
 end(){ctx.ergebnis(null);const t=S.awards,m=Math.max(...t.map(a=>a.n)),w=t.filter(a=>a.n===m&&m);
  show(`<div class="center"><h2>Die Auszeichnungen</h2><p>${w.length&&w.length<4?`Am häufigsten genannt: <b>${esc(w.map(a=>P[a.i].name).join(' und '))}</b>`:w.length?'Ganz vorn herrscht dichtes Gedränge.':'Keine einzige Stimme. Ihr seid sehr höflich.'}</p></div>
${t.map(a=>`<div class="panel award" style="--c:${P[a.i].color}">${face(P[a.i].color,a.n===m&&m?'froh':'norm',a.n===m&&m)}<div><p><b>${esc(P[a.i].name)}</b></p><h3>${esc(a.t)}</h3><p>${esc(a.s)}</p><p class="hint"><b>${S.mode==='offen'?`${a.n} ${a.n===1?'Krone':'Kronen'}`:`${a.n} ${a.n===1?'Stimme':'Stimmen'}, ${S.crowns[a.i]} ${S.crowns[a.i]===1?'Krone':'Kronen'}`}${a.p?`, am stärksten bei ${esc(a.p==='eigene'?'Eigene Fragen':label(a.p))}`:''}</b></p></div></div>`).join('')}
<div class="foot"><button class="btn" data-a="replay">Nochmal</button><div class="row">${over()?'':'<button class="btn2" data-a="resume">Weiterspielen</button>'}<button class="btn2" data-a="exit">Anderes Spiel</button></div></div>`)}
 };
 const mitte=()=>`<div class="mitte"><span>${S.rounds?`Frage ${Math.min(S.n+(S.used?0:1),S.rounds)} von ${S.rounds}`:`Frage ${S.n+(S.used?0:1)}`}</span>${S.streak>1?`<span>Serie ${S.streak}</span>`:''}<button data-a="schluss">${S.n?'Auswerten':'Überspringen'}</button></div>`;
 function countdown(){
  let l=shuffle(P).slice(0,8);while(l.length<5)l=[...l,...P].slice(0,6);
  show(`<div class="fill center"><p class="big" style="font-size:26px">${esc(kick())}</p><svg class="ring" viewBox="0 0 320 320" aria-hidden="true"><g ${STR}>${kranz(l,112,112,.78)}</g><text x="160" y="${198}" text-anchor="middle">3</text></svg><p data-s role="status">Alle gleichzeitig!</p></div>`);
  const ring=el.querySelector('.ring'),t=ring.querySelector('text'),hs=[...ring.querySelectorAll('.h')];
  const wild=()=>{if(ring.isConnected&&!ring.classList.contains('zu'))hs.forEach(h=>h.style.setProperty('--r',(Math.random()*150-75).toFixed()+'deg'))};
  const iv=setInterval(wild,430);ctx.onEnd(()=>clearInterval(iv));requestAnimationFrame(wild);
  ctx.timer(3,s=>{if(s){t.textContent=s;R.fx.pop(ring);R.beep(420+(3-s)*110,160,'square',.15);R.buzz(30)}},()=>{clearInterval(iv);if(!ring.isConnected)return;
   ring.classList.add('zu');t.textContent='Zeigen!';t.setAttribute('y',178);el.querySelector('[data-s]').textContent='Finger stehen lassen und zählen.';R.sound.boom();R.beep(990,500);R.buzz(200);R.fx.shake(ring);
   ctx.timer(1.8,null,()=>{S.ph='pick';render()})})}
 function verdict(c){const m=Math.max(...c),w=c.filter(x=>x===m).length;
  if(m===N)return pick(['Einstimmig, sogar mit eigener Stimme. Respekt.','Alle sind sich einig. Wirklich alle.']);
  if(w===1&&m===N-1)return pick(['Fast einstimmig. Leugnen ist zwecklos.','Deutlicher geht es kaum.']);
  if(w>1)return pick(['Gleichstand. Teilt euch den Ruhm.','Unentschieden. Am besten macht ihr es gemeinsam.','Niemand wollte sich festlegen, also trifft es mehrere.']);
  if(m/N>.5)return pick(['Klare Sache. Möchtest du dich dazu äußern?','Die Mehrheit hat gesprochen.','Das kam nicht völlig überraschend.']);
  return pick(['Knappe Kiste, aber es zählt.','Ein Hauch von Zweifel bleibt.','Eine Erklärung wäre jetzt schön.'])}
 function awards(){
  const used=new Set(),out=[],ks=Object.keys(S.tally),sum=i=>ks.reduce((a,k)=>a+S.tally[k][i],0),tot=k=>S.tally[k].reduce((a,b)=>a+b,0);
  const take=pool=>{const t=[...pool,...shuffle(AW.rest)].find(x=>!used.has(x[0]))||pool[0];used.add(t[0]);return t};
  const give=(i,p,pool)=>{const [t,s]=take(pool);out.push({i,p,t,s,n:sum(i)})};
  // Paketsieger zuerst, jede Person höchstens einmal
  const best=i=>ks.filter(k=>S.tally[k][i]).sort((a,b)=>S.tally[b][i]-S.tally[a][i]||S.tally[b][i]/tot(b)-S.tally[a][i]/tot(a))[0];
  const ids=shuffle(P.map(p=>p.i)).sort((a,b)=>sum(b)-sum(a)),done=new Set();
  for(const i of ids){const p=best(i);if(p&&S.tally[p][i]===Math.max(...S.tally[p])&&!used.has(AW[p][0][0])){give(i,p,AW[p]);done.add(i)}}
  for(const i of ids)if(!done.has(i)){const p=best(i);p?give(i,p,shuffle(AW[p].slice(1))):give(i,null,shuffle(AW.null))}
  S.awards=out.sort((a,b)=>b.n-a.n)}
 const finish=()=>{if(duo)S.ph='dend';else{awards();S.ph='end'}render()};
 // Krone für diese Frage. Offene Runden zählen hier, geheime schon bei der Enthüllung
 const crown=ids=>{const undo=!S.used;if(undo){ids.forEach(i=>add(i,1));counted()}ids.forEach(i=>S.crowns[i]++);
  const alt=S.crown?.t;S.crown={ids,undo,t:pick(KT[S.q.p].filter(t=>t!==alt)),s:pick(KS)}};
 const kroenen=ids=>{crown(ids);S.ph='kron';render();R.sound.drum(300);ctx.timer(.55,null,()=>{R.sound.good();R.buzz(60)})};
 const REAKT={froh:['Bravo!','Klatsch!','Jawoll!'],sauer:['Buuuh!','Pfui!','Frechheit!'],baff:['Niemals!','Ich doch nicht!','Wer, ich?']};
 const reagiere=m=>{el.querySelectorAll('.koepfe .face').forEach(f=>{f.querySelector('.mund').innerHTML=MOOD[m];R.fx.pop(f)});
  const t=el.querySelector('.thron');if(m==='sauer'){R.beep(150,300,'sawtooth',.1);R.fx.shake(t)}else if(m==='froh')for(let i=0;i<5;i++)setTimeout(()=>R.beep(1400+Math.random()*900,30,'square',.05),i*70);else R.sound.pop();
  const s=document.createElement('span');s.className='auf';s.textContent=pick(REAKT[m]);s.style.cssText=`left:${15+Math.random()*45}%;--d:${Math.random()*30-15|0}deg`;t.append(s);setTimeout(()=>s.remove(),1000)};
 // Zu zweit: jede Hälfte tippt einmal, aufgelöst wird erst, wenn beide Stimmen da sind
 function tipp(b){const h=b.closest('.half');if(!h||busy)return;const me=+h.dataset.h;
  if('w'in b.dataset){if(S.ph==='duores'&&performance.now()-shown>450){R.sound.tap();goOn()}return}
  if(S.ph!=='duo'||dv[me]!=null||performance.now()-shown<250)return;
  dv[me]=+b.dataset.v;R.sound.pop();R.buzz(25);
  h.querySelector('.unten').innerHTML=`<div class="wart" role="status"><span>${dv[1-me]==null?`Getippt! ${esc(P[1-me].name)} grübelt noch.`:'Und zwar …'}</span></div>`;
  if(dv.some(x=>x==null))return;
  busy=true;el.querySelectorAll('.wart span').forEach(x=>x.textContent='Und zwar …');R.sound.drum(850);ctx.timer(.95,null,loesen)}
 function loesen(){const [a,b]=dv,eins=a===b,alt=S.streak;S.votes=[a,b];add(a,1);add(b,1);counted();
  if(eins){S.hits++;S.streak++;S.best=Math.max(S.best,S.streak);S.lost=0}else{S.lost=alt;S.streak=0}
  S.line=eins?pick(JA):pick(a===0?BEIDE:KEINER);S.ph='duores';render();
  el.querySelectorAll('.half h2').forEach(h=>R.fx.stamp(h));
  if(eins){R.sound.good();if(S.streak%3===0)R.fx.confetti(50)}else{R.sound.bad();R.fx.shake(el.querySelector('.duo'));R.buzz([60,40,60])}}
 const counted=()=>{S.n++;S.used=true};
 ctx.beimBeenden(()=>{if(!S.n||S.ph==='end'||busy)return false;finish();return true});
 const goOn=()=>over()?finish():next();
 const addOwn=()=>{const i=el.querySelector('#we-own');let t=i.value.trim().replace(/^wer\s+würde\s+(eher|am ehesten)\s*/i,'').replace(/[\s?.!…]+$/,'').replace(/^[\s…,:.]+/,'');
  if(t.length<4){el.querySelector('#we-hint').textContent='Da fehlt noch etwas. Zum Beispiel: im Schlafanzug einkaufen';i.focus();return}
  S.own.push({t,now:S.ph!=='setup'});save();V.own(S.ph==='setup'?'Ist dabei. Noch eine?':'Kommt als Nächstes dran. Noch eine?')};
 const A={
  go(){R.store.set(OPT,{mode:S.mode,packs:S.packs,rounds:S.rounds,self:S.self});next()},
  own(){V.own()},back(){render()},ownadd:addOwn,
  mic(b){R.mic(b,el.querySelector('#we-own'),el.querySelector('#we-hint'))},
  skip(){next()},vote(){if(S.mode==='offen')countdown();else{S.ph='vote';S.turn=0;S.ballots=[];render()}},
  again(){if(!S.tie)S.ph='q';save();countdown()},
  multi(b){multi=true;el.querySelector('[data-h]').textContent='Wer liegt gleichauf?';b.closest('.foot').innerHTML='<button class="btn" data-a="stechen" disabled>Stechen</button><button class="btn2" data-a="back">Zurück</button>'},
  stechen(){if(S.ph==='pick'&&!S.tie){if(sel.length<2)return;S.tie=[...sel]}S.ph='pick';save();countdown()},
  share(){kroenen(S.tie)},
  undo(){const c=S.crown;c.ids.forEach(i=>{add(i,-1);S.crowns[i]--});S.n--;S.used=false;S.crown=null;S.ph='pick';render()},
  schluss(){if(busy)return;S.n?finish():next()},
  none(){counted();goOn()},
  ballot(){if(!sel.length)return;S.ballots[S.turn]=sel[0];S.turn++;if(S.turn>=N)S.ph='all';render()},
  reveal(){const c=count(),m=Math.max(...c),w=P.filter(p=>c[p.i]===m).map(p=>p.i);c.forEach((v,i)=>v&&add(i,v));counted();S.line=verdict(c);
   if(w.length>1)S.tie=w;else crown(w);S.ph='rev';render();R.sound.drum(1700);setTimeout(()=>{if(!ctx.dead&&S.ph==='rev'){R.sound.good();R.buzz(60)}},1850)},
  next:goOn,end:finish,resume(){S.used?next():(S.ph=duo?'duo':'q',render())},replay(){ctx.neu();Object.assign(S,fresh());next()},setup(){ctx.neu();Object.assign(S,fresh(),{ph:'setup'});render()},exit(){ctx.exit()}};
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!el.contains(b))return;const d=b.dataset;if((d.a==='end'||d.a==='schluss'&&S.n)&&!R.sure(b))return;
  if(b.closest('.half')){if(!e.detail)tipp(b);return}
  if(d.re)return reagiere(d.re);
  if(d.a){if(b.type==='submit'&&b.form)e.preventDefault();if(performance.now()-shown<300&&!(ctx.schnell&&S.ph==='setup'))return;return A[d.a]?.(b)}
  if(d.who!=null){const i=+d.who;if(performance.now()-shown<300)return;if(S.ph==='pick'&&!multi)return kroenen([i]);if(S.ph==='vote')sel=[i];else sel=sel.includes(i)?sel.filter(x=>x!==i):[...sel,i];
   el.querySelectorAll('[data-who]').forEach(x=>x.setAttribute('aria-pressed',sel.includes(+x.dataset.who)));el.querySelector('.foot .btn').disabled=sel.length<(multi?2:1);R.sound.tick();return}
  if(S.ph!=='setup')return;
  if(d.mode)S.mode=d.mode;else if(d.pack)S.packs=S.packs.includes(d.pack)?S.packs.filter(x=>x!==d.pack):[...S.packs,d.pack];else if(d.rounds)S.rounds=+d.rounds;else if(d.self)S.self=d.self==='1';else return;
  const y=scrollY;render();shown=0;scrollTo(0,y)});
 // Zu zweit zählt schon das Aufsetzen des Fingers, damit beide im selben Moment tippen können. click bleibt für Tastatur und Vorlesehilfe
 el.addEventListener('pointerdown',e=>{const b=e.target.closest('.half button');if(b&&!(e.button>0))tipp(b)});
 el.addEventListener('touchstart',e=>{if(e.target.closest('.half')&&e.cancelable)e.preventDefault()},{passive:false});
 el.addEventListener('submit',e=>{e.preventDefault();addOwn()});
 if(S.ph==='end'&&!S.awards)awards();
 render()}

R.register({id:'wer-eher',daten:()=>[['Fragen',Object.keys(PACKS).map(k=>['wer-eher.'+k,PACKS[k][1]])]],title:'Wer würde eher',tag:'Eine Frage, viele Finger. Und alle zeigen auf dich.',min:2,max:16,words:'saufen trinkspiele zweit duo paar einig finger zeigen trinken trinkspiel most likely to wer würde',color:'#2f6bff',ink:'#ffffff',accent:'#ffe14d',on:'#1c0a12',art,
rules:['Lest die Frage laut vor: Wer würde eher?','Zu zweit: Handy flach zwischen euch. Jeder tippt auf seiner Hälfte „Ich“ oder „Du“. Seid ihr euch einig, wächst eure Serie.','Ab drei: Auf drei zeigen alle auf eine Person. Wer die meisten Finger hat, bekommt die Krone.','Lieber geheim? Dann geht das Handy zum Abstimmen rum.','Gleichstand? Dann wird gestochen.'],start});
})();
