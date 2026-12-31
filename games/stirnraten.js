// Stirnraten: Handy an die Stirn, die Runde erklärt, eine Person rät.
(()=>{
const {esc,draw,sound,beep,buzz,store}=Rabatz;
const P=(id,name,how,words)=>({id,name,how,words:words.split('|')});
const ERK='Erklären, ohne das Wort zu sagen';
const PACKS=[
P('tiere','Tiere',ERK,'Faultier|Nacktmull|Pinguin|Giraffe|Chamäleon|Waschbär|Seepferdchen|Stinktier|Känguru|Ameisenbär|Flamingo|Tintenfisch|Maulwurf|Gottesanbeterin|Eichhörnchen|Schnabeltier|Regenwurm|Krokodil|Papagei|Igel|Qualle|Elefant|Erdmännchen|Schildkröte|Stechmücke|Pfau|Nilpferd|Hummel|Wildschwein|Kugelfisch|Lama|Fledermaus|Glühwürmchen|Dackel|Storch|Tausendfüßler|Eisbär|Koala|Specht|Kaulquappe|Orang-Utan|Hamster|Einsiedlerkrebs|Truthahn|Schnecke|Vogelspinne|Zebra|Nashorn|Biber|Dachs|Frettchen|Meerschweinchen|Hai|Delfin|Blauwal|Seestern|Hummer|Oktopus|Pelikan|Strauß|Kolibri|Uhu|Kuckuck|Schwan|Gans|Pute|Ziegenbock|Esel|Pony|Kamel|Alpaka|Elch|Rentier|Reh|Fuchs|Wolf|Luchs|Gepard|Tiger|Gorilla|Schimpanse|Panda|Tasmanischer Teufel|Wombat|Leguan|Gecko|Klapperschlange|Frosch|Ameise|Marienkäfer|Libelle|Heuschrecke|Zecke|Mistkäfer|Piranha|Goldfisch|Aal|Walross|Seelöwe|Mammut'),
P('pantomime','Pantomime','Nur vorspielen, kein Ton','Zähne putzen|Einparken|Zwiebeln schneiden|Bettdecke beziehen|Selfie machen|Angeln|Auf Lego treten|Pizza backen|Rückwärts laufen|Seil springen|Fenster putzen|Im Stau stehen|Baby wickeln|Kaugummi am Schuh|Schlittschuh laufen|Mücke jagen|Regenschirm im Sturm|Brille suchen|Haare föhnen|Koffer zudrücken|Kuh melken|Luftgitarre spielen|Torwart beim Elfmeter|Gewichte heben|Roboter|Schlafwandeln|Wäsche aufhängen|Heißer Kaffee|Einrad fahren|Hund Gassi führen|Schneemann bauen|Tapezieren|Im Aufzug feststecken|Orchester dirigieren|Hula-Hoop|Nagel einschlagen|Spaghetti essen|Niesen|Schlange beschwören|Kajak fahren|Marionette|Zitrone essen|Mumie|Über einen Zaun klettern|Glühbirne wechseln|Zeitlupe|Zahnseide benutzen|Kirschkerne spucken|Tür mit dem Ellbogen öffnen|Schuhe binden|Krawatte binden|Wackelige Leiter|Tauziehen|Auto anschieben|Sandburg bauen|Drachen steigen lassen|Kekse ausstechen|Ein Ei balancieren|Heimlich naschen|Wecker ausschalten|In den Spiegel schauen|Im Bus festhalten|Suppe zu heiß|Fliege im Mund|Lippenstift auftragen|Rasieren|Nägel lackieren|Kontaktlinse suchen|Akku leer|Karte falsch herum halten|Fahrstuhl fahren|Marathon im Ziel|Skilift|Surfen|Golf spielen|Tennis|Boxkampf|Ballett|Breakdance|Tango tanzen|Trommeln|Geige spielen|Zaubertrick|Unsichtbare Wand|Astronaut|Zombie|Känguru|Hahn|Affe|Katze beim Putzen|Schwimmen im Trockenen|Tauchen|Ertappt werden|Verliebt sein|Muskeln zeigen|Müde Eltern|Pflaster abreißen|Luftballon aufblasen'),
P('berufe','Berufe',ERK,'Feuerwehrmann|Zahnärztin|Dachdecker|Hebamme|Pilotin|Schornsteinfeger|Konditorin|Busfahrer|Richterin|Tierpfleger|Lokführerin|Bademeister|Friseur|Imkerin|Müllmann|Astronautin|Fahrlehrer|Hausmeister|Dolmetscherin|Clown|Briefträger|Archäologin|Fluglotse|Gärtnerin|Metzger|Optikerin|Detektiv|Bestatterin|Kellner|Chirurgin|Stuntman|Schiedsrichterin|Zauberer|Tätowiererin|Maurer|Souffleuse|Leuchtturmwärter|Bäckerin|Steuerberater|Tanzlehrerin|Elektriker|Taucherin|Türsteher|Bibliothekarin|Schäfer|Komponistin|Makler|Meteorologin|Ärztin|Krankenpfleger|Polizistin|Koch|Lehrerin|Erzieher|Klempner|Schreinerin|Fliesenleger|Malerin|Schauspieler|Regisseurin|Sänger|Model|Fotografin|Journalist|Nachrichtensprecherin|Moderator|Schriftstellerin|Verleger|Bürgermeisterin|Bundeskanzler|Rechtsanwältin|Notar|Bankräuber|Bankkauffrau|Fischerin|Kapitän|Matrose|Landwirtin|Winzer|Brauerin|Barista|Sommelier|Floristin|Jäger|Försterin|Goldschmied|Uhrmacherin|Schuster|Schneiderin|Hufschmied|Spieleentwickler|Programmiererin|Mathematiker|Chemikerin|Postbotin|Taxifahrer|Kranführerin|Stewardess|Skilehrer|Hundetrainerin|Museumswärter|Synchronsprecherin'),
P('figuren','Figuren',ERK,'Rotkäppchen|Sherlock Holmes|Kleopatra|Pinocchio|Dracula|Napoleon|Robin Hood|Frankensteins Monster|Rumpelstilzchen|Albert Einstein|Peter Pan|Aschenputtel|Julius Cäsar|Baron Münchhausen|Der Osterhase|Mozart|Rapunzel|Zorro|Leonardo da Vinci|Käpt’n Ahab|Schneewittchen|Der gestiefelte Kater|Beethoven|Marie Curie|Alice im Wunderland|Frau Holle|Christoph Kolumbus|Medusa|Herkules|Till Eulenspiegel|Die Zahnfee|Romeo und Julia|Tarzan|Don Quijote|Zeus|Der Froschkönig|Johanna von Orléans|Mona Lisa|Hänsel und Gretel|Das Sandmännchen|Ludwig XIV.|Aladin|König Artus|Merlin|Robinson Crusoe|Der Weihnachtsmann|Tutanchamun|Vincent van Gogh|Dornröschen|Schneekönigin|Der böse Wolf|Die sieben Zwerge|Das tapfere Schneiderlein|Pippi Langstrumpf|Karlsson vom Dach|Pumuckl|Räuber Hotzenplotz|Die kleine Hexe|Mogli|Winnetou|Gulliver|Kapitän Nemo|Dr. Jekyll und Mr. Hyde|Der Glöckner von Notre-Dame|Das Phantom der Oper|Meerjungfrau|Werwolf|Yeti|Das Ungeheuer von Loch Ness|Poseidon|Aphrodite|Odysseus|Achilles|Sphinx|Nofretete|Alexander der Große|Karl der Große|Martin Luther|Johannes Gutenberg|Goethe|Schiller|Shakespeare|Isaac Newton|Charles Darwin|Galileo Galilei|Neil Armstrong|Mahatma Gandhi|Queen Elizabeth|Kaiserin Sissi|Friedrich der Große|Pablo Picasso|Frida Kahlo|Johann Sebastian Bach|Charlie Chaplin|Marilyn Monroe|Elvis Presley|Störtebeker|Wilhelm Tell|Der Sensenmann|Amor|Knecht Ruprecht'),
P('essen','Essen',ERK,'Currywurst|Spaghettieis|Kartoffelpuffer|Sauerkraut|Wassermelone|Döner|Käsefondue|Schwarzwälder Kirschtorte|Rührei|Zuckerwatte|Knoblauchbrot|Sushi|Gummibärchen|Milchreis|Brezel|Avocado|Maultaschen|Pfannkuchen|Senf|Rosenkohl|Popcorn|Lasagne|Leberkäse|Kokosnuss|Tiramisu|Spiegelei|Ananas|Fischstäbchen|Apfelstrudel|Chili con Carne|Marmelade|Radieschen|Raclette|Grießbrei|Blumenkohl|Bratapfel|Falafel|Erdnussbutter|Toast Hawaii|Lebkuchen|Gulasch|Nudelsalat|Essiggurke|Götterspeise|Croissant|Spargel|Honig|Schnitzel|Bratwurst|Käsespätzle|Kaiserschmarrn|Rote Grütze|Germknödel|Kartoffelsalat|Laugenstange|Weißwurst|Rollmops|Labskaus|Pizza Hawaii|Spaghetti Bolognese|Ravioli|Risotto|Gnocchi|Paella|Tacos|Burrito|Nachos|Hamburger|Hotdog|Chicken Nuggets|Pommes|Mayonnaise|Ketchup|Tzatziki|Gyros|Baklava|Hummus|Currysuppe|Frühlingsrolle|Glückskeks|Ramen|Wasabi|Omelett|Porridge|Müsli|Schokobrunnen|Donut|Waffel|Berliner|Bienenstich|Käsekuchen|Macarons|Marzipankartoffel|Lakritz|Brausepulver|Kaugummi|Mango|Granatapfel|Rhabarber|Aubergine|Zucchini|Meerrettich|Knoblauch|Austern|Kaviar'),
P('geraeusche','Geräusche','Nur Töne, keine Wörter','Wecker|Motorsäge|Alte Tür|Katze|Dampflok|Staubsauger|Schnarchen|Hubschrauber|Kaffeemaschine|Wasserhahn tropft|Huhn|Zahnarztbohrer|Polizeisirene|Gewitter|Pupskissen|Pferd im Galopp|Mücke|Laubbläser|Schluckauf|Feuerwerk|Wolf|Tastatur|Rennwagen|Trommelwirbel|Baby|Esel|Luftballon platzt|Toilettenspülung|Biene|Handy vibriert|Presslufthammer|Eule|Moped|Gurgeln|Kuckucksuhr|Sprudelflasche|Schlange|Rasenmäher|Kirchenglocke|Geist|Schaf|Trompete|Roboter|Affe|Ente|Bohrmaschine|Drucker|Kassenpiepen|Chipstüte|Kuh|Schwein|Frosch|Hahn|Löwe|Elefant|Möwe|Papagei|Hund träumt|Grille|Specht|Zug bremst|Formel-1-Auto|Schiffshorn|Fahrradklingel|Hupe im Stau|Flugzeugstart|Raumschiff|Laserschwert|Zauberstab|Spielautomat|Fotoapparat|Mikrowelle fertig|Wasserkocher|Föhn|Waschmaschine schleudert|Tür fällt zu|Knarrende Treppe|Schlüsselbund|Reißverschluss|Klettverschluss|Zähneputzen|Niesen|Husten|Rülpser|Kuss|Suppe schlürfen|Knäckebrot|Popcorn|Sektkorken|Schlagzeug|Geigenanfänger|E-Gitarre|Beatbox|Opernsängerin|Jodeln|Wind|Meeresrauschen|Regen|Lagerfeuer|Zombie|Drache|Dinosaurier|Hexe lacht|Weihnachtsmann|Durchsage am Bahnhof'),
P('sport','Sport',ERK,'Elfmeter|Stabhochsprung|Synchronschwimmen|Curling|Tischtennis|Marathon|Sumoringen|Bogenschießen|Skispringen|Minigolf|Eigentor|Purzelbaum|Trampolin|Wasserball|Schach|Boxhandschuh|Handstand|Beachvolleyball|Hürdenlauf|Kegeln|Fechten|Staffellauf|Bankdrücken|Rodeln|Siegerehrung|Eiskunstlauf|Dart|Tauziehen|Formel 1|Hammerwerfen|Judo|Seitenstechen|Surfen|Klettern|Trillerpfeife|Badminton|Rudern|Fallschirmspringen|Yoga|Biathlon|Völkerball|Polo|Freistoß|Reckturnen|Muskelkater|Skateboard|Tour de France|Torwart|Abseits|Rote Karte|Halbzeit|Verlängerung|Fallrückzieher|Stadionwelle|Maskottchen|Trikottausch|Medaille|Doping|Cheerleader|Liegestütz|Kniebeuge|Hampelmann|Laufband|Hantel|Springseil|Pilates|Kickboxen|Karate|Ringen|Armdrücken|Golf|Tennis|Squash|Billard|Bowling|Basketball|Handball|Volleyball|Eishockey|Rugby|Football|Baseball|Cricket|Schlittschuhlaufen|Snowboard|Skilanglauf|Bobfahren|Slalom|Kitesurfen|Tauchen|Turmspringen|Rückenschwimmen|Kanu|Segeln|Reiten|Dreisprung|Kugelstoßen|Speerwerfen|Hochsprung|Triathlon|Kunstradfahren|Parkour|Bungeesprung|Sackhüpfen|Eierlauf|Federball'),
P('dinge','Gegenstände',ERK,'Korkenzieher|Klobürste|Luftmatratze|Nudelsieb|Akkuschrauber|Gießkanne|Wäscheklammer|Taschenlampe|Büroklammer|Toaster|Regenschirm|Zollstock|Schneekugel|Fernbedienung|Bügeleisen|Nussknacker|Schubkarre|Wärmflasche|Sonnenbrille|Wasserwaage|Heißluftballon|Kaktus|Spülmaschine|Hängematte|Pinzette|Kopfhörer|Kuckucksuhr|Reißverschluss|Briefmarke|Feuerlöscher|Lockenwickler|Kühlschrankmagnet|Zahnseide|Gummistiefel|Globus|Pfeffermühle|Einkaufswagen|Fliegenklatsche|Mausefalle|Stehlampe|Schnürsenkel|Knoblauchpresse|Ladekabel|Hüpfburg|Lupe|Teppich|Eieruhr|Salatschleuder|Wecker|Zahnbürste|Handtuch|Seife|Duschvorhang|Föhn|Kamm|Nagelschere|Pflaster|Thermometer|Kerze|Streichholz|Feuerzeug|Dosenöffner|Schneebesen|Kochlöffel|Bratpfanne|Mikrowelle|Backblech|Eiswürfel|Strohhalm|Flaschenöffner|Serviette|Tischdecke|Kissen|Bettdecke|Kleiderbügel|Wäschekorb|Staubsauger|Besen|Putzlappen|Mülleimer|Leiter|Hammer|Schraubenzieher|Säge|Nagel|Klebeband|Schere|Locher|Tacker|Lineal|Anspitzer|Rucksack|Geldbörse|Schlüsselbund|Türklingel|Briefkasten|Rasenmäher|Gartenschlauch|Vogelhaus|Fernglas|Kompass|Wanderschuh|Schlitten|Skateboard|Würfel|Trommel'),
P('deutschland','Deutschland',ERK,'Brandenburger Tor|Oktoberfest|Strandkorb|Kölner Dom|Autobahn|Pfandflasche|Schwarzwald|Gartenzwerg|Schrebergarten|Schloss Neuschwanstein|Reeperbahn|Weihnachtsmarkt|Lederhose|Tatort|Ostsee|Berliner Mauer|Spargelzeit|Hamburger Hafen|Kehrwoche|Karneval|Zugspitze|Bielefeld|Mülltrennung|Loreley|Fernsehturm|Freibadpommes|Rügen|Schultüte|Bodensee|Abendbrot|TÜV|Bundestag|Lüneburger Heide|Bockwurst|Wattwanderung|Maibaum|Spreewald|Ruhrgebiet|Dirndl|Flohmarkt|Sächsische Schweiz|Semperoper|Bremer Stadtmusikanten|Bollerwagen|Feierabend|Harz|Handtuch auf der Liege|Sylt|Reichstag|Checkpoint Charlie|Elbphilharmonie|Miniatur Wunderland|Fischmarkt|Europa-Park|Nürburgring|Bundesliga|Wacken|Nordsee|Helgoland|Mosel|Rhein|Elbe|Donau|Eifel|Allgäu|Kuckucksuhr|Dresdner Stollen|Nürnberger Lebkuchen|Frankfurter Würstchen|Berliner Schnauze|Moin|Servus|Kaffee und Kuchen|Stammtisch|Kleingartenverein|Kaffeefahrt|Butterfahrt|Bausparvertrag|GEZ|Finanzamt|Bürgeramt|Personalausweis|Führerschein|Tempolimit|Stau auf der A8|Deutsche Bahn|Schützenfest|Kirmes|Rosenmontag|Kamelle|Osterfeuer|Tanz in den Mai|Grillen am Vatertag|Dinner for One|Bleigießen|Adventskranz|Nikolausstiefel|Christkind|Tag der Deutschen Einheit|Trabi|Grenzstein|Bergwerk|Fachwerkhaus|Burg Hohenzollern|Raststätte|Jägerzaun'),
P('reise','Reise',ERK,'Eiffelturm|Sonnenbrand|Pyramiden|Reisepass|Venedig|Campingplatz|Freiheitsstatue|Jetlag|Niagarafälle|Sagrada Família|Kreuzfahrt|Chinesische Mauer|Ägypten|Handgepäck|Schiefer Turm von Pisa|Antarktis|Zelt|Big Ben|Safari|Hawaii|Kolosseum|Tokio|Wohnmobil|Mount Everest|Island|Postkarte|Bermudadreieck|Amazonas|Las Vegas|Rucksack|Stonehenge|Hotelfrühstück|Sydney|Sahara|Jugendherberge|Griechenland|Taj Mahal|Seekrank|Amsterdam|Schnorcheln|Mexiko|Akropolis|Skipiste|Machu Picchu|Souvenir|Schweiz|Reiseführer|Äquator|Flughafen|Koffer|Sicherheitskontrolle|Boardingpass|Notausgang|Schwimmweste|Tomatensaft|Turbulenzen|Zoll|Reisebus|Nachtzug|Anhalter|Straßenkarte|Navi|Mietwagen|Tankstelle|Fähre|Rettungsboot|Hafen|Leuchtturm|Sandburg|Sonnenschirm|Sonnencreme|Luftmatratze|Muschel|Flaschenpost|Strandverkäufer|Animateur|All-inclusive|Minibar|Zimmerservice|Bitte nicht stören|Rezeption|Kofferband|Stadtrundfahrt|Museum|Gondel|Tuk-Tuk|Kamelritt|Oase|Dschungel|Vulkan|Gletscher|Iglu|Fjord|Wüste|Polarlicht|Grand Canyon|Golden Gate Bridge|Times Square|Hollywood|Paris|Rom|London|New York|Mallorca|Türkei|Australien|Panamakanal'),
P('schule','Schulzeit',ERK,'Spickzettel|Große Pause|Hausaufgaben|Klassenfahrt|Radiergummi|Pausenbrot|Elternabend|Bundesjugendspiele|Tafelschwamm|Hitzefrei|Mathearbeit|Zeugnis|Nachsitzen|Schulbus|Vertretungsstunde|Periodensystem|Turnbeutel|Klassenclown|Overheadprojektor|Zirkel|Diktat|Abschlussball|Sitzenbleiben|Schulkiosk|Referat|Klassensprecher|Blockflöte|Einmaleins|Füller|Poesiealbum|Sommerferien|Pausenaufsicht|Geodreieck|Schulgong|Lehrerzimmer|Fundkiste|Gruppenarbeit|Schulchor|Einschulung|Stundenplan|Bunsenbrenner|Schülerzeitung|Eselsohr|Tintenkiller|Kreide|Strafarbeit|Sporthalle|Klassenbuch|Tafel|Lehrerpult|Schulhof|Klettergerüst|Schulranzen|Federmappe|Lineal|Buntstift|Heft vergessen|Mündliche Note|Abfragen|Melden|Vorlesen|Gedicht aufsagen|Vokabeltest|Englischbuch|Bruchrechnen|Satz des Pythagoras|Kopfrechnen|Erdkunde|Atlas|Skelett im Biosaal|Chemieunfall|Sportunterricht|Völkerball|Seilklettern|Letzter gewählt|Schwimmunterricht|Seepferdchen|Schullandheim|Wandertag|Museum mit der Klasse|Schülerlotse|Hausmeister|Direktor|Referendarin|Lieblingslehrer|Elternsprechtag|Blauer Brief|Attest|Schwänzen|Feueralarm|Freistunde|Schließfach|Mensa|Kakao|Schultheater|Projektwoche|Schulfest|Abitur|Abistreich|Klassenfoto|Klassentreffen|Papierflieger|Zettelchen|Kaugummi unterm Tisch'),
P('alltag','Alltag',ERK,'Falsche Socken|Schlüssel vergessen|Funkloch|Montagmorgen|Warteschleife|Akku leer|Mittagsschlaf|Kater auf der Tastatur|Leere Milchpackung|Aufbauanleitung|Umzugskarton|Paket beim Nachbarn|Kassenschlange|Steuererklärung|Selbstgespräch|Ohrwurm|WLAN-Passwort|Schienenersatzverkehr|Parkplatzsuche|Kalte Dusche|Schwiegermutter|Schnäppchen|Frühjahrsputz|Überraschungsparty|Sprachnachricht|Wäscheberg|Müll rausbringen|Wackeltisch|Gruppenchat|Kühlschrank um Mitternacht|Verschlafen|Knöllchen|Einkaufszettel|Tupperdose ohne Deckel|Grillabend|Türklingel|Horoskop|Kaffeefleck|Schluckauf|Treppensteigen|Diät ab morgen|Fernsehsofa|Babysitter|Brille verlegt|Friseurtermin|Rolltreppe|Staubmaus|Zähneputzen|Bett machen|Snooze-Taste|Kaffeemaschine|Brot schmieren|Bus verpasst|Stau|Regenschirm vergessen|Schuh offen|Fleck auf dem Hemd|Reißverschluss klemmt|Hosenstall offen|Aufzug defekt|Drucker streikt|Videokonferenz|Du bist stumm|Mittagspause|Feierabend|Überstunden|Gehaltsabrechnung|Urlaubsantrag|Arzttermin|Wartezimmer|Zahnarzt|Rezept|Pfand wegbringen|Einkaufswagen mit Quietschrad|Sonderangebot|Selbstbedienungskasse|Kleingeld|Rückgeld|Pizza bestellen|Spülmaschine ausräumen|Staubsaugen|Fenster putzen|Glühbirne kaputt|Sicherung raus|Nachbarn hören mit|Rasen mähen|Hund ausführen|Katzenklo|Blumen gießen|Zimmerpflanze vertrocknet|Fernbedienung weg|Serienmarathon|Vor dem Fernseher einschlafen|Falsch geparkt|Tanken|Reifenpanne|Handy fällt runter|Passwort vergessen|Software-Update|Werbeanruf|Spam-Mail|Sonntagsfrühstück|Mückenstich|Kalte Füße'),
P('filme','Filme und Serien',ERK,'Titanic|Harry Potter|Star Wars|Der König der Löwen|Findet Nemo|Shrek|Die Eiskönigin|Toy Story|Jurassic Park|Der weiße Hai|King Kong|Batman|Spider-Man|Superman|James Bond|Indiana Jones|Fluch der Karibik|Der Herr der Ringe|Der Hobbit|Avatar|Matrix|Terminator|Rocky|E.T.|Zurück in die Zukunft|Ghostbusters|Dirty Dancing|Pretty Woman|Grease|Forrest Gump|Kevin – Allein zu Haus|Drei Haselnüsse für Aschenbrödel|Der Schuh des Manitu|Fack ju Göhte|Good Bye, Lenin!|Das Boot|Barbie|Minions|Ice Age|Kung Fu Panda|Ratatouille|Oben|Bambi|Das Dschungelbuch|Mary Poppins|Die Schöne und das Biest|Vaiana|Star Trek|Die Simpsons|SpongeBob|Game of Thrones|Stranger Things|Haus des Geldes|Breaking Bad|Friends|The Big Bang Theory|Tatort|Die Sendung mit der Maus|Sandmännchen|Wetten, dass..?|Germany’s Next Topmodel|Dschungelcamp|Wer wird Millionär?|Die Höhle der Löwen|Traumschiff|Lindenstraße|Squid Game|Tribute von Panem|Twilight|Gladiator|Der Pate|Kill Bill|Joker|Hangover|Mission: Impossible|Fast & Furious|Mamma Mia!|La La Land|Bridget Jones|Mr. Bean'),
P('musik','Musik',ERK,'Schlagzeug|Blockflöte|Dudelsack|Triangel|Kontrabass|Harfe|Saxofon|Ziehharmonika|Klavier|E-Gitarre|Plattenspieler|Kassette|Kopfhörer|Mikrofon|Karaoke|Ohrwurm|Refrain|Schlager|Techno|Heavy Metal|Hip-Hop|Jazz|Oper|Musical|Volksmusik|Blasmusik|Boygroup|Chor|Dirigent|DJ|Festival|Zugabe|Playback|Stagediving|Autogramm|Backstage|Tourbus|Notenschlüssel|Tonleiter|Stimmbruch|Nationalhymne|Schlaflied|Stille Nacht|Happy Birthday|Last Christmas|Atemlos durch die Nacht|99 Luftballons|Macarena|Gangnam Style|Bohemian Rhapsody|Ententanz|Polonaise|Walzer|Beatles|ABBA|Queen|Rolling Stones|Michael Jackson|Madonna|Elton John|Helene Fischer|Herbert Grönemeyer|Udo Lindenberg|Nena|Die Ärzte|Die Toten Hosen|Rammstein|Taylor Swift|Beyoncé|Rihanna|Lady Gaga|Ed Sheeran|Eminem|Shakira|Freddie Mercury|Mozartkugel|Eurovision|Luftgitarre|Pfeifen|Beatbox'),
P('promis','Berühmte Leute',ERK,'Angela Merkel|Barack Obama|Donald Trump|Papst|König Charles|Prinzessin Diana|Lady Gaga|Heidi Klum|Thomas Gottschalk|Günther Jauch|Stefan Raab|Dieter Bohlen|Helene Fischer|Udo Lindenberg|Otto Waalkes|Loriot|Hape Kerkeling|Anke Engelke|Bully Herbig|Til Schweiger|Elyas M’Barek|Arnold Schwarzenegger|Leonardo DiCaprio|Brad Pitt|Angelina Jolie|Tom Cruise|Johnny Depp|Will Smith|Julia Roberts|George Clooney|Keanu Reeves|Emma Watson|Dwayne Johnson|Lionel Messi|Cristiano Ronaldo|Manuel Neuer|Thomas Müller|Jürgen Klopp|Franz Beckenbauer|Boris Becker|Steffi Graf|Michael Schumacher|Sebastian Vettel|Dirk Nowitzki|Usain Bolt|Muhammad Ali|Serena Williams|Taylor Swift|Beyoncé|Rihanna|Madonna|Michael Jackson|Elvis Presley|John Lennon|Freddie Mercury|Britney Spears|Justin Bieber|Shakira|Adele|Elon Musk|Bill Gates|Steve Jobs|Mark Zuckerberg|Greta Thunberg|Albert Einstein|Stephen Hawking|Marilyn Monroe|Audrey Hepburn|Charlie Chaplin|Walt Disney|Steven Spielberg|J. K. Rowling|Stephen King|Karl Lagerfeld|Kim Kardashian|Oprah Winfrey|Nelson Mandela|Mutter Teresa'),
P('zweitausend','2000er',ERK,'Klapphandy|SMS|Klingelton|Tamagotchi|Diddl-Maus|Pokémon-Karten|MP3-Player|CD brennen|DVD-Abend|Videothek|MSN Messenger|SchülerVZ|ICQ-Nummer|Myspace|Moorhuhn|Die Sims|Snake auf dem Handy|Nintendo DS|PlayStation 2|Wii-Tennis|Gameboy|Röhrenfernseher|Schlaghose|Buffalo-Schuhe|Arschgeweih|Trucker-Cap|Neonröhre im Auto|Tieferlegen|Haargel-Stacheln|Blonde Strähnchen|Low-Rise-Jeans|Glitzer-Lidschatten|Freundschaftsband|Schnullerkette|Yu-Gi-Oh!|Beyblade|Tokio Hotel|Schnappi|Crazy Frog|Holzmichl|Dragostea Din Tei|Las Ketchup|Handysocke|Viva|TV total|Big Brother|Deutschland sucht den Superstar|Popstars|Germany’s Next Topmodel|Verliebt in Berlin|Berlin – Tag & Nacht|Super RTL|Fußball-WM 2006|Sommermärchen|Eisbär Knut|Euro-Einführung|Abwrackprämie|Digitalkamera|Speicherkarte|USB-Stick|Internet-Flatrate|Modem-Geräusch|Routenplaner ausdrucken|Bravo-Poster|Dr. Sommer|Panini-Album|Capri-Sonne|Center Shock|Eistee-Pulver|Hubba Bubba|Inlineskates|Tretroller|Mixtape|Freundebuch|Blackberry|iPod|Prepaid-Karte'),
P('party','Party und Feste',ERK,'Silvester|Bleigießen|Feuerwerk|Wunderkerze|Konfetti|Luftschlange|Sektglas|Anstoßen|Geburtstagskuchen|Kerzen auspusten|Ständchen|Topfschlagen|Flaschendrehen|Karaoke|Polonaise|Limbo|Discokugel|DJ|Türsteher|Garderobe|Dresscode|Kostüm|Perücke|Mottoparty|Pyjamaparty|Gartenparty|Poolparty|Hausparty|Nachbar beschwert sich|Polizei klingelt|Buffet|Käseigel|Mettigel|Nudelsalat|Bowle|Eiswürfel|Plastikbecher|Bierpong|Kicker|Kater|Katerfrühstück|Taxi nach Hause|Nachttisch-Wasserglas|Hochzeit|Brautstrauß|Junggesellenabschied|Eheringe|Hochzeitstanz|Torte anschneiden|Rede halten|Taufe|Richtfest|Weihnachtsfeier|Wichteln|Weihnachtsbaum|Osternest|Karneval|Halloween|Kürbis schnitzen|Süßes oder Saures|Laternenumzug|Sommerfest|Lagerfeuer|Stockbrot|Marshmallow|Picknick|Hüpfburg|Zuckerwatte|Autoscooter|Riesenrad|Lebkuchenherz|Gästeliste|Überraschungsgast|Gastgeschenk|Partyhut|Tröte|Luftballon|Girlande|Fotobox|Tanzfläche')
];
const byId=Object.fromEntries(PACKS.map(p=>[p.id,p]));
const DUR=[45,60,90];
const pts=n=>n+(n===1?' Punkt':' Punkte');
const G='.g-stirnraten';
function css(){if(document.getElementById('css-stirnraten'))return;const s=document.createElement('style');s.id='css-stirnraten';
s.textContent=`
${G} .chip{font-size:16px;padding:8px 12px}@media(max-height:600px){${G} .chips{gap:5px}${G} .chip{font-size:14px;padding:4px 8px;min-height:36px;min-width:0}${G} h2{font-size:26px}}
${G} .stage{position:fixed;inset:0;border:0 solid var(--k,#ffe14d);border-top-width:env(safe-area-inset-top,0px);border-bottom-width:env(safe-area-inset-bottom,0px);z-index:50;background:#ffe14d;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none}
${G} .turn{position:absolute;top:0;left:0;transform-origin:0 0;display:grid;grid-template-rows:56px minmax(0,1fr) auto;color:#1c0a12;background:var(--k,#ffe14d)}
${G} .turn.pz{grid-template-rows:56px minmax(0,1fr) 31%}
${G} .how{text-align:center;font-weight:700;font-size:18px;padding:0 20px 16px}${G} .pz .how,${G} .turn:not(.pz) .zones{display:none}
${G} .turn.ok{background:#0b7a3b;color:#fff}${G} .turn.no{background:#c22414;color:#fff}
${G} .bar{display:flex;align-items:center;gap:14px;padding:6px 22px 0;font-weight:700;font-size:18px}
${G} .bar span{flex:1;text-align:center}
${G} .clock{font:400 40px/1 Anton,Impact,sans-serif;min-width:64px;font-variant-numeric:tabular-nums}
${G} .turn.hot .clock{background:#c22414;color:#fff;border-radius:10px;text-align:center;padding:3px 8px}
${G} .bar button{min-width:56px;min-height:44px;padding:6px 14px;background:#1c0a12;color:#fff}
${G} .wbox{margin:4px 22px;display:flex;align-items:center;justify-content:center;overflow:hidden}
${G} .word{font-family:Anton,Impact,"Arial Narrow",sans-serif;line-height:1.16;text-align:center;max-width:100%;text-wrap:balance}
${G} .word i{font-style:normal;display:inline-block;white-space:nowrap;min-width:auto}
${G} .zones{display:grid;grid-template-columns:1fr 1fr}
${G} .zones button{border-radius:0;font:400 clamp(26px,5.2vmax,40px)/1.1 Anton,Impact,sans-serif;color:#fff}
${G} .zones [data-z=no]{background:#c22414}${G} .zones [data-z=ok]{background:#0b7a3b}
${G} .zones button:active{filter:brightness(1.25)}
${G} .zones.off{visibility:hidden}
${G} .list{display:grid;gap:6px}
${G} .list button{display:flex;align-items:center;gap:10px;text-align:left;width:100%;background:var(--soft);color:#1c0a12;font-size:18px;padding:8px 12px}
${G} .list b{flex:1;overflow-wrap:anywhere}${G} .list small{font-size:15px;font-weight:700}
${G} .list svg{flex:none}
${G} .list [aria-pressed=true]{background:#fff}${G} .list [aria-pressed=false] b{text-decoration:line-through;text-decoration-thickness:2px}
${G} .foot{position:sticky;bottom:env(safe-area-inset-bottom,0px);background:var(--bg);padding:10px 0 14px;margin-top:auto}
${G} .rank{list-style:none;margin:0;padding:0;display:grid;gap:4px}
${G} .rank li{display:flex;gap:10px;align-items:center;padding:6px 0;font-weight:700;font-size:18px}
${G} .rank li+li{border-top:2px solid #d8eeee}
${G} .rank i{font:400 22px/1 Anton,Impact,sans-serif;min-width:26px}
${G} .rank u{width:16px;height:16px;border-radius:50%;flex:none}
${G} .rank span{flex:1;overflow-wrap:anywhere}`;document.head.append(s)}

const art=`<svg viewBox="0 0 200 200" aria-hidden="true" stroke="#071c1d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<path d="M34 200q4-46 66-46t66 46z" fill="#ff5a3c"/>
<path d="M84 140h32v20q-16 14-32 0z" fill="#f0b27a"/>
<path d="M50 78q0-50 50-50t50 50v26q0 46-50 46t-50-46z" fill="#ffcf9e"/>
<path d="M46 84Q40 18 100 16t54 68l-10-22H56z" fill="#5a2a12"/>
<path d="M168 200q14-60-4-112l-16 2q6 54-8 110z" fill="#ffcf9e"/>
<rect x="28" y="38" width="144" height="56" rx="11" fill="#071c1d"/><rect x="40" y="46" width="116" height="40" rx="3" fill="#ffe14d" stroke="none"/>
<g class="m" style="--t:rotate(12deg) scale(1.08);--o:99px 66px;--d:2.4s"><path d="M88 58q2-8 11-8 11 0 11 8 0 6-6 8-5 2-5 6M99 80v.1" fill="none" stroke-width="6"/></g>
<path d="M148 92q-6-14 6-14h16q8 0 6 12" fill="#ffcf9e"/>
<circle cx="78" cy="109" r="7" fill="#fff" stroke-width="4"/><circle cx="120" cy="109" r="7" fill="#fff" stroke-width="4"/><g class="m" style="--a:m-kurz;--t:translate(3px,3px);--d:4.5s"><path d="M78 105v.1M120 105v.1" stroke-width="6"/></g>
<path d="M84 130q16-10 30 0" fill="none"/>
<g class="m" style="--a:m-licht;--l:.2;--d:2s"><path d="M14 44L4 36M12 66H1M186 44l10-8M188 66h11" fill="none" stroke="#fff"/></g></svg>`;

// Neigen: Winkel der Bildschirmfläche in Grad. +90 = zeigt zur Decke, 0 = senkrecht, -90 = zeigt zum Boden.
// Quelle ist die Schwerkraft aus devicemotion, ersatzweise deviceorientation. Das Vorzeichen der Schwerkraft ist je nach
// Gerät verschieden. Auf Apple-Geräten ist es bekannt, sonst wird es beim Tippen auf Start gelernt: Da schaut jemand auf den Bildschirm, er zeigt also nach oben.
const IOS=/iPhone|iPad|Mac/.test(navigator.userAgent);let roh=null,sign=IOS?-1:1,mTime=-1e9;
const grad=z=>Math.asin(Math.max(-1,Math.min(1,z)))*180/Math.PI;
const onMotion=ev=>{const g=ev.accelerationIncludingGravity,a=ev.acceleration;if(g?.z==null)return null;const f=a?.z!=null,x=g.x-(f?a.x:0),y=g.y-(f?a.y:0),z=g.z-(f?a.z:0),l=Math.hypot(x,y,z);if(l<4)return null;mTime=performance.now();return roh=z/l};
const lernen=()=>{if(!IOS&&roh!==null&&performance.now()-mTime<1000&&Math.abs(roh)>.35)sign=Math.sign(roh)};
let tilt=null,perms=null;const COL=['#ffe14d','#ff9ec4','#9be7ff','#c6f135','#ffb366'];
const permsReady=(async()=>{try{perms=await window.claude?.use?.('permissions')??null;if(await perms?.state?.('motion')==='unavailable')tilt=false}catch{}})();
const probe=()=>new Promise(res=>{let t;const f=e=>{if(e.beta==null)return;done(true)},done=v=>{clearTimeout(t);removeEventListener('deviceorientation',f);res(v)};addEventListener('deviceorientation',f);t=setTimeout(()=>done(false),1200)});
async function askTilt(){ // direkt aus dem Tippen aufrufen, sonst fragt iOS nicht
 if(tilt!==null)return tilt;const O=window.DeviceOrientationEvent,M=window.DeviceMotionEvent;if(!O)return tilt=false;
 let ok=true;try{const w=[O,M].filter(x=>x?.requestPermission).map(x=>x.requestPermission());if(w.length)ok=(await Promise.all(w))[0]==='granted'}catch{ok=false}
 if(ok&&await probe())return tilt=true;
 try{if(perms?.request&&await perms.state?.('motion')!=='granted')await perms.request(['motion'])}catch{}
 return tilt=ok&&await probe()}

function start(ctx){
 css();const el=ctx.root,N=ctx.players.length;
 const cfg=store.get('stirnraten.cfg',{});
 let S=ctx.saved||{phase:'setup',packs:(cfg.packs||['tiere','berufe','essen','dinge']).filter(i=>byId[i]),dur:DUR.includes(cfg.dur)?cfg.dur:60,rounds:[1,2,3].includes(cfg.rounds)?cfg.rounds:1,turn:0,scores:ctx.players.map(()=>0),words:[],left:null,used:[],best:null};
 const save=()=>ctx.save(S);
 const who=()=>ctx.players[S.turn%N];
 const hits=()=>S.words.filter(w=>w.ok).length;
 let onClick=null,play=null;
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&onClick)onClick(b)});
 const onSize=()=>play?.layout(),onHide=()=>{if(document.hidden)play?.pause()};
 // Sensoren laufen nur, solange dieses Spiel offen ist
 addEventListener('devicemotion',onMotion);addEventListener('resize',onSize);document.addEventListener('visibilitychange',onHide);
 const unlock=()=>{document.documentElement.style.overflow=''};
 ctx.onEnd(()=>{removeEventListener('devicemotion',onMotion);removeEventListener('resize',onSize);play?.off();document.removeEventListener('visibilitychange',onHide);unlock()});
 const show=(html,fn)=>{el.innerHTML=html;onClick=fn;scrollTo(0,0)};

 function rank(){const o=ctx.players.map(p=>({p,s:S.scores[p.i]})).sort((a,b)=>b.s-a.s);
  return `<ol class="rank">${o.map(x=>`<li><i>${o.findIndex(y=>y.s===x.s)+1}</i><u style="background:${x.p.color}"></u><span>${esc(x.p.name)}</span>${pts(x.s)}</li>`).join('')}</ol>`}

 function setup(){
  const d=()=>{const min=Math.max(1,Math.round(N*S.rounds*(S.dur+35)/60)),n=S.packs.length;
   el.innerHTML=`<h2>Was wird geraten?</h2><div class="chips">${PACKS.map(p=>`<button class="chip" data-p="${p.id}" aria-pressed="${S.packs.includes(p.id)}">${p.name}</button>`).join('')}<button class="chip" data-all aria-pressed="${n===PACKS.length}">Alle</button></div>
<div class="seg"><span>Sekunden</span>${DUR.map(x=>`<button data-d="${x}" aria-pressed="${S.dur===x}">${x}</button>`).join('')}</div>
<div class="seg"><span>Runden pro Person</span>${[1,2,3].map(x=>`<button data-r="${x}" aria-pressed="${S.rounds===x}">${x}</button>`).join('')}</div>
<p class="hint">Dauert ungefähr ${min} ${min===1?'Minute':'Minuten'}.</p><div class="foot" style="padding-top:0"><button class="btn" data-go ${n?'':'disabled'}>${n?'Fertig, los':'Wählt mindestens ein Paket'}</button></div>`};
  d();onClick=b=>{const t=b.dataset;
   if(t.p)S.packs=S.packs.includes(t.p)?S.packs.filter(x=>x!==t.p):[...S.packs,t.p];
   else if('all'in t)S.packs=S.packs.length===PACKS.length?[]:PACKS.map(p=>p.id);
   else if(t.d)S.dur=+t.d;else if(t.r)S.rounds=+t.r;
   else if('go'in t&&S.packs.length){store.set('stirnraten.cfg',{packs:S.packs,dur:S.dur,rounds:S.rounds});S.phase='ready';save();return ready()}
   save();d()}}

 function ready(){const p=who(),mid=S.left!=null,r=Math.floor(S.turn/N)+1;
  show(`<div class="center"><p class="big" style="font-size:24px">${mid?'Weiter geht’s, es rät':S.turn?'Als Nächstes rät':'Den Anfang macht'}</p><h1>${esc(p.name)}</h1>${S.rounds>1?`<p class="hint">Runde ${r} von ${S.rounds}</p>`:''}</div>
<div class="panel">${mid?`Noch ${S.left} Sekunden, bisher ${pts(hits())}. `:''}Nimm das Handy quer und halte es dir mit dem Bildschirm nach außen an die Stirn. ${tilt===false?'<br><b>Geschafft:</b> irgendwo auf den Bildschirm tippen.<br><b>Weiter:</b> über den Bildschirm wischen.':'<br><b>Geschafft:</b> deutlich nach unten nicken, dann wieder geradeaus.<br><b>Weiter:</b> deutlich nach oben schauen, dann wieder geradeaus.'}<br>Drei Treffer in Folge bringen 5 Extra-Sekunden.</div>${S.note?'<p class="hint">Neigen ist hier gesperrt, zum Beispiel in der Claude-App. In Safari klappt es, wenn du den Zugriff auf Bewegung erlaubst.</p>':''}
<button class="btn" data-go>Start, ab an die Stirn</button>${S.turn?`<div class="panel"><h3 style="margin-bottom:8px">Zwischenstand</h3>${rank()}</div>`:''}`,
  async b=>{if(!('go'in b.dataset))return;if(tilt!==null){lernen();return round()}b.disabled=true;b.textContent='Prüfe das Neigen …';
   const ok=await askTilt();if(ctx.dead)return;if(ok){lernen();round()}else{S.note=true;save();ready()}});
  if(tilt===null)permsReady.then(()=>{if(tilt===false&&!ctx.dead&&S.phase==='ready'&&!play){S.note=true;ready()}})}

 function nextWord(){let w,p;for(let i=0;i<60;i++){p=byId[S.packs[Rabatz.topf(S.packs.map(i=>['stirnraten.'+i,byId[i].words]))]];w=draw('stirnraten.'+p.id,p.words);if(!S.used.includes(w))break}
  S.used.push(w);if(S.used.length>300)S.used.shift();return{w,how:p.how}}

 function round(){
  document.documentElement.style.overflow='hidden';
  show(`<div class="stage"><div class="turn"><div class="bar"><div class="clock" role="timer"></div><span></span><button data-pause aria-label="Pause"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 2h5v16H3zM12 2h5v16h-5z" fill="currentColor"/></svg></button></div><div class="wbox"><div class="word"></div></div><p class="how"></p><div class="zones off"><button data-z="no">Weiter</button><button data-z="ok">Geschafft</button></div></div></div>`,tap);
  const q=s=>el.querySelector(s),stage=q('.stage'),turn=q('.turn'),clock=q('.clock'),info=q('.bar span'),box=q('.wbox'),word=q('.word'),zones=q('.zones'),zn=q('[data-z=no]'),zo=q('[data-z=ok]'),pb=q('[data-pause]');
  let st='count',cur=null,T=null,text='',armed=false,down=null,row=0,col=0;const how=q('.how');how.textContent=tilt?'Nach unten nicken: geschafft. Nach oben kippen: weiter.':'Tippen: geschafft. Wischen: weiter.';pb.style.visibility='hidden';
  // Größte Schrift, bei der kein einzelnes Wort umbricht
  const fit=()=>{let lo=18,hi=240;const w=box.clientWidth,h=box.clientHeight;while(hi-lo>1){const m=(lo+hi)/2;word.style.fontSize=m+'px';if(word.scrollWidth<=w&&word.offsetHeight<=h&&[...word.children].every(c=>c.offsetWidth<=w))lo=m;else hi=m}word.style.fontSize=Math.floor(lo)+'px'};
  const put=t=>{text=t;word.innerHTML=t.split(' ').map(x=>`<i>${esc(x)}</i>`).join(' ');fit()};
  // Hochformat: Inhalt um 90 Grad drehen. Echtes Querformat: normal anzeigen
  const layout=()=>{const W=stage.clientWidth,H=stage.clientHeight,up=H>W;turn.style.width=(up?H:W)+'px';turn.style.height=(up?W:H)+'px';turn.style.transform=up?`translateX(${W}px) rotate(90deg)`:'none';if(text)fit()};
  const label=(a,b)=>{turn.classList.add('pz');zn.textContent=a;zo.textContent=b;zones.classList.remove('off')};
  const face=()=>{st='run';turn.classList.remove('ok','no');turn.classList.remove('pz');cur??=nextWord();turn.style.setProperty('--k',COL[col++%COL.length]);info.textContent=cur.how;pb.style.visibility='';put(cur.w);save();if(document.hidden)pause()};
  const pause=()=>{if(st!=='run')return;st='pause';T?.pause();info.textContent=pts(hits());pb.style.visibility='hidden';label('Runde beenden','Weiterspielen');put('Pause')};
  const finish=()=>{if(st==='over')return;st='over';T?.stop();if(cur)S.words.push({w:cur.w,ok:false,open:true});cur=null;S.left=null;S.phase='review';save();
   turn.classList.remove('ok','no','hot');zones.classList.add('off');pb.style.visibility='hidden';info.textContent='';clock.textContent='';put('Zeit um!');sound.boom();buzz([200,80,300]);
   setTimeout(()=>{if(!ctx.dead){play.off();play=null;unlock();review()}},1300)};
  function tap(b){
   if('pause'in b.dataset)return pause();const z=b.dataset.z;if(!z)return;
   if(st==='pause'){if(z==='no')return finish();T?.resume();return face()}
  }
  function answer(ok){if(st!=='run')return;
   S.words.push({w:cur.w,ok});cur=null;row=ok?row+1:0;const bonus=ok&&row%3===0;
   if(bonus&&T){const l=T.left;T.stop();T=run(l+5)}
   save();st='flash';turn.classList.add(ok?'ok':'no');pb.style.visibility='hidden';info.textContent=pts(hits());put(bonus?'+5 Sekunden!':ok?'Geschafft!':'Weiter!');
   if(ok){sound.good();if(bonus)setTimeout(()=>beep(1320,220),240);buzz(60)}else{sound.bad();buzz([40,40,40])}
   setTimeout(()=>{if(!ctx.dead&&st==='flash')face()},bonus?650:420)}
  // Neigen zählt relativ zur Ruhelage an der Stirn, denn die ist selten genau senkrecht.
  // Auslösen ab 28 Grad Unterschied, wieder scharf erst nach kurzer Ruhe nahe der Mitte.
  let mitte=null,ruhe=0,weg=0,seite=0,ab=0;const lauf=[];
  const winkel=w=>{const t=performance.now();
   if(st==='pause')return;
   // Die Mitte zählt erst, wenn das Handy nach dem Countdown ruhig an der Stirn liegt. Bis dahin wird nichts gewertet
   if(mitte===null){if(st!=='run')return;ab||=t;lauf.push([t,w]);while(t-lauf[0][0]>450)lauf.shift();
    const l=lauf.map(x=>x[1]),lo=Math.min(...l),hi=Math.max(...l),m=(lo+hi)/2,lang=t-ab;
    if(t-lauf[0][0]>=380&&hi-lo<(lang>2500?16:8)&&Math.abs(m)<=(lang>2600?42:26)){mitte=m;armed=true}else if(lang>4000)mitte=0;return}
   const d=w-mitte;
   if(Math.abs(d)<15){weg=0;ruhe||=t;if(t-ruhe>150)armed=true;if(armed)mitte=Math.max(-42,Math.min(42,mitte+d*.02));return}
   ruhe=0;if(!armed||st!=='run'||Math.abs(d)<28){weg=0;return}
   const r=Math.sign(d);if(r!==seite||!weg){seite=r;weg=t;return}
   if(t-weg>=60){armed=false;weg=0;answer(d<0)}};
  const lean=ev=>{if(ev.type==='devicemotion'){if(performance.now()-mTime<300&&roh!==null)winkel(grad(roh*sign))}
   else if(ev.beta!=null&&performance.now()-mTime>500)winkel(grad(Math.cos(ev.beta*Math.PI/180)*Math.cos(ev.gamma*Math.PI/180)))};
  if(tilt){addEventListener('devicemotion',lean);addEventListener('deviceorientation',lean)}
  else{stage.addEventListener('pointerdown',e=>{down=st==='run'&&e.isPrimary&&!e.target.closest('button')?{x:e.clientX,y:e.clientY,t:e.timeStamp}:null});
   stage.addEventListener('pointerup',e=>{if(!down||!e.isPrimary)return;const d=Math.hypot(e.clientX-down.x,e.clientY-down.y),ms=e.timeStamp-down.t;down=null;if(d>45)answer(false);else if(ms<700)answer(true)});
   stage.addEventListener('pointercancel',()=>{down=null})}
  const run=sec=>ctx.timer(sec,s=>{if(st==='over')return;S.left=s;clock.textContent=s;save();turn.classList.toggle('hot',s<=5);if(s<=5&&s>0){sound.tick();buzz(30)}},finish);
  play={layout,pause,off:()=>{removeEventListener('devicemotion',lean);removeEventListener('deviceorientation',lean)}};layout();document.fonts?.ready.then(()=>{if(!ctx.dead&&play)layout()});
  info.textContent='Ab an die Stirn';
  ctx.timer(3,s=>{if(s>0){put(String(s));beep(520,140,'square',.12)}},()=>{beep(1040,320,'square',.14);buzz(120);
   T=run(S.left??S.dur);
   face()})}

 function review(){const p=who();
  const d=()=>{const n=hits(),y=scrollY;
   el.innerHTML=`<div class="center"><p class="big" style="font-size:24px">${esc(p.name)} holt</p><h1>${pts(n)}</h1></div>
${S.words.length?`<p class="hint center">Vertippt? Wort antippen und umschalten.</p><div class="list">${S.words.map((w,i)=>`<button data-w="${i}" aria-pressed="${w.ok}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${w.ok?'#0b7a3b':'#c22414'}" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="${w.ok?'M4 13l5 6L20 5':'M5 5l14 14M19 5L5 19'}"/></svg><b>${esc(w.w)}</b><small>${w.ok?'Geschafft':w.open?'Zeit um':'Weiter'}</small></button>`).join('')}</div>`:'<p class="center">Kein einziges Wort. Das war eher Stirnrunzeln.</p>'}
<div class="foot"><button class="btn" data-go>${S.turn+1>=N*S.rounds?'Zur Siegerehrung':'Stimmt so'}</button></div>`;scrollTo(0,y)};
  scrollTo(0,0);d();onClick=b=>{const t=b.dataset;if(t.w){const w=S.words[+t.w];w.ok=!w.ok;save();return d()}
   if('go'in t){const n=hits();S.scores[p.i]+=n;if(n&&(!S.best||n>S.best.n))S.best={n,i:p.i};S.words=[];S.left=null;S.turn++;S.phase=S.turn>=N*S.rounds?'end':'ready';save();S.phase==='end'?end(true):ready()}}}

 function end(fresh){const m=Math.max(...S.scores),w=ctx.players.filter(p=>S.scores[p.i]===m);if(fresh)sound.good();ctx.ergebnis(m?[...S.scores]:null);
  onClick=null;ctx.siegerehrung({werte:S.scores,text:i=>pts(S.scores[i]),titel:m?null:'Gemeinsam ahnungslos',extra:S.best?`<p class="center">Stärkste Runde: ${esc(ctx.players[S.best.i].name)} mit ${pts(S.best.n).replace(/e$/,'en')}.</p>`:''})}

