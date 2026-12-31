// Schätzduell: verdeckt schätzen, dann löst der Zahlenstrahl auf.
{
// Frage|Antwort|Einheit|Aha-Satz. Einheit "Jahr" = Jahreszahl (ohne Tausenderpunkt, Volltreffer bei höchstens 2 Jahren Abstand)
const PACKS={
'Körper':`
Wie viele Knochen hat ein erwachsener Mensch?|206|Knochen|Babys starten mit rund 300, vieles wächst erst später zusammen.
Wie viele Zähne hat ein komplettes Gebiss mit allen Weisheitszähnen?|32|Zähne|Viele Menschen kommen nie auf 32, weil Weisheitszähne fehlen oder rausmüssen.
Aus wie vielen Zähnen besteht ein vollständiges Milchgebiss?|20|Zähne|Alle 20 fallen wieder aus. Die Zahnfee hat also gut zu tun.
Wie viele Knochen stecken in einer einzigen Hand, samt Handwurzel?|27|Knochen|Beide Hände zusammen haben mehr als ein Viertel aller Knochen im Körper.
Wie viele Knochen stecken in einem einzigen Fuß?|26|Knochen|Beide Füße bringen es auf 52, fast so viele wie beide Hände.
Wie viele Halswirbel hat ein Mensch?|7|Wirbel|Eine Giraffe hat genauso viele. Ihre sind nur deutlich länger.
Wie viele Chromosomen hat eine normale Körperzelle des Menschen?|46|Chromosomen|Eine Kartoffel hat 48. Mehr Chromosomen heißt also nicht mehr Grips.
Wie viele einzelne Rippen hat ein Mensch normalerweise?|24|Rippen|Das sind zwölf Paare, bei Frauen und Männern gleich viele.
Ein Herz schlägt 70 Mal pro Minute. Wie oft schlägt es an einem ganzen Tag?|100800|Schläge|Aufs Jahr gerechnet sind das fast 37 Millionen Schläge, ganz ohne Pause.
Wie viele Tage lebt ein rotes Blutkörperchen ungefähr?|120|Tage|Der Körper baut pro Sekunde rund zwei Millionen neue nach.
Wie viel Prozent der Energie verbraucht das Gehirn, wenn du nur herumsitzt?|20|Prozent|Dabei macht es nur etwa zwei Prozent des Körpergewichts aus.
Wie groß war Robert Wadlow, der größte je gemessene Mensch?|272|Zentimeter|Er wurde nur 22 Jahre alt und wuchs bis zu seinem Tod weiter.
Wie alt wurde Jeanne Calment, der älteste Mensch mit anerkanntem Altersnachweis?|122|Jahre|Sie wurde 1875 geboren, also noch vor dem Bau des Eiffelturms in ihrem Heimatland.
Wie viele Gehörknöchelchen hast du in beiden Ohren zusammen?|6|Knöchelchen|Hammer, Amboss und Steigbügel gibt es pro Ohr einmal. Der Steigbügel ist der kleinste Knochen im Körper.
Wie viele freie, bewegliche Wirbel hat die Wirbelsäule normalerweise?|24|Wirbel|Darunter sitzen noch Kreuzbein und Steißbein, deren Wirbel verwachsen sind.
In welchem Jahr beschrieb Karl Landsteiner die Blutgruppen A, B und 0?|1901|Jahr|Die Gruppe 0 nannte er zuerst C. Später gab es dafür den Nobelpreis.
In welchem Jahr entdeckte Wilhelm Conrad Röntgen seine Strahlen?|1895|Jahr|Eines der ersten Bilder zeigte die Hand seiner Frau, mit Ring am Finger.
In welchem Jahr gelang die erste Herztransplantation von Mensch zu Mensch?|1967|Jahr|Christiaan Barnard operierte in Kapstadt. Der Patient lebte noch 18 Tage.
In welchem Jahr kam das erste im Reagenzglas gezeugte Baby zur Welt?|1978|Jahr|Louise Brown wurde in England geboren und bekam später selbst Kinder.
Bis zu wie viele Haare am Tag zu verlieren gilt als völlig normal?|100|Haare|Der Abfluss sieht das anders, aber dein Kopf merkt davon nichts.
Rund wie viele Haare wachsen im Schnitt auf einem Menschenkopf?|100000|Haare|Blonde haben meist etwas mehr Haare, Rothaarige etwas weniger.
Auf rund wie viele Milliarden Nervenzellen kommt ein menschliches Gehirn?|86|Milliarden|Lange stand überall 100 Milliarden, bis Forscherinnen und Forscher genauer nachzählten.
Wie viele Tage rechnet man für eine Schwangerschaft ab dem ersten Tag der letzten Periode?|280|Tage|Genau am errechneten Termin kommen nur etwa vier Prozent der Babys.
Aus wie vielen verschiedenen Aminosäuren besteht der Standardbaukasten für unsere Eiweiße?|20|Aminosäuren|Aus diesem kleinen Set baut dein Körper alles vom Muskel bis zum Fingernagel.
Rund wie viele Liter Flüssigkeit filtern deine Nieren jeden Tag vor?|180|Liter|Fast alles holt sich der Körper zurück, nur ein bis zwei Liter werden Urin.
Du schläfst jede Nacht acht Stunden. Wie viele Jahre hast du mit 75 verschlafen?|25|Jahre|Genau ein Drittel des Lebens. Beste Investition überhaupt.
Rund wie viele Stunden blieb der Schüler Randy Gardner 1964 am Stück wach?|264|Stunden|Das sind elf Tage. Guinness führt diesen Rekord nicht mehr, weil Schlafentzug gefährlich ist.
Bis zu wie viel Hertz hört ein junges, gesundes Ohr ungefähr?|20000|Hertz|Mit dem Alter verschwinden die hohen Töne zuerst.
Aus wie vielen Knochen besteht der Schädel, ohne die Knöchelchen im Ohr?|22|Knochen|Fast alle sind fest verzahnt. Richtig bewegen kann sich nur der Unterkiefer.
Zu rund wie viel Prozent besteht Zahnschmelz aus Mineralien?|96|Prozent|Er ist die härteste Substanz im Körper, wächst aber nie nach.
Rund wie viele Gene mit Bauplan für Eiweiße hat ein Mensch?|20000|Gene|Ein winziger Fadenwurm hat ungefähr genauso viele.
In welchem Jahr entdeckte Alexander Fleming das Penicillin?|1928|Jahr|Auslöser war eine verschimmelte Laborschale. Abwasch vergessen, Medizin revolutioniert.
Wie viele Paare Hirnnerven zählt man klassisch beim Menschen?|12|Paare|Der längste heißt Vagus und reicht vom Kopf bis in den Bauch.
Wie schnell war Usain Bolt 2009 bei seinem 100-Meter-Weltrekord in der Spitze?|45|km/h|In der Innenstadt hätte er dafür nur knapp keinen Strafzettel bekommen.`,
'Tiere':`
Wie viele Herzen hat ein Krake?|3|Herzen|Zwei pumpen Blut durch die Kiemen, eins durch den Körper. Das Blut ist blau.
Wie schnell war das Wanderfalkenweibchen Frightful 1999 im Sturzflug?|389|km/h|Trainiert wurde sie von einem Fallschirmspringer, der mit ihr aus dem Flugzeug sprang.
Rund wie viele Monate ist eine Elefantenkuh schwanger?|22|Monate|Dafür wiegt das Baby bei der Geburt schon rund 100 Kilo.
Wie viele Zähne hat eine erwachsene Katze?|30|Zähne|Als Kätzchen sind es 26. Zum Kauen taugen sie wenig, zum Zerschneiden sehr.
Wie viele Zähne hat ein erwachsener Hund normalerweise?|42|Zähne|Zehn mehr als wir, und trotzdem putzt er sie nie freiwillig.
Wie viele Krallen hat eine normale Hauskatze insgesamt?|18|Krallen|Vorne fünf pro Pfote, hinten nur vier.
Um welches Jahr schlüpfte vermutlich die Riesenschildkröte Jonathan?|1832|Jahr|Sie lebt auf St. Helena und gilt als ältestes bekanntes Landtier. Damals lebte Goethe noch oder war gerade erst gestorben.
Auf rund wie viele Jahre schätzten Forscher 2016 den ältesten untersuchten Grönlandhai?|392|Jahre|Die Spanne ist groß, aber selbst die Untergrenze liegt bei 272 Jahren. Geschlechtsreif werden sie wohl erst mit etwa 150.
Wie alt war die Islandmuschel Ming, als man sie 2006 aus dem Meer holte?|507|Jahre|Ihr Alter verriet die Schale, die Ringe bildet wie ein Baum. Überlebt hat Ming die Untersuchung nicht.
Wie viele Nervenzellen hat der winzige Zwitter-Fadenwurm C. elegans?|302|Nervenzellen|Sein Schaltplan war der erste komplett kartierte im ganzen Tierreich.
Wie viele Tage wird ein Hühnerei ausgebrütet, bis das Küken schlüpft?|21|Tage|Schon vor dem Schlüpfen piepsen die Küken im Ei.
Wie schnell kann ein Strauß ungefähr rennen?|70|km/h|Er ist der schnellste Zweibeiner der Welt und hat pro Fuß nur zwei Zehen.
Bis zu wie viele Herzschläge pro Minute wurden bei einem Blaukehl-Kolibri gemessen?|1260|Schläge|Das sind 21 Schläge pro Sekunde. Dein Herz wäre längst ausgestiegen.
Rund wie oft pro Sekunde schlägt eine Honigbiene mit den Flügeln?|230|Mal|Genau dieses Tempo hörst du als Summen.
Wie viele Tage braucht eine Bienenkönigin vom Ei bis zum fertigen Tier?|16|Tage|Eine Arbeiterin braucht 21 Tage. Den Unterschied macht vor allem das Futter.
Wie viele Augen hat eine Honigbiene?|5|Augen|Zwei große Facettenaugen und drei kleine Punktaugen oben auf dem Kopf.
Wie viele Minuten dauerte der längste gemessene Tauchgang eines Cuvier-Schnabelwals?|222|Minuten|Das sind fast vier Stunden mit einem einzigen Atemzug. Rekord unter den Säugetieren.
Wie tief ging der tiefste gemessene Tauchgang eines Kaiserpinguins?|565|Meter|Da passt der Berliner Fernsehturm locker hinein, mit viel Wasser obendrauf.
Wie weit flog eine junge Pfuhlschnepfe 2022 ohne Pause von Alaska nach Tasmanien?|13560|Kilometer|Elf Tage ohne Landung, ohne Futter und ohne Bordmenü.
Wie viele Beine hatte der beinreichste je gefundene Tausendfüßer?|1306|Beine|Erst diese 2021 beschriebene Art aus Australien hat wirklich mehr als tausend.
Wie viele Zähne hat ein ausgewachsenes Schwein?|44|Zähne|Es schlägt damit Mensch, Hund und Katze.
In welchem Jahr flog die Hündin Laika ins All?|1957|Jahr|Sie war das erste Lebewesen in einer Erdumlaufbahn. Eine Rückkehr war leider nie geplant.
In welchem Jahr wurde das Klonschaf Dolly geboren?|1996|Jahr|Benannt ist Dolly nach Dolly Parton, weil die Spenderzelle aus einem Euter stammte.
Wie viele Jahre alt wurde Creme Puff, die älteste bekannte Hauskatze?|38|Jahre|Sie lebte in Texas und bekam angeblich Speck, Eier und Kaffee mit Sahne.
Wie viele Jahre alt wurde Bluey, der Rekordhund aus Australien?|29|Jahre|Der Hütehund starb 1939, nachdem er fast 20 Jahre Rinder und Schafe getrieben hatte.
Wie groß war die größte sicher gemessene Flügelspannweite eines Wanderalbatros?|363|Zentimeter|Leg zwei große Menschen hintereinander, das kommt ungefähr hin.
Wie viele Monate am Stück können Mauersegler fast ununterbrochen in der Luft bleiben?|10|Monate|Sie fressen und trinken im Flug und schlafen dort vermutlich auch.
Wie viele Saugnäpfe hat ein Pazifischer Riesenkrake im Schnitt an einem Arm?|280|Saugnäpfe|Und das mal acht Arme. Ein großer Saugnapf hält rund 16 Kilo.
In welchem Jahr wurde der ausgestorben geglaubte Quastenflosser lebend entdeckt?|1938|Jahr|Eine Museumsleiterin fand ihn in Südafrika im Beifang eines Fischers.
Bis zu wie viele Augen kann eine Jakobsmuschel haben?|200|Augen|Sie sitzen am Mantelrand und arbeiten mit kleinen Spiegeln wie ein Teleskop.
Wie viele Sätze Backenzähne hat ein Elefant normalerweise im Leben?|6|Sätze|Neue Zähne schieben sich von hinten nach vorne, wie auf einem Förderband.
Um wie viel Grad kann eine Eule ihren Kopf ungefähr in eine Richtung drehen?|270|Grad|Sie muss das können, denn ihre Augen lassen sich kaum bewegen.
Wie groß ist das Auge eines Riesenkalmars im Durchmesser?|27|Zentimeter|Das ist größer als ein Fußball. Verstecken spielen lohnt sich nicht.
Bis zu wie viel Volt wurden bei einem Zitteraal gemessen?|860|Volt|Eine Steckdose schafft 230. Und ein echter Aal ist er übrigens auch nicht.
Rund wie viele Arten Farbrezeptoren haben viele Fangschreckenkrebse im Auge?|12|Arten|Wir haben drei. Beim Unterscheiden feiner Farbtöne sind sie trotzdem erstaunlich schlecht.
Wie heiß ist die Ladung, die ein Bombardierkäfer auf Feinde schießt, ungefähr?|100|Grad Celsius|Er mischt sie erst im Hinterleib zusammen, sonst würde er sich selbst kochen.
Wie viele Beine hat ein Hummer, wenn man die Scheren mitzählt?|10|Beine|Darum gehört er zu den Zehnfußkrebsen, genau wie Krabben und Garnelen.`,
'Weltall und Erde':`
Wie viele Sekunden braucht das Licht von der Sonne bis zur Erde ungefähr?|499|Sekunden|Das sind gut acht Minuten. Du siehst die Sonne immer in der Vergangenheit.
Wie weit ist der Mond im Durchschnitt von der Erde entfernt?|384400|Kilometer|Mit Tempo 130 wärst du rund vier Monate unterwegs, ohne eine einzige Pause.
Wie viele Kilometer schafft das Licht im Vakuum in einer Sekunde?|299792|Kilometer|In einer Sekunde käme es damit mehr als siebenmal um die Erde.
Wie lang ist der Äquator einmal um die Erde?|40075|Kilometer|Über die Pole ist der Weg rund 67 Kilometer kürzer, denn die Erde ist leicht platt.
Wie viel Prozent der Erdoberfläche sind von Wasser bedeckt?|71|Prozent|Fast alles davon ist Salzwasser. Trinkbar ist nur ein winziger Rest.
Wie hoch ist der Mount Everest nach der Vermessung von 2020?|8849|Meter|China und Nepal einigten sich damals auf genau 8.848,86 Meter.
Wie tief ist die tiefste Stelle der Meere im Marianengraben ungefähr?|10935|Meter|Der Mount Everest würde darin komplett verschwinden, mit gut zwei Kilometern Wasser darüber.
In welchem Jahr betraten die ersten Menschen den Mond?|1969|Jahr|Neil Armstrong und Buzz Aldrin blieben nur rund zweieinhalb Stunden draußen.
Wie viele Menschen haben bei den Apollo-Missionen den Mond betreten?|12|Menschen|Die letzten beiden waren Ende 1972 oben.
Wie heiß ist die sichtbare Oberfläche der Sonne ungefähr?|5500|Grad Celsius|Im Kern sind es rund 15 Millionen Grad.
Wie groß ist der Durchmesser der Erde am Äquator?|12756|Kilometer|Von Pol zu Pol sind es 43 Kilometer weniger.
Wie viele Erden passen nebeneinander auf den Durchmesser der Sonne?|109|Erden|Ins Volumen der Sonne passt die Erde sogar über eine Million Mal.
Wie viele Stunden dauert ein Tag auf dem Jupiter ungefähr?|10|Stunden|Der größte Planet dreht sich am schnellsten. Dein Wecker würde durchdrehen.
Wie viele Erdentage braucht die Venus für eine Drehung um sich selbst?|243|Tage|Ihr Jahr dauert nur 225 Erdentage, also ist eine Drehung länger als ein Venusjahr.
Wie heiß ist es auf der Oberfläche der Venus im Schnitt ungefähr?|464|Grad Celsius|Sie ist heißer als Merkur, obwohl der näher an der Sonne liegt. Schuld ist der Treibhauseffekt.
Wie viele Erdentage dauert ein Jahr auf dem Merkur?|88|Tage|Du hättest dort gut viermal pro Erdenjahr Geburtstag.
Wie viele Erdenjahre braucht der Neptun für eine Runde um die Sonne?|165|Jahre|Seit seiner Entdeckung 1846 hat er erst eine Runde vollendet, nämlich 2011.
Wie hoch ist der Marsvulkan Olympus Mons ungefähr?|22|Kilometer|Das ist rund zweieinhalb Mal so hoch wie der Mount Everest.
In welchem Jahr kommt der Halleysche Komet das nächste Mal vorbei?|2061|Jahr|Zuletzt war er 1986 da. Er braucht rund 76 Jahre pro Runde.
Wie schnell muss man ungefähr sein, um der Anziehung der Erde ganz zu entkommen?|40000|km/h|Das sind gut elf Kilometer pro Sekunde.
Wie viele Sonnenaufgänge erlebt die Besatzung der Raumstation ISS etwa pro Tag?|16|Sonnenaufgänge|Die Station braucht nur rund anderthalb Stunden für eine Erdumrundung.
Vor rund wie vielen Millionen Jahren starben die großen Dinosaurier aus?|66|Millionen Jahre|Ihre Verwandten leben noch. Einen davon hast du vielleicht als Nugget gegessen.
Wie alt ist die Erde ungefähr?|4540|Millionen Jahre|Wäre das ein einziger Tag, gäbe es unsere Art erst seit wenigen Sekunden.
Wie schnell rast die Erde auf ihrer Bahn um die Sonne?|107000|km/h|Davon merkst du nichts, weil alles um dich herum mitrast.
Wie tief ist der Baikalsee, der tiefste See der Welt?|1642|Meter|Er enthält rund ein Fünftel des flüssigen Süßwassers an der Erdoberfläche.
Wie hoch ist der Salto Ángel in Venezuela, der höchste Wasserfall an Land?|979|Meter|Benannt ist er nach dem Piloten Jimmie Angel, nicht nach einem Engel.
Wie heiß war es beim offiziellen Hitzerekord 1913 im Death Valley, aufs Grad gerundet?|57|Grad Celsius|Genau stehen 56,7 Grad im Buch. Manche Fachleute zweifeln an der alten Messung.
Wie viele Grad unter null zeigte das Thermometer 1983 beim Kälterekord in der Antarktis?|89|Grad unter null|Gemessen wurde an der Station Wostok. Trockeneis hat minus 78 Grad.
In welchem Jahr wurde Pluto entdeckt?|1930|Jahr|Den Namen schlug ein elfjähriges Mädchen aus England vor.
In welchem Jahr verlor Pluto den Status als Planet?|2006|Jahr|Seitdem ist er ein Zwergplanet. Er hat es nie erfahren.
In welchem Jahr entdeckte Wilhelm Herschel den Uranus?|1781|Jahr|Herschel war eigentlich Musiker und wollte ihn nach König Georg benennen.
Über wie viele Zeitzonen erstreckt sich Russland?|11|Zeitzonen|Wenn man im Westen aufsteht, wird im Osten schon ans Abendessen gedacht.
Auf wie viele Zeitzonen kommt Frankreich mit seinen Überseegebieten?|12|Zeitzonen|Damit schlägt es sogar Russland und hält den Weltrekord, ohne den Antarktis-Anspruch gezählt.
Eine Waage zeigt auf der Erde 60 Kilo. Was zeigt sie auf dem Mond ungefähr?|10|Kilo|Die Anziehung dort beträgt nur rund ein Sechstel. Beste Diät der Welt.
Um wie viele Millimeter entfernt sich der Mond jedes Jahr von uns?|38|Millimeter|Das messen Forscher mit Lasern und Spiegeln, die auf dem Mond stehen.
In welchem Jahr startete die Raumsonde Voyager 1?|1977|Jahr|An Bord ist eine goldene Schallplatte mit Musik und Grüßen von der Erde.
Wie viele Minuten dauerte Juri Gagarins erster Raumflug 1961?|108|Minuten|Kürzer als mancher Kinofilm. Gelandet ist er am eigenen Fallschirm.
Wie viele Tage dauerte der längste Raumflug am Stück, von Waleri Poljakow?|437|Tage|Nach der Landung 1995 ging er zu Fuß, um zu zeigen, dass das noch klappt.
Wie hoch ist der Kilimandscharo?|5895|Meter|Er ist der höchste Berg Afrikas und liegt fast am Äquator, trotzdem hat er Eis.
Aus rund wie vielen Kilometern Höhe sprang Felix Baumgartner 2012 ab?|39|Kilometer|Er wurde im freien Fall schneller als der Schall.
Zu wie viel Prozent besteht trockene Luft aus Stickstoff?|78|Prozent|Sauerstoff macht nur rund 21 Prozent aus.
Wie viele Elemente stehen im Periodensystem?|118|Elemente|Die letzten vier bekamen erst 2016 ihre Namen.`,
'Deutschland':`
Wie hoch ist die Zugspitze?|2962|Meter|Früher war sie höher: Für die Bergstation sprengte man den alten Westgipfel weg.
Wie viele Bundesländer hat Deutschland?|16|Bundesländer|Das war der Geschenkpunkt. Peinlich, falls nicht.
Wie hoch ist der Berliner Fernsehturm?|368|Meter|Er ist das höchste Bauwerk Deutschlands.
Wie hoch ist der Kölner Dom?|157|Meter|Bei der Fertigstellung war er das höchste Gebäude der Welt.
Wie viele Jahre lagen zwischen Baubeginn und Fertigstellung des Kölner Doms?|632|Jahre|Dazwischen ruhte die Baustelle jahrhundertelang, samt Kran auf dem Turmstumpf.
Wie viele Stufen führen im Südturm des Kölner Doms nach oben?|533|Stufen|Einen Aufzug für Gäste gibt es nicht. Deine Waden wissen Bescheid.
Wie hoch ist der Turm des Ulmer Münsters, aufgerundet auf ganze Meter?|162|Meter|Bis 2025 war es die höchste Kirche der Welt, dann zog die Sagrada Família vorbei.
Wie viele Jahre stand die Berliner Mauer?|28|Jahre|Seit 2018 ist sie länger weg, als sie überhaupt stand.
Rund wie lang war die Mauer um ganz West-Berlin herum?|156|Kilometer|Nur rund 43 Kilometer davon verliefen mitten durch die Stadt.
Wie lang ist der Rhein von der Quelle bis zum Meer ungefähr?|1233|Kilometer|Jahrzehntelang stand in vielen Büchern 1.320, vermutlich ein Zahlendreher.
Wie viele Kilometer des Rheins werden Deutschland zugerechnet?|865|Kilometer|Damit ist er der längste Fluss im Land, auch wenn er in der Schweiz beginnt.
Wie tief ist der Bodensee an der tiefsten Stelle?|251|Meter|Das Ulmer Münster könnte darin untergehen, mit reichlich Platz obendrüber.
In welchem Jahr trat das Grundgesetz in Kraft?|1949|Jahr|Es war als Übergangslösung gedacht. Hält bis heute.
Wie viele Artikel hatte das Grundgesetz bei seiner Verkündung?|146|Artikel|Die Nummer 146 ist bis heute der letzte Artikel, dazwischen kamen aber etliche dazu.
Aus welchem Jahr stammt das bayerische Reinheitsgebot für Bier?|1516|Jahr|Hefe fehlte in der Liste. Dass sie die Arbeit macht, verstand man erst viel später.
Wie lang ist der Nord-Ostsee-Kanal, auf ganze Kilometer gerundet?|99|Kilometer|Er spart Schiffen den Umweg um ganz Dänemark.
Wie lang ist die A7, Deutschlands längste Autobahn, ungefähr?|963|Kilometer|Sie reicht von der dänischen bis zur österreichischen Grenze.
In welchem Jahr fuhr die erste deutsche Dampfeisenbahn für Fahrgäste, von Nürnberg nach Fürth?|1835|Jahr|Die Lok hieß Adler, der Lokführer kam aus England.
In welchem Jahr fand das erste Oktoberfest in München statt?|1810|Jahr|Anlass war eine königliche Hochzeit, Höhepunkt war ein Pferderennen.
In welchem Jahr wurde der Grundstein von Schloss Neuschwanstein gelegt?|1869|Jahr|Es sieht mittelalterlich aus, hatte aber fließendes Wasser und eine Heizung.
Wie viele Tage wohnte König Ludwig II. insgesamt in Schloss Neuschwanstein?|172|Tage|Er wollte es nie Fremden zeigen. Kurz nach seinem Tod wurde Eintritt kassiert.
In welchem Jahr wurde das Brandenburger Tor eröffnet?|1791|Jahr|Napoleon klaute später die Figuren oben drauf. Sie kamen 1814 zurück.
Wie viele Millionen Euro kostete die Elbphilharmonie am Ende?|866|Millionen Euro|2007 waren noch 241 Millionen veranschlagt.
Beim Baustart 2006 war der Flughafen BER für 2011 geplant. Wie viele Jahre später öffnete er?|9|Jahre|Los ging es im Herbst 2020, mitten in der Pandemie und fast ohne Passagiere.
In welchem Jahr wurde in Deutschland das Wahlrecht für Frauen eingeführt?|1918|Jahr|Erstmals bei einer landesweiten Wahl nutzen konnten sie es im Januar 1919.
In welcher Spielminute schoss Mario Götze 2014 das Siegtor im WM-Finale?|113|Minute|Eingewechselt wurde er erst kurz vor Ende der regulären Spielzeit.
Wie viele Stichwörter hatte der erste Duden von 1880?|27000|Stichwörter|Er kostete eine Mark. Heute stehen weit über 100.000 Wörter drin.
Wie viele Buchstaben hat Rindfleisch­etikettierungs­überwachungs­aufgaben­übertragungs­gesetz?|63|Buchstaben|Das Gesetz gab es wirklich, in Mecklenburg-Vorpommern. 2013 wurde es abgeschafft.
In welchem Jahr nahm die Wuppertaler Schwebebahn den Betrieb auf?|1901|Jahr|1950 sprang der kleine Elefant Tuffi aus der Bahn in die Wupper und überlebte.
In welchem Jahr kam Helgoland von Großbritannien zum Deutschen Reich?|1890|Jahr|Im selben Vertrag ging es um Gebiete in Afrika, unter anderem um Sansibar.
In welchem Jahr kamen die Euro-Scheine und Münzen in die Geldbeutel?|2002|Jahr|Auf Konten und Papieren gab es den Euro schon drei Jahre länger.
100 Euro in D-Mark: Wie viel sind das, auf ganze Mark gerundet?|196|Mark|Der feste Kurs beträgt 1,95583. Die Bundesbank tauscht alte Mark noch immer um.
In welchem Jahr bekam Deutschland fünfstellige Postleitzahlen?|1993|Jahr|Dafür warb eine gelbe Zeichentrickhand namens Rolf.
In welchem Jahr lief die erste Tagesschau?|1952|Jahr|Anfangs kam sie nur dreimal pro Woche.
In welchem Jahr lief der erste Tatort?|1970|Jahr|Er hieß Taxi nach Leipzig. Der Vorspann ist im Kern noch derselbe.
In welchem Jahr lief das erste Mal ein Sandmännchen im deutschen Fernsehen?|1959|Jahr|Ost und West hatten jeweils ein eigenes. Durchgesetzt hat sich das aus dem Osten.
In welchem Jahr brachte Haribo den Vorläufer der Goldbären heraus?|1922|Jahr|Das Tier hieß Tanzbär und war größer und schlanker als heute.
Bei wie vielen Punkten in Flensburg ist der Führerschein weg?|8|Punkte|Bis 2014 lag die Grenze bei 18, dafür gab es auch mehr Punkte pro Sünde.
In welchem Jahr startete die erste Saison der Fußball-Bundesliga?|1963|Jahr|Erster Meister wurde der 1. FC Köln.
In welchem Jahr soll Herta Heuwer in Berlin die Currywurst erfunden haben?|1949|Jahr|Ihre Soße ließ sie sich später sogar als Marke schützen. Hamburg widerspricht bis heute.
An wie viele Länder grenzt Deutschland?|9|Länder|In der EU hat kein Land mehr direkte Nachbarn.
Wie lang ist Deutschland von Nord nach Süd per Luftlinie?|876|Kilometer|Von West nach Ost sind es höchstens rund 640 Kilometer.
Wie viele Minuten dauert die bekannte NDR-Fassung von Dinner for One ungefähr?|18|Minuten|Aufgezeichnet wurde sie 1963 in Hamburg, auf Englisch.`,
'Technik und Geschichte':`
Wie hoch ist der Eiffelturm mit Antenne?|330|Meter|2022 wuchs er durch eine neue Antenne um sechs Meter.
Wie hoch ist der Burj Khalifa in Dubai?|828|Meter|Das sind mehr als zweieinhalb Eiffeltürme übereinander.
Wie lang war die Titanic?|269|Meter|Sie war damals das größte Schiff der Welt, aber nur auf der ersten Fahrt.
Wie viele Rettungsboote hatte die Titanic an Bord?|20|Boote|Platz war darin nur für 1.178 Menschen, also für rund die Hälfte an Bord.
Wie hoch war die Cheopspyramide ursprünglich, auf ganze Meter gerundet?|147|Meter|Heute fehlen oben gut acht Meter.
Wie weit kam der allererste Motorflug der Brüder Wright 1903?|37|Meter|Er dauerte zwölf Sekunden. Ein Jumbo ist fast doppelt so lang.
Wie viele Jahre dauerte der Hundertjährige Krieg?|116|Jahre|Er lief von 1337 bis 1453, allerdings mit vielen Pausen.
Der kürzeste Krieg der Geschichte 1896: Wie viele Minuten dauerte er mindestens?|38|Minuten|Großbritannien gegen Sansibar. Manche Quellen kommen auf 45 Minuten.
Wie viele Zeilen stehen auf den meisten Spalten der Gutenberg-Bibel?|42|Zeilen|Deshalb heißt sie auch B42. Rund 49 Exemplare sind noch erhalten.
In welchem Jahr wurde die erste SMS verschickt?|1992|Jahr|Der Text lautete Merry Christmas, am 3. Dezember.
In welchem Jahr verschickte Ray Tomlinson die erste E-Mail zwischen zwei Computern?|1971|Jahr|Er suchte dafür auch gleich das @-Zeichen aus.
In welchem Jahr kam das erste iPhone auf den Markt?|2007|Jahr|Einen App Store hatte es noch nicht, der kam ein Jahr später.
Wie viele Dollar kostete Motorolas erstes Handy DynaTAC zum Verkaufsstart?|3995|Dollar|Dafür gab es rund 30 Minuten Gesprächszeit und etwa zehn Stunden Ladezeit.
In welchem Jahr ging die erste Website der Welt online?|1991|Jahr|Sie erklärte, was das World Wide Web überhaupt ist.
Wie viele Kilobyte passten laut Aufdruck auf eine 1,44-MB-Diskette?|1440|Kilobyte|Ein einziges Handyfoto bräuchte heute gleich mehrere davon.
Wie viele Sekunden dauert das erste YouTube-Video?|19|Sekunden|Ein Gründer steht 2005 im Zoo und findet, dass Elefanten sehr lange Rüssel haben.
In welchem Jahr wurde der Panamakanal eröffnet?|1914|Jahr|Er erspart Schiffen die lange Reise um ganz Südamerika.
Wie hoch ist die Freiheitsstatue samt Sockel?|93|Meter|Die Figur selbst ist nur etwa halb so hoch.
Wie lang ist die Chinesische Mauer mit allen Abschnitten laut Messung von 2012?|21196|Kilometer|Es ist nicht eine Mauer, sondern viele aus verschiedenen Epochen.
Wie viele Millimeter hoch ist die Mona Lisa?|770|Millimeter|Viele stehen davor und denken: Ach, so klein?
Wie viele Eingänge hatte das Kolosseum in Rom?|80|Eingänge|76 davon waren nummeriert, wie die Blöcke im Stadion heute.
Wie viele Jahre vor Christus wurde Rom der Sage nach gegründet?|753|Jahre|Merkspruch aus Generationen von Lateinstunden: Sieben, fünf, drei, Rom schlüpft aus dem Ei.
Wie viele Jahre dauerte es, bis der Schiefe Turm von Pisa fertig war?|199|Jahre|Schief wurde er schon während der Bauzeit.
In welchem Jahr fanden die ersten Olympischen Spiele der Neuzeit statt?|1896|Jahr|Wer gewann, bekam Silber. Goldmedaillen gab es erst später.
Wie viele Meter ist ein Marathon genau lang?|42195|Meter|Die krumme Zahl geht auf die Spiele 1908 in London zurück.
Wie viel wog Sputnik 1, der erste Satellit, auf ganze Kilo gerundet?|84|Kilo|Er war nur wenig größer als ein Medizinball und piepste drei Wochen lang.
Wie viele Minuten brauchte die Concorde bei ihrem Rekordflug von New York nach London?|173|Minuten|Das war 1996. Heute sitzt man für die Strecke etwa sechs bis sieben Stunden.
Wie lang ist die Transsibirische Eisenbahn von Moskau nach Wladiwostok?|9288|Kilometer|Die Fahrt dauert rund eine Woche.
Wie lang war der Zeppelin Hindenburg?|245|Meter|Er war mehr als dreimal so lang wie ein Jumbojet.
Wie schnell fuhr das erste Auto von Carl Benz aus dem Jahr 1886 ungefähr?|16|km/h|Jeder E-Scooter würde es heute überholen.
In welchem Jahr entwickelte Alexei Paschitnow das Spiel Tetris?|1984|Jahr|Er arbeitete in Moskau an einem Institut und sollte eigentlich etwas anderes tun.
In welchem Jahr kam Pac-Man in die Spielhallen?|1980|Jahr|Die vier Geister haben jeweils ihr eigenes Verhalten.
In welchem Jahr erschien der erste Game Boy in Japan?|1989|Jahr|Er hatte nur vier Graustufen, dafür hielten die Batterien viele Stunden.
In welchem Jahr wurde der QR-Code erfunden?|1994|Jahr|Er sollte ursprünglich Autoteile in einer Fabrik markieren.
Wie viele Ehefrauen hatte Heinrich der Achte von England?|6|Ehefrauen|Zwei ließ er köpfen. Die letzte überlebte ihn.
Wie viele Jahre regierte der Sonnenkönig Ludwig der Vierzehnte?|72|Jahre|König wurde er mit nur vier Jahren. Kein Monarch eines großen Staates war länger dran.
Wie lang ist der Eurotunnel zwischen Frankreich und England?|50|Kilometer|Davon liegen rund 38 Kilometer unter dem Meer.
In welchem Jahr wurde die Golden Gate Bridge eröffnet?|1937|Jahr|Ihr Rot heißt offiziell International Orange.
In welchem Jahr bekam Alexander Graham Bell das Patent fürs Telefon?|1876|Jahr|Er wollte, dass man sich mit Ahoy meldet. Hat sich nicht durchgesetzt.`,
'Kurioser Alltag':`
Wie viele Tasten hat ein normales Klavier?|88|Tasten|52 sind weiß und 36 schwarz.
Wie viele Steine hat ein klassisches Dominospiel bis zur Doppelsechs?|28|Steine|Jede Kombination von null bis sechs kommt genau einmal vor.
Wie viele Felder hat der Rundweg beim klassischen Monopoly?|40|Felder|Am häufigsten landet man im Gefängnis oder ist dort zu Besuch.
Wie viele Steine stecken im deutschen Scrabble, inklusive Blankosteinen?|102|Steine|15 davon sind ein E, der häufigste Buchstabe im Deutschen.
Wie viele farbige Aufkleber hat ein klassischer Zauberwürfel?|54|Aufkleber|Lösen lässt er sich aus jeder Stellung in höchstens 20 Zügen.
Was kommt heraus, wenn man alle Zahlen auf einem Roulette-Rad addiert?|666|Summe|Darum nennt man Roulette auch gern das Spiel des Teufels.
Wie viele Augen hat ein normaler Würfel auf allen Seiten zusammen?|21|Augen|Gegenüberliegende Seiten ergeben immer sieben.
Was kommt heraus, wenn man alle Zahlen von 1 bis 100 addiert?|5050|Summe|Carl Friedrich Gauß soll das als Schulkind in Sekunden gelöst haben.
Mit wie vielen Startzahlen kommt ein eindeutiges Sudoku mindestens aus?|17|Zahlen|Das bewiesen Forscher aus Irland 2012 mit sehr viel Rechenzeit.
Wie viele Möglichkeiten gibt es, beim Lotto 6 aus 49 anzukreuzen?|13983816|Möglichkeiten|Die Superzahl macht es noch zehnmal schwerer. Viel Glück.
Wie viele verschiedene Pokerhände mit fünf Karten gibt es bei 52 Karten?|2598960|Hände|Nur vier davon sind ein Royal Flush.
Auf wie viele Millionen Arten kann man sechs gleiche LEGO-Steine mit 2x4 Noppen verbinden?|915|Millionen|Zwei solche Steine haben schon 24 Möglichkeiten.
Wie lang ist die lange Seite eines DIN-A4-Blatts?|297|Millimeter|Halbierst du das Blatt, bleibt das Seitenverhältnis gleich. Das ist der ganze Trick.
Wie viele A4-Blätter ergeben zusammen ein A0-Blatt?|16|Blätter|A0 ist genau einen Quadratmeter groß.
Wie viel wiegt ein normales A4-Blatt mit 80 Gramm pro Quadratmeter?|5|Gramm|Ein Paket mit 500 Blatt bringt also rund zweieinhalb Kilo auf die Waage.
Eine Million Euro in Hundertern: Wie schwer ist das ungefähr?|10|Kilo|Passt in einen Rucksack. In Zwei-Euro-Münzen wären es über vier Tonnen.
Wie viele Sekunden hat ein Tag?|86400|Sekunden|Und trotzdem hat keiner Zeit.
Wie viele Minuten hat eine Woche?|10080|Minuten|Rund ein Drittel davon verschläfst du.
Wie viele Stunden hat ein normales Jahr ohne Schalttag?|8760|Stunden|Bei einem Vollzeitjob arbeitest du davon nicht mal ein Viertel.
Wie viele Tage sind eine Million Sekunden, aufgerundet?|12|Tage|Eine Milliarde Sekunden sind dagegen fast 32 Jahre.
Wie viele Jahre dauert eine Milliarde Sekunden, aufgerundet?|32|Jahre|Rechne mal aus, wann du deinen Milliardengeburtstag feierst.
Wie oft müsstest du ein 0,1 mm dickes Papier falten, damit es bis zum Mond reicht?|42|Mal|Jede Faltung verdoppelt die Dicke. In echt ist mit normalem Papier nach etwa sieben Mal Schluss.
Ab wie vielen Leuten haben wahrscheinlich zwei am selben Tag Geburtstag?|23|Leute|Schon bei 23 liegt die Chance bei knapp über 50 Prozent.
Wie viel Prozent Wasser stecken in einer Gurke ungefähr?|96|Prozent|Im Grunde ist sie ein Getränk mit Schale.
Wie viel Gramm Zucker sind in einem Liter normaler Coca-Cola in Deutschland?|106|Gramm|Das entspricht rund 35 Stück Würfelzucker.
Wie viel Prozent Haselnüsse stecken in Nutella?|13|Prozent|Zucker macht dagegen mehr als die Hälfte aus.
Wie viele Punkte bringt das perfekte Spiel beim Bowling?|300|Punkte|Dafür brauchst du zwölf Strikes hintereinander.
Wie viele Punkte schafft man beim Darts höchstens mit drei Pfeilen?|180|Punkte|Dafür müssen alle drei in die Triple 20, nicht in die Mitte.
Wie breit ist ein Fußballtor innen?|732|Zentimeter|Das sind acht englische Yards, deshalb die krumme Zahl.
In welcher Höhe hängt ein Basketballkorb?|305|Zentimeter|Das sind zehn Fuß. Der erste Korb war ein echter Pfirsichkorb.
Wie hoch ist ein Tennisnetz in der Mitte?|91|Zentimeter|An den Pfosten sind es 107, das Netz hängt also absichtlich durch.
Wie viele Kubikmeter Wasser passen in ein 50-Meter-Becken mit 25 Meter Breite und 2 Meter Tiefe?|2500|Kubikmeter|Das reicht für weit über 15.000 volle Badewannen.
Wie viele Liter Champagner passen in eine Nebukadnezar-Flasche?|15|Liter|Das sind 20 normale Flaschen. Der Korken möchte bitte Abstand.
Auf welcher Frequenz arbeitet eine Mikrowelle?|2450|Megahertz|Das liegt dicht neben altem WLAN, darum ruckelt manchmal das Netz beim Aufwärmen.
In welchem Jahr stand in London die erste Verkehrsampel der Welt?|1868|Jahr|Sie lief mit Gas und explodierte schon nach wenigen Wochen.
Seit welchem Katalogjahr gibt es das Billy-Regal bei Ikea?|1979|Jahr|Der Entwurf soll zuerst auf einer Serviette gestanden haben.
In welchem Jahr schlug ein Informatiker den Smiley :-) für Computertexte vor?|1982|Jahr|Er wollte Witze kennzeichnen, weil zu viele Leute sie ernst nahmen.
In welchem Jahr kam die erste Barbie auf den Markt?|1959|Jahr|Vorbild war eine deutsche Puppe namens Lilli.
Wie viel Millimeter Durchmesser hat ein Tischtennisball?|40|Millimeter|Bis zum Jahr 2000 waren es 38. Der größere fliegt langsamer und ist im Fernsehen besser zu sehen.
Bis zu wie viele Millionen Scoville hat reines Capsaicin, der Scharfstoff im Chili?|16|Millionen|Eine Jalapeño schafft nur ein paar Tausend.`};
const NAMES=Object.keys(PACKS),Q={};
for(const n of NAMES)Q[n]=PACKS[n].trim().split('\n').map(l=>{const[t,a,u,x]=l.split('|');return{t,a:+a,u,x}});
// Jahreszahlen kommen höchstens einmal pro Partie. Alte Merkliste (Nummern) auf die Prüfsummen umstellen, solange die Nummern noch zur ganzen Liste passen
for(const p of NAMES)Rabatz.umstellen('schaetzen.'+p,Q[p],x=>x.t);
const IDX=Object.fromEntries(NAMES.map(n=>[n,Q[n].map((_,i)=>i).filter(i=>Q[n][i].u!=='Jahr')])),JAHR=Object.fromEntries(NAMES.map(n=>[n,Q[n].map((_,i)=>i).filter(i=>Q[n][i].u==='Jahr')]));
const CSS=`
.g-schaetzen .top{display:flex;justify-content:space-between;gap:8px;font-weight:700;font-size:15px}
.g-schaetzen .q{font-size:clamp(23px,6.6vw,31px);line-height:1.2;font-family:Barlow,"Helvetica Neue",Arial,sans-serif;font-weight:700;overflow-wrap:break-word}
.g-schaetzen .q.long{font-size:21px}
.g-schaetzen .q.big1{font-size:clamp(28px,8.4vw,38px)}
.g-schaetzen .disp{background:#06402f;border-radius:14px;padding:8px 14px;display:flex;align-items:baseline;justify-content:flex-end;gap:10px;min-height:66px}
.g-schaetzen .disp b{font:400 42px/1.15 Anton,Impact,sans-serif;color:#ffd60a;white-space:nowrap}
.g-schaetzen .disp b.l{font-size:32px}.g-schaetzen .disp span{font-weight:700;line-height:1.15}
.g-schaetzen .pad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.g-schaetzen .pad button{background:#fff;color:#1c0a12;font:400 27px/1 Anton,Impact,sans-serif;min-height:56px;padding:0}
.g-schaetzen .pad button:active{background:#ffd60a}
.g-schaetzen .pad .alt{background:#bfe3d3}
.g-schaetzen .pad .word{font:700 16px/1 Barlow,Arial,sans-serif}
.g-schaetzen .joker{border:2px dashed #ffd60a;color:#fff;width:100%;font-size:16px}
.g-schaetzen .joker[aria-pressed=true]{background:#ffd60a;color:#1c0a12;border-style:solid}
.g-schaetzen .seg .chip,.g-schaetzen .seg button{flex:1 1 0}
.g-schaetzen .scores{display:flex;flex-wrap:wrap;gap:6px}
.g-schaetzen .scores span{background:var(--c);border:2px solid #fff;color:#fff;border-radius:10px;padding:2px 10px;font-weight:700;font-size:15px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g-schaetzen .line{position:relative;overflow:hidden}
.g-schaetzen .line svg{position:absolute;inset:0;width:100%;height:100%}
.g-schaetzen .tape{position:absolute;top:0;bottom:0;width:40px;background:#ffd60a;border-left:3px solid #1c0a12;border-right:3px solid #1c0a12}
.g-schaetzen .tag{position:absolute;height:30px;display:flex;align-items:center;gap:7px;background:var(--c);color:#fff;border:2px solid #fff;border-radius:9px;padding:0 8px;font-weight:700;font-size:15px;white-space:nowrap}
.g-schaetzen .tag span{overflow:hidden;text-overflow:ellipsis}.g-schaetzen .tag b{flex:none;font-weight:700}
.g-schaetzen .tag.pop{animation:g-schaetzen-pop .3s cubic-bezier(.3,1.6,.6,1)}
.g-schaetzen .tag.win{background:#ffd60a;color:#1c0a12;border-color:#1c0a12}
.g-schaetzen .tag.lose{border-color:transparent}
.g-schaetzen [hidden]{display:none!important}
.g-schaetzen .q.one{font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.g-schaetzen .sol{position:absolute;left:0;height:46px;display:flex;align-items:center;justify-content:flex-end;padding:0 8px;background:#fff;color:#1c0a12;border-radius:10px;font:400 25px/1 Anton,Impact,sans-serif;white-space:nowrap}
.g-schaetzen .res{padding:14px 16px;min-height:150px;display:grid;gap:6px;align-content:center}
.g-schaetzen .res h3{font-size:25px}
.g-schaetzen .hl{display:grid;gap:12px}
.g-schaetzen .hl button{min-height:92px;font:400 32px/1 Anton,Impact,sans-serif;display:flex;align-items:center;justify-content:center;gap:14px;background:#fff;color:#1c0a12}
.g-schaetzen .hl button:first-child{background:#ffd60a}
.g-schaetzen .num{font:400 clamp(38px,13vw,58px)/1.1 Anton,Impact,sans-serif;color:#ffd60a}
.g-schaetzen .rank{display:grid;gap:6px;padding:14px 18px}
.g-schaetzen .rank div{display:flex;justify-content:space-between;gap:10px;font-size:19px;font-weight:700}
.g-schaetzen .rank span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g-schaetzen .foot{position:sticky;bottom:calc(12px + env(safe-area-inset-bottom,0px));display:grid;gap:10px;margin-top:auto}
@media(max-height:600px){.g-schaetzen .pad{gap:6px}.g-schaetzen .pad button{min-height:45px;font-size:24px}.g-schaetzen .disp{min-height:52px;padding:2px 14px}.g-schaetzen .disp b{font-size:34px}.g-schaetzen .joker{min-height:44px;font-size:15px}}
@keyframes g-schaetzen-pop{from{transform:scale(.3)}}`;
const {esc,sound,store}=Rabatz;
const NF=new Intl.NumberFormat('de-DE');
const num=(v,u)=>u==='Jahr'?String(v):NF.format(v);
const withU=(v,u)=>u==='Jahr'?'Jahr '+v:u==='Summe'?num(v):u==='Minute'?num(v)+'. Minute':num(v)+' '+u;
const pt=n=>n===1?'1 Punkt':n+' Punkte';
const tol=q=>q.u==='Jahr'?2:q.a*.02;
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' und '+a[a.length-1];
Rabatz.register({id:'schaetzen',daten:()=>[['Fragen',NAMES.map(p=>['schaetzen.'+p,Q[p],x=>x.t])]],title:'Schätzduell',tag:'Keiner weiß es. Aber wer liegt am wenigsten daneben?',words:'quiz wissen zahlen allgemeinwissen schätzen fragen trivia',min:2,max:8,color:'#0b6b4f',ink:'#ffffff',accent:'#ffd60a',on:'#1c0a12',
rules:['Alle bekommen dieselbe kuriose Frage und tippen verdeckt eine Zahl.','Wer am nächsten dran ist, holt einen Punkt. Ein Volltreffer bringt zwei. Dafür musst du bis auf 2 Prozent herankommen, bei Jahreszahlen bis auf 2 Jahre.','Jeder hat einmal pro Partie den Joker „Doppelt“. Setz ihn vor der Auflösung, sonst bringt er nichts.','Zweiter Modus: Einer schätzt laut, der andere sagt höher oder tiefer.'],
art:`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M46 62h92q18 12 18 34v66q0 26-26 26H54q-26 0-26-26V96q0-22 18-34z" fill="#d9f3e8" stroke="#1c0a12" stroke-width="6"/><g stroke="#1c0a12" stroke-width="4"><circle cx="50" cy="166" r="15" fill="#ff4f79"/><circle cx="80" cy="169" r="15" fill="#ffd60a"/><circle cx="110" cy="168" r="15" fill="#2f7bff"/><circle cx="138" cy="164" r="14" fill="#ff8a1f"/><g class="m" style="--a:m-zwei;--t:translateY(-3px) rotate(2deg);--o:93px 142px;--d:5s"><circle cx="64" cy="142" r="14" fill="#2f7bff"/><circle cx="93" cy="143" r="14" fill="#ff8a1f"/><circle cx="122" cy="142" r="14" fill="#ff4f79"/></g></g><rect x="38" y="38" width="108" height="26" rx="8" fill="#ffd60a" stroke="#1c0a12" stroke-width="6"/><circle cx="72" cy="94" r="16" fill="#fff" stroke="#1c0a12" stroke-width="5"/><circle cx="114" cy="94" r="16" fill="#fff" stroke="#1c0a12" stroke-width="5"/><g class="m" style="--a:m-kurz;--t:translate(-7px,11px);--d:5s"><circle cx="78" cy="88" r="7" fill="#1c0a12"/><circle cx="120" cy="88" r="7" fill="#1c0a12"/></g><path d="M56 73l26-6M103 72l24 3M86 119q8-7 18 0" fill="none" stroke="#1c0a12" stroke-width="6" stroke-linecap="round"/><g class="m" style="--t:rotate(-6deg) translateY(-2px);--o:150px 72px;--d:3.2s"><g transform="rotate(10 164 40)"><path d="M144 8h40q8 0 8 8v44q0 8-8 8h-24l-14 14 1-14h-3q-8 0-8-8V16q0-8 8-8z" fill="#fff" stroke="#1c0a12" stroke-width="5"/><path d="M154 28q1-10 11-10t11 10q0 7-7 10-4 2-4 7" fill="none" stroke="#1c0a12" stroke-width="7" stroke-linecap="round"/><circle cx="165" cy="57" r="4.500" fill="#1c0a12"/></g></g></svg>`,
start(ctx){
 if(!document.getElementById('css-schaetzen')){const s=document.createElement('style');s.id='css-schaetzen';s.textContent=CSS;document.head.append(s)}
 const P=ctx.players,N=P.length,root=ctx.root,$=s=>root.querySelector(s);
 const cfg=store.get('schaetzen.cfg',{});
 let S=ctx.saved,inp=null,dbl=false,lastTap=0,raf=0;
 ctx.onEnd(()=>cancelAnimationFrame(raf));
 if(!S){const pk=(Array.isArray(cfg.packs)?cfg.packs:NAMES).filter(p=>Q[p]);
  S={ph:'setup',mode:cfg.mode==='hl'?'hl':'duell',len:[7,10,15].includes(cfg.len)?cfg.len:7,packs:pk.length?pk:[...NAMES],r:0,n:0,k:0,tips:[],score:P.map(()=>0),jok:P.map(()=>0),used:[],first:Math.floor(Math.random()*N),wild:null}}
 const save=()=>ctx.save(S);
 const q=()=>Q[S.q[0]][S.q[1]];
 const who=k=>(S.first+S.r+k)%N;          // wer ist in dieser Frage an Stelle k dran
 const nm=i=>esc(P[i].name);
 const hl=()=>S.mode==='hl';
 const show=h=>{cancelAnimationFrame(raf);root.innerHTML=h;scrollTo(0,0)};
 const next=()=>{const ps=S.packs.length>1&&S.q?S.packs.filter(p=>p!==S.q[0]):S.packs;let p,i,t=0;
  do{const j=S.r===S.jahr&&ps.some(p=>JAHR[p].length),L=j?JAHR:IDX,l=ps.filter(p=>L[p].length);p=l[Rabatz.topf(l.map(p=>['schaetzen.'+p,L[p],i=>Q[p][i].t]))];i=Rabatz.draw('schaetzen.'+p,L[p],i=>Q[p][i].t)}while(S.used.includes(p+i)&&++t<60);
  S.q=[p,i];S.used.push(p+i);S.k=0;S.tips=[];S.res=null;S.ph='ask'};
 const head=()=>`<div class="top"><span>${S.r>=S.base?'Stechfrage':`Frage ${S.r+1} von ${S.base}`}</span><span>${esc(S.q[0])}</span></div>`;
 const ques=big=>`<p class="q${big?' big1':q().t.length>85?' long':''}" lang="de">${esc(q().t)}</p>`;
 const scores=()=>`<div class="scores">${P.map((p,i)=>`<span style="--c:${p.color}">${esc(p.name)} ${S.score[i]}</span>`).join('')}</div>`;
 const pad=(i,open)=>{inp='';dbl=false;const y=q().u==='Jahr';
  show(`${head()}${ques()}<div class="disp" aria-live="polite"><b data-d></b><span>${y?'als Jahreszahl':q().u==='Summe'?'':esc(q().u)}</span></div>
<div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-n="${n}">${n}</button>`).join('')}${y?'<button class="alt word" data-n="c">Leeren</button>':'<button class="alt" data-n="000" aria-label="drei Nullen">000</button>'}<button data-n="0">0</button><button class="alt" data-n="x" aria-label="Letzte Ziffer löschen"><svg viewBox="0 0 32 24" width="34" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M11 3h18v18H11L2 12zM16 8.500l7 7M23 8.500l-7 7"/></svg></button></div>
${open?'':S.jok[i]?'<p class="hint center">Dein Joker „Doppelt“ ist schon weg.</p>':'<button class="joker" data-a="dbl" aria-pressed="false">Joker „Doppelt“ setzen (1x pro Partie)</button>'}
<div class="foot"><button class="btn" data-a="tip" disabled>${open?`${nm(i)} legt sich fest`:'Tipp abgeben'}</button></div>`);disp()};
 const disp=()=>{const b=$('[data-d]');if(!b)return;b.textContent=inp===''?'?':num(+inp,q().u);b.className=inp.length>8?'l':'';$('[data-a=tip]').disabled=inp===''};
 const key=n=>{if(inp===null||!$('[data-d]'))return;const m=q().u==='Jahr'?4:9;
  if(n==='x')inp=inp.slice(0,-1);else if(n==='c')inp='';else{const v=(inp==='0'?'':inp)+n;if(v.length>m)return Rabatz.buzz(40);inp=/^0+$/.test(v)?'0':v}
  sound.tick();disp()};
 const views={
  setup(){const nn=S.mode==='hl'?Math.ceil(S.len/N)*N:S.len,y=scrollY;
   show(`<h2>Was wird gespielt?</h2>
<div class="seg"><button data-mode="duell" aria-pressed="${!hl()}">Verdeckt schätzen</button><button data-mode="hl" aria-pressed="${hl()}">Höher oder tiefer</button></div>
<p>${hl()?'Einer schätzt laut, der Nächste sagt höher oder tiefer. Liegt er richtig, kriegt er den Punkt, sonst der Schätzer. Ein Volltreffer bringt dem Schätzer zwei.':'Alle tippen geheim nacheinander. Der nächste Tipp gewinnt, dann löst das Maßband auf.'}</p>
<div class="seg"><span>Fragen</span>${[7,10,15].map(n=>`<button data-len="${n}" aria-pressed="${S.len===n}">${n}</button>`).join('')}</div>
${nn!==S.len?`<p class="hint">Es werden ${nn} Fragen, damit alle gleich oft dran sind.</p>`:''}
<p><b>Themen</b></p><div class="chips">${NAMES.map((p,i)=>`<button class="chip" data-pack="${i}" aria-pressed="${S.packs.includes(p)}">${p}</button>`).join('')}</div>
<div class="foot"><button class="btn" data-a="begin">Erste Frage</button></div>`);scrollTo(0,y)},
  ask(){const i=who(0),j=who(1);
   if(hl())show(`${head()}<div class="fill">${ques(1)}<p><b>${nm(i)}</b> schätzt laut. <b>${nm(j)}</b> sagt danach höher oder tiefer.</p>${scores()}</div><button class="link" data-a="swap">Andere Frage</button><div class="foot"><button class="btn" data-a="open">${nm(i)} schätzt</button></div>`);
   else show(`${head()}<div class="fill">${ques(1)}<p>Lest gemeinsam. Danach tippt jeder für sich, <b>${nm(i)}</b> fängt an.</p>${scores()}</div><button class="link" data-a="swap">Andere Frage</button><div class="foot"><button class="btn" data-a="open">Ich bin ${nm(i)} und tippe</button></div>`)},
  pass(){const i=who(S.k);ctx.pass(P[i].name,()=>pad(i),S.k===N-1?'Du bist zuletzt dran. Die anderen Tipps bleiben geheim.':'Dein Tipp bleibt geheim. Niemand sonst schaut hin.')},
  lock(){show(`${head()}<div class="fill center"><h1>Alle Tipps drin</h1><p>Legt das Handy in die Mitte, damit jeder das Maßband sieht.</p></div><div class="foot"><button class="btn" data-a="reveal">Auflösen</button></div>`)},
  vote(){const j=who(1),t=S.tips[0];show(`${head()}${ques()}<div class="center"><p>${nm(t.i)} sagt</p><p class="num">${num(t.v,q().u)}</p><p><b>${q().u==='Jahr'||q().u==='Summe'?'':esc(q().u)}</b></p></div><h3 class="center">${nm(j)}, die Lösung liegt …</h3>
<div class="hl"><button data-v="1"><svg viewBox="0 0 24 24" width="34" aria-hidden="true"><path d="M12 2l10 11h-6v9H8v-9H2z" fill="currentColor"/></svg>Höher</button><button data-v="-1"><svg viewBox="0 0 24 24" width="34" aria-hidden="true"><path d="M12 22L2 11h6V2h8v9h6z" fill="currentColor"/></svg>Tiefer</button></div>`)},
  reveal(anim){const T=S.tips,H=Math.max(Math.min(320,Math.max(180,innerHeight-510)),T.length*32+14);
   show(`${head()}${ques()}<div class="line" style="height:${H}px" aria-hidden="true"><div class="tape"></div><svg></svg><div class="sol" hidden></div>${T.map((t,x)=>`<div class="tag" data-t="${x}" style="--c:${P[t.i].color}" hidden><span>${nm(t.i)}</span><b>${num(t.v,q().u)}${t.d?' x2':''}</b></div>`).join('')}</div>
<div class="panel res" role="status"><h3 class="center">${T.length>1?'Und ihr sagt …':'Mal sehen …'}</h3></div><button class="btn" data-a="next" style="visibility:hidden">${S.r+1>=S.n?'Zur Siegerehrung':'Nächste Frage'}</button><div data-s></div>`);
   tape(H,anim&&!matchMedia('(prefers-reduced-motion:reduce)').matches)},
  end(){const m=Math.max(...S.score),w=P.filter(p=>S.score[p.i]===m),W=S.wild,wq=W&&Q[W.q[0]][W.q[1]];ctx.ergebnis(P.map(p=>S.score[p.i]));
   cancelAnimationFrame(raf);ctx.siegerehrung({werte:S.score,text:i=>S.score[i]===1?'1 Punkt':S.score[i]+' Punkte',unter:w.length>1?'Gleich gutes Bauchgefühl':'Bestes Bauchgefühl',extra:`${W?`<p class="center hint"><b>Wildester Tipp:</b> „${esc(withU(W.v,wq.u))}“ von ${nm(W.i)}. Richtig war ${esc(num(wq.a,wq.u))}. Die Frage: „${esc(wq.t)}“</p>`:''}${w.length>1?`<button class="btn2" data-a="extra">${hl()?'Stechen, jeder schätzt einmal':'Stechfrage'}</button>`:''}`})}
 };
 // Das Maßband: erst Skala nur um die Tipps, dann Zoom auf die Skala mit Lösung, dann läuft die Lösung hoch
 const tape=(H,anim)=>{const box=$('.line'),W=box.clientWidth,T=S.tips,a=q().a,u=q().u,svg=box.querySelector('svg'),sol=box.querySelector('.sol'),tags=[...box.querySelectorAll('.tag')];
  const L=Math.round(W*.34),R=L+40;box.querySelector('.tape').style.left=L+'px';sol.style.width=L-12+'px';
  const range=v=>{let lo=Math.min(...v),hi=Math.max(...v),s=hi-lo;if(!s)s=Math.max(2,hi*.3);return[Math.max(0,lo-s*.14),hi+s*.14]};
  const A=range(T.map(t=>t.v)),B=range([...T.map(t=>t.v),a]);
  const draw=(lo,hi,sv,shown)=>{const y=v=>H-26-(v-lo)/(hi-lo)*(H-52);let s='';
   const st=10**Math.floor(Math.log10((hi-lo)/3)),step=[1,2,5,10].map(m=>m*st).find(x=>(hi-lo)/x<=6)/5;
   if(step>0)for(let k=Math.ceil(lo/step);k*step<=hi;k++){const yy=y(k*step),big=k%5===0;s+=`<path d="M${L+3} ${yy}h${big?20:10}" stroke="#1c0a12" stroke-width="${big?3:2}"/>`}
   const o=T.map((t,x)=>({x,y:y(t.v)})).sort((p,r)=>p.y-r.y||p.x-r.x),g=32,m=17;
   o.forEach((p,k)=>{p.p=Math.max(p.y,k?o[k-1].p+g:m)});
   for(let k=o.length-1,b=H-m;k>=0;k--){o[k].p=Math.min(o[k].p,b);b=o[k].p-g}
   o.forEach(p=>{if(p.x>=shown)return;const e=tags[p.x];e.hidden=false;e.style.left=R+24+'px';e.style.maxWidth=W-R-24+'px';e.style.top=p.p-15+'px';
    s+=`<path d="M${R-6} ${p.y}L${R+24} ${p.p}" stroke="#fff" stroke-width="3"/><circle cx="${R-8}" cy="${p.y}" r="6" fill="${P[T[p.x].i].color}" stroke="#fff" stroke-width="2"/>`});
   if(sv!=null){const yy=y(sv),b=Math.max(23,Math.min(H-23,yy));sol.hidden=false;sol.style.top=b-23+'px';const tx=num(Math.round(sv),u);if(sol.textContent!==tx){sol.textContent=tx;sol.style.fontSize=tx.length>9?'18px':tx.length>6?'22px':''}
    s+=`<path d="M${L-13} ${b-9}L${L+8} ${yy}L${L-13} ${b+9}z" fill="#fff"/><path d="M${L+3} ${yy}H${R-3}" stroke="#c4143c" stroke-width="5"/>`}
   svg.innerHTML=s};
  const fin=()=>{draw(B[0],B[1],a,T.length);S.seen=1;save();if(T.length>4)$('.q').classList.add('one');
   T.forEach((t,x)=>tags[x].classList.add(S.res.win.includes(t.i)?'win':'lose'));
   $('.res').innerHTML=resText();$('[data-s]').innerHTML=scores();$('[data-a=next]').style.visibility=''};
  if(!anim)return fin();
  const each=Math.min(600,2600/T.length),t1=each*T.length+350,t2=t1+600,t3=t2+1900,t0=performance.now();let n=0,tk=0,said=0;
  const loop=()=>{if(ctx.dead||!box.isConnected)return;const t=performance.now()-t0;
   const c=Math.min(T.length,Math.floor(t/each)+1);while(n<c){tags[n].classList.add('pop');n++;sound.tick()}
   if(t<t1)draw(A[0],A[1],null,c);
   else{if(!said){said=1;$('.res').innerHTML='<h3 class="center">Und richtig ist …</h3>'}
    if(t<t2){const e=(t-t1)/600,f=e*e*(3-2*e);draw(A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,null,T.length)}
    else if(t<t3){const e=1-(1-(t-t2)/1900)**3;draw(B[0],B[1],B[0]+(a-B[0])*e,T.length);if(t-tk>110){tk=t;Rabatz.beep(300+600*e,40,'square',.05)}}
    else{S.res.full?(sound.good(),setTimeout(sound.good,250),Rabatz.buzz([60,50,120])):sound.good();return fin()}}
   raf=requestAnimationFrame(loop)};
  loop()};
 const resText=()=>{const r=S.res,x=q(),off=v=>Math.abs(v-x.a),best=S.tips.find(t=>r.win.includes(t.i)),d=n=>x.u==='Jahr'?(n===1?'1 Jahr':NF.format(n)+' Jahre'):NF.format(n);let h,s='';
  if(hl()){const t=S.tips[0],g=t.i,w=r.win[0];h=r.full?`Volltreffer! ${nm(g)} +2`:`${nm(w)} +1`;
   s=r.full?`${off(t.v)?`Nur ${d(off(t.v))} daneben.`:'Exakt getroffen.'}`:w===g?`${nm(who(1))} hat „${S.vote>0?'höher':'tiefer'}“ gesagt und lag falsch.`:`„${S.vote>0?'Höher':'Tiefer'}“ stimmt.`}
  else{h=`${r.full?'Volltreffer! ':''}${list(r.win.map(i=>`${nm(i)} +${r.pts[i]}`))}`;
   s=off(best.v)?`${r.full?'Nur ':''}${d(off(best.v))} daneben${S.tips.length>1&&!r.full?', aber am nächsten dran':''}.`:'Exakt getroffen.';
   const lost=S.tips.filter(t=>t.d&&!r.win.includes(t.i));if(lost.length)s+=` Joker verpufft: ${list(lost.map(t=>nm(t.i)))}.`}
  return`<h3>${h}</h3><p>Lösung: <b>${esc(withU(x.a,x.u))}</b>. ${s}</p><p>${esc(x.x)}</p>`};
 const settle=()=>{const x=q(),T=S.tips,off=t=>Math.abs(t.v-x.a),m=Math.min(...T.map(off)),full=m<=tol(x),pts={};
  if(hl()){const g=T[0].i,up=x.a>T[0].v?1:-1;pts[full||S.vote!==up?g:who(1)]=full?2:1}
  else T.filter(t=>off(t)===m).forEach(t=>pts[t.i]=(full?2:1)*(t.d?2:1));
  for(const i in pts)S.score[i]+=pts[i];
  T.forEach(t=>{if(t.d)S.jok[t.i]=1;const f=x.u==='Jahr'?1+off(t)/50:(Math.max(t.v,x.a)+1)/(Math.min(t.v,x.a)+1);if(f>1.5&&(!S.wild||f>S.wild.f))S.wild={i:t.i,v:t.v,q:S.q,f}});
  S.res={win:Object.keys(pts).map(Number),pts,full};S.seen=0;S.ph='reveal'};
 const act={
  begin(){store.set('schaetzen.cfg',{mode:S.mode,len:S.len,packs:S.packs});S.n=S.base=hl()?Math.ceil(S.len/N)*N:S.len;S.jahr=Math.floor(Math.random()*S.base);next()},
  swap(){next()},
  open(){pad(who(0),hl());return 1},
  dbl(){dbl=!dbl;const b=$('.joker');b.setAttribute('aria-pressed',dbl);b.textContent=dbl?'Doppelt oder nichts: Joker sitzt':'Joker „Doppelt“ setzen (1x pro Partie)';sound.tick();return 1},
  tip(){S.tips.push({i:who(S.k),v:+inp,d:dbl?1:0});inp=null;if(hl())S.ph='vote';else{S.k++;S.ph=S.k<N?'pass':'lock'}},
  reveal(){settle()},
  next(){S.r++;if(S.r>=S.n){S.ph='end';sound.good()}else next()},
  extra(){S.n+=hl()?N:1;next()},
  again(){ctx.again();return 1},exit(){ctx.exit();return 1}};
 const render=anim=>views[S.ph](anim);
 root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,now=performance.now();
  if(d.n)return key(d.n);
  if((d.a&&d.a!=='dbl')||d.v){if(now-lastTap<350)return;lastTap=now}
  if(d.v&&S.ph==='vote'){S.vote=+d.v;settle();save();return render(true)}
  if(d.mode)S.mode=d.mode;else if(d.len)S.len=+d.len;
  else if(d.pack){const p=NAMES[+d.pack];if(S.packs.includes(p)){if(S.packs.length>1)S.packs=S.packs.filter(x=>x!==p)}else S.packs.push(p)}
  else if(d.a){if(act[d.a]?.())return}else return;
  save();render(true)});
 const kd=e=>{if(e.ctrlKey||e.metaKey||e.altKey||!$('[data-d]'))return;if(/^\d$/.test(e.key))key(e.key);else if(e.key==='Backspace')key('x')};
 document.addEventListener('keydown',kd);ctx.onEnd(()=>document.removeEventListener('keydown',kd));
 save();render(S.ph==='reveal'&&!S.seen);
}});
}
