// Zwei Köpfe: Wie gut kennt ihr euch? Zwei Modi für genau zwei Personen.
(()=>{
const {esc,shuffle,draw,sound,beep,buzz}=Rabatz;
const L=s=>s.trim().split('\n').map(z=>{const [q,...a]=z.trim().split('|');return{q,a}});

const PACKS=[
{id:'alltag',name:'Alltag',list:L(`
Der Wecker klingelt. Was passiert?|Ich stehe auf wie eine Eins|Schlummertaste, mindestens dreimal|Ich war schon vor dem Wecker wach|Welcher Wecker?
Du hast plötzlich eine Stunde geschenkt. Was machst du?|Schlafen|Aufs Handy starren und es bereuen|Endlich das Ding erledigen, das seit Mai wartet|Was essen
Wie sieht dein Einkauf im Supermarkt aus?|Nach Liste, nach Gängen sortiert|Ich wollte Milch und habe Käse, Kerzen und Chips|Ich kaufe nur Angebote|Ich gehe hungrig rein, das Unheil nimmt seinen Lauf
Dein Akku steht auf 12 Prozent. Und jetzt?|Panik|Reicht locker noch bis morgen|Ich habe natürlich eine Powerbank dabei|Ich leihe mir ein Kabel und gebe es nie zurück
Was machst du, wenn unerwartet jemand klingelt?|Aufmachen, könnte ja Kuchen sein|Totstellen und flach atmen|Durch den Spion linsen|Jemand anderen schicken
Wo landet deine getragene, aber noch nicht dreckige Kleidung?|Auf dem Stuhl. DEM Stuhl.|Ordentlich zurück im Schrank|In der Wäsche, sicher ist sicher|Auf dem Boden, dort wohnt sie
Wie beantwortest du Nachrichten?|Sofort, ich bin praktisch ein Chatbot|Im Kopf. Also gar nicht.|Nach zwei Tagen mit „sorry, gerade erst gesehen“|Mit einer Sprachnachricht in Podcastlänge
Welche Hausarbeit ist dir am wenigsten zuwider?|Staubsaugen|Abspülen oder Spülmaschine|Wäsche aufhängen|Müll rausbringen, da bin ich wenigstens draußen
Es regnet und du musst los. Dein Plan?|Regenjacke, ich bin vorbereitet|Schirm, den ich danach irgendwo vergesse|Rennen|Absagen
Was ist dein Frühstück unter der Woche?|Etwas Richtiges mit Teller|Ein Getränk zählt als Mahlzeit|Irgendwas im Gehen|Frühstück fällt aus
Wie viele Tabs hast du im Browser offen?|Höchstens fünf|Zwanzig, alle wichtig|Die Zahl wird nur noch als Smiley angezeigt|Keine Ahnung, was ein Tab ist
Der letzte Schluck Milch ist in der Packung. Du …|trinkst ihn aus und kaufst neue|stellst die Packung mit drei Tropfen zurück|schreibst Milch auf die Liste|gibst jemand anderem die Schuld
Wie kommst du zu Verabredungen?|Zehn Minuten zu früh|Auf die Minute genau|Fünf Minuten zu spät, also pünktlich|Ich schreibe „bin gleich da“ aus der Dusche
Was machst du als Erstes, wenn du nach Hause kommst?|Bequeme Hose an|Kühlschrank auf|Aufs Sofa fallen|Allen erzählen, wie der Tag war
Wie packst du deinen Koffer?|Eine Woche vorher mit Liste|Am Abend davor|Am Morgen der Abreise in blinder Hektik|Ich nehme acht Unterhosen für zwei Tage mit
Was trägst du an einem Sonntag ohne Termine?|Schlafanzug bis abends|Jogginghose der ersten Wahl|Etwas Hübsches, nur für mich|Dasselbe wie gestern
In der Schlange drängelt sich jemand vor. Was tust du?|Freundlich, aber deutlich ansprechen|Laut seufzen|Böse Blicke in den Hinterkopf bohren|Nichts, aber noch drei Wochen dran denken
Wie duschst du?|Unter drei Minuten, militärisch|Lang und so heiß wie Lava|Mit Konzert|Mit tiefen Gedanken über alte Gespräche
Wo ist dein Handy nachts?|Direkt neben dem Kopf|Am anderen Ende des Zimmers|In einem anderen Raum|Unter mir. Ich bin drauf eingeschlafen.
Was machst du bei einer unbekannten Nummer?|Rangehen, könnte wichtig sein|Klingeln lassen und die Nummer suchen|Sofort wegdrücken|Rangehen und schweigen
Wie sieht dein Kühlschrank von innen aus?|Sortiert und beschriftet|Voll, aber es gibt trotzdem nichts zu essen|Licht, Senf und Hoffnung|Dort lebt etwas, das mal Salat war
Du findest einen Zehner auf der Straße. Was tust du damit?|Sofort in Essen umwandeln|Sparen|Erst schauen, wer ihn verloren hat|Drüber nachdenken, ob das eine Falle ist
Was ist dein Kochstil?|Rezept auf das Gramm genau|Nach Gefühl, manchmal mit Folgen|Alles aus einer Pfanne|Ich kann sehr gut bestellen
Was nervt dich im Zug am meisten?|Laut telefonieren|Rucksack auf dem Sitz|Gekochte Eier|Verspätung ohne Erklärung
Wie gehst du mit einer Spinne im Zimmer um?|Glas drüber, Pappe drunter, raus|Ich gebe ihr einen Namen|Ich ziehe aus|Ich rufe jemanden mit mehr Mut
Was ist dein liebster Platz in der Wohnung?|Bett|Sofa|Küche|Balkon, Garten oder Fensterplatz
Wie viele Wecker stellst du für einen wichtigen Termin?|Einen, der reicht|Drei im Abstand von fünf Minuten|Sieben und einen Menschen|Keinen, die Aufregung weckt mich
Was tust du, wenn dir im Restaurant das Essen nicht schmeckt?|Höflich Bescheid sagen|„War super, danke!“ und sterben|Mit meinem Gegenüber tauschen|Alles aufessen, bezahlt ist bezahlt
Welche Ecke bei dir zu Hause sollte niemand sehen?|Die Kabelschublade|Unter dem Bett|Der Schreibtisch|Alles vorzeigbar, komm rein
Wie liest du Bedienungsanleitungen?|Vorher und ganz|Erst wenn es qualmt|Nie, ich schaue ein Video|Nur die Bilder
Was machst du beim Warten auf den Bus?|Handy|Leute beobachten und ihnen Lebensläufe erfinden|Alle 20 Sekunden schauen, ob er kommt|Ich laufe zur nächsten Haltestelle, dann überholt er mich
Wie wirfst du Dinge weg?|Gnadenlos|Gar nicht, das kann man noch brauchen|Ich lege sie erst mal in eine Kiste, für Jahre|Ich verschenke oder verkaufe sie
Was machst du an der Kasse?|Den Einkauf wie Tetris einpacken|Hektisch alles in die Tasche schaufeln|Kleingeld zählen und rot werden|Mit der Kassenperson plaudern
Was ist dein erster Griff bei Kopfweh?|Wasser trinken|Hinlegen und dramatisch werden|Tablette und weiter|Im Internet nachlesen und Schlimmes befürchten
Wie reagierst du auf „Wir müssen reden“?|Ich gehe im Kopf alles durch, was ich je getan habe|Neugierig|Ich bekomme sofort Hunger|„Ja klar, worüber?“ Ganz ruhig.
Wer bist du in der Gruppe beim Ausflug?|Ich habe alles gebucht|Ich habe die Snacks|Ich habe keine Ahnung, wohin wir gehen|Ich mache 300 Fotos
Wie lange hältst du es ohne Handy aus?|Einen ganzen Tag, kein Problem|Einen Film lang|Bis zur nächsten roten Ampel|Welche Frage? Ich war am Handy.
Was machst du mit Essensresten?|Morgen mittag, Vorfreude!|In den Kühlschrank und dort vergessen|Es gibt keine Reste|Daraus etwas Neues kochen
Wie sieht dein Schreibtisch oder Arbeitsplatz aus?|Leer und sauber|Kreatives Chaos, ich finde alles|Tassenmuseum|Ich arbeite vom Bett aus
Du hast „nur kurz“ die Augen zugemacht. Wann wachst du auf?|Nach genau 20 Minuten, erfrischt|Zwei Stunden später, ohne Orientierung|Am nächsten Tag|Ich kann tagsüber gar nicht schlafen
Was tust du, wenn du dich verlaufen hast?|Karte auf dem Handy|Jemanden fragen|Selbstbewusst weiter in die falsche Richtung|Mich hinsetzen und auf Rettung warten
`)},
{id:'macken',name:'Macken',list:L(`
Worüber kannst du dich völlig unverhältnismäßig aufregen?|Langsame Leute vor mir|Schmatzen|Offene Schranktüren|Schlechtes WLAN
Wie bist du, wenn du hungrig bist?|Eine Gefahr für die Allgemeinheit|Ganz still und leidend|Ich merke es erst, wenn mir schwindlig wird|Bestens gelaunt, es gibt ja bald Essen
Was machst du, wenn du dich blamiert hast?|Mitlachen|Nachts um drei wieder daran denken|So tun, als wäre es Absicht gewesen|Das Land verlassen
Wie verlierst du bei Spielen?|Mit Würde|Ich verlange sofort Revanche|Die Regeln waren unklar|Das Spielbrett hat mich angegriffen
Was sammelst du heimlich?|Tüten in Tüten|Bildschirmfotos, die ich nie wieder ansehe|Leere Kartons, die waren gut|Offene Rechnungen im Freundeskreis
Welche Superkraft hast du im Nerven?|Immer dieselbe Geschichte erzählen|Zu jedem Film Fragen stellen|Lieder halb mitsingen|Recht haben
Wie überprüfst du, ob die Tür zu ist?|Einmal, gut|Dreimal rütteln|Ich gehe zurück und mache ein Foto|Sie fällt ja von selbst zu
Was sagst du, wenn du jemanden nicht verstanden hast?|„Wie bitte?“, bis es klappt|Dreimal „Was?“, dann einfach lachen|„Ja, genau“|Ich nicke und hoffe, es war keine Frage
Was ist deine schlimmste Angewohnheit?|Aufschieben|Ins Wort fallen|Zu spät kommen|Alles besser wissen
Wie führst du Selbstgespräche?|Laut, mit Betonung|Nur flüsternd|Nie. Oder? Nein, nie.|Ich verliere dabei sogar Diskussionen
Dein Lieblingslied läuft irgendwo öffentlich. Was passiert?|Ich singe mit|Ich wippe so, dass es keiner merkt|Ich erkläre allen, dass ich es zuerst kannte|Tanz. Egal wo.
Wie reagierst du auf Komplimente?|„Danke!“ und strahlen|„Das war im Angebot“|Sofort eins zurückgeben, Notwehr|Rot werden und Thema wechseln
Wie entscheidest du dich im Restaurant?|Karte vorher online auswendig gelernt|Immer dasselbe|Ich nehme, was du nimmst|Bis die Bedienung zum dritten Mal kommt
Was machst du bei Gruselfilmen?|Durch die Finger schauen|Lachen|Den Figuren Ratschläge zurufen|Ich bin im Flur, erzählt mir, wie es ausgeht
Was ist dein Tick beim Essen?|Das Beste zum Schluss aufheben|Nichts darf sich berühren|Ich probiere bei allen|Alles in sechs Minuten vernichten
Wie schreibst du Nachrichten?|Mit Punkt und Komma|alles klein und ohne punkt|Ein Wort pro Nachricht, zwölfmal Ping|Nur Abkürzungen und Smileys
Wie gut kannst du ein Geheimnis hüten?|Wie ein Tresor|Ich erzähle es nur einer Person|Mein Gesicht verrät alles|Welches Geheimnis? Schon vergessen.
Wie benimmst du dich, wenn du krank bist?|Letzter Wille wird diktiert|Ich bin nicht krank (hust)|Decke, Serie, Funkstille|Ich will umsorgt werden, bitte mit Suppe
Was machst du, wenn du nervös bist?|Zu viel reden|Gar nichts mehr sagen|Mit dem Bein wackeln|Aufräumen
Welches Geräusch bringt dich um den Verstand?|Tropfender Wasserhahn|Kaugeräusche|Kugelschreiberklicken|Schnarchen
Wie gehst du mit Streit um?|Sofort klären|Erst mal schmollen|Einen Witz machen|Recht haben, dann Frieden
Wann ist deine Laune am gefährlichsten?|Morgens|Kurz vor dem Essen|Spätabends|Sonntags, wenn der Montag droht
Was machst du mit Namen neuer Leute?|Merken, sofort und für immer|In derselben Sekunde vergessen|Ich nenne alle „du“, monatelang|Ich speichere sie als „Max Party Bart“
Was schaust du dir im Spiegelbild von Schaufenstern an?|Nur die Ware, ehrlich|Die Frisur|Den Gang, sieht der immer so aus?|Ob mich jemand dabei beobachtet
Welche Lüge erzählst du am häufigsten?|„Bin gleich da“|„Mir geht’s gut“|„Ich habe die Bedingungen gelesen“|„Nur noch eine Folge“
Wie zeigst du Zuneigung?|Essen mitbringen|Liebevoll beleidigen|Lustige Videos schicken|Einfach sagen, ganz verrückt
Was machst du, wenn jemand deine Pommes klaut?|Teilen ist schön|Gabel als Waffe|Lächeln und innerlich mitzählen|Ich klaue zurück, doppelt
Wie schaust du Serien?|Eine Folge pro Abend|Alles in einer Nacht|Mit Handy in der Hand, was ist passiert?|Immer wieder dieselbe alte
Wo wirst du plötzlich zur Expertin oder zum Experten?|Beim Autofahren anderer|Beim Fußball vor dem Fernseher|Bei Krankheiten nach drei Minuten Suche|Beim Grillen
Was macht dich sofort misstrauisch?|Leute, die nie essen wollen|Zu gute Laune um sieben Uhr|„Vertrau mir“|Wenn es irgendwo zu still ist
Wie nimmst du Kritik auf?|Danke, das hilft mir|Ich verteidige mich wie vor Gericht|Nicken und nachts darüber grübeln|Kritik? An mir?
Was tust du bei peinlicher Stille?|Aushalten, ich genieße das|Übers Wetter reden|Irgendeinen Unsinn sagen|Handy raus
Wie räumst du auf?|Regelmäßig ein bisschen|Wenn Besuch kommt, im Endspurt|Alles in einen Schrank und Tür zu|Beim Aufräumen finde ich ein altes Foto, Ende
Was ist dein Schlafstil?|Wie ein Stein|Seestern, das ganze Bett gehört mir|Eingerollt mit Deckenraub|Ich rede oder wandere dabei
Woran merkt man, dass du müde bist?|Ich lache über alles|Ich werde grantig|Ich starre Löcher in die Wand|Ich bestreite, müde zu sein
Was machst du bei Geschenken, die dir nicht gefallen?|„Oh! Ein … ding!“|Ehrlich sagen|Weiterverschenken|Tragen, wenn die Person kommt
Welche Rolle hast du im Gruppenchat?|Ich schreibe am meisten|Ich lese alles und sage nie etwas|Ich schicke nur Bilder|Stummgeschaltet seit 2021
Wie oft erzählst du deinen besten Witz?|Einmal, dann ist er weg|Jeder neuen Person|Auch derselben Person, mehrmals|Ich vergesse immer die Pointe
Was ist deine Macke beim Autofahren oder Mitfahren?|Imaginäre Bremse treten|Musikdiktatur|Sofort einschlafen|Alle anderen beschimpfen
Wie gehst du mit Regeln um?|Regeln sind da, um eingehalten zu werden|Ich suche die Lücke|Ich befolge sie, wenn jemand schaut|Es gab Regeln?
Wie überzeugst du andere?|Mit Argumenten|Mit dem Dackelblick|Mit Ausdauer, irgendwann geben sie auf|Mit Snacks
`)},
{id:'waswaere',name:'Was wäre wenn',list:L(`
Du gewinnst eine Million. Was machst du zuerst?|Niemandem davon erzählen|Eine absurd teure Kleinigkeit kaufen|Alles anlegen, vernünftig wie immer|Meine Leute zum Essen einladen
Die Zombies kommen. Was ist deine Rolle?|Anführen|Proviant verwalten|Als Erstes gebissen werden|Mich mit den Zombies anfreunden
Du wachst als Tier auf. Welches wärst du?|Faultier|Katze mit Personal|Möwe mit Pommesplan|Wachsamer Dackel
Du darfst eine Superkraft haben. Welche nimmst du?|Fliegen|Gedanken lesen|Unsichtbar sein|Alles essen ohne Bauchweh
Du landest auf einer einsamen Insel. Was fehlt dir zuerst?|Internet|Mein Bett|Gutes Essen|Menschen. Oder? Nein, Essen.
Du wirst für einen Tag Bundeskanzlerin oder Bundeskanzler. Erste Amtshandlung?|Montage abschaffen|Döner wieder für drei Euro|Mittagsschlaf als Grundrecht|Sofort zurücktreten, viel zu stressig
Du kannst in der Zeit reisen. Wohin?|Zu den Dinosauriern, kurz|In die Zukunft, Lottozahlen holen|In meine Schulzeit, ich habe da noch was zu sagen|Gestern, das war ein gutes Essen
Du triffst Außerirdische. Dein erster Satz?|„Nehmt mich mit“|„Habt ihr WLAN?“|„Mein Name ist nicht wichtig, die Nachbarn wohnen dort“|Gar keiner, ich renne
Dein Leben wird verfilmt. Welches Genre?|Komödie|Katastrophenfilm|Naturdoku mit ruhiger Sprecherstimme|Krimi, der Fall bleibt ungelöst
Du musst ein Jahr lang dasselbe essen. Was nimmst du?|Nudeln|Pizza|Brot mit Zeug drauf|Reis in allen Formen
Du musst bei einer Talentshow auftreten. Womit?|Singen, der Jury zuliebe kurz|Zaubertrick mit Restrisiko|Comedy|Ausdruckstanz ohne Vorbereitung
Du bist im Aufzug stecken geblieben. Was tust du?|Ruhig den Notknopf drücken|Alle anderen beruhigen|Von allen anderen beruhigt werden|Snack auspacken, ich habe Zeit
Du darfst eine Sache weltweit verbieten. Was?|Laubbläser|Sprachnachrichten über drei Minuten|Rosinen im Kuchen|Frühe Termine
Du wirst über Nacht berühmt. Wofür am ehesten?|Eine geniale Idee|Ein peinliches Video|Einen Weltrekord im Rumliegen|Etwas Mutiges
Du übernachtest allein in einem Schloss, in dem es spukt. Und?|Geister sollen mir mal Miete zahlen|Licht an, die ganze Nacht|Ich bin nach acht Minuten im Hotel|Ich rufe extra nach den Geistern
Du eröffnest einen Laden. Was gibt es dort?|Kuchen und Ruhe|Lauter Krempel mit Geschichte|Pflanzen oder Tiere|Etwas, das nach zwei Wochen pleite ist
Du darfst einen Tag lang unsichtbar sein. Was machst du?|Lauschen, was man über mich sagt|Leute erschrecken|Umsonst ins Kino und in Konzerte|Endlich in Ruhe gelassen werden
Dein Haustier könnte plötzlich reden. Was sagt es zuerst?|„Mehr Futter“|„Ich habe alles gesehen“|„Dein Gesang. Bitte nicht.“|„Du bist mein Lieblingsmensch“
Du musst einen Marathon laufen. Wie weit kommst du?|Bis ins Ziel, aus Trotz|Bis zum ersten Verpflegungsstand|Bis zur Anmeldung|Halbe Strecke, dann Straßenbahn
Du bekommst einen Butler. Was soll er zuerst tun?|Für mich telefonieren|Frühstück ans Bett bringen|Aufräumen, wir schweigen über das Ausmaß|Mit mir spielen, ich brauche eher Gesellschaft
Du findest eine Schatzkarte. Was machst du?|Sofort los, Schaufel, Stiefel|Erst mal Echtheit prüfen|Im Internet verkaufen|Aufhängen, sieht schön aus
Der Strom fällt für drei Tage aus. Wie geht es dir?|Kerzen, Spiele, herrlich|Ich esse zuerst das ganze Eis|Nach zwei Stunden fange ich an zu reden wie ein Einsiedler|Ich ziehe zu jemandem mit Strom
Du hast eine Zeitmaschine, aber nur für einen Satz an dich mit zehn. Was sagst du?|„Alles wird gut“|„Heb die Sammelkarten auf“|„Übe ein Instrument“|„Lass das mit der Frisur“
Du darfst einen Feiertag erfinden. Welchen?|Tag des Liegenbleibens|Internationaler Nudeltag mit Umzug|Tag, an dem alle einander recht geben|Tag ohne Handy
Du kommst ins Dschungelcamp. Wofür bist du bekannt?|Fürs Heulen|Fürs Kochen aus nichts|Fürs Streiten um Reis|Ich gewinne still und heimlich
Du bist Teil einer Bankräuberbande im Film. Dein Job?|Der Kopf hinter dem Plan|Fluchtauto fahren|Schmiere stehen und dabei ablenken lassen|Ich verplappere mich im ersten Verhör
Du musst ein Jahr lang im Ausland leben. Wohin zieht es dich?|Irgendwo mit Strand|Riesige Stadt, viele Lichter|Berge, Hütte, Ruhe|Zwei Orte weiter, da kenne ich den Bäcker
Du darfst nur noch eine App behalten. Welche?|Nachrichten|Musik|Karten, sonst komme ich nie heim|Videos
Ein Flaschengeist erfüllt dir nur einen kleinen Wunsch. Welchen?|Nie wieder Schlange stehen|Immer ein freier Parkplatz oder Sitzplatz|Socken, die nie verschwinden|Handyakku, der ewig hält
Du kannst plötzlich mit genau einer Tierart reden. Mit welcher?|Hunde|Katzen, ich will endlich Antworten|Raben, die wissen was|Delfine
Du gründest eine Band. Was machst du darin?|Vorne stehen und singen|Schlagzeug, alles raus|Bass, cool und unbemerkt|Shirts und Snacks verkaufen
Dein Zimmer wird Museum. Was ist das Prunkstück?|Das Ladekabel aus grauer Vorzeit|Mein Bett, noch warm|Eine Tasse mit Eigenleben|Etwas, das wirklich schön ist
Du musst dich verkleiden. Als was gehst du?|Pirat|Gespenst, Laken drüber, fertig|Etwas Selbstgebautes in vierzig Stunden Arbeit|Ich selbst, aber müde
Du bekommst eine eigene Fernsehsendung. Was passiert dort?|Ich koche und es brennt|Ich rede mit interessanten Leuten|Quiz mit unfairen Fragen|Ich renoviere und bereue es
Du kannst dein Alter einfrieren. Wann?|Jetzt|Fünf Jahre, volle Versorgung|Mitte zwanzig|Rente, Bank, Tauben
Du musst im Wald übernachten. Was machst du?|Zelt aufbauen, ich kann das|Zelt aufbauen, ich kann das nicht|Die ganze Nacht Geräusche deuten|Feuer machen und Gruselgeschichten erzählen
Du bekommst einen Roboter. Was bringst du ihm bei?|Putzen|Meine Hausaufgaben oder meine Arbeit|Witze|Nichts, ich habe solche Filme gesehen
Du wirst auf eine Mondreise eingeladen. Deine Antwort?|Ja, wann?|Nur mit Rückfahrkarte|Gibt es dort was zu essen?|Nein, mir wird schon im Bus schlecht
Du darfst ein Schulfach einführen. Welches?|Steuern und Verträge|Kochen für Hungrige|Ausreden, mündlich und schriftlich|Mittagsschlaf, Leistungskurs
Du hast aus Versehen einen Kuchen für jemand anderen aufgegessen. Was nun?|Gestehen und neuen backen|Spuren verwischen|Den Hund beschuldigen, auch ohne Hund|Erst mal schauen, ob noch einer da ist
Du musst mit einem Märchenwesen zusammenwohnen. Mit wem?|Drache, spart Heizkosten|Zwerg, die sind ordentlich|Hexe, da ist immer was los|Prinz, der seine Krone überall liegen lässt
`)},
{id:'geschmack',name:'Erinnerungen und Geschmack',short:'Erinnerung und Geschmack',list:L(`
Welcher Typ bist oder warst du in der Schule?|Erste Reihe, Finger oben|Letzte Reihe, Fenster|Pausenclown|Unsichtbar bis zur Zeugnisausgabe
Was wolltest du als Kind werden?|Etwas mit Tieren|Etwas mit Blaulicht|Berühmt, Hauptsache berühmt|Etwas, das es gar nicht gibt
Was war als Kind deine größte Angst?|Das Ding unter dem Bett|Der dunkle Keller|Das Fünfmeterbrett|Rosenkohl
Welches Essen hast du als Kind gehasst?|Rosenkohl oder Spinat|Pilze|Fisch|Ich habe alles gegessen, auch Sand
Was ist deine liebste Eissorte aus dieser Auswahl?|Schokolade|Zitrone|Vanille|Etwas Verdächtiges in Blau
Wie magst du Pizza am liebsten?|Klassisch mit Käse|Scharf|Mit allem, was da ist|Mit Ananas, und ich stehe dazu
Was hast du als Kind am liebsten gespielt?|Verstecken|Bauen und umwerfen|Am Bildschirm|Schule, Laden oder Familie, ich war immer der Boss
Welche Jahreszeit ist deine?|Frühling|Sommer|Herbst|Winter
Wie sieht dein perfekter Urlaub aus?|Strand, nichts, Wiederholung|Stadt, 25.000 Schritte|Berge oder Natur|Zuhause, endlich
Was war dein größter Blödsinn als Kind?|Mir selbst die Haare geschnitten|Etwas angezündet oder überschwemmt|Weggelaufen, bis zur Straßenecke|Ich war brav, frag meine Eltern
Welches Getränk beschreibt dich?|Starker Kaffee|Kräutertee|Cola mit zu viel Eis|Leitungswasser, solide
Welche Musik läuft bei dir am ehesten?|Pop aus dem Radio|Hip-Hop|Rock oder Metal|Etwas, das sonst keiner kennt
Was ist dein bester Snack beim Film?|Salziges Popcorn|Süßes Popcorn|Chips|Eine komplette warme Mahlzeit
Was riecht am besten?|Frisches Brot|Regen auf warmem Asphalt|Tankstelle, sorry|Frische Wäsche
Was ist dein liebster Moment am Tag?|Der erste Schluck am Morgen|Feierabend oder Schulschluss|Mitten in der Nacht, wenn alle schlafen|Ins Bett fallen
Wie warst du als Kleinkind?|Ein Engel|Eine Sirene auf zwei Beinen|Dauernd mit Schramme|Warum? Warum? Warum?
Welches Filmgenre gewinnt bei dir?|Komödie|Action|Horror oder Krimi|Etwas zum Heulen
Was macht einen Geburtstag gut?|Viele Leute|Kuchen, mehrstöckig|Wenn niemand singt|Geschenke, seien wir ehrlich
Welches Kleidungsstück bekommst du nie aussortiert?|Einen uralten Pulli|Schuhe mit Loch|Ein T-Shirt mit peinlichem Spruch|Eine Hose, in die ich wieder reinpassen werde
Süß oder salzig?|Süß|Salzig|Abwechselnd, bis nichts mehr da ist|Sauer, ich bin eben anders
Was gehört bei dir unbedingt aufs Brot?|Käse|Wurst oder Aufschnitt|Schokocreme|Butter und Salz, reicht
Wovon hattest du als Kind viel zu viele?|Kuscheltiere|Steine aus dem Garten|Sticker oder Sammelkarten|Fragen
Wie magst du dein Ei?|Weich gekocht|Hart gekocht|Rührei|Bitte gar nicht
Was war dein erstes selbst gekochtes Gericht?|Nudeln mit irgendwas|Rührei|Tiefkühlpizza, das zählt|Es wartet noch auf mich
Welche Farbe würdest du für ein Auto nehmen?|Schwarz oder Grau|Rot|Knalliges Gelb oder Grün|Egal, Hauptsache es fährt
Auf welches Fest freust du dich am meisten?|Weihnachten|Mein Geburtstag|Silvester|Jedes mit Buffet
Was hat dich als Kind beim Fernsehen am meisten getroffen?|Wenn ein Tier traurig war|Wenn die Folge genau dann endete|Wenn Nachrichten statt Zeichentrick kamen|Der Satz „Jetzt ist Schluss“
Welche Sorte Kuchen wählst du?|Schokokuchen|Käsekuchen|Obstkuchen|Kuchen ist Kuchen, her damit
Was konntest du als Kind besonders gut?|Klettern|Malen|Diskutieren|Mich vorm Aufräumen drücken
Was war dein Lieblingsfach?|Sport|Kunst oder Musik|Mathe oder Naturwissenschaften|Pause
Wie trinkst du dein Wasser?|Mit viel Sprudel|Medium|Still|Nur mit Geschmack
Welches Wetter macht dich glücklich?|Pralle Sonne|Gewitter, vom Sofa aus|Schnee|Bewölkt, 18 Grad, perfekt
Was isst du an der Imbissbude?|Pommes, nur Pommes|Currywurst oder etwas mit Soße|Döner oder Falafel|Ich esse bei allen mit
Welche Ausrede hast du als Kind am liebsten benutzt?|„Ich hab Bauchweh“|„Das war schon so“|„Die anderen dürfen das auch“|„Heft vergessen“
Welche Gewürzmenge ist richtig?|Salz, fertig|Knoblauch, das Rezept sagt eine Zehe, ich sage sechs|So scharf, dass man weint|Kräuter vom Fensterbrett
Wo sitzt du am liebsten im Flugzeug oder Zug?|Fenster|Gang|Egal, neben netten Leuten|Allein mit freiem Platz daneben
Was war dein peinlichster Stil?|Zu viel Haargel oder Haarspray|Alles in einer Farbe|Selbstgeschnittener Pony|Peinlich? Ich war meiner Zeit voraus
Welche Pommessoße ist die richtige?|Ketchup|Mayo|Beides, gemischt|Etwas Exotisches wie Curry-Mango
Worauf könntest du am schwersten verzichten?|Käse|Schokolade|Brot|Kaffee oder Cola
Was würdest du deinem alten Klassenlehrer heute sagen?|„Danke, echt“|„Ich habe die Formel nie gebraucht“|„Das mit der Kreide war ich“|Straßenseite wechseln
Welche Kindheitserinnerung schmeckt am besten?|Essen bei Oma oder Opa|Eis im Freibad|Teig direkt aus der Schüssel|Pausenbrote tauschen
`)}];

// Modus 2: Stichwort|vier Wörter
const WORT=L(`
Frühstück|Brötchen|Müsli|Ei|Nichts
Pizza|Käse|Salami|Italien|Karton
Strand|Sand|Sonnenbrand|Eis|Möwe
Montag|Müde|Kaffee|Nein|Neustart
Oma|Kuchen|Sofa|Socken|Umarmung
Schule|Pause|Mathe|Tafel|Hitzefrei
Winter|Schnee|Schnupfen|Kakao|Dunkel
Zug|Verspätung|Fenster|Koffer|Durchsage
Zoo|Pinguin|Affe|Löwe|Eisstand
Camping|Zelt|Mücken|Lagerfeuer|Gaskocher
Kino|Popcorn|Dunkel|Werbung|Leinwand
Hochzeit|Torte|Tanz|Tränen|Buffet
Küche|Messer|Chaos|Duft|Spülberg
Badezimmer|Dusche|Spiegel|Zahnpasta|Stau
Geburtstag|Kerzen|Geschenk|Älter|Party
Urlaub|Meer|Koffer|Berge|Ausschlafen
Hund|Ball|Haare|Gassi|Treue
Katze|Kralle|Karton|Schnurren|Verachtung
Nachbar|Bohrer|Paket|Hecke|Grill
Büro|Drucker|Kaffee|Meeting|Stuhl
Party|Musik|Küche|Chips|Nachbarn
Regen|Pfütze|Schirm|Sofa|Gummistiefel
Sommer|Freibad|Eis|Schwitzen|Grillen
Herbst|Laub|Kürbis|Wind|Tee
Frühling|Blumen|Niesen|Fahrrad|Sonne
Weihnachten|Plätzchen|Baum|Stress|Familie
Silvester|Raketen|Käse|Vorsätze|Countdown
Ostern|Hase|Schoko|Suchen|Eier
Halloween|Kürbis|Geist|Süßes|Kostüm
Fußball|Tor|Abseits|Stadion|Rasen
Sport|Schweiß|Morgen|Muskelkater|Spaß
Supermarkt|Kasse|Wagen|Angebot|Hunger
Bäcker|Brezel|Duft|Schlange|Brötchen
Pommes|Ketchup|Mayo|Salz|Klauen
Geld|Weg|Sparen|Münze|Reich
Handy|Akku|Selfie|Sucht|Risse
Schlaf|Kissen|Traum|Schnarchen|Zu wenig
Wecker|Hass|Snooze|Hahn|Sechs Uhr
Auto|Stau|Musik|Tanken|Gurt
Fahrrad|Klingel|Platten|Helm|Berg
Flugzeug|Fenster|Tomatensaft|Angst|Wolken
Wald|Pilze|Ruhe|Wolf|Zecke
Berg|Hütte|Aussicht|Puste|Ziege
Meer|Welle|Hai|Salz|Muschel
Insel|Palme|Schatz|Allein|Kokosnuss
Schatz|Gold|Pirat|Karte|Kosename
Gespenst|Laken|Buh|Schloss|Mitternacht
Drache|Feuer|Schatz|Ritter|Flügel
Zirkus|Clown|Zelt|Popcorn|Akrobat
Weltall|Mond|Alien|Rakete|Stille
Alien|Grün|Ufo|Laser|Freundlich
Superheld|Umhang|Fliegen|Maske|Retten
Bösewicht|Lachen|Katze|Plan|Glatze
Roboter|Metall|Staubsauger|Piepen|Zukunft
Dinosaurier|Zähne|Knochen|Riesig|Meteorit
Gemüse|Brokkoli|Karotte|Gesund|Igitt
Obst|Apfel|Banane|Erdbeere|Fruchtfliege
Käse|Löcher|Stinkt|Maus|Überbacken
Nudeln|Spaghetti|Soße|Topf|Immer
Suppe|Löffel|Heiß|Krank|Buchstaben
Schokolade|Weiß|Vollmilch|Zartbitter|Alle
Kaffee|Schwarz|Milch|Bitter|Lebensretter
Tee|Kamille|Tasse|England|Krank
Eis|Waffel|Kugel|Gehirnfrost|Streusel
Kuchen|Schoko|Krümel|Sonntag|Zweites Stück
Grillen|Wurst|Rauch|Kohle|Salat
Fast Food|Burger|Reue|Tüte|Nachts
Garten|Rasen|Zwerg|Gurke|Maulwurf
Balkon|Sonne|Pflanze|Taube|Wäsche
Sofa|Decke|Serie|Krümel|Nickerchen
Keller|Spinne|Dunkel|Kisten|Marmelade
Dachboden|Staub|Schatz|Knarzen|Fotos
Schrank|Socken|Chaos|Monster|Zu klein
Socken|Loch|Einzeln|Bunt|Wolle
Schuhe|Turnschuh|Blasen|Neue|Stiefel
Frisur|Locken|Glatze|Bereut|Pony
Brille|Beschlagen|Sonne|Klug|Weg
Tattoo|Anker|Schmerz|Name|Reue
Zahnarzt|Bohrer|Angst|Zahnseide|Aua
Arzt|Wartezimmer|Kittel|Spritze|Rezept
Schwimmbad|Rutsche|Chlor|Pommes|Bauchplatscher
Sauna|Heiß|Handtuch|Raus|Schweigen
Museum|Bild|Leise|Füße|Café
Konzert|Laut|Gedränge|Zugabe|Gänsehaut
Karaoke|Schief|Bühne|Klassiker|Niemals
Tanzen|Hüfte|Peinlich|Füße|Party
Musik|Laut|Kopfhörer|Gitarre|Ohrwurm
Buch|Seiten|Bett|Krimi|Eselsohr
Krimi|Leiche|Gärtner|Lupe|Verhör
Fernsehen|Zappen|Sofa|Werbung|Fernbedienung
Internet|Langsam|Katzen|Streit|Alles
Passwort|Vergessen|Geburtstag|1234|Geheim
Hausaufgaben|Morgen|Abschreiben|Heft|Hund
Prüfung|Schwitzen|Spicker|Blackout|Bestanden
Chef|Tür|Krawatte|Mail|Ich
Freundschaft|Lachen|Ewig|Vertrauen|Pommes
Familie|Laut|Essen|Liebe|Quizabend
Geschwister|Streit|Zimmer|Petzen|Zusammenhalt
Nachtisch|Pudding|Eis|Immer|Extra Magen
Tier im Haus|Hund|Katze|Hamster|Spinne
Lüge|Rot|Nase|Notlüge|Erwischt
Glück|Klee|Lotto|Schwein|Moment
Angst|Höhe|Spinne|Dunkel|Telefonieren
Ausrede|Bus|Krank|Hund|Vergessen
Rache|Süß|Plan|Prank|Kalt
Geschenk|Schleife|Gutschein|Socken|Selbst gemacht
Lotto|Sechser|Nie|Zahlen|Insel
Schnee|Ball|Mann|Matsch|Schlitten
Gewitter|Blitz|Decke|Donner|Fenster auf
Mücke|Summen|Nachts|Jucken|Rache
Montagmorgen|Zombie|Dusche|Koffein|Verschlafen
Superkraft|Fliegen|Unsichtbar|Stark|Schlafen
Zeitreise|Dinos|Zukunft|Ritter|Gestern
Luxus|Yacht|Ruhe|Pool|Butler
Blau|Himmel|Meer|Jeans|Fleck
Rot|Tomate|Ampel|Rose|Wut
Gelb|Sonne|Banane|Ente|Senf
Grün|Frosch|Gras|Gurke|Giftig
`);
// Modus 2: Entweder-oder
const ODER=`
Berge|Meer
Hund|Katze
Süß|Salzig
Früh aufstehen|Lang aufbleiben
Kaffee|Tee
Pizza|Burger
Sommer|Winter
Anrufen|Schreiben
Treppe|Aufzug
Dusche|Badewanne
Ketchup|Mayo
Kino|Sofa
Stadt|Land
Buch|Film
Fenster|Gang
Pfannkuchen|Waffeln
Schokolade|Chips
Fliegen können|Unsichtbar sein
Vergangenheit|Zukunft
Reich|Berühmt
Zelt|Hotel
Achterbahn|Riesenrad
Zuhören|Reden
Plan|Spontan
Socken im Bett|Barfuß im Bett
Fenster auf|Fenster zu
Erst Milch|Erst Müsli
Klopapier vorne|Klopapier hinten
Karte|Bargeld
Komödie|Horror
Singen|Tanzen
Regen|Hitze
Frühstück|Abendessen
Pommes|Bratkartoffeln
Vanille|Schoko
Ananas drauf|Ananas runter
Kochen|Abwaschen
Staubsaugen|Bad putzen
Pinguin|Eisbär
Drache|Einhorn
Pirat|Ritter
Mond|Mars
Zu früh|Zu spät
Zuhause|Unterwegs
Weich gekocht|Hart gekocht
Kruste|Krume
Sprudel|Still
Rad|Bus
Brettspiel|Videospiel
Aufräumen|Drübersteigen
Turnschuhe|Stiefel
Kopfkissen dick|Kopfkissen flach
Laut lachen|Leise kichern
Kuchen|Torte
Nudeln|Reis
Gewitter|Schneesturm
Freibad|Badesee
Weltreise|Traumhaus
Gedanken lesen|Zeit anhalten
Nie wieder Käse|Nie wieder Schoko
Montag früh|Sonntagabend
Mut|Vorsicht
Kopf|Bauch
Wahrheit|Notlüge
Letzte Reihe|Erste Reihe
Zombies|Vampire
Geister|Außerirdische
Reden halten|Spinne tragen
Immer singen|Immer flüstern
Zu heiß|Zu kalt
Croissant|Brezel
Gummibärchen|Lakritz
Rolltreppe stehen|Rolltreppe gehen
Selfie|Landschaft
Uhr|Handy fragen
Handschrift|Tastatur
Schlafanzug|T-Shirt
Eine Folge|Ganze Staffel
Streit klären|Drüber schlafen
Teilen|Selber essen
Lagerfeuer|Kaminofen
Taxi|Zu Fuß
Zucker rein|Pur
Original|Nachgemacht
Kleine Feier|Große Party
Sonnenaufgang|Sonnenuntergang
Löwe|Elefant
Zirkus|Museum
Ohrwurm|Schluckauf
Kissenschlacht|Schneeballschlacht
Koch sein|Gast sein
Chef sein|Freizeit haben
Glühwürmchen|Schmetterling
Marmelade|Honig
Butter drunter|Ohne Butter
Mitternachtssnack|Durchschlafen
Falsch parken|Weit laufen
Erst Dusche|Erst Frühstück
Überraschung|Vorher wissen
Alte Fotos|Neue Pläne
`.trim().split('\n').map(z=>({q:'Entweder oder',a:z.trim().split('|')}));
const GEDANKEN=[...WORT,...ODER];

const HIT=['{t} kann Gedanken lesen.','Volltreffer. {a} ist ein offenes Buch.','Gruselig genau, {t}.','Sauber. {t} hat aufgepasst.','{a} braucht dringend neue Geheimnisse.','Treffer. Das kam wie aus der Pistole geschossen.','Ihr kennt euch eindeutig zu lange.','{t} nickt wissend. Zu Recht.'];
const MISS=['Autsch. {a} schaut enttäuscht.','{t}, wen hast du da gerade beschrieben?','Knapp daneben ist auch ein Hobby.','{a}, willst du das kurz erklären?','Interessant. {t} kennt offenbar jemand anderen.','Das gibt Gesprächsstoff bis Mitternacht.','{t} muss heute wohl nochmal nachsitzen.','Da staunt sogar das Handy.'];
// [ab Prozent, Titel, Text]
const URTEIL=[
[[100,'Ein Kopf, vier Beine','Null Fehler. Einer von euch darf ab jetzt für beide zum Zahnarzt.'],
[80,'Gruselig gut','Ihr könnt euch Geheimnisse sparen, es bringt ja doch nichts.'],
[60,'Eingespieltes Team','Ihr wisst fast alles übereinander. Der Rest bleibt besser im Dunkeln.'],
[40,'Solide Bekanntschaft','Die Hälfte sitzt. Bei der anderen Hälfte habt ihr würdevoll geraten.'],
[20,'Habt ihr euch heute kennengelernt?','Ein paar Treffer waren dabei. Zufall gibt es ja auch.'],
[0,'Zwei Fremde an einem Tisch','Stellt euch bitte kurz vor. Mit Namen und Lieblingsessen.']],
[[100,'Verdächtig synchron','Alles gleich. Wir prüfen, ob ihr dieselbe Person seid.'],
[80,'Gemeinsames Gehirn','Ihr teilt euch offenbar einen Speicher. Passt gut auf ihn auf.'],
[60,'Gute Verbindung','Eure Köpfe funken auf einer Welle, mit gelegentlichem Rauschen.'],
[40,'Wackelkontakt','Mal zwei Herzen, ein Gedanke. Mal zwei Köpfe, drei Meinungen.'],
[20,'Funkloch','Bitte einmal gemeinsam aufs Dach steigen und nach Empfang suchen.'],
[0,'Paralleluniversen','Ihr lebt nebeneinander, aber auf verschiedenen Planeten. Klingt spannend!']]];
const N=5,ROUNDS=15,SEC=10;

const CSS=`
.g-koepfe>.btn{position:sticky;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:1}
.g-koepfe .k-mode{display:block;width:100%;text-align:left;background:#fff;color:#3b0a2a;border-radius:18px;padding:11px 16px;border:3px solid transparent}
.g-koepfe .k-mode[aria-pressed=true]{border-color:#3b0a2a;background:#ffe9a8}
.g-koepfe .k-mode .big{display:block;font-size:27px;margin-bottom:4px}.g-koepfe .k-mode span+span{font-weight:500;font-size:16px}
.g-koepfe .k-head{display:flex;justify-content:space-between;align-items:center;gap:10px;font-weight:700}
.g-koepfe .k-tag{background:var(--c);color:#fff;border-radius:10px;padding:4px 12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g-koepfe .k-dots{display:flex;gap:6px;flex:none}.g-koepfe .k-dots i{width:14px;height:14px;border-radius:50%;border:2px solid #3b0a2a}.g-koepfe .k-dots .on{background:#3b0a2a}
.g-koepfe .k-q{font-size:clamp(25px,7.6vw,34px);line-height:1.18;hyphens:auto}
.g-koepfe .k-opts{display:grid;gap:10px}
.g-koepfe .k-opt{background:#fff;color:#3b0a2a;min-height:60px;text-align:left;font-size:18px;line-height:1.25;padding:10px 16px;border-radius:14px;width:100%;border:3px solid transparent;font-weight:700}
.g-koepfe button.k-opt:active{background:#3b0a2a;color:#fff}
.g-koepfe .k-opt small{display:block;font-size:15px;font-weight:500}
.g-koepfe .k-opt.tip{border-color:#3b0a2a}.g-koepfe .k-opt.dim{background:rgba(255,255,255,.45)}
.g-koepfe .k-opt.ok{background:#0a6b41;color:#fff;border-color:#0a6b41;animation:g-koepfe-pop .35s}
.g-koepfe .k-opt.no{border:3px dashed #a30010}
@keyframes g-koepfe-pop{0%{transform:scale(.92)}60%{transform:scale(1.03)}100%{transform:none}}
.g-koepfe .k-react{font-size:25px;text-align:center}
.g-koepfe .k-pct{font-size:clamp(76px,25vw,112px);text-align:center;line-height:1}
.g-koepfe .k-stat{background:#fff;border-radius:14px;padding:10px 12px;text-align:center}.g-koepfe .k-stat b{display:block;font:400 28px/1.15 Anton,Impact,sans-serif}.g-koepfe .k-stat span{display:block;overflow-wrap:anywhere;font-size:15px}
.g-koepfe .k-list{display:grid;gap:14px;list-style:none;margin:12px 0 0;padding:0}.g-koepfe .k-list li+li{border-top:2px solid #f5c2e0;padding-top:14px}.g-koepfe .k-list b{display:block}
.g-koepfe#app:has(.k-duell){padding-bottom:14px;padding-top:10px}
.g-koepfe .k-duell{height:calc(100vh - 80px - env(safe-area-inset-top,0px));height:calc(100dvh - 80px - env(safe-area-inset-top,0px));min-height:470px;display:flex;flex-direction:column;gap:8px;touch-action:none;user-select:none;-webkit-user-select:none}
.g-koepfe .k-half{flex:1 1 0;border-radius:20px;padding:12px;background:#fff;display:flex;flex-direction:column;justify-content:center;gap:12px;text-align:center;overflow:hidden}
.g-koepfe .k-half.top{transform:rotate(180deg)}
.g-koepfe .k-half .big{font-size:clamp(28px,9vw,38px)}
.g-koepfe .k-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.g-koepfe .k-grid button{background:#3b0a2a;color:#fff;min-height:62px;padding:6px;font-size:18px;line-height:1.15;hyphens:auto;overflow-wrap:anywhere;touch-action:none}
.g-koepfe .k-grid.zwei button{min-height:104px;font-size:21px}
.g-koepfe .k-half.hit{background:#0a6b41;color:#fff}.g-koepfe .k-half.miss{background:#3b0a2a;color:#fff}
.g-koepfe .k-half.hit .big{animation:g-koepfe-pop .35s}
.g-koepfe .k-mid{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;font-weight:700;gap:8px;font-size:16px}.g-koepfe .k-mid>:last-child{text-align:right}.g-koepfe .k-mid .big{font-size:26px;min-width:44px;text-align:center}
.g-koepfe .k-bar{height:8px;border-radius:4px;background:rgba(59,10,42,.2);overflow:hidden}.g-koepfe .k-bar i{display:block;height:100%;background:#3b0a2a;transition:transform 1s linear}
`;

const ART=`<svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="#3b0a2a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<path d="M46 12h108q22 0 22 22v14q0 22-22 22h-39l-15 17-15-17H46q-22 0-22-22V34q0-22 22-22z" fill="#fff"/>
<g class="m" style="--t:rotate(-9deg) translateY(-2px);--o:100px 40px;--d:3s"><path d="M78 25q22-10 44 0l-22 38z" fill="#ffc93c"/><path d="M76 26q24-12 48 0" fill="none" stroke="#c4552d" stroke-width="8"/></g>
<path d="M6 198q0-46 45-46t45 46z" fill="#1440b8"/><path d="M104 198q0-46 45-46t45 46z" fill="#ff7a3d"/>
<path d="M40 142h22v16q-11 9-22 0z" fill="#ffd0a8"/><path d="M138 142h22v16q-11 9-22 0z" fill="#8a5230"/>
<circle cx="53" cy="116" r="37" fill="#ffd0a8"/><circle cx="147" cy="116" r="37" fill="#8a5230"/>
<path d="M16 118q-6-44 36-44 26 0 35 22-24 6-46-5-8 18-25 27z" fill="#d3142e"/>
<path d="M113 98q-4-10 6-14 0-12 13-11 8-9 18-3 12-5 18 5 13 0 13 13 9 8 2 17 5 12-5 18-6-20-20-29-22 10-45 4z" fill="#3b0a2a"/></g>
<g fill="none" stroke="#3b0a2a" stroke-width="5" stroke-linecap="round"><g class="m" style="--t:translateY(-2px);--d:2.4s"><path d="M52 113q5-7 10 0M74 113q4-6 8 0M118 113q4-6 8 0M138 113q5-7 10 0"/></g></g>
<g fill="#fff" stroke="#3b0a2a" stroke-width="4" stroke-linejoin="round"><g class="m" style="--t:scaleY(1.18);--o:100px 127px;--d:2.4s"><path d="M50 127h30q-3 15-15 15t-15-15zM120 127h30q-3 15-15 15t-15-15z"/></g></g>
<g fill="#ff4f79"><circle cx="41" cy="128" r="6"/><circle cx="160" cy="128" r="6"/></g></svg>`;

function start(ctx){
 if(!document.getElementById('css-koepfe')){const s=document.createElement('style');s.id='css-koepfe';s.textContent=CSS;document.head.append(s)}
 const el=ctx.root,P=ctx.players,nm=i=>esc(P[i].name);
 let S=ctx.saved||{ph:'setup',m:0,pack:'mix',len:1,...Rabatz.store.get('koepfe.opt',{})},act=null,lockT=0;
 const save=()=>ctx.save(S);
 // Schutz gegen Doppeltippen: nach jedem neuen Bild kurz taub
 const show=(html,fn)=>{el.innerHTML=html;act=fn;lockT=ctx.schnell?0:performance.now()+280;scrollTo(0,0)};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&act&&performance.now()>lockT&&!ctx.dead)act(b.dataset.a,b)});
 const pass=(i,cb,t)=>{act=null;ctx.pass(P[i].name,cb,t)};
 const fill=(s,a,t)=>esc(s).replace(/\{a\}/g,nm(a)).replace(/\{t\}/g,nm(t));

 function setup(){
  S={ph:'setup',m:S.m||0,pack:S.pack||'mix',len:S.len||1};Rabatz.store.set('koepfe.opt',{m:S.m,pack:S.pack,len:S.len});save();
  show(`<h2>Was wollt ihr spielen?</h2>
<button class="k-mode" data-a="m0" aria-pressed="${S.m===0}"><span class="big">Kennst du mich?</span><span>Eine Person antwortet, die andere rät.</span></button>
<button class="k-mode" data-a="m1" aria-pressed="${S.m===1}"><span class="big">Gleicher Gedanke</span><span>Beide wählen gleichzeitig. ${ROUNDS} schnelle Runden, etwa 3 Minuten.</span></button>
${S.m===0?`<div class="chips">${[{id:'mix',name:'Bunt gemischt'},...PACKS].map(p=>`<button class="chip" data-a="p${p.id}" aria-pressed="${S.pack===p.id}">${esc(p.short||p.name)}</button>`).join('')}</div>
<div class="seg"><span>Fragen pro Person</span><button data-a="l1" aria-pressed="${S.len===1}">5</button><button data-a="l2" aria-pressed="${S.len===2}">10</button></div>`:''}
<button class="btn" data-a="go">Los</button>`,a=>{
   if(a==='go')return neu();
   if(a[0]==='m')S.m=+a[1];if(a[0]==='p')S.pack=a.slice(1);if(a[0]==='l')S.len=+a[1];
   const y=scrollY;setup();scrollTo(0,y);lockT=0});
 }
 function neu(){ctx.neu();
  const base={m:S.m,pack:S.pack,len:S.len};
  if(S.m===0){S={...base,ph:'ask',set:0,used:[],log:[]};newSet()}
  else{S={...base,ph:'duell',r:0,pts:0,run:0,best:0,log:[],qs:[]};
   // Wechsel zwischen Stichwort und Entweder-oder, ohne Doppelte
   while(S.qs.length<ROUNDS){const w=S.qs.length%3!==2,o=w?draw('koepfe.wort',WORT):draw('koepfe.oder',ODER);if(!S.qs.some(x=>x.q===o.q&&x.a[0]===o.a[0]))S.qs.push(o)}
   save();ready()}
 }

 // ---------- Modus 1 ----------
 const first=()=>S.set%2;                       // wer in diesem Durchgang beginnt
 const holder=()=>S.st===0||S.st===3?first():1-first();
 const about=()=>S.st<2?first():1-first();      // um wen es geht
 function newSet(){
  const mix=shuffle(PACKS),pick=k=>{const p=S.pack==='mix'?mix[k%4]:PACKS.find(x=>x.id===S.pack);let q,n=0;
   do q=draw('koepfe.'+p.id,p.list);while(S.used.includes(q.q)&&n++<200);S.used.push(q.q);return q};
  S.qs=[0,1].map(i=>Array.from({length:N},(_,k)=>pick(k+i*2)));
  S.ans=[[],[]];S.tip=[[],[]];S.st=0;S.r=0;S.open=false;S.ph='ask';save();stage()
 }
 function stage(){ // immer erst weitergeben, auch nach dem Neuladen
  const h=holder(),o=1-h,rate=S.st%2===1;
  pass(h,ask,rate?`${P[o].name} hat ${N} Fragen über sich beantwortet. Tippe, was ${P[o].name} genommen hat.${S.st===1?' Danach bist du selbst dran.':''}`:
   `Beantworte heimlich ${N} Fragen über dich. ${P[o].name} schaut an die Decke.`)
 }
 function ask(){
  const rate=S.st%2===1,a=about(),arr=rate?S.tip[a]:S.ans[a],k=arr.length,q=S.qs[a][k];
  if(!q)return nextStage();
  show(`<div class="k-head"><span class="k-tag" style="--c:${P[a].color}">${rate?`Rate: ${nm(a)}`:'Über dich'}</span><span class="k-dots" role="img" aria-label="Frage ${k+1} von ${N}">${Array.from({length:N},(_,i)=>`<i class="${i<=k?'on':''}"></i>`).join('')}</span></div>
<div class="fill">${rate?`<p>${nm(a)} wurde gefragt:</p>`:''}<h2 class="k-q">${esc(q.q)}</h2><div class="k-opts">${q.a.map((x,i)=>`<button class="k-opt" data-a="${i}">${esc(x)}</button>`).join('')}</div>
<p class="hint">${rate?`Was hat ${nm(a)} genommen?`:'Ehrlich sein. Nur eine Antwort zählt.'}</p></div>${k?'<button class="link" data-a="z">Eine Frage zurück</button>':''}`,v=>{
   if(v==='z')arr.pop();else{arr.push(+v);sound.tick()}
   save();if(arr.length>=N)nextStage();else ask()});
 }
 function nextStage(){
  S.st++;
  if(S.st>3){S.ph='reveal';S.r=0;S.open=false;save();return together()}
  save();
  if(S.st===2){const h=holder(),o=1-h; // gleiche Person behält das Handy
   show(`<div class="fill center"><p class="big" style="font-size:26px">Getippt!</p><h1>Jetzt du, ${nm(h)}</h1><p>Behalte das Handy und beantworte ${N} Fragen über dich selbst. ${nm(o)} rät gleich.</p></div><button class="btn" data-a="go">Über mich</button>`,ask)}
  else stage()
 }
 function together(){
  show(`<div class="fill center"><h1>Rückt zusammen</h1><p>Alles ist getippt. Jetzt schaut ihr beide aufs Handy und löst Frage für Frage auf.</p></div><button class="btn" data-a="go">Auflösen</button>`,reveal)
 }
 const hits=i=>S.log.filter(l=>l.t===i&&l.ok).length;
 function reveal(){
  const a=S.r%2?1-first():first(),t=1-a,k=S.r>>1,q=S.qs[a][k],A=S.ans[a][k],T=S.tip[a][k],ok=A===T;
  if(!S.open)return show(`<div class="k-head"><span class="k-tag" style="--c:${P[a].color}">Über ${nm(a)}</span><span>${S.r+1} von ${2*N}</span></div>
<div class="fill"><h2 class="k-q">${esc(q.q)}</h2><div class="k-opts">${q.a.map((x,i)=>`<div class="k-opt ${i===T?'tip':'dim'}">${i===T?`<small>${nm(t)} tippt:</small>`:''}${esc(x)}</div>`).join('')}</div></div>
<button class="btn" data-a="o">Und, ${nm(a)}?</button>`,()=>{S.open=true;S.log.push({q:q.q,wa:q.a[A],wt:q.a[T],a,t,ok,re:Math.floor(Math.random()*8)});save();ok?sound.good():sound.bad();buzz(ok?60:[60,50,60]);reveal()});
  const l=S.log[S.log.length-1];
  show(`<div class="k-head"><span>${nm(0)} ${hits(0)} Treffer</span><span>${nm(1)} ${hits(1)} Treffer</span></div>
<div class="fill"><h2 class="k-q">${esc(q.q)}</h2><div class="k-opts">${q.a.map((x,i)=>i===A?`<div class="k-opt ok"><small>${ok?`${nm(t)} lag richtig:`:`${nm(a)} nahm:`}</small>${esc(x)}</div>`:i===T?`<div class="k-opt no"><small>${nm(t)} dachte:</small>${esc(x)}</div>`:`<div class="k-opt dim">${esc(x)}</div>`).join('')}</div>
<p class="k-react big" role="status">${fill((ok?HIT:MISS)[l.re],a,t)}</p></div>
<button class="chip" data-a="m" aria-pressed="${!!l.mark}">${l.mark?'Gemerkt für den Schluss':'Echt jetzt?! Für den Schluss merken'}</button>
<button class="btn" data-a="w">${S.r+1<2*N?'Weiter':S.set+1<S.len?'Nächster Durchgang':N>2?'Zur Siegerehrung':'Zur Medaille'}</button>`,(v,b)=>{
   if(v==='m'){l.mark=!l.mark;save();b.setAttribute('aria-pressed',l.mark);b.textContent=l.mark?'Gemerkt für den Schluss':'Echt jetzt?! Für den Schluss merken';return}
   S.open=false;S.r++;
   if(S.r<2*N){save();return reveal()}
   if(++S.set<S.len)return newSet();
   S.ph='end';save();ende()});
 }

 // ---------- Modus 2 ----------
 let T=null,picks,order,on=false;
 const half=(i,cls,inner)=>`<div class="k-half ${i?'':'top'} ${cls}" data-h="${i}">${inner}</div>`; // Person 0 sitzt oben
 const board=(h0,h1,mid,cls='')=>`<div class="k-duell">${half(0,cls,h0)}<div><div class="k-mid"><span>Runde ${Math.min(S.r+1,ROUNDS)}/${ROUNDS}</span><span class="big" data-s>${mid}</span><span>${S.pts} ${S.pts===1?'Punkt':'Punkte'}${S.run>1?`, Serie ${S.run}`:''}</span></div><div class="k-bar"><i></i></div></div>${half(1,cls,h1)}</div>`;
 const wait=(txt,go)=>{on=false;show(board(...[0,1].map(i=>`<p><b>${nm(i)}</b></p><p class="big">${txt}</p><p class="hint">Gleich wählen, ohne ein Wort. Die Reihenfolge ist bei euch verschieden.</p><button class="btn" data-a="go">Bereit</button>`),''),go)};
 function ready(){if(S.r>=ROUNDS){S.ph='end';save();return ende()}
  wait(S.r?'Weiter geht’s':'Handy flach zwischen euch',()=>{
   show(board('<p class="big" data-c>3</p>','<p class="big" data-c>3</p>',''),null);
   ctx.timer(3,s=>{if(s){el.querySelectorAll('[data-c]').forEach(x=>x.textContent=s);sound.tick()}},round)})}
 function round(){
  const q=S.qs[S.r];picks=[null,null];order=[0,1].map(()=>shuffle(q.a.map((_,i)=>i)));
  const h=i=>`<p class="big">${esc(q.q)}</p><div class="k-grid ${q.a.length===2?'zwei':''}">${order[i].map(x=>`<button data-p="${x}">${esc(q.a[x])}</button>`).join('')}</div>`;
  show(board(h(0),h(1),SEC),null);on=true;
  const bar=el.querySelector('.k-bar i'),sec=el.querySelector('[data-s]');bar.style.transformOrigin='left';
  T=ctx.timer(SEC,s=>{sec.textContent=s;bar.getBoundingClientRect();bar.style.transform=`scaleX(${Math.max(0,s-1)/SEC})`;if(s<=3&&s)sound.tick()},()=>{on=false;
   if(picks[0]===null&&picks[1]===null)return wait('Eingeschlafen?',ready);solve()});
 }
 function pick(e){
  const b=e.target.closest('[data-p]');if(!b||!on||ctx.dead)return;const i=+b.closest('[data-h]').dataset.h;if(picks[i]!==null)return;
  picks[i]=+b.dataset.p;beep(520,60,'square',.06);
  b.closest('.k-half').innerHTML=`<p class="big">Gewählt</p><p>${nm(1-i)} überlegt noch.</p>`;
  if(picks[1-i]!==null){on=false;T.stop();solve()}
 }
 // pointerdown statt click: beide dürfen im selben Moment tippen. click bleibt für Tastatur und Vorlesehilfe
 el.addEventListener('pointerdown',pick);el.addEventListener('click',pick);
 function solve(){
  const q=S.qs[S.r],[a,b]=picks,late=a===null?0:b===null?1:-1,ok=late<0&&a===b;
  if(ok){S.pts++;S.run++;S.best=Math.max(S.best,S.run);sound.good();buzz(60)}else{S.run=0;sound.bad()}
  S.log.push({q:q.q,o:q.a,x:[a===null?null:q.a[a],b===null?null:q.a[b]],ok});
  const h=i=>ok?`<p>${S.run>1?`Serie: ${S.run} am Stück!`:'Gleicher Gedanke!'}</p><p class="big">${esc(q.a[a])}</p>`:
   `<p><b>${esc(q.q)}</b></p><p>${late===i?'Du warst zu langsam':`Du: <b>${esc(q.a[picks[i]])}</b>`}</p><p class="big">${late===1-i?`${nm(1-i)} schläft noch`:`${nm(1-i)}: ${esc(q.a[picks[1-i]])}`}</p>`;
  show(board(h(0),h(1),ok?'+1':'0',ok?'hit':'miss'),null);
  S.r++;save(); // schon weitergezählt: Neuladen wiederholt die Runde nicht
  ctx.timer(ok?1.7:2.6,null,()=>{if(S.r<ROUNDS)round();else{S.ph='end';save();ende()}});
 }

 // ---------- Ergebnis ----------
 function ende(){
  const ok=S.log.filter(l=>l.ok).length,all=S.log.length||1,pct=Math.round(ok/all*100),u=URTEIL[S.m].find(x=>pct>=x[0]);ctx.ergebnis(null);
  let stat,list;
  if(S.m===0){
   const h=[hits(0),hits(1)],d=h[0]-h[1];
   stat=[0,1].map(i=>`<div class="k-stat"><b>${h[i]} von ${all/2}</b><span>richtig getippt von ${nm(i)}</span></div>`).join('');
   const m=shuffle(S.log.filter(l=>!l.ok&&!l.mark));
   const top=[...S.log.filter(l=>l.mark),...m].slice(0,Math.max(4,S.log.filter(l=>l.mark).length));
   list=`<p class="center"><b>${d?`${nm(d>0?0:1)} kennt ${nm(d>0?1:0)} besser als umgekehrt.`:'Gleichstand: Ihr kennt euch gleich gut.'}</b></p>
${top.length?`<div class="panel"><h3>Die überraschendsten Antworten</h3><ul class="k-list">${top.map(l=>`<li><span>${esc(l.q)}</span><b>${nm(l.a)}: ${esc(l.wa)}</b><span class="hint">${l.ok?`${nm(l.t)} wusste es sogar.`:`${nm(l.t)} dachte: ${esc(l.wt)}`}</span></li>`).join('')}</ul></div>`:'<p class="center">Keine einzige Überraschung. Ihr seid unheimlich.</p>'}`;
  }else{
   stat=`<div class="k-stat"><b>${ok} von ${all}</b><span>gleiche Gedanken</span></div><div class="k-stat"><b>${S.best}</b><span>längste Serie</span></div>`;
   const m=shuffle(S.log.filter(l=>!l.ok&&l.x[0]&&l.x[1])).slice(0,5);
   list=m.length?`<div class="panel"><h3>Hier wart ihr euch gar nicht einig</h3><ul class="k-list">${m.map(l=>`<li><span>${l.o.length===2?`${esc(l.o[0])} oder ${esc(l.o[1])}?`:esc(l.q)}</span><b>${nm(0)}: ${esc(l.x[0])}</b><b>${nm(1)}: ${esc(l.x[1])}</b></li>`).join('')}</ul></div>`:'';
  }
  show(`<div class="center" ${pct<40?'data-still':''}><p><b>Eure Verbindung</b></p><p class="k-pct big">${pct} %</p><h2>${u[1]}</h2><p>${u[2]}</p></div><div class="row">${stat}</div>
<button class="btn" data-a="n">Nochmal</button><button class="btn2" data-a="x">Anderes Spiel</button>${list}`,a=>{
   if(a==='n')neu();if(a==='x')ctx.exit()});
 }

 ({setup,ask:stage,reveal:()=>S.open||S.r?reveal():together(),duell:ready,end:ende}[S.ph]||setup)();
}

Rabatz.register({id:'koepfe',daten:()=>[['Fragen',PACKS.map(p=>['koepfe.'+p.id,p.list])],['Gedankenworte',[['koepfe.wort',WORT]]],['Entweder oder',[['koepfe.oder',ODER]]]],title:'Zwei Köpfe',tag:'Wie gut kennt ihr euch wirklich? Findet es heraus.',words:'pärchen paar beziehung freunde kennen quiz zu zweit wie gut kennst du mich',min:2,max:2,
 color:'#f5c2e0',ink:'#3b0a2a',accent:'#3b0a2a',on:'#ffffff',art:ART,
 rules:['„Kennst du mich?“: Du beantwortest heimlich fünf Fragen über dich. Der andere Kopf tippt, was du genommen hast.','Danach löst ihr gemeinsam Frage für Frage auf. Jeder Treffer zählt für euch beide.','„Gleicher Gedanke“: Das Handy liegt zwischen euch, beide wählen gleichzeitig ein Wort. Absprechen verboten.','Gleiche Wahl gibt einen Punkt fürs Team.','Am Ende erfahrt ihr, wie gut eure Verbindung ist.'],
 start});
})();