// Nach dem Neuladen mitten in der Runde: zurück zum Startbildschirm der Person, Restzeit bleibt
 if(S.phase==='ready'&&S.left===0){S.left=null;S.phase='review'}
 ({setup,ready,review,end}[S.phase]||setup)();
}
Rabatz.register({id:'stirnraten',daten:()=>[['Begriffe',PACKS.map(p=>['stirnraten.'+p.id,p.words])]],title:'Stirnraten',tag:'Alle wissen es. Nur du nicht.',words:'activity heads up scharade begriffe pantomime stirn erklären wer bin ich neigen',min:2,max:16,color:'#00a5a8',ink:'#071c1d',accent:'#ffe14d',on:'#1c0a12',art,
rules:['Halte dir das Handy quer an die Stirn. Alle sehen das Wort, nur du nicht.','Die anderen erklären, ohne das Wort oder Teile davon zu sagen. Bei Pantomime und Geräuschen steht dabei, was erlaubt ist.','Erraten? Nick nach unten. Zu schwer? Kipp das Handy nach oben. Wo Neigen gesperrt ist, tippst oder wischst du.','Jedes geschaffte Wort bringt einen Punkt, drei in Folge bringen Extrazeit. Wer am Ende die meisten hat, gewinnt.'],start});
})();
