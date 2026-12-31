// Was wär dir lieber? Entweder-oder-Dilemmas, zu zweit mit Vorhersage oder in der Gruppe mit Handzeichen
(()=>{
const {esc,shuffle,draw,sound,fx,buzz,beep,store}=Rabatz;
const L=s=>s.trim().split('\n').map(x=>x.trim());
const PACKS={
absurd:['Absurd',L(`
Knie, die bei jedem Schritt quietschen|Ellbogen, die im Dunkeln leuchten
Einmal am Tag wie ein Hahn krähen müssen|Vor jeder Tür dreimal klopfen müssen
Eine Ente als Chefin haben|Eine Ziege als Mitbewohnerin haben
Haare aus Spaghetti|Fingernägel aus Schokolade
Immer rückwärts Treppen steigen|Immer seitwärts durch Türen gehen
Alle Sätze singen|Alle Sätze flüstern
Ein Schatten, der dich nachäfft|Ein Spiegelbild, das dich auslacht
Schwitzen wie ein Rasensprenger|Niesen wie ein Nebelhorn
In einer riesigen Teekanne wohnen|In einem riesigen Schuh wohnen
Nur noch auf einem Pony reisen|Nur noch im Bollerwagen reisen
Bei Vollmond zum Hamster werden|Bei Regen zum Gartenzwerg werden
Eine Nase, die Musik spielt|Ohren, die bei Lügen wackeln
Ein Leben lang Taucherflossen tragen|Ein Leben lang Boxhandschuhe tragen
Dein Name ist ab jetzt Herr Schnitzel|Alle nennen dich ab jetzt Majestät Gurke
Tauben erzählen dir ihre Probleme|Möbel beschweren sich über dich
Jeden Montag schrumpfst du auf 30 cm|Jeden Freitag wächst du auf 4 Meter
Gegen 50 wütende Hühner antreten|Gegen eine Gans in Pferdegröße antreten
Ein Schwanz, der bei Freude wedelt|Stacheln, die bei Ärger ausfahren
Dein Handy redet wie deine Oma|Deine Oma redet wie dein Handy
Zur Begrüßung immer Polonaise tanzen|Zum Abschied immer ein Gedicht aufsagen
Im Bällebad schlafen|Auf dem Trampolin arbeiten
Drei Arme haben|Drei Beine haben
Deine Gedanken laufen als Untertitel mit|Deine Träume laufen im Fernsehen
Ein Jahr lang als Statue im Park stehen|Ein Jahr lang Maskottchen im Kostüm sein
Lachen wie ein Esel|Weinen wie eine Alarmanlage
Dein Hut ist immer ein lebendes Huhn|Deine Schuhe sind immer zwei Igel
Nur noch in Reimen reden|Nur noch in Fragen reden
Jeder Regen ist Konfetti|Jeder Schnee ist Puderzucker
Ein Einhorn, das ständig meckert|Ein Drache, der ständig weint
Mit einem Pinguin das Bett teilen|Mit einem Waschbären den Kühlschrank teilen
Dein Bauch knurrt in ganzen Sätzen|Deine Füße tuscheln über andere
Du riechst immer nach frischem Popcorn|Du riechst immer nach neuem Auto
Deine Hände sind magnetisch|Deine Füße sind aus Gummi
Augen am Hinterkopf|Ohren an den Händen
Beim Gehen immer Trommelwirbel|Beim Sitzen immer ein Tusch
Bürgermeister einer Stadt voller Katzen|Kapitän eines Schiffs voller Hunde
Bei jedem Gähnen hebst du kurz ab|Bei jedem Niesen wechselst du die Haarfarbe
Ein Wackeldackel, der Ratschläge gibt|Ein Toaster, der Geheimnisse verrät
Du frierst ein, wenn jemand Käse sagt|Du tanzt, wenn jemand deinen Namen sagt
Überall eine Leiter mitschleppen|Überall eine Tuba mitschleppen
Deine Familie spricht nur Pantomime|Deine Freunde sprechen nur Bellen
Ein Bart, der täglich einen Meter wächst|Augenbrauen, die ständig wegfliegen
Jeder Aufzug fährt dich zum Mond|Jeder Bus fährt dich ins Mittelalter
Ein Kürbis ist dein bester Freund|Ein Staubsauger ist dein größter Feind
Du kannst nur noch hüpfen|Du kannst nur noch schleichen
Statt Händen zwei Schneebesen|Statt Füßen zwei Skateboards
`)],
alltag:['Alltag',L(`
Nie wieder im Stau stehen|Nie wieder in einer Schlange warten
Für immer 5 Prozent Akku|Für immer langsames Internet
Immer 20 Minuten zu früh|Immer 5 Minuten zu spät
Nie wieder abwaschen|Nie wieder Wäsche machen
Ein Jahr ohne Musik|Ein Jahr ohne Filme und Serien
Jeden Tag um 5 Uhr aufstehen|Jeden Tag erst um 2 Uhr ins Bett dürfen
Immer eine nasse Socke|Immer ein Steinchen im Schuh
Eine Woche ohne Handy|Eine Woche ohne Dusche
Dein Chat landet in der Familiengruppe|Dein Suchverlauf landet in der Klasse
Immer Sommer, 34 Grad|Immer Winter, minus 5 Grad
Nie wieder Kissen|Nie wieder Decke
Jeden Tag dasselbe Outfit|Jeden Tag ein Outfit, das Fremde wählen
Winzige Wohnung mitten in der Stadt|Riesiges Haus mitten im Nirgendwo
Traumjob mit miesem Gehalt|Öder Job mit irrem Gehalt
Nur noch telefonieren, nie schreiben|Nur noch schreiben, nie telefonieren
Laute Nachbarn|Neugierige Nachbarn
Der Aufzug steckt eine Stunde fest|Der Zug steht vier Stunden still
Alle Passwörter vergessen|Alle Fotos verlieren
Immer den falschen Regenschirm dabei|Immer die falschen Schlüssel dabei
Nie wieder WLAN zu Hause|Nie wieder Heizung zu Hause
Nur noch kalt duschen|Nur noch lauwarm essen
Allein ins Kino|Allein ins Restaurant
Immer Fensterplatz neben Schnarchern|Immer Gangplatz neben Vielrednern
Eine Rede vor 500 Leuten halten|Karaoke vor 50 Bekannten singen
Vier Tage arbeiten, je 10 Stunden|Sechs Tage arbeiten, je 6 Stunden
Handwerker um 6 Uhr morgens|Handwerker irgendwann zwischen 8 und 18 Uhr
Den Haustürschlüssel verlieren|Das Portemonnaie verlieren
Ein Mitbewohner, der nie putzt|Ein Mitbewohner, der alles kommentiert
Deinen Wecker hören alle im Haus|Du hörst alle Wecker im Haus
Nie wieder Jogginghose|Nie wieder Lieblingspulli
Fremden zuwinken, die dich nicht meinten|Die Lehrerin aus Versehen Mama nennen
Eine Woche Stromausfall|Eine Woche kein fließendes Wasser
Alle deine Sprachnachrichten sind laut|Alle deine Anrufe sind mit Video
Umzug im Hochsommer, fünfter Stock|Zelten im November, Dauerregen
Jedes Möbel selbst aufbauen|Jedes Paket selbst abholen
Nie wieder Trinkgeld geben dürfen|Nie wieder Rabatt bekommen
Dein Bett quietscht immer|Dein Stuhl wackelt immer
Immer die langsamste Kasse|Immer jede Ampel rot
Ein Frisör, der dauernd redet|Ein Frisör, der dauernd seufzt
Kein Spiegel mehr im Haus|Keine Uhr mehr im Haus
Jeden Tag 10 Kilometer laufen|Jeden Tag eine Stunde bügeln
Im Zug keinen Sitzplatz|Im Zug eine Schulklasse mit Flöten
Dein Geburtstag wird vergessen|Dein Geburtstag wird völlig übertrieben
Zwei Wochen Urlaub ohne Gepäck|Zwei Wochen Urlaub ohne Handy
Beim Lügen immer rot werden|Beim Lachen immer grunzen
Ein Ohrwurm, der einen Monat bleibt|Ein Schluckauf, der zwei Tage bleibt
`)],
essen:['Essen',L(`
Nie wieder Käse|Nie wieder Schokolade
Nie wieder Pizza|Nie wieder Nudeln
Alles schmeckt leicht nach Banane|Alles schmeckt leicht nach Zwiebel
Nur noch mit den Händen essen|Nur noch mit einem Teelöffel essen
Suppe mit der Gabel|Steak mit dem Löffel
Ein Leben lang nur Frühstück|Ein Leben lang nur Abendessen
Pommes ohne Salz|Pommes ohne Soße
Nur noch süß essen|Nur noch salzig essen
Nie wieder Brot|Nie wieder Reis
Müsli mit Orangensaft|Müsli mit Leitungswasser
Immer viel zu scharf|Immer komplett ungewürzt
Nie wieder Eis im Sommer|Nie wieder Plätzchen im Winter
Eine ganze Zitrone essen|Einen Löffel Senf pur essen
Schokolade mit Essiggurke|Pizza mit Erdbeermarmelade
Warme Limo ohne Sprudel|Kalter Kakao mit Haut
Immer Teller leer essen müssen|Immer einen Bissen übrig lassen müssen
Jeden Tag selbst kochen|Jeden Tag Kantine
Nie wieder Knoblauch|Nie wieder Zucker
Immer als Letzter bestellen|Immer das Gericht vom Nachbarn bekommen
Ein Monat nur Kartoffeln|Ein Monat nur Äpfel und Brot
Matschige Cornflakes|Steinharte Brötchen
Nie wieder naschen|Nie wieder Nachschlag
Popcorn, das nach Fisch riecht|Fisch, der nach Popcorn schmeckt
Döner ohne Soße|Burger ohne Brötchen
Ein Gemüsegarten, der alles liefert|Ein Kiosk, der dir alles schenkt
Kaugummi, der nie den Geschmack verliert|Chipstüte, die nie leer wird
Nur noch Wasser trinken|Nie wieder Wasser pur trinken
Deine Oma kocht, aber fünf Portionen|Ein Sternekoch kocht, aber drei Bissen
Nur noch Beilagen essen|Nur noch Hauptgericht ohne Beilage
Kochen vor strenger Jury|Abwaschen nach 80 Gästen
Kuchen ohne Zucker|Chips ohne Knuspern
Alles püriert essen|Alles tiefgefroren lutschen
Nie wieder Ketchup|Nie wieder Mayo
Eine Woche nur grüne Sachen essen|Eine Woche nur beige Sachen essen
Pizza mit Ananas und Banane|Pizza ohne Käse
Dein Lieblingsessen macht nie satt|Dein Hassessen macht dich fit
Nur im Stehen essen|Nur im Dunkeln essen
Jemand isst immer von deinem Teller|Du musst immer von fremden Tellern essen
Zimt auf allem|Kümmel auf allem
Nie wieder Lieferdienst|Nie wieder Restaurant
Spaghetti in Vanillesoße|Milchreis mit Bratensoße
Drei Stunden auf Traumessen warten|Sofort etwas Mittelmäßiges
Jede Mahlzeit filmen müssen|Jede Mahlzeit laut bewerten müssen
Nur noch Obst als Nachtisch|Nur noch jeden Sonntag Nachtisch
Zwiebeln essen wie Äpfel|Knoblauchbrot ohne Brot
Kein Grillen mehr, nie|Kein Raclette mehr, nie
`)],
kraft:['Superkräfte',L(`
Fliegen, aber nur einen Meter hoch|Unsichtbar sein, aber nur allein im Raum
Gedanken lesen|Durch Wände gehen
Die Zeit 10 Sekunden zurückdrehen|Die Zeit 10 Sekunden anhalten
Mit Tieren sprechen|Alle Sprachen der Welt sprechen
Nie wieder schlafen müssen|Nie wieder essen müssen
Superstark, aber tollpatschig|Superschnell, aber ohne Bremse
Sich teleportieren, aber ohne Kleidung|Fliegen, aber mit lautem Motorgeräusch
Wasser in Limo verwandeln|Steine in Brot verwandeln
Unter Wasser atmen|Im Weltraum überleben
Jeden Song sofort spielen können|Jedes Gericht sofort kochen können
Lügen immer erkennen|Selbst nie beim Lügen auffliegen
Die Zukunft sehen, aber nur Pannen|Die Vergangenheit sehen, aber nur Peinliches
Dich verdoppeln|Dich auf Mausgröße schrumpfen
Wetter bestimmen|Ampeln steuern
Wunden sofort heilen|Schlechte Laune sofort heilen
Alles reparieren können|Alles wiederfinden können
Mit Pflanzen reden|Mit Maschinen reden
Röntgenblick|Hören, was drei Häuser weiter passiert
Nie wieder frieren|Nie wieder schwitzen
Fotografisches Gedächtnis|Vergessen können, was du willst
Fremde Träume besuchen|Deine eigenen Träume steuern
Laserblick, der nur Toast röstet|Eisatem, der nur Getränke kühlt
An Wänden laufen wie eine Spinne|Springen wie ein Floh
Jedes Tier werden|Jeder Mensch werden, für eine Stunde
Unendlich Geduld|Unendlich Energie
Alles gewinnen, was mit Glück zu tun hat|Alles gewinnen, was mit Können zu tun hat
Dinge mit Gedanken bewegen|Menschen zum Niesen bringen
Eine Sidekick-Eule, die alles weiß|Ein Sidekick-Bär, der alles trägt
Superheldin ohne Anerkennung|Berühmt für eine Tat, die nicht deine war
Umhang, der dich warm hält|Maske, die dich witzig macht
Jede Tür öffnen|Jedes Gespräch elegant beenden
Dein Handy lädt in deiner Hand|Dein Kontostand rundet sich täglich auf
Immer die perfekte Antwort parat|Immer den perfekten Moment erwischen
Nie krank werden|Nie wieder Angst haben
Musik läuft passend zu deinem Leben|Ein Erzähler warnt dich vor Fehlern
Haare auf Knopfdruck ändern|Outfit auf Knopfdruck ändern
Einmal am Tag alle zum Lachen bringen|Einmal am Tag alle zum Schweigen bringen
Den Tod austricksen, aber alt aussehen|Ewig jung aussehen, aber normal alt werden
Alles essen ohne Folgen|Alles lernen ohne Mühe
Mit Geistern plaudern|Mit Außerirdischen chatten
Auf Kommando einschlafen|Auf Kommando hellwach sein
Superkraft, die nur dienstags klappt|Superkraft, die nur bei Regen klappt
Gegenstände riesig machen|Gegenstände winzig machen
In Filme hineinspringen|In alte Fotos hineinspringen
Wissen, wer gerade an dich denkt|Wissen, wer gerade über dich redet
Immer weich landen|Immer trocken bleiben
`)],
eklig:['Eklig',L(`
In einen Kaugummi greifen|In eine Nacktschnecke treten
Fremde Zahnbürste benutzen|Fremde Socken tragen, noch warm
Haar in der Suppe|Fingernagel im Brötchen
Eine Woche dieselben Socken|Eine Woche nicht Zähne putzen
Ein Glas Gurkenwasser trinken|Einen Löffel Mayo pur essen
Barfuß über nasse Haare im Abfluss|Barfuß durch ein Beet voller Schnecken
Spinne im Bett|Kakerlake im Schrank
Eine Dose Fischfutter probieren|Einen Hundekeks essen
Dein Kissen riecht nach Käsefuß|Dein Pulli riecht nach altem Frittierfett
Den Biomüll mit den Händen sortieren|Ein Festivalklo putzen
Heuschrecken geröstet essen|Eine Auster schlürfen
Jemand niest dir ins Gesicht|Jemand niest dir ins Essen
In lauwarmem Pudding baden|In kalten Bohnen baden
Eine Kröte küssen|Einen Regenwurm streicheln, sehr lange
Eine Taube trifft dich auf den Kopf|Eine Taube trifft dein Eis
Abgelaufene Milch riechen|Vergessene Brotdose vom Sommer öffnen
Der Hund leckt dir über den Mund|Die Katze würgt auf dein Kissen
Fremden die Füße massieren|Fremden die Ohren sauber machen
Klebrige Hände, den ganzen Tag|Sandige Haut, den ganzen Tag
Ein Becher mit fremdem Lippenabdruck|Eine Gabel mit Resten von gestern
Schwitziger Händedruck, eine Minute|Feuchte Umarmung, zehn Sekunden
Ameisen im Zucker, schon gegessen|Mehlwurm im Müsli, halb gegessen
Im Bus auf etwas Nasses setzen|Im Kino in etwas Weiches greifen
Leberwurst mit Nutella essen|Hering mit Honig essen
Eine Stunde im Stinktiergehege|Eine Stunde im Müllwagen
Popel an der Schulbank finden|Pflaster im Schwimmbad finden
Rohes Ei in der Hosentasche|Weiche Banane im Schuh
Deine Dusche riecht nach Fisch|Dein Kühlschrank riecht nach Turnhalle
Ein Bart voller Krümel|Haare voller Kleister
Kellerspinnen als Haustiere|Nacktschnecken als Haustiere
Blauschimmelkäse aufs Brot, 1 cm dick|Eingelegte Sardinen aufs Brot, mit Gräten
Aus der Vogeltränke trinken|Aus dem Hundenapf essen, frisch gespült
Fremdes Pflaster klebt an deinem Arm|Fremder Kaugummi klebt in deinem Haar
Lauwarmen Tee mit Mücke drin|Kalte Suppe mit Fettaugen
Den Siphon mit der Hand reinigen|Die Mausefalle leeren
Ein Rülpser bei der Hochzeitsrede|Ein Pups im vollen Aufzug
Schlafsack aus dem Fundbüro|Bademütze aus dem Fundbüro
Schleim als Handcreme|Schlamm als Shampoo
Eine Woche nach Knoblauch riechen|Eine Woche nach nassem Hund riechen
Ein Mundvoll Mücken beim Radfahren|Ein Schluck Seewasser mit Algen
Beim Gähnen landet eine Fliege im Mund|Beim Schlafen krabbelt was übers Gesicht
Kalte Spucke auf der Wange|Warmer Atem im Nacken
Zwiebelsaft als Parfüm|Essig als Mundspülung
Das Handy aus dem Klo fischen|Den Ring aus dem Hundehaufen fischen
Stricken mit fremden Haaren|Basteln mit fremdem Kaugummi
`)],
tief:['Tiefgründig',L(`
Wissen, wann du stirbst|Wissen, woran du stirbst
Zehn Jahre zurückreisen und bleiben|Zehn Jahre vorspringen und bleiben
Immer die Wahrheit hören|Immer nur Nettes hören
Von allen gemocht werden|Von wenigen wirklich gekannt werden
Reich und oft allein|Knapp bei Kasse und nie allein
Einen Fehler ungeschehen machen|Einen schönen Tag nochmal erleben
Etwas Großes schaffen, keiner weiß es|Berühmt sein für etwas Kleines
Dein Leben als Film anschauen|Das Leben deiner Großeltern anschauen
Nie wieder streiten|Nie wieder schweigen, wenn es wichtig ist
Viele lockere Freunde|Eine einzige Freundschaft fürs Leben
Dein jüngeres Ich um Verzeihung bitten|Dein älteres Ich um Rat fragen
Alles vergessen, was wehtat|Nichts vergessen, was schön war
Sicherheit, aber wenig Abenteuer|Abenteuer, aber wenig Sicherheit
Deinem Herzen folgen und irren|Dem Kopf folgen und dich immer fragen
Ein kurzes, wildes Leben|Ein langes, ruhiges Leben
Zu ehrlich sein|Zu höflich sein
Bewundert werden|Verstanden werden
Erfahren, was andere über dich denken|Allen sagen, was du über sie denkst
Dein Talent ohne Leidenschaft leben|Deine Leidenschaft ohne Talent leben
Einmal mit Verstorbenen reden|Einmal mit deinen Urenkeln reden
Alle Antworten kennen|Immer neue Fragen haben
Verzeihen, ohne zu vergessen|Vergessen, ohne zu verzeihen
Eine Welt ohne Lügen|Eine Welt ohne Geheimnisse
Von vorn anfangen, mit deinem Wissen|Genau hier weitermachen, mit mehr Mut
Dich selbst als Fremden kennenlernen|Einen Tag das Leben deiner Eltern leben
Immer gebraucht werden|Immer frei sein
Recht behalten|Frieden haben
Die Liebe finden und verlieren|Nie wissen, was du verpasst hast
Einem Fremden das Leben retten|Der besten Freundin einen Traum erfüllen
Heimweh haben|Fernweh haben
Alt und voller Geschichten|Jung und voller Pläne
Für immer an einem Ort bleiben|Nie länger als ein Jahr irgendwo bleiben
Zu viel fühlen|Zu wenig fühlen
Alles bereuen, was du getan hast|Alles bereuen, was du nicht getan hast
Im Moment leben, ohne Fotos|Alles festhalten, ohne es zu spüren
Der Klügste im Raum sein|Der Netteste im Raum sein
Eine Stunde mehr pro Tag|Ein Jahr mehr am Ende
Eine Wahrheit, die wehtut|Eine Lüge, die tröstet
Deine Kindheit nochmal erleben|Dein bestes Jahr noch vor dir haben
Die Welt ein bisschen besser machen|Einen Menschen sehr glücklich machen
Immer hoffen und oft enttäuscht werden|Nichts erwarten und oft überrascht werden
Wissen, dass es Außerirdische gibt|Wissen, dass wir allein sind
Dein Tagebuch wird veröffentlicht|Dein Tagebuch wird verbrannt
Nie wieder Angst vor Ablehnung|Nie wieder Zweifel an dir selbst
Gegen den Strom, aber allein|Mit dem Strom, aber gemeinsam
Als Erste gehen|Als Letzte bleiben
`)]};
const ABER=L(`
du musst dabei immer flüstern
jeden Morgen weckt dich dafür eine Blaskapelle
dafür trägst du ab sofort immer eine Badekappe
deine Mutter bekommt darüber jeden Tag einen Bericht
dafür darfst du nie wieder Musik aussuchen
dir folgt ab jetzt überall eine Gans
dafür musst du jedes Mal klatschen, wenn jemand reinkommt
dafür riechst du sonntags nach Räucherfisch
das steht dann ganz groß auf deinem T-Shirt
dafür verlierst du jedes Schere, Stein, Papier
ab jetzt antwortest du auf jede Frage zuerst mit „Potzblitz“
dafür ist dein Handy für immer auf Finnisch
dafür lacht jeden Abend um acht jemand vor deinem Fenster
dafür hast du immer eine nasse Socke
die Person links von dir muss das auch
dafür darfst du nie wieder in einem Bett mit Kissen schlafen
ein Kamerateam begleitet dich dabei einen Monat lang
dafür musst du jeden Tag einem Baum dein Leben erzählen
dafür nennt dich jeder nur noch „Schnuffi“
dafür läuft bei dir im Bad immer Marschmusik
dafür schnarchst du ab heute dreimal so laut
dafür passt dir nie wieder eine Hose richtig
dafür musst du bei jedem Gewitter draußen tanzen
dafür isst jemand immer deinen letzten Bissen
dafür hast du jeden Montag Schluckauf
du musst es heute noch allen Kontakten erzählen
dafür ziehst du mit deinem strengsten Lehrer zusammen
dafür wechselt deine Haarfarbe täglich von allein
dafür klingelt es jede Nacht um drei einmal an der Tür
dafür darfst du nie wieder Danke sagen
dafür musst du überall fünfzehn Minuten zu früh sein
ein Papagei wiederholt ab jetzt alles, was du sagst
dafür kannst du nie wieder pfeifen, singen oder summen
dafür musst du dich immer auf den Boden setzen
dafür geht jede Tür erst beim dritten Versuch auf
dafür bekommst du nur noch Socken geschenkt
dafür trägst du bei jeder Feier ein Hummerkostüm
dafür musst du jeden Satz mit „mein Lieber“ beenden
dafür verlierst du jeden Tag genau einen Handschuh
du darfst nie erklären, warum
dafür schreibst du ab jetzt alles mit der falschen Hand
dafür wohnt ein Dudelsackspieler über dir
dafür wird dein peinlichstes Foto dein Profilbild, ein Jahr lang
dafür ist deine Lieblingsfarbe ab heute verboten
dafür musst du vor jedem Essen eine Rede halten
dafür kannst du nur noch im Schneckentempo tippen
dafür brennt bei dir für immer das Licht
dafür musst du jeden Hund auf der Straße förmlich grüßen
dafür gibt es bei dir nur noch lauwarme Getränke
dafür hast du nie wieder Empfang, wenn es drauf ankommt
dafür musst du einmal die Woche auf einem Kindergeburtstag zaubern
dafür verstehst du nie wieder einen Witz beim ersten Mal
dafür gehört dein Samstagvormittag für immer dem Flohmarkt
dafür musst du alle Treppen auf allen vieren hoch
dafür quietschen deine Schuhe, für immer
dafür beginnt jeder deiner Anrufe mit einem Jodler
dafür musst du dein Lieblingsessen ein Jahr lang weglassen
dafür bekommt die Person rechts von dir eine Million
dafür ist dein Bett ab heute eine Hängematte im Flur
dafür zählt eine Stimme laut deine Schritte
dafür musst du bei jedem Foto die Zunge rausstrecken
dafür darfst du nur noch sonntags Süßes essen
dafür wirst du nie wieder beim Verstecken gewinnen
dafür musst du alle deine Pflanzen siezen
dafür hast du immer genau ein Puzzleteil zu wenig
dafür entscheidet ein Würfel, wann du Feierabend hast
`);
const TASKS=L(`
Die Wahl 15 Sekunden lang wie vor Gericht verteidigen.
Die Wahl als Eilmeldung im Fernsehen verkünden.
Drei Gründe nennen. Einer davon muss gelogen sein.
Eine Person überreden, doch noch die Seite zu wechseln.
Die Wahl begründen, ohne das Wort „ich“ zu sagen.
Eine Siegesrede halten, trotz klarer Niederlage.
Die eigene Seite anpreisen wie auf dem Wochenmarkt.
Sich dramatisch bei der Mehrheit entschuldigen.
Die Wahl so erklären, dass ein Fünfjähriger sie versteht.
Die Wahl in fünf Sekunden pantomimisch vorspielen.
Den größten Nachteil nennen und dabei strahlen.
Den ersten Tag mit dieser Entscheidung beschreiben.
Den Hauptgrund flüstern, als wäre er streng geheim.
Die Wahl nur mit Tiergeräuschen und Gesten begründen.
Einen Werbespruch für die eigene Seite erfinden.
Erklären, was Oma zu dieser Wahl sagen würde.
Der Mehrheit tief in die Augen schauen und sagen: „Ihr werdet sehen.“
Die Begründung singen. Eine Zeile reicht.
Eine gemeine Nachfrage der Mehrheit beantworten.
Die Wahl erklären wie ein übermüdeter Professor.
Der Mehrheit ein Kompliment machen, das keins ist.
Eine Partei für die eigene Seite gründen. Name und Motto, bitte.
Die eigene Wahl kommentieren wie ein Fußballspiel.
Das Erlebnis erzählen, das zu dieser Wahl geführt hat. Erfinden erlaubt.
`);
const MIX='mix',KEYS=Object.keys(PACKS);
const HIT=['Durchschaut!','Treffer!','Erwischt!','Volltreffer!'],MISS=['Daneben!','Reingefallen!','Falsch gedacht!','Denkste!'];
const HITS=['Wie ein offenes Buch.','Gruselig, wie gut das geht.','Überraschung geht anders.','Zu leicht.'],MISSS=['Wer bist du überhaupt?','Da müsst ihr mal reden.','Das kam unerwartet.','Menschenkenntnis: ausbaufähig.'];
const any=a=>a[Math.floor(Math.random()*a.length)];

const css=`
.g-eher .sp{flex:1;display:flex;flex-direction:column;width:100vw;margin:-12px 0 -40px calc(50% - 50vw);min-height:max(430px,calc(100vh - 66px - env(safe-area-inset-top,0px)));overflow:hidden;position:relative;background:#1d3557;user-select:none;-webkit-user-select:none}
.g-eher .sp[data-drag]{touch-action:none}
.g-eher .h{flex:1 1 0;min-height:0;border-radius:0;overflow:hidden;color:#fff;padding:0 22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;transition:flex-grow .42s cubic-bezier(.3,1.35,.5,1);position:relative;text-align:center;font-weight:500}
.g-eher .h:active{transform:none}
.g-eher .h:focus-visible{outline-offset:-8px;box-shadow:none}
.g-eher .u{background:#d42a3a;padding-top:48px;padding-bottom:40px}.g-eher .d{background:#1d3557;padding-top:40px;padding-bottom:48px}
.g-eher .drag .h{transition:none}
.g-eher .gone{padding-top:0;padding-bottom:0}
.g-eher .h .big{font-size:clamp(27px,8.6vw,46px);max-width:560px;line-height:1.14;hyphens:manual;text-wrap:balance}
.g-eher .small .big{font-size:20px}.g-eher .small{padding-top:26px;padding-bottom:26px}.g-eher .small .face{display:none}
.g-eher .face{width:84px;height:54px;flex:none;display:block}
.g-eher .pu{transform:translateY(var(--py,0));transition:transform .15s}
.g-eher .ey{animation:g-eher-bl 4.3s infinite;transform-box:fill-box;transform-origin:center}.g-eher .d .ey{animation-delay:1.7s}
@keyframes g-eher-bl{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}
.g-eher .m1,.g-eher .m2{display:none}.g-eher .joy .m0,.g-eher .sad .m0{display:none}.g-eher .joy .m1,.g-eher .sad .m2{display:block}
.g-eher .seam{height:0;position:relative;z-index:3;display:flex;justify-content:center;align-items:center}
.g-eher .or{flex:none;width:86px;height:86px;border-radius:50%;background:#fff;color:#1d3557;font:400 25px/1 Anton,Impact,sans-serif;display:grid;place-items:center;border:5px solid #1d3557;padding:0}
.g-eher .or.go{animation:g-eher-pu 1.5s infinite}@keyframes g-eher-pu{50%{transform:scale(1.1)}}
.g-eher .or.num{font-size:46px;width:108px;height:108px}
.g-eher .tag{position:absolute;left:50%;transform:translateX(-50%);z-index:4;background:#1d3557;color:#fff;border-radius:10px;padding:6px 12px;font-size:15px;font-weight:700;white-space:nowrap;max-width:94%;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.g-eher .tag.t{top:10px}.g-eher .tag.b{bottom:12px;background:#fff;color:#1d3557}
.g-eher .tag.sk{pointer-events:auto;min-height:44px}
.g-eher .res{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px 22px calc(20px + env(safe-area-inset-bottom));color:#fff;text-align:center}
.g-eher .res .btn,.g-eher .bar .btn{background:#fff;color:#1d3557;max-width:560px}
.g-eher .res>.btn{margin-top:auto}.g-eher .res>:first-child{margin-top:auto}
.g-eher .res .big{font-size:clamp(28px,9vw,46px);max-width:560px}
@media(max-height:600px){.g-eher .di .face{display:none!important}.g-eher .di .bar{gap:8px;padding-top:8px;padding-bottom:6px}}.g-eher .bar .zahl{color:#fff;min-height:36px;padding:2px 12px}.g-eher .stamp{font:400 clamp(38px,12vw,58px)/1 Anton,Impact,sans-serif;background:#ffd23f;color:#1c0a12;padding:12px 18px;border-radius:10px;transform:rotate(-4deg)}
.g-eher .stamp.no{background:#fff}
.g-eher .dark{background:#1d3557;border-radius:10px;padding:6px 12px;font-weight:700}
.g-eher .bar{background:#1d3557;border-top:5px solid #fff;color:#fff;padding:14px 16px calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;position:relative;z-index:4}
.g-eher .bar .big{font-size:25px}.g-eher .bar .chips{justify-content:center}
.g-eher .bar .chip,.g-eher .nums button{background:#fff;color:#1d3557}.g-eher .bar .chip[aria-pressed=true]{background:#ffd23f;color:#1c0a12}
.g-eher .nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(44px,1fr));gap:5px;width:100%;max-width:560px}.g-eher .nums button{font:400 24px Anton,Impact,sans-serif;padding:0;min-height:50px}
.g-eher .di .h{padding:12px 18px;gap:4px;min-height:66px}.g-eher .di .gone{padding:0;min-height:0}.g-eher .di .h .big{font-size:26px}.g-eher .di .small .big{font-size:18px}.g-eher .di .face{display:none!important}.g-eher .di .joy .face{display:block}
.g-eher .many .face{display:none!important}.g-eher .many .chips{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;max-width:560px}.g-eher .many .chip{padding:4px;font-size:15px;min-height:44px;line-height:1.1;overflow-wrap:anywhere}
.g-eher .di .n{font-size:46px}.g-eher .di .small .n{font-size:30px}
.g-eher .n{font:400 58px/1 Anton,Impact,sans-serif}.g-eher .small .n{font-size:36px}
.g-eher .ab{background:#ffd23f;color:#1c0a12;padding:58px 22px calc(18px + env(safe-area-inset-bottom));gap:14px;align-items:center;text-align:center}
.g-eher .ab .word{font:400 clamp(64px,24vw,112px)/1 Anton,Impact,sans-serif;color:#1c0a12}
.g-eher .ab .big,.g-eher .res .big{text-wrap:balance}
.g-eher .ab .big{font-size:clamp(25px,7.6vw,38px);max-width:560px}
.g-eher .ab .mid{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px}
.g-eher .ab .btn{max-width:560px}.g-eher .ab .btn2{background:#fff;font-size:19px}
.g-eher .ab .old{font-size:17px;font-weight:700}
.g-eher .pk{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.g-eher .pk .chip:first-child{grid-column:1/-1}
.g-eher .rk{display:flex;gap:12px;align-items:center;padding:12px 0;border-top:2px solid #1d3557}.g-eher .rk:first-child{border:0;padding-top:0}.g-eher .rk:last-child{padding-bottom:0}
.g-eher .rk>b{font:400 38px/1 Anton,Impact,sans-serif;min-width:46px;text-align:center;color:#1d3557}
.g-eher .rk .big{font-size:22px}.g-eher .rk p{font-size:16px;line-height:1.35}
.g-eher .pct{font:400 84px/1 Anton,Impact,sans-serif}
.g-eher .stick{position:sticky;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2}
@media(max-height:640px){.g-eher .face{display:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);

const FACE=`<svg class="face" viewBox="0 0 84 54" aria-hidden="true"><g class="ey"><circle cx="26" cy="17" r="13" fill="#fff"/><circle cx="58" cy="17" r="13" fill="#fff"/><g class="pu" fill="#1c0a12"><circle cx="26" cy="17" r="6"/><circle cx="58" cy="17" r="6"/></g></g><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path class="m0" d="M33 44h18"/><path class="m1" d="M26 38q16 17 32 0"/><path class="m2" d="M30 49q12-13 24 0"/></g></svg>`;
const ART=`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M30 104a70 70 0 0 1 140 0z" fill="#fff"/><path d="M30 112a70 70 0 0 0 140 0z" fill="#1d3557"/><path d="M14 104h172v8H14z" fill="#ffd23f"/>
<circle cx="78" cy="72" r="12" fill="#1d3557"/><circle cx="122" cy="72" r="12" fill="#1d3557"/><g class="m" style="--a:m-kurz;--t:translate(-6px,6px);--d:4.4s"><circle cx="81" cy="68" r="4" fill="#fff"/><circle cx="125" cy="68" r="4" fill="#fff"/></g><path d="M62 50l24 4M138 50l-24 4" stroke="#1d3557" stroke-width="7" stroke-linecap="round"/>
<circle cx="78" cy="140" r="12" fill="#fff"/><circle cx="122" cy="140" r="12" fill="#fff"/><g class="m" style="--a:m-kurz;--t:translate(0,-8px);--d:4.4s;--w:-2.2s"><circle cx="78" cy="144" r="5" fill="#1d3557"/><circle cx="122" cy="144" r="5" fill="#1d3557"/></g><path d="M84 166q16-10 32 0" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>
<g fill="#ffd23f"><path class="m" style="--t:translateY(-4px);--d:1.8s" d="M100 8l17 21H83z"/><path class="m" style="--t:translateY(4px);--d:1.8s;--w:-.9s" d="M100 192l17-21H83z"/></g><circle cx="100" cy="108" r="21" fill="#ffd23f"/><path d="M93 102q0-8 8-8 8 0 8 7 0 5-8 9v3" fill="none" stroke="#1d3557" stroke-width="5" stroke-linecap="round"/><circle cx="101" cy="121" r="3.200" fill="#1d3557"/></svg>`;

function start(ctx){
const P=ctx.players,N=P.length,root=ctx.root,nm=i=>esc(P[i].name);
let S=ctx.saved,tk=0,lock=false,t0=0,dy=null,moved=false;
const cfg=Object.assign({mode:'alle',pack:MIX,k:1,prize:'punkt'},store.get('eher.set',{}));
if(!PACKS[cfg.pack])cfg.pack=MIX;
const KS=N===2?[3,5,8]:N<6?[2,3,4]:[1,2,3];
const save=()=>ctx.save(S);
const later=(ms,f)=>{const t=tk;setTimeout(()=>{if(!ctx.dead&&t===tk)f()},ms)};
const html=h=>{tk++;lock=false;dy=null;root.innerHTML=h;scrollTo(0,0)};
const $=s=>root.querySelector(s);
const duo=()=>S.mode==='rat';
const chooser=()=>(S.r+S.off)%N,guesser=()=>(chooser()+1)%N;
const newQ=()=>{let p=S.pack;if(p===MIX){const k=KEYS.filter(x=>x!==S.lp);p=k[Rabatz.topf(k.map(x=>['eher.'+x,PACKS[x][1]]))]}S.lp=p;const q=draw('eher.'+p,PACKS[p][1]).split('|');S.q=Math.random()<.5?q:[q[1],q[0]];S.side=S.guess=S.up=null;S.sel=[];S.ab=[];S.abr=null;S.task=null};

function menu(){
 const g=(l,k,o)=>`<div class="seg" role="group" aria-label="${l}"><span>${l}</span>${o.map(([v,t])=>`<button data-set="${k}" data-v="${v}" aria-pressed="${String(cfg[k])===String(v)}">${t}</button>`).join('')}</div>`;
 const rat=N===2||cfg.mode==='rat';
 html(`<h2>Entscheidet euch!</h2>
${N>2?g('Modus','mode',[['alle','Alle zeigen'],['rat','Einer rät']]):''}
<p>${rat?(N===2?'Einer wählt heimlich, der andere sagt voraus, was.':'Einer wählt heimlich, der Nächste sagt voraus, was. Dann wandert es reihum.'):'Auf drei zeigen alle nach oben oder unten.'}</p>
<div class="pk"><button class="chip" data-set="pack" data-v="mix" aria-pressed="${cfg.pack===MIX}">Alles gemischt</button>${KEYS.map(k=>`<button class="chip" data-set="pack" data-v="${k}" aria-pressed="${cfg.pack===k}">${PACKS[k][0]}</button>`).join('')}</div>
${rat?g('Jeder wählt','k',KS.map((x,i)=>[i,x+'×'])):g('Minderheit kriegt','prize',[['punkt','Punkte'],['aufgabe','Aufgabe']])}
<button class="btn" data-a="new" style="margin-top:auto">Losspielen</button>`)}

function neu(off=0){ctx.neu();const rat=N===2||cfg.mode==='rat';
 S={ph:rat?'pick':'ask',mode:rat?'rat':'alle',pack:cfg.pack,prize:cfg.prize,r:0,off,total:rat?N*KS[cfg.k]:12,sc:P.map(()=>0),st:P.map(()=>({hit:0,read:0,fall:0,stay:0,t:0})),nx:1+Math.floor(Math.random()*2),uni:0,tie:0,out:0,flip:0,abn:0,hard:null,lp:''};
 newQ();save();if(rat)toPick();else show()}
const toPick=()=>ctx.pass(P[chooser()].name,()=>pick(),'Du wählst gleich heimlich. Nicht spicken lassen!');

const half=(c,i,extra='',tag='button')=>`<${tag} class="h ${c}" ${tag==='button'?`data-half="${i}"`:''}>${FACE}${extra}<span class="big">${esc(S.q[i])}</span></${tag}>`;
const cnt=()=>`${S.r+1} von ${S.total}`;

function pick(){t0=performance.now();html(`<div class="sp" data-drag="pick"><span class="tag t">${nm(chooser())} wählt heimlich · ${cnt()}</span>${half('u',0)}<div class="seam"><button class="or" data-a="re" aria-label="oder. Antippen für eine andere Frage">oder</button></div>${half('d',1)}<span class="tag b">Tippen oder ziehen. „oder“ tauscht die Frage.</span></div>`)}
function guess(){html(`<div class="sp" data-drag="guess"><span class="tag t">${nm(guesser())}: Was nimmt ${nm(chooser())}?</span>${half('u',0)}<div class="seam"><span class="or" style="font-size:44px">?</span></div>${half('d',1)}<span class="tag b">Tipp auf die Seite, die du erwartest</span></div>`)}
const handOver=()=>ctx.pass(P[guesser()].name,()=>{guess()},`${P[chooser()].name} hat gewählt. Jetzt sagst du voraus, was.`);

// Eine Hälfte wächst und schluckt die andere
function swallow(i){const h=root.querySelectorAll('.h'),s=$('.seam');root.querySelector('.sp').classList.remove('drag');h[i].style.flexGrow=1;h[1-i].style.flexGrow=0;h[1-i].classList.add('gone','sad');h[1-i].classList.remove('joy');h[i].classList.add('joy');h[i].classList.remove('sad');if(s)s.style.visibility='hidden'}
function choose(i){if(lock)return;lock=true;const m=$('.sp').dataset.drag;
 sound.pop();buzz(25);swallow(i);
 if(m==='pick'){S.side=i;const s=Math.min(99,(performance.now()-t0)/1000);S.st[chooser()].t+=s;if(!S.hard||s>S.hard.s)S.nhard={s,q:S.q};S.ph='hand';save();later(480,handOver)}
 else{S.guess=i;const ok=i===S.side,c=S.st[chooser()];if(ok){S.sc[guesser()]++;S.st[guesser()].hit++;c.read++}
  if(S.nhard){S.hard=S.nhard;S.nhard=null}
  S.line=[any(ok?HIT:MISS),any(ok?HITS:MISSS)];S.ph='reveal';save();later(420,()=>reveal(true))}}

function reveal(live){
 const c=chooser(),g=guesser(),ok=S.guess===S.side;
 html(`<div class="sp"><span class="tag t">${nm(c)} nimmt …</span>${half('u',0,'','div')}<div class="seam"><span class="or go">oder</span></div>${half('d',1,'','div')}</div>`);
 const done=()=>{swallow(S.side);$('.tag').remove();root.querySelectorAll('.h').forEach(x=>x.innerHTML='');
  $('.sp').insertAdjacentHTML('beforeend',`<div class="res" role="status">${FACE}<p class="dark">${nm(c)} nimmt</p><p class="big">${esc(S.q[S.side])}</p><p class="stamp ${ok?'':'no'}">${S.line[0]}</p><p class="dark">${ok?`Ein Punkt für ${nm(g)}. ${S.line[1]}`:S.line[1]}</p>${N===2?`<p class="dark">${nm(0)} ${S.sc[0]} : ${S.sc[1]} ${nm(1)}</p>`:''}<button class="btn" data-a="aft">${S.r===S.nx?'Moment, da gibt es ein Aber':S.r+1>=S.total?'Zur Siegerehrung':`${nm(g)}, jetzt wählst du`}</button></div>`);
  $('.res').classList.add(ok?'joy':'sad');if(live){fx.stamp($('.stamp'));ok?sound.good():(sound.bad(),fx.shake($('.res .big')));buzz(ok?60:[40,40,40])}};
 if(!live)return done();
 sound.drum(1300);const hs=root.querySelectorAll('.h');let k=0;const wob=()=>{if(k>5)return done();const x=k%2?1.5:.67;hs[0].style.flexGrow=x;hs[0].classList.toggle('joy',x>1);hs[1].classList.toggle('joy',x<1);hs[0].classList.toggle('sad',x<1);hs[1].classList.toggle('sad',x>1);k++;later(220,wob)};wob()}

// Aber-Karten
function after(){if(S.r===S.nx){S.nx+=2+Math.floor(Math.random()*2);S.ph='aber';S.ab=[draw('eher.aber',ABER)];S.abr=null;S.abn++;save();aber(true)}else next()}
function abSide(){return duo()?S.side:S.up*2>=N?0:1}
function aber(live){const s=abSide(),d=duo(),c=chooser(),last=S.ab.at(-1),r=S.abr;
 const head=d?`${nm(guesser())} liest vor, ${nm(c)} antwortet`:S.up*2===N?'An alle, die oben gewählt haben':S.up%N?'An die Mehrheit':'An alle';
 html(`<div class="sp ab"><span class="tag t">${head}</span>
<p class="old">${d?nm(c)+' nimmt':'Ihr nehmt'}: ${esc(S.q[s])}</p>${S.ab.length>1?`<p class="hint">${S.ab.slice(0,-1).map(x=>'Aber '+esc(x)).join('. ')}.</p>`:''}
<div class="mid">${r===null?`<p class="word">ABER</p><p class="big">${esc(last)}.</p>`:`<p class="stamp no">${r?(d?'Standhaft!':'Alle standhaft!'):(d?'Umgefallen!':'Es bröckelt!')}</p><p class="big">${r?(d?'Nicht mal das hilft.':'Euch ist nicht zu helfen.'):(d?`Dann also: ${esc(S.q[1-s])}`:'Wer gewechselt ist, schuldet allen eine Erklärung.')}</p>`}</div>
${r===null?`<button class="btn" data-a="stay">${d?'Ich bleib dabei':'Alle bleiben dabei'}</button><button class="btn btn2" data-a="fall">${d?'Dann lieber das andere':'Jemand wechselt'}</button>`
:`<button class="btn" data-a="next">${S.r+1>=S.total?'Zur Siegerehrung':d?`${nm(guesser())}, jetzt wählst du`:'Nächste Frage'}</button>${r&&S.ab.length<3?'<button class="btn btn2" data-a="more">Noch ein Aber drauflegen</button>':''}`}</div>`);
 if(live)fx.stamp($('.word')||$('.stamp'));if(live&&r===null){sound.boom();buzz(90)}}
function next(){S.r++;if(S.r>=S.total){S.ph='end';save();return end(true)}
 S.ph=duo()?'pick':'ask';newQ();save();if(duo())pick();else ask()}

// Gruppe
function ask(){html(`<div class="sp"><span class="tag t">Vorlesen, dann auf „oder“ tippen · ${cnt()}</span>${half('u',0,'','div')}<div class="seam"><button class="or go" data-a="cd" aria-label="oder. Antippen startet den Countdown">oder</button></div>${half('d',1,'','div')}<button class="tag b sk" data-a="skip">Andere Frage</button></div>`)}
function cd(){if(lock)return;const o=$('.or'),hs=root.querySelectorAll('.h');lock=true;$('.sk')?.remove();$('.tag').textContent='Finger bereit: nach oben oder unten!';o.classList.remove('go');o.classList.add('num');o.disabled=true;let k=3;
 const f=()=>{if(k){o.textContent=k;beep(440+(3-k)*110,130);buzz(30);fx.pop(o);hs.forEach((h,i)=>{h.style.flexGrow=(k+i)%2?1.12:.9;h.style.setProperty('--py',i?'-6px':'6px')});k--;return later(750,f)}
  hs.forEach(h=>h.style.flexGrow=1);o.style.fontSize='30px';o.textContent='Zeigt!';fx.pop(o);beep(990,420);buzz(200);S.ph='count';save();later(1300,count)};f()}
function count(){html(`<div class="sp${N>6?' many':''}">${half('u',0,'','div')}${half('d',1,'','div')}<div class="bar"><p class="big">Wie viele zeigen nach oben?</p><div class="nums">${Array.from({length:N+1},(_,i)=>`<button data-up="${i}">${i}</button>`).join('')}</div></div></div>`)}
function setUp(k){S.vor=JSON.stringify({uni:S.uni,tie:S.tie,out:S.out,hard:S.hard});S.up=k;const m=Math.min(k,N-k),s=Math.abs(2*k-N)/N;if(!m)S.uni++;else if(2*k===N)S.tie++;else if(m===1)S.out++;
 if(!S.hard||s<S.hard.s)S.hard={s,q:S.q,up:k};
 S.task=draw('eher.task',TASKS);S.ph='dist';save();dist(true)}
const minor=()=>{const k=S.up,m=Math.min(k,N-k);return m&&2*k!==N?{m,side:k<N-k?0:1}:null};
function dist(live){const k=S.up,m=minor(),pts=S.prize==='punkt',nr=S.r===S.nx?'Moment, da gibt es ein Aber':S.r+1>=S.total?'Zur Siegerehrung':'Nächste Frage';
 html(`<div class="sp di${N>6?' many':''}">${half('u',0,'<b class="n">0</b>','div')}${half('d',1,'<b class="n">0</b>','div')}<div class="bar"></div></div>`);
 const hs=root.querySelectorAll('.h'),bar=$('.bar'),ns=root.querySelectorAll('.n');
 const done=()=>{hs.forEach((h,i)=>{const v=i?N-k:k,f=v/N;if(live)fx.count(ns[i],v,undefined,500);else ns[i].textContent=v;h.style.flexGrow=v?Math.min(.72,Math.max(.28,f)):0;h.classList.toggle('gone',!v);h.classList.toggle('small',f<.5&&v>0);h.classList.toggle('joy',f>.5);h.classList.toggle('sad',f<.5)});
  let t;
  if(!m)t=k%N?`<p class="big stampy">Genau gespalten!</p><p>Kein Punkt, aber jede Seite darf der anderen einmal den Kopf schütteln.</p>`:`<p class="big stampy">Einstimmig!</p><p>Unheimlich. Habt ihr das abgesprochen?</p>`;
  else if(pts)t=`<p class="big stampy">${m.m===1?'Ganz allein! Wer kriegt den Punkt?':`Die ${m.m} Mutigen kriegen je einen Punkt`}</p><div class="chips">${P.map((p,i)=>`<button class="chip" data-who="${i}" aria-pressed="${S.sel.includes(i)}">${esc(p.name)}</button>`).join('')}</div>`;
  else t=`<p class="big stampy">${m.m===1?`Ganz allein ${m.side?'unten':'oben'}! Zur Strafe:`:`Die ${m.m} ${m.side?'unten':'oben'} müssen ran:`}</p><p style="font-size:19px">${esc(S.task)}</p>`;
  bar.innerHTML=t+`<button class="btn" data-a="dnext">${nr}</button>${S.vor?'<button class="link zahl" data-a="zahl">Vertippt? Ändern</button>':''}`;lab();
  if(live){fx.stamp($('.stampy'));sound.good();buzz(60)}};
 if(live){bar.innerHTML='<p class="big">Auszählung …</p>';sound.drum(900);later(950,done)}else done()}
// Knopf im Punktemodus: erst wenn alle Namen stehen, gibt es Punkte
function lab(){const m=minor(),b=$('[data-a=dnext]');if(!m||S.prize!=='punkt'||!b)return;const o=m.m-S.sel.length;b.dataset.l??=b.textContent;b.textContent=o?'Ohne Punkte weiter':b.dataset.l;b.style.opacity=o?.72:1}
function dnext(){const m=minor();if(m&&S.prize==='punkt'&&S.sel.length===m.m)S.sel.forEach(i=>S.sc[i]++);S.sel=[];after()}

// Profile: pro Person das auffälligste, möglichst jedes nur einmal
function profiles(){const n=S.total/N,avg=S.st.reduce((a,s)=>a+s.t,0)/S.total,mx=Math.max(...S.sc);
 const c=P.map((p,i)=>{const s=S.st[i],pt=S.sc[i],t=s.t/n;
  return (duo()?[
   [s.hit/n>=.8?9:0,'Gedankenleser','Weiß vor dir, was du willst. Bitte nicht zum Geburtstag überraschen.'],
   [s.hit===0?9:0,'Navi ohne Empfang','Sehr überzeugt, sehr falsch. Immerhin mit Haltung.'],
   [s.fall>=2?8.5:s.fall?6:0,'Fähnchen im Wind','Ein einziges Aber, und die Überzeugung packt ihre Koffer.'],
   [s.stay>=2?8.2:s.stay?5.5:0,'Betonkopf mit Herz','Bleibt dabei. Auch mit Gans, Badekappe und Blaskapelle.'],
   [s.read===0?8:s.read/n<=.35?6.5:0,'Rätsel auf zwei Beinen','Niemand weiß, was hier als Nächstes kommt. Auch die Person selbst nicht.'],
   [s.read/n>=.8?7.5:0,'Offenes Buch','Großdruck, mit Bildern. Pokern lieber lassen.'],
   [t<avg*.7?7:0,'Blitzbirne',`Entscheidet in ${t.toFixed(1).replace('.',',')} Sekunden. Denken wird überschätzt.`],
   [t>avg*1.35?7:0,'Grübelmaschine',`Braucht im Schnitt ${Math.round(t)} Sekunden. Steht vermutlich noch vor dem Kühlregal.`],
   [3,'Solide Wundertüte','Mal so, mal so. Aber immer mit gutem Gewissen.'],
   [2.5,'Diplomat im Dienst','Findet beide Seiten verständlich und wählt trotzdem die falsche.'],
   [2,'Geheimtipp','Unauffällig unterwegs. Genau das ist verdächtig.']]:[
   [pt===mx&&pt?9:0,'Rebell vom Dienst','Schwimmt gegen den Strom, notfalls auch im Planschbecken.'],
   [pt===0?8:0,'Stimme des Volkes','Will, was alle wollen. Wäre ein prima Durchschnitt.'],
   ...[['Goldene Mitte','Trifft den Geschmack aller, ohne es zu versuchen.'],['Mitschwimmer der Extraklasse','Der Strom kommt extra hier vorbei.'],['Stabile Mehrheit','Könnte morgen Bürgermeister werden.'],['Unauffällig genial','Hat immer recht, sagen die anderen. Weil sie dasselbe sagen.'],['Herdenprofi','Weiß genau, wo alle hinlaufen, und ist schon da.']].map((x,q)=>[pt?0:7.9-(q+i)%5*.1,...x]),
   [pt>=4?7:0,'Einzelstück','Dieser Geschmack wurde nur einmal hergestellt.'],
   [pt===1?6:0,'Heimlicher Abweichler','Einmal aus der Reihe getanzt und sofort wieder eingereiht.'],
   [pt?5:0,'Teilzeit-Querkopf','Meistens brav, aber mit Aussetzern.'],[pt?4:0,'Eigenbrötler auf Probe','Manchmal muss man eben allein recht haben.'],[pt?3:0,'Wackelkandidat','Mal Herde, mal Wildnis. Hauptsache Bewegung.'],[pt?2:0,'Freigeist mit Pausen','Denkt selbst, aber nicht den ganzen Tag.']]).filter(x=>x[0])});
 const used=new Set(),out=[];P.map((p,i)=>i).sort((a,b)=>Math.max(...c[b].map(x=>x[0]))-Math.max(...c[a].map(x=>x[0]))).forEach(i=>{const l=c[i].sort((a,b)=>b[0]-a[0]);const x=l.find(y=>!used.has(y[1]))||l[0];used.add(x[1]);out[i]=x});return out}
function end(live){const o=P.map((p,i)=>i).sort((a,b)=>S.sc[b]-S.sc[a]),mx=S.sc[o[0]],w=o.filter(i=>S.sc[i]===mx),pts=duo()||S.prize==='punkt',pr=pts?profiles():[];ctx.ergebnis(pts&&N>2&&mx?[...S.sc]:null);
 const hits=S.sc.reduce((a,b)=>a+b,0),pct=Math.round(duo()?100*hits/S.total:100*S.uni/S.total);
 const team=duo()?(pct>=80?['Ein Hirn, zwei Körper','Ihr könntet auch einfach schweigen.']:pct>=55?['Eingespieltes Team','Die groben Macken kennt ihr voneinander.']:pct>=30?['Da geht noch was','Eine Münze hätte das mindestens genauso gut gekonnt.']:['Kennt ihr euch?','Stellt euch bitte nochmal vor.'])
  :S.uni>=S.total*.4?['Die Schafherde','Einer läuft los, alle hinterher. Sehr harmonisch, leicht gruselig.']:S.tie>=S.total*.3?['Das geteilte Königreich','Ihr könnt nicht mal zusammen Pizza bestellen.']:S.out>=S.total*.35?['Rudel mit Ausreißern','Immer steht einer allein da und findet das auch noch gut.']:['Die Debattierrunde','Einig seid ihr euch nur darin, dass die anderen spinnen.'];
 const h=!pts||N===2?team[0]:!mx?'Null Punkte für alle!':w.length===1?`${nm(w[0])} gewinnt!`:w.length===2?`${nm(w[0])} und ${nm(w[1])} vorn!`:'Gleichstand!';
 html(`<h1 class="center" style="font-size:clamp(38px,12vw,62px)">${h}</h1>
${duo()?`<div class="center"><p class="pct">0 %</p><p class="dark">${N===2?`so gut kennt ihr euch. ${team[1]}`:`richtig vorhergesagt. ${team[0]}: ${team[1]}`}</p></div>`:`<p class="dark center">${pts?team[0]+': ':''}${team[1]}</p>`}
${pts?`<div class="panel">${o.map(i=>`<div class="rk"><b>${S.sc[i]}</b><div><p class="big">${nm(i)}: ${pr[i][1]}</p><p>${pr[i][2]}</p></div></div>`).join('')}</div>`:`<div class="panel"><div class="rk"><b>${S.uni}</b><p>Mal wart ihr euch komplett einig.</p></div><div class="rk"><b>${S.tie}</b><p>Mal ging der Riss genau durch die Mitte.</p></div><div class="rk"><b>${S.out}</b><p>Mal stand jemand ganz allein da.</p></div>${S.abn?`<div class="rk"><b>${S.flip}</b><p>Mal hat ein Aber jemanden umgeworfen.</p></div>`:''}</div>`}
${S.hard?`<div class="panel"><p class="hint">${duo()?`Härteste Nuss, ${Math.max(2,Math.round(S.hard.s))} Sekunden gegrübelt`:`Am knappsten, ${S.hard.up} zu ${N-S.hard.up}`}</p><p class="big" style="font-size:22px">${esc(S.hard.q[0])}<br><span style="color:#c1121f">oder</span><br>${esc(S.hard.q[1])}</p></div>`:''}
<button class="btn stick" data-a="again">${N===2?'Revanche':'Nochmal'}</button><button class="btn btn2" data-a="exit">Anderes Spiel</button>`);
 const p=$('.pct');if(p){if(live)fx.count(p,pct,x=>Math.round(x)+' %');else p.textContent=pct+' %'}}

function show(){({pick:toPick,hand:handOver,reveal,aber,ask,count,dist,end})[S.ph]()}

root.addEventListener('click',e=>{if(moved){moved=false;return}const b=e.target.closest('button');if(!b)return;const D=b.dataset;
 if(D.set){cfg[D.set]=D.set==='k'?+D.v:D.v;store.set('eher.set',cfg);return menu()}
 if(D.half&&$('.sp[data-drag]'))return choose(+D.half);
 if(D.up){if(S.ph==='count')setUp(+D.up);return}
 if(D.who){const i=+D.who,m=minor();S.sel=S.sel.includes(i)?S.sel.filter(x=>x!==i):[...S.sel,i].slice(-m.m);save();root.querySelectorAll('[data-who]').forEach(x=>x.setAttribute('aria-pressed',S.sel.includes(+x.dataset.who)));fx.pop(b);if(S.sel.length===m.m)sound.pop();return lab()}
 switch(D.a){
 case'new':return neu();
 case're':case'skip':if(lock)return;newQ();save();sound.pop();(D.a==='re'?pick:ask)();root.querySelectorAll('.h .big').forEach(fx.pop);return;
 case'cd':return cd();
 case'aft':return after();
 case'dnext':return dnext();
 case'next':return next();
 case'more':S.ab.push(draw('eher.aber',ABER));S.abr=null;save();return aber(true);
 case'stay':case'fall':S.abr=D.a==='stay'?1:0;if(duo())S.st[chooser()][D.a]++;if(!S.abr)S.flip++;save();S.abr?sound.good():sound.bad();return aber(true);
 case'zahl':if(S.ph!=='dist'||!S.vor)return;Object.assign(S,JSON.parse(S.vor));S.vor=null;S.sel=[];S.ph='count';save();return count();
 case'again':return neu(N===2?1-S.off:Math.floor(Math.random()*N));
 case'menu':ctx.save(null);return menu();
 case'exit':return ctx.exit()}});
// Ziehen: die Grenze folgt dem Finger, die größere Farbe gewinnt
root.addEventListener('pointerdown',e=>{moved=false;const s=$('.sp[data-drag]');dy=s&&!lock&&s.contains(e.target)&&e.isPrimary?e.clientY:null});
root.addEventListener('pointermove',e=>{if(dy===null||lock)return;const d=e.clientY-dy,s=$('.sp'),H=s.clientHeight;if(Math.abs(d)<10&&!moved)return;moved=true;s.classList.add('drag');
 const f=Math.max(.08,Math.min(.92,.5+d/H)),[u,l]=root.querySelectorAll('.h');u.style.flexGrow=f;l.style.flexGrow=1-f;s.style.setProperty('--py',Math.max(-7,Math.min(7,d/12))+'px');
 [[u,f],[l,1-f]].forEach(([h,x])=>{h.classList.toggle('joy',x>.56);h.classList.toggle('sad',x<.44)})});
const up=e=>{if(dy===null)return;const d=e.clientY-dy;dy=null;if(!moved||lock)return;const s=$('.sp');s.classList.remove('drag');
 if(e.type==='pointerup'&&Math.abs(d)>60)choose(d>0?0:1);else{s.style.removeProperty('--py');root.querySelectorAll('.h').forEach(h=>{h.style.flexGrow=1;h.classList.remove('joy','sad')})}
 setTimeout(()=>moved=false,60)};
root.addEventListener('pointerup',up);root.addEventListener('pointercancel',up);
if(S&&S.q)show();else menu()}

Rabatz.register({id:'eher',daten:()=>[['Fragen',KEYS.map(k=>['eher.'+k,PACKS[k][1]])],['Wendungen mit Aber',[['eher.aber',ABER]]],['Aufgaben',[['eher.task',TASKS]]]],title:'Was wär dir lieber?',tag:'Zwei Übel, eine Wahl. Und dann kommt das Aber.',min:2,max:16,color:'#d42a3a',ink:'#ffffff',accent:'#1d3557',on:'#ffffff',words:'würdest du eher entweder oder dilemma zu zweit',art:ART,
rules:['Oben oder unten? Beides ist blöd oder beides ist toll, aber ihr müsst euch entscheiden.','Zu zweit wählt einer heimlich, der andere sagt es voraus. Jeder Treffer ist ein Punkt.','In der Gruppe zeigen alle auf drei nach oben oder unten. Die Minderheit kriegt Punkte oder eine Aufgabe.','Manchmal kommt ein Aber dazu. Bleibst du dann noch dabei?'],start});
})();
