// Blind-Ranking: Karten kommen einzeln und müssen sofort auf einen Platz. Kein Zurück.
(()=>{
// Aufbau je Zeile: Thema # was Platz 1 bedeutet # Dinge
const T=`Pizzabeläge#am leckersten#Salami|Ananas|Thunfisch|Pilze|Extra Käse|Artischocken|Schinken|Oliven|Scharfe Peperoni|Spinat|Mais|Sardellen|Rucola|Zwiebeln|Hollandaise statt Tomate|Spiegelei
Nervige Geräusche#am schlimmsten#Schmatzen direkt am Ohr|Wecker am Montag|Kreide quietscht|Mücke im dunklen Zimmer|Laubbläser um sieben|Kugelschreiber klicken|Styropor reibt aneinander|Tropfender Wasserhahn|Schnarchen nebenan|Handy auf voller Lautstärke|Bohrmaschine am Sonntag|Gabel kratzt auf Teller|Hochziehen statt Schnäuzen|Hund bellt die Wand an|Alarmanlage ohne Ende|Knackende Finger
Superkräfte#will ich sofort#Unsichtbar sein|Fliegen|Gedanken lesen|Zeit anhalten|Mit Tieren reden|Teleportieren|Nie wieder schlafen müssen|Jede Sprache sprechen|Essen herzaubern|Fünf Minuten zurückspulen|Unter Wasser atmen|Superstärke|Gestalt wechseln|Immer grüne Ampeln|Nie wieder Hunger|Handyakku per Hand laden
Schulfächer#das beste#Mathe|Sport|Kunst|Musik|Englisch|Geschichte|Chemie|Physik|Biologie|Erdkunde|Deutsch|Informatik|Religion oder Ethik|Freistunde|Französisch|Vertretungsstunde mit Film
Was im Urlaub schiefgeht#die größte Katastrophe#Koffer landet woanders|Pass liegt zu Hause|Sonnenbrand am ersten Tag|Zimmer mit Blick auf Müll|Nur Regen|Lebensmittelvergiftung|Handy fällt ins Meer|Baustelle neben dem Hotel|Flug verpasst|Streit am zweiten Tag|Kakerlake im Bad|Portemonnaie weg|Kein WLAN|Möwe klaut das Essen|Falscher Ort gebucht|Klimaanlage kaputt bei 38 Grad
Todsünden beim Filmabend#unverzeihlich#Das Ende verraten|Ständig fragen, wer das ist|Nach fünf Minuten einschlafen|Am Handy scrollen|Popcorn allein aufessen|Eine Stunde Film aussuchen|Bei jeder Szene mitreden|Den Film schon kennen und grinsen|Laute Chipstüte an leiser Stelle|Alle zehn Minuten aufs Klo|Licht anmachen|Die Decke klauen|Filmfehler erklären|Mittendrin umschalten wollen|Füße auf fremdem Schoß|Zu spät kommen, Neustart fordern
Frühstück#so muss der Tag starten#Rührei mit Speck|Müsli|Croissant|Käsebrot|Pfannkuchen|Schokocreme direkt vom Löffel|Kalte Pizza von gestern|Porridge|Weißwurst|Obstsalat|Nur Kaffee|Mettbrötchen|Joghurt mit Honig|Toast mit Marmelade|Avocadobrot|Gar nichts, weiterschlafen
Eissorten#die beste Kugel#Vanille|Schokolade|Stracciatella|Pistazie|Erdbeere|Zitrone|Minze mit Schokostückchen|Haselnuss|Mango|Schlumpfblau|Joghurt|Kokos|Salzkaramell|Malaga|Walnuss|Cookie
Ausreden fürs Zuspätkommen#glaubt wirklich jeder#Bahn hatte Verspätung|Wecker kaputt|Hund war weg|Stau|Schlüssel nicht gefunden|Falsche Uhrzeit im Kopf|Oma am Telefon|Im Aufzug gesteckt|Zahnpasta auf dem Hemd|Auto sprang nicht an|Katze lag auf mir|Reifen geplatzt|Falsch ausgestiegen|Nachbarn musste geholfen werden|Zeitumstellung vergessen|Ich dachte, es ist Samstag
Dinge, die immer verschwinden#ständig weg#Einzelne Socken|Haargummis|Fernbedienung|Hausschlüssel|Ladekabel|Kugelschreiber|Deckel von Dosen|Regenschirm|Feuerzeug|Handy|Kopfhörer|Portemonnaie|Schere|Lippenpflege|Sonnenbrille|Klebeband
Haustiere#hätte ich am liebsten#Hund|Katze|Hamster|Papagei|Schlange|Schildkröte|Goldfisch|Kaninchen|Vogelspinne|Pony|Ratte|Huhn|Frettchen|Minischwein|Gecko|Stein mit Wackelaugen
Peinliche Momente#im Boden versinken#Lehrkraft Mama genannt|Hosenstall den ganzen Tag offen|Falsche Person umarmt|Nachricht an den Falschen|Über die eigenen Füße gefallen|Laut gepupst in der Stille|Winken galt jemand anderem|Name vergessen beim Vorstellen|Gegen die Glastür gelaufen|Klopapier am Schuh|Mikro war noch an|Spinat zwischen den Zähnen|Beim Singen erwischt|Karte beim Bezahlen abgelehnt|Uraltes Foto aus Versehen gelikt|Dreimal gefragt, nichts verstanden
Hausarbeiten#am schlimmsten#Klo putzen|Bügeln|Fenster putzen|Müll rausbringen|Staubsaugen|Abwaschen|Wäsche zusammenlegen|Backofen schrubben|Bett beziehen|Abfluss reinigen|Spülmaschine ausräumen|Staub wischen|Kühlschrank auswischen|Socken sortieren|Keller aufräumen|Balkon kehren
Süßigkeiten#nehme ich zuerst#Gummibärchen|Lakritz|Vollmilchschokolade|Weiße Schokolade|Saure Schlangen|Marshmallows|Karamellbonbons|Zuckerwatte|Gebrannte Mandeln|Lutscher|Marzipan|Kaugummi|Nougat|Popcorn süß|Brause|Schaumküsse
Chips und Knabberkram#die Schüssel ist sofort leer#Paprikachips|Salzchips|Erdnussflips|Salzstangen|Nachos mit Käse|Zwiebelringe|Essigchips|Wasabinüsse|Cracker|Pistazien|Gemüsechips|Popcorn salzig|Käsebällchen|Cashews|Reiswaffeln|Brezeln
Sportarten zum Zuschauen#am spannendsten#Fußball|Tennis|Curling|Skispringen|Handball|Boxen|Darts|Turmspringen|Formelrennen|Basketball|Eishockey|Schach|Turnen|Biathlon|Snooker|Synchronschwimmen
Dinge beim Zahnarzt#am schlimmsten#Das Bohrgeräusch|Die Spritze|Der Wartebereich|Fragen mit vollem Mund|Der Geruch|Das Licht im Gesicht|Zahnseide-Predigt|Röntgen mit Plastik im Mund|Der Absaugschlauch|Das Wort Wurzelbehandlung|Taube Lippe danach|Die Rechnung|Zahnabdruck mit Knetmasse|Alte Zeitschriften|Ein nachdenkliches Hm|Sabbern vor Publikum
Handysünden#geht gar nicht#Sprachnachricht über acht Minuten|Nur mit Daumen hoch antworten|Lautsprecher im Bus|Beim Essen tippen|Gelesen und nie geantwortet|Fünf Nachrichten statt einer|Anrufen ohne Vorwarnung|Jedes Essen fotografieren|Kettenbriefe|Akku immer bei zwei Prozent|Filmen beim Konzert|Tastentöne an|Beim Gehen aufs Handy starren|Screenshots weiterschicken|Nur Großbuchstaben|Guten Morgen Bilder
Partygäste#ohne den keine Party#Der DJ, den keiner gefragt hat|Die Tanzmaschine|Wer nur beim Hund sitzt|Der Buffetbewacher|Wer um neun heimgeht|Wer nie heimgeht|Die Selfiekönigin|Der Geschichtenerzähler|Wer in der Küche bleibt|Der Spieleerklärer|Wer sofort aufräumt|Der Grillmeister|Wer fremde Leute mitbringt|Der Witzeerzähler|Wer auf dem Sofa schläft|Die Karaokekanone
Orte für ein Nickerchen#hier schlafe ich sofort#Sofa|Hängematte|Strand|Zug|Hörsaal|Badewanne|Wiese|Auto auf dem Rücksitz|Kinosessel|Teppich|Flugzeug|Friseurstuhl|Wartezimmer|Heuhaufen|Bällebad|Unter dem Schreibtisch
Freizeitparkattraktionen#da stelle ich mich an#Achterbahn mit Looping|Wildwasserbahn|Geisterbahn|Riesenrad|Autoscooter|Freifallturm|Kettenkarussell|Pommesbude|Schiffschaukel|Spiegelkabinett|Teetassen|Holzachterbahn|Bimmelbahn|Lasershow|Streichelzoo|Bank im Schatten
Gemüse#das beste#Brokkoli|Rosenkohl|Karotten|Paprika|Gurke|Spargel|Aubergine|Zucchini|Mais|Kartoffeln|Blumenkohl|Rote Bete|Erbsen|Kohlrabi|Fenchel|Spinat
Obst#das beste#Erdbeeren|Wassermelone|Apfel|Banane|Mango|Kiwi|Kirschen|Ananas|Trauben|Pfirsich|Himbeeren|Birne|Granatapfel|Mandarine|Pflaume|Grapefruit
Berufe für einen Tag#will ich ausprobieren#Pilotin|Lokführer|Zoowärter|Kranführerin|Zauberer|Schokoladentesterin|Detektiv|Feuerwehr|Stuntfrau|Bäcker um vier Uhr früh|Richterin|Wettermoderator|Tiefseetaucher|Dirigentin|Clown|Müllabfuhr hinten drauf
Tiere als Mitbewohner#zieht sofort ein#Pinguin|Faultier|Waschbär|Lama|Otter|Elefant|Eule|Känguru|Oktopus|Ziege|Erdmännchen|Koala|Flamingo|Igel|Krokodil|Biber
Aufgaben im Zombie-Angriff#da wäre ich richtig gut#Vorräte sammeln|Türen verbarrikadieren|Ruhe bewahren|Weglaufen|Gruppe anführen|Heimlich Kekse essen|Nachtwache halten|Auto kurzschließen|Mich tot stellen|Wunden verbinden|Feuer machen|Moral heben mit Witzen|Karte lesen|Als Erstes gebissen werden|Dosenöffner finden|Einen Zombie zähmen
Dinge auf einer einsamen Insel#muss unbedingt mit#Messer|Feuerzeug|Angel|Sonnencreme|Kopfkissen|Lieblingsbuch|Zelt|Klopapier|Seil|Topf|Gitarre|Wasserfilter|Hängematte|Taschenlampe|Schokolade|Volleyball als Freund
Gründe, nicht zum Sport zu gehen#völlig in Ordnung#Es regnet|Sofa war zu nah|Sportschuhe nicht gefunden|Schon geduscht|Muskelkater vom letzten Mal|Montag|Zu viel gegessen|Zu wenig gegessen|Gute Serie|Leggings in der Wäsche|Morgen dann doppelt|Kopfhörer leer|Keine Lust|Es ist zu warm|Treppe zählt auch|Der Hund guckt so traurig
Gerüche#riecht am besten#Frisches Brot|Benzin|Regen auf Asphalt|Gemähtes Gras|Neues Buch|Kaffee|Lagerfeuer|Neuwagen|Sonnencreme|Frische Wäsche|Chlor im Schwimmbad|Tannenbaum|Knoblauch in der Pfanne|Vanille|Filzstift|Pferdestall
Ekligste Alltagsmomente#am ekligsten#Haare im Abfluss|Nasse Socke|Schimmel am Brot|Warmer Klositz|Kaugummi unterm Tisch|Fliege in der Suppe|In Hundehaufen getreten|Essensreste im Spülbecken|Fremdes Haar im Essen|Nasses Brot anfassen|Müllbeutel tropft|Jemand niest dich an|Schweißiger Händedruck|Saure Milch getrunken|Pflaster im Schwimmbad|Brotdose nach den Ferien
Weihnachtsdinge#gehört unbedingt dazu#Plätzchen backen|Geschenke auspacken|Weihnachtsmarkt|Kitschige Filme|Echter Tannenbaum|Lieder singen|Raclette|Adventskalender|Hässlicher Pullover|Schnee|Familienfoto|Schrottwichteln|Gans mit Klößen|Lichterketten|Streit um den Baum|Drei Tage Jogginghose
Schlechte Geschenke#am schlimmsten#Socken|Gutschein ohne Geld drauf|Staubsauger|Selbst gedichtetes Lied|Duschgel im Set|Deko-Ente|Buch über Zeitmanagement|Diätkochbuch|Etwas, das ich schon habe|Kaktus|Kalender vom Vorjahr|Bild von dir selbst|Bügeleisen|Trommel für die Kinder|Puzzle mit 5000 Teilen Himmel|Weitergeschenkte Kerze
Erfindungen#ohne geht nichts#Rad|Internet|Toilette mit Spülung|Kühlschrank|Waschmaschine|Pizzaschneider|Smartphone|Brille|Klettverschluss|Buchdruck|Bett|Snooze-Taste|Geschirrspüler|Fahrrad|Schokolade|Klimaanlage
Wetter#mein Lieblingswetter#Sonne bei 25 Grad|Gewitter am Abend|Schneesturm|Nebel|Nieselregen|Hitze über 35 Grad|Klirrend kalt mit Sonne|Sturm|Platzregen im Sommer|Wolkig und mild|Hagel|Regenbogenwetter|Glatteis|Erster warmer Frühlingstag|Goldener Herbsttag|Schneematsch
Dinge im Bus und in der Bahn#regt am meisten auf#Rucksack auf dem Sitz|Tür wird blockiert|Döner im vollen Abteil|Laute Telefonate|Schuhe auf dem Polster|Einsteigen vor dem Aussteigen|Klo defekt|Ansage versteht keiner|Anschluss knapp verpasst|Jemand sitzt auf meinem Platz|Achselhöhe im Gedränge|Heizung im August|Zug fährt heute umgekehrt gereiht|Fremder schläft an der Schulter|Kontrolle, Ticket weg|Halt auf freier Strecke
Ängste#am gruseligsten#Spinnen|Höhe|Dunkler Keller|Clowns|Tiefes Wasser|Reden vor Publikum|Enge Räume|Schlangen|Spritzen|Gewitter|Alte Puppen|Unbekannte Anrufe|Leere Parkhäuser|Wespen|Wald bei Nacht|Akku leer in fremder Stadt
Nudelgerichte#der volle Teller gehört mir#Bolognese|Carbonara|Pesto|Käsespätzle|Lasagne|Nudeln mit Ketchup|Mac and Cheese|Nudelsalat|Arrabbiata|Ramen|Ravioli aus der Dose|Aglio e Olio|Lachsnudeln|Nudelauflauf|Nudeln mit Butter|Tortellini in Sahne
Saucen#passt zu allem#Ketchup|Mayo|Senf|Sojasauce|Knoblauchsauce|Süß-sauer|Scharfe Sauce|Grillsauce|Tsatsiki|Bratensauce|Currysauce|Remoulade|Pesto|Sauce hollandaise|Kräuterquark|Erdnusssauce
Getränke ohne Alkohol#gönne ich mir zuerst#Cola|Apfelschorle|Leitungswasser|Kakao|Eistee|Orangensaft|Limo|Kaffee|Pfefferminztee|Cola-Mix|Smoothie|Milchshake|Tomatensaft|Sprudelwasser|Bubble Tea|Malzbier
Sachen auf dem Jahrmarkt#zieht mich sofort an#Losbude|Gebrannte Mandeln|Dosenwerfen|Zuckerwatte|Greifautomat|Autoscooter|Langosch|Hau den Lukas|Riesenteddy tragen|Ponyreiten|Lebkuchenherz|Schießbude|Bratwurst|Geisterbahn|Crêpes|Enten angeln
Fähigkeiten, die man können sollte#am wichtigsten#Reifen wechseln|Kochen|Schwimmen|Nein sagen|Knopf annähen|Karte lesen|Erste Hilfe|Zuhören|Auf Fingern pfeifen|Steuererklärung|Pünktlich sein|Pfannkuchen wenden|Kopfrechnen|Witze erzählen|Spannbettlaken falten|Rückwärts einparken
Nutzlose Talente#hätte ich gern#Mit den Ohren wackeln|Alphabet rückwärts|Perfekt rülpsen|Münze auf der Nase drehen|Tierstimmen nachmachen|Zunge an die Nase|Schlafen überall|Popcorn mit dem Mund fangen|Jede Melodie erraten|Schnellste SMS mit den Zehen|Kartenhaus bis zur Decke|Moonwalk in Socken|Uhrzeit ohne Uhr wissen|Fremde Handschriften fälschen|Seifenblasen stapeln|Eier einhändig aufschlagen
Kindheitsspiele#das beste#Verstecken|Fangen|Seilspringen|Der Boden ist Lava|Murmeln|Höhle aus Decken|Gummitwist|Topfschlagen|Räuber und Gendarm|Himmel und Hölle|Staudamm am Bach|Kaufladen|Wasserschlacht|Stopptanz|Flaschendrehen mit Aufgaben|Klingelstreiche
Klassenfahrtmomente#unvergesslich#Nachtwanderung|Zimmerverteilung|Heimlich wach bleiben|Kissenschlacht|Hagebuttentee|Busfahrt ganz hinten|Lagerfeuer|Museum im Regen|Zahnpasta im Gesicht|Heimweh im Hochbett|Bunter Abend|Süßkram unterm Bett|Betten beziehen|Kontrolle um 22 Uhr|Taschengeld am ersten Tag weg|Tischdienst
Schulmomente#pures Glück#Hitzefrei|Lehrkraft ist krank|Eins ohne Lernen|Letzte Stunde vor den Ferien|Filmwagen kommt rein|Test verschoben|Bundesjugendspiele fallen aus|Pause mit Freunden|Pommes in der Mensa|Banknachbar hat Snacks|Hausaufgaben nicht kontrolliert|Fensterplatz|Ausflug statt Unterricht|Referat überstanden|Schnee vor dem Fenster|Gong rettet dich
Miese Mitbewohner#fliegt sofort raus#Spült nie ab|Isst meine Sachen|Duscht eine Stunde|Übt Schlagzeug|Lässt Haare im Sieb|Lädt ständig Leute ein|Zahlt nie pünktlich|Klebt überall Zettel hin|Heizt auf 27 Grad|Kocht nachts Fisch|Leiht ohne zu fragen|Lässt Klorolle leer hängen|Telefoniert nur laut|Sammelt Pfandflaschen im Flur|Hat einen Hahn|Redet vor dem ersten Kaffee
Dinge, für die man sich Geld gönnt#sofort kaufen#Gutes Bett|Essen gehen|Konzertkarten|Neues Handy|Reisen|Turnschuhe|Massage|Lieferdienst|Kaffeemaschine|Teure Kopfhörer|Zimmerpflanzen|Bücher|Putzhilfe|Spiele|Designerjacke|Käse von der Theke
Was man mit einer Million macht#zuerst#Haus kaufen|Weltreise|Alles anlegen|Eltern beschenken|Sportwagen|Eigene Insel|Spenden|Sofort kündigen|Riesenparty|Privatkoch|Eigenes Café|Lebenslang Pizza|Pool im Garten|Niemandem davon erzählen|Tierheim eröffnen|Eigene Achterbahn
Historische Zeiten für einen Tag#da will ich hin#Steinzeit|Altes Ägypten|Antikes Rom|Wikingerzeit|Ritterzeit|Zeit der Dinos|Wilder Westen|Piratenzeit|Goldene Zwanziger|Die Achtziger|Die Neunziger|Erste Mondlandung|Barock mit Perücke|In 100 Jahren|In 1000 Jahren|Letzten Dienstag
Fantasiewesen#will ich treffen#Drache|Einhorn|Meerjungfrau|Troll|Vampir|Werwolf|Fee|Phönix|Riese|Kobold|Geist|Yeti|Greif|Zwerg|Seeungeheuer|Sprechender Baum
Mannschaft für einen Bankraub#der wichtigste Job#Fluchtfahrer|Safeknackerin|Hackerin|Ablenkungstänzer|Der mit dem Plan|Schmiere stehen|Der Muskelprotz|Verkleidungskünstlerin|Akrobatin|Snackbeauftragter|Der Insider|Wer den Hund beruhigt|Taschendieb|Wer am Ende alles verrät|Wer die Masken besorgt|Der Anwalt
Sachen, die Eltern sagen#am häufigsten gehört#Zieh dir eine Jacke an|Frag deine Mutter|Weil ich es sage|Früher war das anders|Mach das Licht aus|Kein Handy am Tisch|Solange du hier wohnst|Hast du schon gegessen?|Andere wären froh darüber|Ich zähle bis drei|Wir sind gleich da|Das hast du nicht von mir|Räum dein Zimmer auf|Schreib, wenn du da bist|Wir haben Essen zu Hause|Nicht sauer, nur enttäuscht
Tanzstile und Moves#Tanzfläche gehört mir#Ententanz|Walzer|Breakdance|Robotertanz|Macarena|Stepptanz|Tango|Headbangen|Polonaise|Moonwalk|Salsa|Nur mit dem Kopf nicken|Discofox|Limbo|Ballett|Peinlicher Onkel-Tanz
Instrumente#will ich können#Klavier|Gitarre|Schlagzeug|Blockflöte|Dudelsack|Saxofon|Geige|Triangel|Trompete|Harfe|Akkordeon|Bass|Ukulele|Alphorn|Mundharmonika|Kirchenorgel
Verkehrsmittel#so reise ich am liebsten#Fahrrad|Nachtzug|Flugzeug|Kreuzfahrtschiff|Heißluftballon|Motorrad|Reisebus|Wohnmobil|Kamel|Seilbahn|E-Scooter|Segelboot|Hubschrauber|Traktor|Zu Fuß|Einkaufswagen bergab
Reiseziele#Koffer ist schon gepackt#Japan|Norwegen|Italien|Neuseeland|Ägypten|Island|Australien|Mexiko|Griechenland|Nordsee|Kanada|Thailand|Antarktis|Peru|Schottland|Balkonien
Dinge auf dem Campingplatz#macht Camping aus#Lagerfeuer|Mücken|Dosenravioli|Weg zum Klo bei Nacht|Schiefe Luftmatratze|Regen auf dem Zelt|Sternenhimmel|Nachbar mit Radio|Grillabend|Kalte Dusche|Hering im Fuß|Federball|Frische Brötchen am Morgen|Sand im Schlafsack|Stirnlampe|Zelt abbauen im Nassen
Ungeschriebene Regeln#muss jeder kennen#Rechts stehen, links gehen|Nicht an der Kasse drängeln|Handtuch reserviert nichts|Letztes Stück anbieten|Klobrille runter|Geliehenes zurückgeben|Kein Fisch in der Büromikrowelle|Fahrstuhl: niemand redet|Mittelplatz bekommt die Armlehnen|Wer fährt, bestimmt die Musik|Leere Packung nicht zurückstellen|Vor dem Eintreten klopfen|Nicht mit Schuhen aufs Bett|Tür aufhalten, aber nicht zu früh|Wer kocht, spült nicht|Geheimnisse bleiben geheim
Dinge an der Supermarktkasse#macht mich wahnsinnig#Kleingeld wird abgezählt|Andere Schlange ist schneller|Vordrängler|Kassenbon-Diskussion|Artikel ohne Preisschild|Neue Kasse, alle rennen|Tüte reißt|Einkaufswagen in den Hacken|Kein Warentrenner|Obst nicht gewogen|Kartenleser streikt|Einpacken in Lichtgeschwindigkeit|Kind schreit nach Schokolade|Pfandbon vergessen|Etwas vergessen, zurücklaufen|Smalltalk mit der ganzen Schlange
Trostpflaster nach miesem Tag#hilft sofort#Heiße Badewanne|Eis aus der Packung|Beste Freunde anrufen|Lieblingsserie|Laute Musik|Hund streicheln|Früh ins Bett|Lange spazieren|Pizza bestellen|Umarmung|Boxsack|Weinen und fertig|Alte Fotos ansehen|Kuchen backen|Online shoppen|Decke über den Kopf
Spieleabend-Verbrechen#Spielverbot#Schummeln|Regeln erst mittendrin erklären|Schlecht verlieren|Laut gewinnen|Ewig überlegen|Handy am Tisch|Regeln erfinden|Brett umwerfen|Chipsfinger an den Karten|Fremde Karten angucken|Für andere mitspielen|Beim Verlieren aufhören|Würfel vom Tisch, zählt trotzdem|Punkte falsch aufschreiben|Bündnis brechen|Noch eine Runde um drei Uhr früh
Smalltalk-Themen#rettet jedes Gespräch#Wetter|Wochenendpläne|Der Job|Haustiere|Serien|Fußball|Urlaub|Kochrezepte|Verspätete Züge|Die Nachbarn|Mieten|Schlafprobleme|Kinderfotos|Träume von letzter Nacht|Verschwörung der Tauben|Rückenschmerzen
Dinge, die Erwachsene plötzlich mögen#absolut verständlich#Neuer Putzschwamm|Früh nach Hause gehen|Rosenkohl|Abgesagte Pläne|Mittagsschlaf|Gute Matratze|Vogelhäuschen beobachten|Spaziergang ohne Ziel|Praktische Jacken|Angebote im Prospekt|Lüften|Sprudelwasser|Beschriftete Ordner|Stille|Kreuzworträtsel|Werkzeugkoffer
Dinge, die beim Kochen passieren#der Klassiker#Nudelwasser kocht über|Finger geschnitten|Rauchmelder geht los|Zu viel Reis für zwölf Leute|Zwiebeltränen|Salz statt Zucker|Eierschale im Teig|Pfannkuchen klebt an der Decke|Zutat fehlt mittendrin|Halb roh, halb verkohlt|Alles wegprobiert|Heißes Blech ohne Handschuh|Mixer ohne Deckel|Rezept geht über Nacht|Am Ende doch Lieferdienst|Knoblauch verzehnfacht
Fast Food#darauf habe ich jetzt Lust#Döner|Burger|Pommes|Currywurst|Falafel|Pizza auf die Hand|Burrito|Hotdog|Chicken Nuggets|Asianudeln aus der Box|Fischbrötchen|Sushi vom Laufband|Quesadilla|Leberkässemmel|Gyros|Crêpe mit Schokolade
Jahreszeiten-Momente#das schönste Gefühl#Erster Schnee|Freibad im Juli|Laubhaufen|Erstes Eis im Frühling|Grillen im Garten|Kürbissuppe|Tee bei Regen|Kirschblüten|Schlittenfahren|Lange helle Abende|Sommerregen barfuß|Drachen steigen lassen|Silvesterfeuerwerk|Picknick|Kaminfeuer|Letzter Schultag
Ausreden, warum etwas kaputt ist#die Beste zum Durchkommen#Das war schon so|Die Katze war es|Es ist von allein gefallen|Billig verarbeitet|Ich habe es nur angeguckt|Das ist jetzt Kunst|Der Wind|Es war sein Schicksal|Das gehört so|War sowieso hässlich|Ein Geist|Materialfehler|Ich wollte es reparieren|Welches Ding denn?|Scherben bringen Glück|Jemand Unsichtbares hat geschubst
Käse#der muss aufs Brot#Gouda|Camembert|Mozzarella|Feta|Parmesan|Emmentaler|Blauschimmel|Harzer Roller|Frischkäse|Raclettekäse|Ziegenkäse|Scheiblette|Halloumi|Hüttenkäse
Suppen#die Kelle gehört mir#Tomatensuppe|Kartoffelsuppe|Hühnersuppe|Linsensuppe|Kürbissuppe|Gulaschsuppe|Zwiebelsuppe|Erbsensuppe|Buchstabensuppe|Käse-Lauch-Suppe|Ramen|Tütensuppe|Kalte Gurkensuppe|Hochzeitssuppe
Kuchen und Torten#das erste Stück für mich#Käsekuchen|Schwarzwälder Kirsch|Marmorkuchen|Apfelkuchen|Bienenstich|Donauwelle|Karottenkuchen|Zupfkuchen|Erdbeerkuchen|Schokokuchen mit flüssigem Kern|Streuselkuchen|Zitronenkuchen|Baumkuchen|Prinzregententorte
Kartoffelgerichte#die beste Kartoffel#Pommes|Kartoffelpüree|Bratkartoffeln|Kartoffelpuffer|Kroketten|Ofenkartoffel|Kartoffelsalat|Knödel|Gratin|Rösti|Salzkartoffeln|Wedges|Gnocchi|Kartoffelsuppe
Grillgut#zuerst auf den Teller#Bratwurst|Nackensteak|Maiskolben|Grillkäse|Gemüsespieß|Garnelen|Hähnchenflügel|Stockbrot|Burger|Gefüllte Champignons|Lachs|Folienkartoffel|Ananas vom Rost|Kräuterbaguette
Brotbeläge#kommt täglich aufs Brot#Schokocreme|Erdnussbutter|Leberwurst|Käse|Honig|Marmelade|Salami|Hummus|Mettwurst|Avocado|Ei mit Schnittlauch|Butter und Salz|Frischkäse mit Gurke|Schokostreusel
Gewürze#ohne das kochst du nicht#Salz|Pfeffer|Paprikapulver|Zimt|Knoblauch|Curry|Chili|Oregano|Muskat|Kümmel|Basilikum|Rosmarin|Vanille|Kreuzkümmel
Schuhe#trage ich am liebsten#Turnschuhe|Gummistiefel|Sandalen|Wanderschuhe|Hausschuhe|Flipflops|Lackschuhe|Barfuß|Winterstiefel|Clogs|Cowboystiefel|Fußballschuhe|Rollschuhe|Socken in Sandalen
Filmarten#Popcorn steht bereit#Komödie|Horror|Action|Liebesfilm|Zeichentrick|Krimi|Science-Fiction|Doku über Tiere|Western|Musical|Katastrophenfilm|Fantasy|Stummfilm|Weihnachtsfilm
Bösewichte#mit dem will keiner Streit#Der Zauberer mit Glatze|Die Stiefmutter|Der Pirat ohne Bein|Der verrückte Professor|Die Eiskönigin|Der Clown im Gully|Der Roboter ohne Gefühle|Die Mafiaoma|Der Vampirgraf|Der gierige Bürgermeister|Die sprechende Schlange|Der maskierte Wrestler|Der Hai|Die Lehrerin mit dem Lineal
Ausreden bei vergessenen Geburtstagen#kommt damit davon#Mein Kalender ist kaputt|Ich wollte der Letzte sein|Das Geschenk ist in der Post|Du siehst doch gar nicht älter aus|Ich feiere lieber halbe Geburtstage|Ich dachte, du magst das nicht|Bei mir ist noch gestern|Die Überraschung kommt erst|Ich lag im Bett|Handy im Klo versenkt|Zählt Schaltjahr?|Ich hab an dich gedacht, nur leise|Der Hund hat die Karte gefressen|Welcher Geburtstag?
Dinge unter dem Bett#gruseligster Fund#Eine einzelne Socke|Staubmäuse|Ein altes Pausenbrot|Ein Monster|Der Kater|Vergessene Hausaufgaben|Ein Spiegel|Fremde Schuhe|Eine Spinne|Drei Teller|Eine sprechende Puppe|Ein Wecker, der tickt|Ein Schlüssel ohne Schloss|Noch ein Bett
Geräusche zum Einschlafen#sofort weg#Regen am Fenster|Meeresrauschen|Ventilator|Katzenschnurren|Kaminfeuer|Totale Stille|Fernseher nebenan|Zugfahren|Hörspiel aus der Kindheit|Waschmaschine|Grillen im Sommer|Leise Stimmen|Wind in Bäumen|Eigenes Schnarchen
Dinge, die nach dem Umzug fehlen#fehlt am schlimmsten#Dosenöffner|Klopapier|Ladekabel|Besteck|Die richtige Kiste|Internet|Vorhänge|Schraubenzieher|Lampen|Kaffeemaschine|Duschvorhang|Kissen|Hammer|Geduld
Erste Dates#da sage ich ja#Eis essen|Kino|Bowling|Museum|Picknick|Kochen zu zweit|Kletterhalle|Flohmarkt|Zoo|Karaoke|Minigolf|Spaziergang mit Hund|Escape-Room|Steuererklärung machen
Dinge beim Friseur#am unangenehmsten#Das Gespräch|Wasser im Ohr|Der erste Blick in den Spiegel|Haare im Kragen|Falsch genickt|Zu heißes Föhnen|Die Frage, wer das geschnitten hat|Pony zu kurz|Kopfmassage endet zu früh|Trinkgeld ausrechnen|Der Umhang ist zu eng|Alle hören zu|Lügen, dass es gefällt|Brille ab, nichts sehen
Kleinigkeiten, die glücklich machen#kleines großes Glück#Bett frisch bezogen|Geld in alter Jacke|Letzter freier Parkplatz|Grüne Welle|Post vom Lieblingsmensch|Kalte Seite vom Kissen|Folie vom neuen Handy ziehen|Bus kommt genau jetzt|Reife Avocado|Hund wedelt dich an|Erster Kaffee|Kassierer öffnet neue Kasse|Jeans passt noch|Sonntag ohne Pläne
Räume im Haus#mein Lieblingsraum#Küche|Bad|Wohnzimmer|Schlafzimmer|Balkon|Keller|Dachboden|Flur|Garage|Garten|Arbeitszimmer|Speisekammer|Kinderzimmer|Waschküche
Farben#die schönste#Rot|Blau|Grün|Gelb|Schwarz|Weiß|Rosa|Orange|Lila|Türkis|Braun|Grau|Gold|Neongrün
Wintersachen#darauf freue ich mich#Schlitten fahren|Schneeballschlacht|Heiße Schokolade|Schlittschuhlaufen|Dicke Socken|Skifahren|Iglu bauen|Fondue|Wärmflasche|Schneemann bauen|Kerzen|Winterschlaf|Eisblumen am Fenster|Wollmütze
Sommersachen#Sommer pur#Freibad|Wassereis|Grillabend|Sonnenbrand|Festival|Hängematte|Lagerfeuer am See|Flipflops|Wassermelone|Eiswürfel im Nacken|Lange Nächte|Mückenstiche|Eisdiele|Rasensprenger
Dinge aus der Schultasche#das Wichtigste#Pausenbrot|Mäppchen|Zirkel|Taschenrechner|Zerknüllte Zettel|Alte Banane|Handy|Turnbeutel|Hausaufgabenheft|Kaugummi|Textmarker|Trinkflasche|Spickzettel|Buch, das nie gebraucht wird
Brett- und Kartenspiel-Momente#der beste Moment#Endlich eine Sechs|Pasch gewürfelt|Gegner fliegt raus|Letzte Karte ablegen|Der Bluff klappt|Alle gegen einen|Verlierer muss aufräumen|Comeback in letzter Runde|Regel falsch gespielt und gewonnen|Karten mischen wie ein Profi|Spielgeld zählen|Snackpause|Unentschieden|Revanche
Verkleidungen#so gehe ich zur Party#Pirat|Hexe|Banane|Astronaut|Clown|Superheld|Geist mit Bettlaken|Dino|Cowboy|Vampir|Einhorn|Hippie|Mumie|Normal, aber mit Hut
Gruselige Orte bei Nacht#keine zehn Pferde#Friedhof|Alte Schule|Keller|Wald|Leeres Krankenhaus|Parkhaus|Dachboden|Spielplatz|Burgruine|Zirkus|Puppenmuseum|Tankstelle im Nirgendwo|See im Nebel|Eigener Flur zum Klo
Dinge, die zu teuer sind#pure Frechheit#Popcorn im Kino|Druckerpatronen|Flughafenwasser|Parken in der Innenstadt|Neue Brille|Konzerttickets|Rasierklingen|Kugel Eis|Handyreparatur|Umzugskartons|Garderobe im Club|Festivalbier|Hochzeitstorte|Klo auf der Raststätte
Sprichwörter, nach denen man lebt#mein Lebensmotto#Wer zuletzt lacht, lacht am besten|Morgenstund hat Gold im Mund|In der Ruhe liegt die Kraft|Viele Köche verderben den Brei|Ohne Fleiß kein Preis|Der frühe Vogel kann mich mal|Aller Anfang ist schwer|Reden ist Silber, Schweigen ist Gold|Übung macht den Meister|Lügen haben kurze Beine|Liebe geht durch den Magen|Was ich nicht weiß, macht mich nicht heiß|Wer rastet, der rostet|Ende gut, alles gut
Werkzeuge#das nützlichste#Hammer|Zange|Säge|Schraubenzieher|Klebeband|Akkuschrauber|Wasserwaage|Zollstock|Taschenmesser|Heißkleber|Brecheisen|Schaufel|Anleitung im Internet|Papa anrufen
Dinos und Urzeittiere#mein Reittier#T-Rex|Triceratops|Flugsaurier|Langhals|Raptor|Mammut|Säbelzahntiger|Stegosaurus|Riesenfaultier|Urzeithai|Riesenlibelle|Wollnashorn|Ankylosaurus|Dodo
Wassertiere#das coolste#Delfin|Hai|Krake|Qualle|Seepferdchen|Wal|Schildkröte|Kugelfisch|Krabbe|Robbe|Clownfisch|Rochen|Seestern|Anglerfisch
Orte zum Weinen#hier ist es okay#Dusche|Auto|Kino|Kopfkissen|Schulter vom besten Freund|Büroklo|Hochzeit|Bahnhof|Unter der Decke|Beim Zwiebelschneiden|Stadion nach dem Abstieg|Supermarkt, Gang vier|Friseurstuhl|Vor dem leeren Kühlschrank
Arten, einen Abend zu beenden#der perfekte Schluss#Heimlich verschwinden|Eine Stunde an der Tür reden|Döner auf dem Heimweg|Nachtspaziergang|Auf dem Sofa einschlafen|Noch schnell aufräumen|Letztes Lied, alle tanzen|Gemeinsam Sterne gucken|Taxi verpassen|Zähne putzen und Schluss|Noch eine Folge|Gruppenfoto|Reste essen vorm Kühlschrank|Frühstück um fünf
Zukunftserfindungen#brauche ich gestern#Beamen|Fliegendes Auto|Roboterbutler|Hoverboard|Essen aus dem Drucker|Haustierübersetzer|Selbstfaltende Wäsche|Traumrekorder|Urlaub auf dem Mond|Unsichtbarkeitsmantel|Regen auf Bestellung|Pille gegen Müdigkeit|Schuhe, die nie drücken|Pausetaste fürs Leben
Komplimente#geht runter wie Öl#Du riechst gut|Bei dir fühle ich mich wohl|Du bist witzig|Du siehst jünger aus|Dein Essen ist das beste|Auf dich ist Verlass|Schöne Schuhe|Du hast Geschmack|Du bist klug|Mein Hund mag dich|Du kannst gut zuhören|Tolle Frisur|Ohne dich wäre es langweilig|Du parkst richtig gut ein
Gründe zum Feiern#Korken knallen#Geburtstag|Freitag|Neuer Job|Gehalt ist da|Prüfung bestanden|Erster Sonnentag|Paket angekommen|Umzug geschafft|Steuer kommt zurück|Hund wird ein Jahr alt|Handy wiedergefunden|Nachbarn ziehen aus|Kein Loch beim Zahnarzt|Einfach so
Silvester-Momente#macht den Abend#Countdown mitzählen|Feuerwerk anschauen|Dinner for One|Raclette bis zum Platzen|Um Mitternacht umarmen|Wunderkerzen|Bleigießen und rätseln|Vorsätze verkünden|Vom Balkon rufen|Netz überlastet, keine Nachricht geht raus|Tanzen in Socken|Um elf schon müde sein|Sektkorken trifft die Lampe|Neujahrsspaziergang|Konfetti im Bett|Reste zum Frühstück
Silvesteressen#davon gibt es Nachschlag#Raclette|Fondue|Würstchen mit Kartoffelsalat|Käseigel|Mettigel|Chili|Lachsbrötchen|Berliner|Berliner mit Senf|Pizza vom Lieferdienst|Mitternachtssuppe|Nudelsalat|Schokobrunnen|Mini-Frikadellen|Chips und Dips|Nur Sekt
Vorsätze fürs neue Jahr#den halte ich durch#Mehr Sport|Weniger Handy|Früher aufstehen|Mehr Wasser trinken|Endlich aufräumen|Eine Sprache lernen|Weniger Süßes|Pünktlich sein|Öfter Nein sagen|Oma öfter anrufen|Geld sparen|Ein Buch im Monat|Treppe statt Aufzug|Tagebuch schreiben|Weniger meckern|Keine Vorsätze mehr
Dinge aus den 2000ern#soll zurückkommen#Klapphandy|Klingelton-Werbung|Videothek|Arschgeweih|MP3-Player|Schlaghose|Tamagotchi|SMS mit Zeichenlimit|Selbst gebrannte CDs|Buffalo-Schuhe|Freundebuch|Snake|Röhrenfernseher|Moorhuhn|Blonde Strähnchen|Musikfernsehen
Quizshow-Joker#den nehme ich#Freund anrufen|Publikum fragen|Halbe-halbe|Einmal googeln|Mama fragen|Frage überspringen|Kandidat neben mir muss antworten|Fünf Minuten Pause|Moderator zuzwinkern|Münze werfen|Noch mal von vorn|Antwort tanzen|Bestechung|Ohnmacht vortäuschen|Lehrerin von früher|Das Orakel
Dinge im Flugzeug#am schlimmsten#Knie im Rücken|Weinendes Baby|Mittelplatz|Kalter Luftzug|Nachbar zieht die Schuhe aus|Klatschen bei der Landung|Schlange vor dem Klo|Lehne komplett zurück|Gestank vom Eibrot|Zwei Stunden auf der Startbahn|Wolken statt Aussicht|Druck auf den Ohren|Gespräch, das nie endet|Kein Film funktioniert|Turbulenzen beim Kaffee|Koffer passt nicht ins Fach
Haustechnik der Zukunft#kaufe ich sofort#Roboter faltet Wäsche|Kühlschrank kocht selbst|Bett macht sich allein|Dusche mit Trocknung|Tür erkennt nervige Gäste|Sofa massiert|Fenster putzen sich|Schrank wählt das Outfit|Müll bringt sich raus|Lampe folgt dir|Spülmaschine räumt sich aus|Wecker mit Kaffee|Staubsauger für Treppen|Spiegel macht Komplimente|Teppich findet Schlüssel|Uhr mit extra Stunde
Fremde Betten#da schlafe ich gut#Gästesofa|Hängematte|Zelt im Regen|Luxushotel|Hochbett|Kinderzimmer von früher|Nachtzug|Luftmatratze mit Loch|Wasserbett|Heuboden|Rückbank im Auto|Jugendherberge|Baumhaus|Klappbett|Strand|Iglu
Sätze, bei denen man Angst bekommt#Alarmstufe Rot#Wir müssen reden|Schau mal kurz weg|Das ist jetzt neu|Tut gar nicht weh|Vertrau mir|Deine Mutter hat angerufen|Ich habe eine Überraschung|Haben Sie kurz Zeit|Das sieht der TÜV bestimmt nicht|Ups|Ich habe aufgeräumt|Rate mal, was passiert ist|Wo warst du gestern|Das Update dauert nur kurz|Der Chef will dich sehen|Riechst du das auch
Ämter und Behörden#am anstrengendsten#Nummer ziehen|Nummer verpassen|Formular fehlt|Falsches Formular|Kopie der Kopie|Mittagspause des Amts|Foto abgelehnt|Kugelschreiber an der Schnur|Nur mit Karte|Nur bar|Zimmer 304 am Ende des Flurs|Bitte online beantragen|Online geht nicht|Unterschrift zu krumm|Wartezeit drei Stunden|Kommen Sie morgen wieder
Fitnessstudio-Typen#nervt am meisten#Stöhnt bei jedem Gewicht|Macht nur Selfies|Besetzt drei Geräte|Gibt ungefragt Tipps|Riecht nach Parfümladen|Lässt Hanteln fallen|Telefoniert auf dem Rad|Wischt nie ab|Trägt Badelatschen|Singt zur Musik|Starrt in den Spiegel|Redet nur vom Eiweiß|Steht im Weg|Kommt nur im Januar|Föhnt den ganzen Körper|Läuft neben dir schneller
Dinge, die man nie wieder hergibt#mein Schatz#Lieblingstasse|Kuscheltier|Altes T-Shirt|Erstes Handy|Liebesbriefe|Zeugnisse|Kinderfotos|Kochbuch von Oma|Konzertkarten|Glücksbringer|Taschenmesser|Muschelsammlung|Freundebuch|Schlittschuhe|Milchzähne|Haustürschlüssel der alten Wohnung`.split('\n').map(l=>{const[t,b,i]=l.split('#');return{t,b,i:i.split('|')}});
const {esc,sound,beep,buzz,store,shuffle,draw,fx}=Rabatz;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const MODES={a:['Vergleichen','Alle ranken heimlich dasselbe. Dann wird verglichen.'],b:['Rate mein Ranking','Eine Person rankt, die anderen sagen es voraus.'],c:['Zusammen','Ein Ranking für alle. Diskutieren erlaubt.']};
if(!document.getElementById('g-ranking-css')){const s=document.createElement('style');s.id='g-ranking-css';s.textContent=`
.g-ranking{gap:12px!important;padding-bottom:20px!important}
.g-ranking .rk-theme{background:#ffe14d;border:3px solid #3a0616;border-radius:18px;padding:14px 16px;text-align:center}
.g-ranking .rk-theme .big{font-size:29px}.g-ranking .rk-theme p{font-weight:700;margin-top:4px}
.g-ranking .rk-theme .link{min-height:44px;padding:4px 10px}
.g-ranking .rk-mode{background:var(--soft);color:#1c0a12;text-align:left;width:100%;border:3px solid transparent;padding:9px 14px;border-radius:14px;font-weight:500;line-height:1.3;font-size:16px}
.g-ranking .rk-mode .big{font-size:21px;display:block;margin-bottom:3px}
.g-ranking .rk-mode[aria-checked=true]{background:#3a0616;color:#fff}
.g-ranking .rk-modes{display:grid;gap:8px}
.g-ranking .rk-head{display:flex;justify-content:space-between;gap:12px;font-weight:700;font-size:16px;line-height:1.25}
.g-ranking .rk-head span:last-child{text-align:right;flex:0 0 auto;max-width:42%;overflow-wrap:anywhere}
.g-ranking .rk-deck{position:relative;height:132px;margin-top:26px}
.g-ranking.rk-ten .rk-deck{height:112px}
.g-ranking .rk-card{width:100%;height:100%;background:#ffe14d;color:#3a0616;border:4px solid #3a0616;border-radius:20px;display:flex;align-items:center;justify-content:center;text-align:center;padding:10px 16px;font:400 32px/1.1 Anton,Impact,sans-serif;overflow:hidden;overflow-wrap:anywhere;hyphens:auto}
.g-ranking .rk-card.rk-long{font-size:26px}
.g-ranking .rk-card.rk-roll{background:#fff}
.g-ranking .rk-fly{position:fixed;z-index:20;margin:0;pointer-events:none}
.g-ranking .rk-face{position:absolute;top:-34px;right:18px;width:64px;height:38px;overflow:hidden}
.g-ranking .rk-say{min-height:22px;text-align:center;font-weight:700;font-size:16px;line-height:22px}
.g-ranking .rk-slots{display:grid;gap:7px;list-style:none;margin:0;padding:0}
.g-ranking.rk-ten .rk-slots{grid-template-rows:repeat(5,auto);grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}
.g-ranking .rk-slot{position:relative;width:100%;display:flex;align-items:center;gap:10px;min-height:56px;padding:4px 10px 4px 5px;border-radius:13px;background:rgba(255,255,255,.5);border:2px dashed #3a0616;color:#3a0616;text-align:left;font-weight:700;font-size:18px;line-height:1.15}
.g-ranking.rk-ten .rk-slot{font-size:15px;gap:7px;min-height:58px;padding-right:5px}
.g-ranking .rk-slot>i{flex:none;font:400 23px/42px Anton,Impact,sans-serif;width:42px;height:42px;border-radius:9px;background:#3a0616;color:#fff;text-align:center}
.g-ranking.rk-ten .rk-slot>i{width:32px;font-size:19px;height:42px}
.g-ranking .rk-slot[data-p="0"]>i,.g-ranking .rk-one>i{background:#ffe14d;color:#3a0616;box-shadow:inset 0 0 0 2px #3a0616}
.g-ranking .rk-slot>span{flex:1;overflow-wrap:anywhere;hyphens:auto}
.g-ranking .rk-slot.rk-full{background:#fff;border-style:solid;opacity:1}
.g-ranking .rk-slot.rk-new{background:#ffe14d}
.g-ranking .rk-slot:disabled{cursor:default}.g-ranking .rk-slot:disabled:active{transform:none}
.g-ranking .rk-last{animation:rk-pulse .7s infinite alternate}@keyframes rk-pulse{to{background:#fff}}
.g-ranking .rk-dots{display:flex;flex-wrap:wrap;gap:3px;flex:none;max-width:112px;justify-content:flex-end}
.g-ranking.rk-ten .rk-dots{max-width:60px}
.g-ranking .rk-dot{background:var(--c);color:#fff;border:2px solid #fff;border-radius:50%;width:28px;height:28px;font:700 15px/24px Barlow,Arial,sans-serif;text-align:center;font-style:normal;display:inline-block;flex:none}
.g-ranking .rk-turn{display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700;font-size:19px;min-height:30px;text-align:center}
.g-ranking .rk-turn b{background:var(--c);color:#fff;border-radius:9px;padding:2px 10px}
.g-ranking .rk-deck .btn{height:calc(100% - 5px)}
@media(max-height:690px){.g-ranking{gap:9px!important}.g-ranking .rk-deck,.g-ranking.rk-ten .rk-deck{height:92px}.g-ranking.rk-ten .rk-slot{min-height:54px}.g-ranking .rk-mode{padding:6px 14px}}
.g-ranking .rk-shot{background:#fff;color:#1c0a12;border:4px solid #3a0616;border-radius:22px;overflow:hidden}
.g-ranking .rk-shot header{background:#ffe14d;color:#3a0616;padding:12px 14px;text-align:center;border-bottom:4px solid #3a0616}
.g-ranking .rk-shot header .big{font-size:27px}.g-ranking .rk-shot header p{font-weight:700;font-size:15px;margin-top:3px}
.g-ranking .rk-vs{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;padding:10px;text-align:center}
.g-ranking .rk-vs b{background:var(--c);color:#fff;border-radius:9px;padding:5px 6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g-ranking .rk-vs .rk-pct{font:400 42px/1 Anton,Impact,sans-serif;color:#b0123c}
.g-ranking .rk-tab{display:grid;gap:3px;padding:0 8px 8px;list-style:none;margin:0}
.g-ranking .rk-tab li{display:grid;grid-template-columns:minmax(0,1fr) 34px minmax(0,1fr);align-items:center;gap:6px;text-align:center;font-weight:700;font-size:15px;line-height:1.15;min-height:42px;border-radius:9px;background:#f6eef0;padding:3px 5px}
.g-ranking .rk-tab li>span,.g-ranking .rk-solo li>span{overflow-wrap:anywhere;hyphens:auto}
.g-ranking .rk-tab li.rk-same{background:#b9efc3}
.g-ranking .rk-tab li>i,.g-ranking .rk-solo li>i{font:400 20px/32px Anton,Impact,sans-serif;height:32px;width:34px;border-radius:8px;background:#3a0616;color:#fff}
.g-ranking .rk-solo{display:grid;gap:4px;padding:10px;list-style:none;margin:0}
.g-ranking .rk-solo li{display:flex;align-items:center;gap:12px;background:#f6eef0;border-radius:10px;min-height:42px;padding:4px 10px 4px 5px;font-weight:700;font-size:18px;line-height:1.15}
.g-ranking .rk-solo li>i{flex:none;text-align:center}.g-ranking .rk-solo li>span{flex:1}
.g-ranking .rk-solo .rk-one{font:400 24px/1.1 Anton,Impact,sans-serif;background:#ffe14d;min-height:54px}
.g-ranking .rk-urteil{text-align:center;font-size:22px;margin:0 0 10px}
.g-ranking .rk-note{padding:10px 14px 13px;text-align:center;border-top:3px solid #3a0616;line-height:1.35}
.g-ranking .rk-note .big{display:block;font-size:22px;margin:2px 0 4px}
.g-ranking .chip[aria-pressed=true]{background:var(--c);color:#fff;outline:3px solid #3a0616}
.g-ranking .rk-huge{font:400 min(34vw,140px)/1 Anton,Impact,sans-serif}
`;document.head.append(s)}

// Kleiner Zuschauer, der über die Karte guckt
const FACES={think:'<circle cx="25" cy="17" r="4.500"/><circle cx="43" cy="17" r="4.500"/><path d="M27 31h12" />',shock:'<circle cx="23" cy="16" r="6"/><circle cx="43" cy="16" r="6"/><ellipse cx="33" cy="31" rx="6" ry="7"/>',grin:'<path d="M18 18q6-9 12 0M37 18q6-9 12 0" fill="none"/><path d="M19 25h28q-3 13-14 13t-14-13z"/>',sad:'<circle cx="24" cy="19" r="4"/><circle cx="44" cy="19" r="4"/><path d="M16 11l11-3M52 11l-11-3M24 35q9-8 19 0" fill="none"/>'};
const face=m=>`<svg class="rk-face" viewBox="0 0 66 40" aria-hidden="true"><circle cx="33" cy="34" r="31" fill="#fff" stroke="#3a0616" stroke-width="4"/><g fill="#3a0616" stroke="#3a0616" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round">${FACES[m]}</g></svg>`;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const react=(k,p,n)=>{const end=n-1;
 if(k===end)return p===0?['shock','Ausgerechnet das auf Platz 1!']:p===end?['grin','Passt sogar. Reiner Zufall.']:['sad','Mehr war nicht frei. Pech.'];
 if(k===0&&p===0)return['shock','Sofort Platz 1? Mutig.'];
 if(k===0&&p===end)return['sad','Direkt nach ganz unten. Autsch.'];
 if(k===end-1)return['shock','Nur noch ein Platz. Zittern.'];
 if(p===0)return['grin','Platz 1 ist weg. Für immer.'];
 if(p===end)return['sad','Letzter Platz. Das sitzt.'];
 if(k===0)return['think','Erst mal vorsichtig, was?'];
 return pick([['think','Sicher?'],['think','Das wird noch eng.'],['grin','Steht. Kein Zurück.'],['think','Interessante Wahl.'],['shock','Oh. Echt jetzt?'],['grin','Darüber reden wir noch.'],['think','Hm. Na gut.']])};
const match=(a,b)=>{const n=a.length,d=a.reduce((s,x,i)=>s+Math.abs(x-b[i]),0);return Math.round(100*(1-d/Math.floor(n*n/2)))};
const verdict=p=>p===100?'Ein Gehirn, zwei Körper.':p>=80?'Fast schon unheimlich.':p>=60?'Ihr versteht euch.':p>=40?'Da gibt es Redebedarf.':p>=20?'Zwei verschiedene Planeten.':'Totaler Gegensatz.';

Rabatz.register({id:'ranking',daten:()=>[['Themen',[['ranking',T]]]],title:'Blind-Ranking',tag:'Sofort einsortieren, ohne zu wissen, was noch kommt.',words:'tiktok rangliste sortieren top tier list bewerten',min:2,max:8,color:'#ff8fab',ink:'#3a0616',accent:'#3a0616',on:'#ffffff',
art:`<svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="#3a0616" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M12 194v-34h58v34z" fill="#fff"/><path d="M130 194v-24h58v24z" fill="#fff"/><path d="M70 194v-56h60v56z" fill="#ffe14d"/><path d="M82 138v-30q0-14 18-14t18 14v30z" fill="#1440b8"/><path d="M84 110Q52 112 40 84M116 110q26 0 32-26" fill="none" stroke-width="12"/><circle cx="100" cy="66" r="34" fill="#ffd0a8"/><path d="M66 55q34-9 68 0v18q-34-9-68 0z" fill="#d3142e"/><g class="m" style="--t:rotate(-12deg);--o:133px 64px;--d:1.8s"><path d="M133 57l22-10-5 14 9 9-26 2z" fill="#d3142e"/></g><path d="M68 48q4-24 32-24t32 24q-14-10-24-8-20-2-40 8z" fill="#3a0616"/><ellipse cx="100" cy="86" rx="7" ry="6" fill="#3a0616"/><g class="m" style="--t:translate(3px,-5px) rotate(9deg);--o:36px 84px;--d:3.4s"><rect x="8" y="24" width="48" height="60" rx="8" fill="#fff" transform="rotate(-12 32 54)"/></g></g><g font-family="Anton,Impact,sans-serif" fill="#3a0616" text-anchor="middle"><g class="m" style="--t:translate(3px,-5px) rotate(9deg);--o:36px 84px;--d:3.4s"><text x="33" y="70" font-size="42" transform="rotate(-12 32 54)">?</text></g><text x="100" y="182" font-size="38">1</text><text x="41" y="188" font-size="24">2</text><text x="159" y="191" font-size="19">3</text></g><g fill="#fff"><g class="m" style="--a:m-licht;--l:.2;--d:2.6s"><circle cx="172" cy="30" r="6"/><circle cx="182" cy="98" r="5"/><circle cx="76" cy="14" r="5"/></g></g></svg>`,
rules:['Zu einem Thema kommen Dinge einzeln auf den Tisch.','Tippt sofort auf einen Platz. Was liegt, bleibt liegen.','Keiner weiß, was noch kommt. Also gut pokern.','Vergleichen: Wer denkt wie du? Rate mein Ranking: vorhersagen. Zusammen: diskutieren.'],
start(ctx){
 const root=ctx.root,P=ctx.players,N=P.length;
 const cfg=store.get('ranking.cfg',{});
 let S=ctx.saved,busy=false,skip=null,tok=0,say=null;
 const save=()=>ctx.save(S);
 const newTheme=()=>T.indexOf(draw('ranking',T));
 const th=()=>T[S.t],item=k=>th().i[S.items[k]];
 const later=(f,ms)=>{const t=tok;setTimeout(()=>{if(!ctx.dead&&t===tok)f()},ms)};
 const paint=(html,ten)=>{tok++;busy=false;skip=null;root.classList.toggle('rk-ten',!!ten);root.innerHTML=html;scrollTo(0,0)};
 const deal=()=>{const a=shuffle(th().i.map((_,i)=>i));S.items=a.slice(0,S.n)};
 const setup=()=>{ctx.neu();S={ph:'set',mode:MODES[cfg.mode]?cfg.mode:'a',n:cfg.n===10?10:5,t:newTheme()};save();vSetup()};
 // Neue Partie. Bei „Rate mein Ranking“ beginnt hier auch jede neue Runde.
 const begin=()=>{deal();S.ranks={};S.sel=null;S.shown=0;S.g=null;
  if(S.mode==='c'){S.ph='rank';S.ranks.c=[]}
  else{S.ph='pass';if(S.mode==='a'||!S.ord)S.ord=shuffle(P.map(p=>p.i));if(S.mode==='a'||S.o==null)S.o=0;if(S.mode==='b'&&!S.pts)S.pts=P.map(()=>0)}
  say=null;save();view()};
 const again=()=>{ctx.neu();const{mode,n}=S;S={mode,n,t:newTheme()};begin()};
 const who=()=>P[S.ord[S.o]];
 const key=()=>S.mode==='c'?'c':who().i;
 const themeHTML=x=>`<div class="rk-theme"><div class="big">${esc(th().t)}</div><p>Platz 1: ${esc(th().b)}</p>${x||''}</div>`;
 const dot=i=>`<b class="rk-dot" style="--c:${P[i].color}" title="${esc(P[i].name)}">${esc([...P[i].name][0].toUpperCase())}</b>`;

 function vSetup(){paint(`${themeHTML('<button class="link" data-a="theme">Anderes Thema</button>')}
<div class="rk-modes" role="radiogroup" aria-label="Spielart">${Object.entries(MODES).map(([k,m])=>`<button class="rk-mode" role="radio" data-a="mode" data-v="${k}" aria-checked="${S.mode===k}"><span class="big">${m[0]}</span>${m[1]}</button>`).join('')}</div>
<div class="seg"><button data-a="n" data-v="5" aria-pressed="${S.n===5}" style="flex:1">Schnell: 5 Plätze</button><button data-a="n" data-v="10" aria-pressed="${S.n===10}" style="flex:1">Lang: 10 Plätze</button></div>
<button class="btn" data-a="go">Los geht’s</button>`)}

 const slots=(r,o={})=>{const at=[];r.forEach((p,k)=>at[p]=k);const free=S.n-r.length;
  return`<ol class="rk-slots">${Array.from({length:S.n},(_,p)=>{const f=at[p]!=null;return`<li><button class="rk-slot ${f?'rk-full':''} ${!f&&free===1?'rk-last':''} ${f&&o.neu===at[p]?'rk-new':''}" data-a="slot" data-p="${p}" ${f||o.lock?'disabled':''} aria-label="Platz ${p+1}${f?': '+esc(item(at[p])):', frei'}"><i>${p+1}</i><span>${f?esc(item(at[p])):''}</span><span class="rk-dots" style="flex:none">${o.dots?.[p]||''}</span></button></li>`}).join('')}</ol>`};
 const size=t=>t.length>19?' rk-long':'';
 // Karte rattert wie ein Automat durch Dinge, die nicht drankommen, und stoppt dann. Tipp auf die Karte überspringt.
 const roll=(k,done)=>{const c=root.querySelector('.rk-card'),name=item(k),fin=()=>{if(skip!==fin)return;skip=null;clearInterval(h);c.className='rk-card'+size(name);c.textContent=name;c.setAttribute('aria-label',name);sound.pop();buzz(20);fx.stamp(c);busy=false;done?.()};
  let h;busy=true;skip=fin;if(calm()){fin();return}
  const decoy=shuffle(th().i.filter((_,i)=>!S.items.includes(i)));let j=0;c.classList.add('rk-roll');const t=tok;
  const step=()=>{if(ctx.dead||t!==tok)return clearInterval(h);if(skip!==fin)return;const d=decoy[j%decoy.length];c.className='rk-card rk-roll'+size(d);c.textContent=d;beep(500+j*45,30,'square',.045);
   c.animate([{transform:'translateY(-12px)'},{transform:'none'}],{duration:60});if(++j>10)fin()};
  step();h=setInterval(step,70)};
 // Karte fliegt auf Platz p, dann then()
 const fly=(p,then)=>{busy=true;const c=root.querySelector('.rk-card'),s=root.querySelector(`[data-p="${p}"]`);
  if(calm()||!c||!s)return then();
  const a=c.getBoundingClientRect(),b=s.getBoundingClientRect(),f=c.cloneNode(true);f.classList.add('rk-fly');Object.assign(f.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',transformOrigin:'0 0'});
  root.append(f);c.style.visibility='hidden';beep(300,160,'triangle',.1);
  const z=Math.min(b.width/a.width,1),y=b.height/a.height;
  f.animate([{transform:'none'},{transform:`translate(${(b.left-a.left)*.4}px,${(b.top-a.top)*.35-16}px) scale(${(1+z)/2},${(1+y)/2}) rotate(-4deg)`,offset:.45},{transform:`translate(${b.left-a.left}px,${b.top-a.top}px) scale(${z},${y})`}],{duration:270,easing:'ease-in',fill:'forwards'});
  later(then,265)};
 const land=p=>{const s=root.querySelector(`[data-p="${p}"]`);fx.pop(s);buzz(35);beep(150,90,'triangle',.22)};

 function vPass(){tok++;busy=false;root.classList.remove('rk-ten');
  const p=who(),n=S.ranks[p.i]?.length||0;
  ctx.pass(p.name,()=>{S.ranks[p.i]??=[];S.ph='rank';say=null;save();vRank()},n?'Dein Ranking geht da weiter, wo du warst. Die anderen gucken weg.':`Du rankst heimlich: ${th().t}. Die anderen gucken weg.`)}
 function vRank(neu){const r=S.ranks[key()],k=r.length,end=k===S.n;
  const head=`<div class="rk-head"><span>${esc(th().t)}<br>Platz 1: ${esc(th().b)}</span><span>${S.mode==='c'?'Alle zusammen':esc(who().name)}<br>${Math.min(k+1,S.n)} von ${S.n}</span></div>`;
  if(end){const last=S.mode!=='a'||S.o===N-1;
   paint(`${head}<h2 class="center" style="font-size:30px">${S.mode==='c'?'Fertig gestritten':'Dein Ranking steht'}</h2>${slots(r,{neu,lock:1})}<p class="rk-say">${say?.[1]||''}</p><button class="btn" data-a="done">${S.mode==='c'?'Ergebnis zeigen':S.mode==='b'?'Verdecken und raten lassen':last?'Verdecken und vergleichen':'Verdecken und weitergeben'}</button>`,S.n===10);
  }else{paint(`${head}<div class="rk-deck">${face(say?.[0]||'think')}<div class="rk-card" data-a="skip" aria-live="polite"></div></div><p class="rk-say">${say?.[1]||(k?'':'Tippt auf einen Platz. Es gibt kein Zurück.').replace('Tippt',S.mode==='c'?'Tippt':'Tipp')}</p>${slots(r)}`,S.n===10);roll(k)}
  if(neu!=null)land(r[neu])}
 function place(p){const r=S.ranks[key()],k=r.length;if(r.includes(p)||k>=S.n)return;
  r.push(p);say=react(k,p,S.n);save();fly(p,()=>vRank(k))}

 // Vergleich im Duell
 function vCmp(){ctx.ergebnis(null);
  if(!S.shown){paint(`<div class="fill center"><h2>Wie ähnlich tickt ihr?</h2><div class="rk-huge" aria-hidden="true">??</div><p class="hint">${esc(th().t)}</p></div>`);
   const el=root.querySelector('.rk-huge'),t=tok;sound.drum(1500);
   const h=calm()?0:setInterval(()=>{if(ctx.dead||t!==tok)return clearInterval(h);el.textContent=Math.floor(Math.random()*90+10)},80);
   later(()=>{clearInterval(h);S.shown=1;save();vCmp2(1)},1550)}
  else vCmp2()}
 function vCmp2(first){const R=S.ranks,pairs=[];for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)pairs.push([a,b,match(R[a],R[b])]);pairs.sort((x,y)=>y[2]-x[2]);
  S.sel??=pairs[0].slice(0,2);const[a,b]=S.sel,pc=match(R[a],R[b]);
  const at=(i,p)=>item(R[i].indexOf(p));
  const df=S.items.map((_,k)=>Math.abs(R[a][k]-R[b][k])),m=Math.max(...df),wk=df.indexOf(m);
  let extra='';
  if(N>2){const av=S.items.map((_,k)=>[k,P.reduce((s,p)=>s+R[p.i][k],0)]).sort((x,y)=>x[1]-y[1]||x[0]-y[0]);
   let sp=[-1];S.items.forEach((_,k)=>{const v=P.map(p=>R[p.i][k]),hi=Math.max(...v),lo=Math.min(...v);if(hi-lo>sp[0])sp=[hi-lo,k,P[v.indexOf(lo)].name,lo,P[v.indexOf(hi)].name,hi]});
   const lo=pairs[pairs.length-1];
   extra=`<div class="rk-shot"><header><div class="big">Euer Ranking zusammen</div><p>${esc(th().t)}</p></header><ol class="rk-solo">${av.map(([k],p)=>`<li class="${p?'':'rk-one'}"><i>${p+1}</i><span>${esc(item(k))}</span></li>`).join('')}</ol>
<div class="rk-note">Am ähnlichsten: <b>${esc(P[pairs[0][0]].name)} und ${esc(P[pairs[0][1]].name)}</b>, ${pairs[0][2]} %<br>Am weitesten auseinander: <b>${esc(P[lo[0]].name)} und ${esc(P[lo[1]].name)}</b>, ${lo[2]} %${sp[0]?`<br>Größter Streit der Runde: <b>${esc(item(sp[1]))}</b>. ${esc(sp[2])} sagt Platz ${sp[3]+1}, ${esc(sp[4])} Platz ${sp[5]+1}.`:''}</div></div>`}
  paint(`${N>2?`<p class="hint center">Tippt zwei Namen an und vergleicht sie.</p><div class="chips" style="justify-content:center">${P.map(p=>`<button class="chip" data-a="sel" data-v="${p.i}" style="--c:${p.color}" aria-pressed="${S.sel.includes(p.i)}">${esc(p.name)}</button>`).join('')}</div>`:''}
<div class="rk-shot"><header><div class="big">${esc(th().t)}</div><p>Platz 1: ${esc(th().b)}</p></header>
<div class="rk-vs"><b style="--c:${P[a].color}">${esc(P[a].name)}</b><span class="rk-pct">${pc} %</span><b style="--c:${P[b].color}">${esc(P[b].name)}</b></div><p class="big rk-urteil">${verdict(pc)}</p>
<ol class="rk-tab" ${pc<40?'data-still':''}>${S.items.map((_,p)=>{const x=at(a,p),y=at(b,p);return`<li class="${x===y?'rk-same':''}"><span>${esc(x)}</span><i>${p+1}</i><span>${esc(y)}</span></li>`}).join('')}</ol>
<div class="rk-note">${m===1?'Kein echter Streit. Ihr habt nur Nachbarn vertauscht.':m?`Größter Streitpunkt: <b>${esc(item(wk))}</b><br>${esc(P[a].name)} sagt Platz ${R[a][wk]+1}, ${esc(P[b].name)} Platz ${R[b][wk]+1}.`:'Kein einziger Streitpunkt. Habt ihr geschummelt?'}</div></div>${extra}${END}`);
  if(first){const e=root.querySelector('.rk-pct');fx.count(e,pc,x=>Math.round(x)+' %',900);fx.stamp(root.querySelector('.rk-shot'))}}
 const END=`<button class="btn" data-a="again">Nochmal</button><button class="btn2" data-a="exit">Anderes Spiel</button>`;

 function vTeam(){ctx.ergebnis(null);const r=S.ranks.c;paint(`<div class="rk-shot"><header><div class="big">${esc(th().t)}</div><p>Platz 1: ${esc(th().b)}</p></header><ol class="rk-solo">${S.items.map((_,p)=>`<li class="${p?'':'rk-one'}"><i>${p+1}</i><span>${esc(item(r.indexOf(p)))}</span></li>`).join('')}</ol><div class="rk-note"><b>Blind gerankt von</b><br>${P.map(p=>esc(p.name)).join(', ')}</div></div>${END}`)}

 // Rate mein Ranking
 const guessers=()=>{const g=P.map(p=>p.i).filter(i=>i!==who().i),s=S.g.k%g.length;return[...g.slice(s),...g.slice(0,s)]};
 const gain=i=>{const r=S.ranks[who().i][S.g.k],d=Math.abs(S.g.tips[i]-r);return d===0?2:d===1?1:0};
 function vIntro(){paint(`<div class="fill center"><p class="big" style="font-size:26px">${esc(who().name)} hat gerankt</p><h2>Handy in die Mitte</h2>${themeHTML()}<p>Wo hat ${esc(who().name)} jede Karte hingelegt? Volltreffer 2 Punkte, einen Platz daneben 1 Punkt.</p><p><b>${esc(who().name)}: Pokerface!</b></p></div><button class="btn" data-a="guess">Wir raten</button>`)}
 function vGuess(o={}){const G=S.g,r=S.ranks[who().i],k=G.k,left=guessers().filter(i=>G.tips[i]==null),turn=left[0],last=k===S.n-1,open=G.rev;
  const dots=[];for(const i in G.tips)(dots[G.tips[i]]??='',dots[G.tips[i]]+=dot(+i));
  const hit=open&&!last?guessers().filter(i=>gain(i)===2):[];
  const nah=open&&!last?guessers().filter(i=>gain(i)===1):[];
  const nm=l=>l.map(i=>esc(P[i].name)).join(', ');
  const line=open?(last?'Der letzte Platz ergibt sich von selbst.':hit.length?`Volltreffer: ${nm(hit)}!${nah.length?` Knapp: ${nm(nah)}.`:''}`:nah.length?`Knapp daneben: ${nm(nah)}.`:'Komplett daneben. Alle.')
   :turn!=null?`<b style="--c:${P[turn].color}">${esc(P[turn].name)}</b> tippt`:last?'Letzte Karte':'Wo liegt es wirklich?';
  paint(`<div class="rk-head"><span>${esc(th().t)}<br>Platz 1: ${esc(th().b)}</span><span>Ranking von ${esc(who().name)}<br>${k+1} von ${S.n}</span></div>
<div class="rk-deck">${face(open?(last||hit.length?'grin':nah.length?'think':'sad'):turn==null?'shock':'think')}${open?`<button class="btn" data-a="next">${last?'Zum Punktestand':'Nächste Karte'}</button>`:`<div class="rk-card${size(item(k))}" data-a="skip" aria-live="polite">${esc(item(k))}</div>`}</div><p class="rk-turn" role="status"><span>${line}</span></p>
${slots(r.slice(0,open?k+1:k),{dots,lock:open||turn==null,neu:open?k:null})}`,S.n===10);
  if(o.roll)roll(k,()=>{if(last)reveal()});
  else if(!open&&turn==null)reveal();
  if(o.tip!=null)land(o.tip)}
 // Trommelwirbel, dann fliegt die Karte auf den echten Platz
 function reveal(){busy=true;const G=S.g,p=S.ranks[who().i][G.k],last=G.k===S.n-1;if(!last)sound.drum(900);
  later(()=>fly(p,()=>{if(!last)guessers().forEach(i=>S.pts[i]+=gain(i));G.rev=1;const best=last?0:Math.max(...guessers().map(gain));save();vGuess();land(p);
   if(!last){if(best===2)sound.good();else if(!best){sound.bad();fx.shake(root.querySelector('.rk-slots'))}}}),last?500:950)}
 function vScore(){const fin=S.o>=N-1||S.stop,l=[...P].sort((a,b)=>S.pts[b.i]-S.pts[a.i]),top=S.pts[l[0].i],w=l.filter(p=>S.pts[p.i]===top);voll=S.o>=N-1,duo=N===2&&voll,sum=S.pts.reduce((a,b)=>a+b,0),mx=4*(S.n-1),med=['Gold','Silber','Bronze'].find((_,i)=>sum/mx>=[.7,.5,.3][i]),namen=w.length>1?w.slice(0,-1).map(p=>esc(p.name)).join(', ')+' und '+esc(w.at(-1).name):esc(w[0].name);if(fin)ctx.ergebnis(voll&&!duo?P.map(p=>S.pts[p.i]):null);
  paint(`<h2 class="center">${fin?duo?med?med+'!':'Ihr seid euch noch ein Rätsel':!voll?'Kleine Runde':w.length>1?'Gleichstand!':`${esc(w[0].name)} gewinnt`:'Zwischenstand'}</h2>${fin?`<p class="center">${duo?`Zusammen ${sum} von ${mx} Punkten.`:!voll?'Nicht alle haben gerankt. Darum gibt es keine Partypunkte.':w.length>1?namen+' lesen gleich gut Gedanken.':'Kennt euch erschreckend gut.'}</p>`:''}
<div class="rk-shot"><header><div class="big">Wer kennt wen?</div><p>Volltreffer 2, knapp daneben 1</p></header><ol class="rk-solo">${l.map(p=>{const pl=l.findIndex(q=>S.pts[q.i]===S.pts[p.i]);return`<li class="${pl||!top?'':'rk-one'}"><i>${pl+1}</i><span>${esc(p.name)}</span><b class="big rk-p" data-n="${S.pts[p.i]}">${S.pts[p.i]}</b></li>`}).join('')}</ol></div>
${fin?END:`<div class="fill" style="flex:1"></div><p class="center">Als Nächstes rankt <b>${esc(P[S.ord[S.o+1]].name)}</b>, mit neuem Thema.</p><button class="btn" data-a="round">Weiter</button><button class="link" data-a="stop" style="min-height:44px">Hier aufhören</button>`}`);
  root.querySelectorAll('.rk-p').forEach(e=>fx.count(e,+e.dataset.n,x=>Math.round(x),700))}

 const view=()=>({set:vSetup,pass:vPass,rank:()=>vRank(),cmp:vCmp,team:vTeam,intro:vIntro,guess:()=>vGuess(),score:vScore})[S.ph]();
 root.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||ctx.dead)return;const a=b.dataset.a,v=b.dataset.v;
  if(a==='skip')return skip?.();if(a==='slot'&&busy)return;
  if(a==='theme'){S.t=newTheme();save();vSetup();fx.pop(root.querySelector('.rk-theme'));sound.pop()}
  else if(a==='mode'||a==='n'){if(a==='n')S.n=+v;else S.mode=v;cfg.mode=S.mode;cfg.n=S.n;store.set('ranking.cfg',cfg);save();vSetup()}
  else if(a==='go')begin();
  else if(a==='slot'){const p=+b.dataset.p;
   if(S.ph==='rank')place(p);
   else if(S.ph==='guess'&&!S.g.rev){const t=guessers().find(i=>S.g.tips[i]==null);if(t==null)return;S.g.tips[t]=p;save();vGuess({tip:p});
    if(guessers().some(i=>S.g.tips[i]==null)){busy=true;later(()=>busy=false,300)}}}
  else if(a==='done'){if(S.mode==='c')S.ph='team';else if(S.mode==='b')S.ph='intro';else if(S.o<N-1){S.o++;S.ph='pass'}else S.ph='cmp';say=null;save();view()}
  else if(a==='sel'){const i=+v;if(S.sel.includes(i))return;S.sel=[S.sel[1],i];save();vCmp2()}
  else if(a==='guess'){S.ph='guess';S.g={k:0,tips:{},rev:0};save();vGuess({roll:1})}
  else if(a==='next'){if(S.g.k>=S.n-1){S.ph='score';save();vScore()}else{S.g={k:S.g.k+1,tips:{},rev:0};save();vGuess({roll:1})}}
  else if(a==='round'){S.o++;S.t=newTheme();begin()}
  else if(a==='stop'){S.stop=1;save();vScore()}
  else if(a==='again')again();
  else if(a==='set')setup();
  else if(a==='exit')ctx.exit()});
 // Nach dem Neuladen: heimliche Rankings wieder hinter den Weitergeben-Bildschirm
 if(!S)return setup();
 if(S.ph==='rank'&&S.mode!=='c')S.ph='pass';
 view()}});
})();
