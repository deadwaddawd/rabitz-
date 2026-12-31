// Wer lügt? Eine Person bekommt heimlich eine leicht andere Frage.
(()=>{
const {esc,shuffle,draw,sound,fx,buzz,beep,mic,micStop,MIC,store}=Rabatz;
const split=s=>s.trim().split('\n').map(l=>l.trim().split('|'));
// Zahlen: Frage A | Frage B | Einheit | Höchstwert
const NUM=split(`
Wie viele Stunden schläfst du in einer normalen Nacht?|Wie viele Stunden bist du an einem freien Tag am Handy?|Stunden|24
Wie viele Minuten brauchst du morgens im Bad?|Wie viele Minuten liegst du nach dem ersten Wecker noch im Bett?|Minuten|180
Wie viele Paar Schuhe besitzt du?|Wie viele Paar Schuhe sollte ein Mensch höchstens besitzen?|Paar|200
Wie viel Euro würdest du für ein richtig gutes Abendessen ausgeben?|Wie viel Euro würdest du für einen Haarschnitt ausgeben?|Euro|500
Wie viele Kugeln Eis schaffst du auf einmal?|Wie viele Kugeln Eis sind eine normale Portion?|Kugeln|50
Wie viele Tage hältst du es ohne Internet aus?|Wie viele Tage hältst du es ohne Süßes aus?|Tage|365
Wie viele Nudeln passen auf einmal in deinen Mund?|Wie viele Trauben passen auf einmal in deinen Mund?|Stück|200
Wie oft klingelt dein Wecker vor einem wichtigen Termin?|Wie oft schaust du vor einem wichtigen Termin auf die Uhr?|Mal|100
Wie viele Minuten Verspätung sind für dich noch pünktlich?|Ab wie vielen Minuten Verspätung wirst du richtig sauer?|Minuten|180
Wie viele Minuten dauert deine perfekte Dusche?|Wie viele Minuten dauert dein perfektes Frühstück?|Minuten|180
Wie viele Liegestütze schaffst du am Stück?|Wie viele Kniebeugen schaffst du am Stück?|Stück|500
Wie viel Euro müsste man dir zahlen, damit du eine lebende Schnecke küsst?|Wie viel Euro müsste man dir zahlen, damit du einen Tag lang ein Clownskostüm trägst?|Euro|99999
Wie viel Euro müsste man dir zahlen, damit du eine Glatze trägst?|Wie viel Euro müsste man dir zahlen, damit du dein Handy einen Monat abgibst?|Euro|99999
Wie viele Stücke Pizza schaffst du, wenn du richtig Hunger hast?|Wie viele Stücke Pizza isst du, wenn du höflich sein willst?|Stücke|50
Wie viele Pullover und Jacken besitzt du zusammen?|Wie viele T-Shirts besitzt du?|Teile|300
Wie viele Tage kann man eine Jeans tragen, bevor sie in die Wäsche muss?|Wie viele Tage kann man Bettwäsche benutzen, bevor sie in die Wäsche muss?|Tage|365
Wie viele Apps auf deinem Handy benutzt du wirklich?|Wie viele Apps auf deinem Handy könntest du sofort löschen?|Apps|300
Wie viele ungelesene Nachrichten hast du gerade ungefähr?|Wie viele Nachrichten verschickst du ungefähr am Tag?|Nachrichten|9999
Wie viele Fotos machst du in einem normalen Urlaub?|Wie viele Fotos machst du in einem normalen Monat?|Fotos|9999
Wie viele Bücher hast du in deinem Leben freiwillig gelesen?|Wie viele Bücher hast du in deinem Leben angefangen und nie beendet?|Bücher|999
Wie viele Folgen einer Serie schaffst du an einem Tag?|Nach wie vielen Folgen gibst du eine langweilige Serie auf?|Folgen|50
Wie viele Tassen Kaffee oder Tee trinkst du an einem Tag?|Wie viele Gläser Wasser trinkst du an einem Tag?|Stück|30
Wie viele Stunden Autofahrt am Stück sind okay?|Wie viele Stunden Wandern am Stück sind okay?|Stunden|24
Wie viele Haustiere wären für dich perfekt?|Wie viele Haustiere sind für eine Wohnung zu viele?|Tiere|50
Wie viele Leute kommen zu deiner perfekten Geburtstagsfeier?|Bei wie vielen Leuten wird dir eine Feier zu voll?|Leute|500
Wie viele Telefonnummern kannst du auswendig?|Wie viele Geburtstage kannst du auswendig?|Stück|100
Wie viele Sekunden kannst du die Luft anhalten?|Wie viele Sekunden kannst du auf einem Bein stehen, ohne zu wackeln?|Sekunden|600
Wie viele Stunden würdest du für ein Konzert anstehen?|Wie viele Stunden würdest du für ein kostenloses Handy anstehen?|Stunden|72
Wie alt wärst du gern für immer?|In welchem Alter ist man deiner Meinung nach richtig erwachsen?|Jahre|120
Bis zu welchem Alter darf man Kuscheltiere im Bett haben?|Bis zu welchem Alter darf man an Halloween um Süßes betteln?|Jahre|120
Wie viele Löffel Zucker verträgt ein guter Kakao?|Wie viele Scheiben Käse verträgt ein gutes Käsebrot?|Stück|30
Wie viele Kissen liegen in deinem Bett?|Wie viele Kissen gehören in ein perfektes Bett?|Kissen|50
Wie viele Gummibärchen isst du auf einmal?|Wie viele Chips isst du auf einmal?|Stück|500
Wie viel Euro liegen gerade in deinem Portemonnaie?|Wie viel Euro hast du diese Woche unnötig ausgegeben?|Euro|9999
Wie viel Euro darf ein T-Shirt höchstens kosten?|Wie viel Euro darf ein Wichtelgeschenk höchstens kosten?|Euro|500
Wie viel Euro würdest du für ein Paar Traumschuhe ausgeben?|Wie viel Euro würdest du für eine Traumkarte im Stadion oder Konzert ausgeben?|Euro|5000
Wie viele Tage nach Ablauf isst du noch einen Joghurt?|Wie viele Tage nach dem Kochen isst du noch die Reste?|Tage|100
Wie viele Minuten kannst du über dein Lieblingsthema reden?|Wie viele Minuten kannst du ruhig dasitzen, ohne etwas zu sagen?|Minuten|600
Wie viele Steckdosen braucht ein perfektes Zimmer?|Wie viele Lampen braucht ein perfektes Zimmer?|Stück|50
Wie viele Tage dauert der perfekte Urlaub?|Nach wie vielen Tagen Urlaub willst du wieder nach Hause?|Tage|365
Wie viele Koffer und Taschen nimmst du für eine Woche Urlaub mit?|Wie viele Paar Schuhe nimmst du für eine Woche Urlaub mit?|Stück|20
Wie viele Tauben könntest du gleichzeitig verjagen?|Wie viele Gänse könntest du gleichzeitig verjagen?|Tiere|500
Wie viele Fünfjährige könntest du allein einen Nachmittag lang hüten?|Wie viele Hunde könntest du allein einen Nachmittag lang hüten?|Stück|100
Wie oft hast du in der letzten Woche gekocht?|Wie oft hast du in der letzten Woche Essen bestellt oder geholt?|Mal|30
Wie viele Stunden könntest du in einem Fahrstuhl festsitzen, ohne durchzudrehen?|Wie viele Stunden könntest du eine Unterhaltung mit deiner alten Mathelehrkraft führen?|Stunden|48
Wie viele Sprachen würdest du gern können?|In wie vielen Sprachen kannst du Danke sagen?|Sprachen|50
Wie viele Länder hast du schon besucht?|Wie viele Länder willst du unbedingt noch sehen?|Länder|195
Wie oft drückst du die Schlummertaste an einem schlimmen Morgen?|Wie oft gähnst du an einem schlimmen Morgen?|Mal|50
Wie viele Kilometer würdest du zu Fuß für den besten Döner laufen?|Wie viele Kilometer würdest du mit dem Rad zu einem See fahren?|Kilometer|200
Wie viele Stockwerke gehst du freiwillig zu Fuß?|Ab welchem Stockwerk wird dir beim Runterschauen mulmig?|Stockwerke|100
Wie viele Minuten vor Abfahrt bist du am Bahnhof?|Wie viele Minuten vor Beginn bist du im Kino?|Minuten|180
Wie viele Stunden vor dem Flug bist du am Flughafen?|Wie viele Stunden brauchst du zum Kofferpacken?|Stunden|24
Wie viele verschiedene Passwörter benutzt du?|Wie viele Passwörter hast du schon vergessen?|Passwörter|200
Wie viele Fische sollte ein Aquarium haben?|Wie viele Pflanzen sollte eine Wohnung haben?|Stück|200
Wie viele Sekunden brauchst du, um eine Banane zu essen?|Wie viele Sekunden brauchst du, um ein Glas Wasser auszutrinken?|Sekunden|300
Wie viele Witze kannst du auswendig erzählen?|Wie viele Lieder kannst du komplett mitsingen?|Stück|500
Wie viele Spiegel hängen bei dir zu Hause?|Wie viele Uhren gibt es bei dir zu Hause?|Stück|50
Wie viele Tage würdest du auf einer einsamen Insel überleben?|Wie viele Tage würdest du allein in einer Berghütte aushalten?|Tage|999
Wie viele Minuten Smalltalk schaffst du mit Fremden?|Wie viele Minuten Smalltalk schaffst du mit entfernter Verwandtschaft?|Minuten|300
Wie viele Knoblauchzehen gehören in eine Pfanne für vier Leute?|Wie viele Zwiebeln gehören in eine Pfanne für vier Leute?|Stück|50
Wie viele Pfannkuchen schaffst du?|Wie viele Pfannkuchen sind eine normale Portion?|Stück|50
Wie viele Tabs hast du gerade im Browser offen?|Ab wie vielen offenen Tabs wird es peinlich?|Tabs|500
Wie viele Wochen vorher planst du deinen Geburtstag?|Wie viele Wochen vor Weihnachten kaufst du Geschenke?|Wochen|52
Wie viele Selfies hast du auf deinem Handy?|Wie viele Tierfotos hast du auf deinem Handy?|Fotos|9999
Wie viele Stunden nach dem Aufstehen bist du wirklich wach?|Wie viele Stunden vor dem Schlafen legst du das Handy weg?|Stunden|24
Wie viele Socken ohne Partner liegen bei dir herum?|Wie viele Socken mit Loch liegen bei dir herum?|Socken|100
Wie viele Minuten suchst du pro Woche nach Schlüssel, Handy oder Brille?|Wie viele Minuten räumst du pro Woche auf?|Minuten|999
Wie viele Leute hier könntest du im Armdrücken schlagen?|Wie viele Leute hier könntest du im Wettessen schlagen?|Leute|20
Wie viele Tage könntest du komplett schweigen?|Wie viele Tage könntest du nur die Wahrheit sagen?|Tage|365
Wie viele Burger schaffst du?|Wie viele Burger isst du im Monat?|Stück|50
Wie viele Ketchup-Portionen brauchst du für eine Tüte Pommes?|Wie viele Servietten brauchst du für einen Döner?|Stück|30
Wie viele Prozent Akku machen dich nervös?|Mit wie viel Prozent Akku gehst du aus dem Haus?|Prozent|100
Wie viele Prozent deiner guten Vorsätze ziehst du durch?|Wie viele Prozent deiner Träume weißt du morgens noch?|Prozent|100
Wie viele Prozent von dem, was du erzählst, ist leicht übertrieben?|Wie viele Prozent von dem, was andere erzählen, glaubst du?|Prozent|100
Wie viele Grad sollte es im Schlafzimmer haben?|Wie viele Grad sind perfekt für einen Spaziergang?|Grad|45
Ab wie vielen Grad gehst du in kurzer Hose raus?|Ab wie vielen Grad gehst du in den See?|Grad|45
`);
// Personen aus der Runde
const PER=split(`
Wer aus der Runde würde eine Woche ohne Handy durchhalten?|Wer aus der Runde wäre ohne Handy völlig verloren?
Wer käme allein im Wald am besten klar?|Wer würde im Wald als Erstes Freundschaft mit einem Tier schließen?
Wer würde einen Bankraub am besten planen?|Wer würde bei einem Bankraub als Erstes auffliegen?
Wen würdest du nachts um drei anrufen, wenn du Hilfe brauchst?|Wer ist nachts um drei garantiert noch wach?
Wer kann am besten ein Geheimnis bewahren?|Wer hat vermutlich die meisten Geheimnisse?
Wer wäre die beste Lehrkraft?|Wer hat früher die Lehrkräfte am meisten genervt?
Wer würde bei einer Kochshow gewinnen?|Wer würde bei einer Kochshow die Küche abfackeln?
Wem würdest du deine Pflanzen im Urlaub anvertrauen?|Wem würdest du dein Auto oder Fahrrad anvertrauen?
Wer wird irgendwann berühmt?|Wer wird irgendwann reich?
Wer wäre der beste Superheld?|Wer wäre der beste Bösewicht?
Wer lacht am lautesten?|Wer lacht am häufigsten im falschen Moment?
Wer würde in einem Horrorfilm am längsten überleben?|Wer würde in einem Horrorfilm nachsehen, was im Keller poltert?
Wer kommt immer zu spät?|Wer braucht am längsten, um sich fertig zu machen?
Wer würde einen Marathon schaffen?|Wer würde sich für einen Marathon anmelden und nie trainieren?
Wer redet sich aus jedem Ärger raus?|Wer gerät ständig in Ärger?
Wer schummelt bei Brettspielen?|Wer kann bei Brettspielen nicht verlieren?
Wer hat das ordentlichste Zimmer?|Wer räumt nur auf, wenn Besuch kommt?
Wer gibt die besten Ratschläge?|Wer gibt am häufigsten ungefragt Ratschläge?
Mit wem würdest du eine Weltreise machen?|Mit wem würdest du eine Wohnung teilen?
Wer würde im Zoo verloren gehen?|Wer würde aus dem Zoo ein Tier mitnehmen wollen?
Wer weint bei Filmen am ehesten?|Wer redet bei Filmen ständig dazwischen?
Wer schläft bei Filmen immer ein?|Wer verrät bei Filmen immer das Ende?
Wer könnte einen Tag lang König oder Königin spielen?|Wer könnte einen Tag lang komplett schweigen?
Wer würde am ehesten mit einem Fremden ins Gespräch kommen?|Wer würde am ehesten vor einem Bekannten um die Ecke flüchten?
Wer würde im Restaurant das Seltsamste bestellen?|Wer würde im Restaurant immer dasselbe bestellen?
Wer isst anderen am ehesten vom Teller?|Wer teilt sein Essen am ungernsten?
Wer wäre ein guter Detektiv?|Wer wäre ein guter Spion?
Wer verläuft sich trotz Navi?|Wer fragt nie nach dem Weg?
Wer singt unter der Dusche?|Wer sollte auf eine große Bühne?
Wer hat den besten Musikgeschmack?|Wer singt am lautesten falsch mit?
Wer würde ein Leben auf dem Bauernhof lieben?|Wer würde ein Leben auf dem Bauernhof keine zwei Tage aushalten?
Wer antwortet auf Nachrichten sofort?|Wer liest Nachrichten und vergisst zu antworten?
Wer schickt die längsten Sprachnachrichten?|Wer schickt die lustigsten Nachrichten?
Wer kauft Dinge, die niemand braucht?|Wer findet immer das beste Schnäppchen?
Wer wäre der beste Partner in einem Tanzwettbewerb?|Wer wäre der lustigste Partner in einem Tanzwettbewerb?
Wer würde bei Zombiealarm die Gruppe anführen?|Wer würde bei Zombiealarm erst mal Snacks einpacken?
Wer würde sich ein peinliches Tattoo stechen lassen?|Wer würde am ehesten Fallschirm springen?
Wer hat als Kind am meisten angestellt?|Wer war als Kind bestimmt ganz brav?
Wer kann am besten lügen?|Wer wird beim Lügen sofort rot?
Wer ist morgens am schlimmsten gelaunt?|Wer ist morgens unerträglich gut gelaunt?
Wer könnte Politik machen?|Wer könnte aus Versehen eine Sekte gründen?
Wer hat die besten Ausreden?|Wer entschuldigt sich zu oft?
Wer ist heute am besten angezogen?|Wer hat heute am längsten vor dem Spiegel gestanden?
Wer hätte im Mittelalter überlebt?|Wer wäre im Mittelalter am Hof der Hofnarr gewesen?
Wer würde einen Streit am schnellsten schlichten?|Wer würde einen Streit aus Spaß anfangen?
Wer hat die meisten angefangenen Hobbys?|Wer ist von einem einzigen Hobby besessen?
Wer würde bei einer Quizshow am weitesten kommen?|Wer würde bei einer Quizshow vor Aufregung alles vergessen?
Wer würde einen Hundewelpen sofort adoptieren?|Wer würde seinem Hund einen Pullover anziehen?
Wer hat die meisten Fotos von sich selbst?|Wer macht die besten Fotos von anderen?
Wer würde bei Regen trotzdem zelten?|Wer würde beim Zelten nach zehn Minuten ein Hotel buchen?
Wer kann am besten andere nachmachen?|Wer wird am häufigsten nachgemacht?
Wer packt für ein Wochenende drei Koffer?|Wer fährt ins Wochenende und vergisst die Zahnbürste?
Wer erzählt dieselbe Geschichte immer wieder?|Wer erzählt Geschichten mit den meisten Übertreibungen?
Wer würde eine Wette bis zum bitteren Ende durchziehen?|Wer würde jede noch so dumme Wette annehmen?
Wer wäre die beste Chefin oder der beste Chef?|Wer wäre die strengste Chefin oder der strengste Chef?
Wer würde ein Klavier allein in den fünften Stock tragen wollen?|Wer würde beim Umzug plötzlich Rückenschmerzen haben?
Wer erschrickt am leichtesten?|Wer erschreckt andere am liebsten?
Wer hat die schönste Handschrift?|Wessen Handschrift kann niemand lesen?
Wer würde mit Tieren sprechen, wenn niemand zusieht?|Wer spricht mit sich selbst, wenn niemand zusieht?
Wer plant alles bis ins Detail?|Wer entscheidet alles in letzter Sekunde?
Wer würde bei einer Schatzsuche den Schatz finden?|Wer würde bei einer Schatzsuche die Karte verlieren?
Wer darf bei einem Roadtrip die Musik aussuchen?|Wer darf bei einem Roadtrip ans Steuer?
Wer hat den ausgefallensten Geschmack bei Snacks?|Wer hat immer Snacks dabei?
Wer würde in einem Märchen den Drachen besiegen?|Wer würde in einem Märchen den Drachen als Haustier halten?
Wer kann am besten zuhören?|Wer nickt nur und denkt an etwas anderes?
Wer wäre als Geist am lustigsten?|Wer würde als Geist alle in den Wahnsinn treiben?
Wer hat die verrücktesten Träume?|Wer erzählt morgens am längsten von seinen Träumen?
Wer würde ein Baumhaus selbst bauen?|Wer würde ein Regal ohne Anleitung aufbauen und scheitern?
Wer würde im Lotto gewinnen und niemandem etwas sagen?|Wer würde im Lotto gewinnen und alles in einer Woche ausgeben?
Mit wem würdest du in einem Fluchtraum gewinnen?|Mit wem würdest du in einem Fluchtraum am meisten lachen?
`);
// Skala 1 bis 10 (1 = gar nicht, 10 = total)
const SKA=split(`
Wie gut kannst du kochen?|Wie gern lässt du dich bekochen?
Wie ordentlich ist dein Zimmer gerade?|Wie ordentlich wirkst du auf andere?
Wie mutig bist du?|Wie gern fährst du Achterbahn?
Wie gut kannst du singen?|Wie gern singst du vor anderen?
Wie schlimm findest du Spinnen?|Wie schlimm findest du Zahnarzttermine?
Wie sehr magst du Montage?|Wie sehr magst du Sonntagabende?
Wie gut kannst du verlieren?|Wie sehr feierst du, wenn du gewinnst?
Wie geduldig bist du in einer langen Schlange?|Wie geduldig bist du bei langsamem Internet?
Wie sehr magst du Ananas auf Pizza?|Wie sehr magst du Rosinen im Kuchen?
Wie wichtig ist dir ein pünktlicher Start?|Wie pünktlich bist du selbst?
Wie eitel bist du?|Wie wichtig ist dir gute Kleidung?
Wie gut kannst du tanzen?|Wie wohl fühlst du dich auf einer Tanzfläche?
Wie abergläubisch bist du?|Wie sehr glaubst du an Sternzeichen?
Wie gut würdest du in einer Zombieapokalypse klarkommen?|Wie gut würdest du beim Camping klarkommen?
Wie neugierig bist du?|Wie gern hörst du Klatsch und Tratsch?
Wie gut kannst du lügen?|Wie gut erkennst du, wenn jemand lügt?
Wie sehr nervt dich lautes Kauen?|Wie laut kaust du selbst?
Wie sportlich bist du?|Wie gern schaust du anderen beim Sport zu?
Wie gern stehst du früh auf?|Wie gern gehst du früh ins Bett?
Wie sehr freust du dich auf Weihnachten?|Wie sehr freust du dich auf deinen Geburtstag?
Wie gut kannst du Karten lesen?|Wie gut findest du dich in einer fremden Stadt zurecht?
Wie stur bist du?|Wie oft hast du am Ende recht?
Wie gern telefonierst du?|Wie gern verschickst du Sprachnachrichten?
Wie gut bist du in Mathe?|Wie gern hattest du Mathe in der Schule?
Wie romantisch bist du?|Wie gern schaust du Liebesfilme?
Wie sehr magst du scharfes Essen?|Wie viel Schärfe hältst du aus?
Wie schnell bist du genervt?|Wie nervig bist du manchmal selbst?
Wie sehr magst du Regen?|Wie sehr magst du Schnee?
Wie gern bist du allein?|Wie gern bist du unter vielen Leuten?
Wie gut kannst du Geschenke aussuchen?|Wie gut kannst du Freude über ein doofes Geschenk spielen?
Wie gut ist dein Gedächtnis für Namen?|Wie gut ist dein Gedächtnis für Gesichter?
Wie chaotisch bist du?|Wie spontan bist du?
Wie gern stehst du im Mittelpunkt?|Wie gern hältst du einen Vortrag?
Wie gut kannst du Witze erzählen?|Wie lustig findest du dich selbst?
Wie sehr hängst du an deinem Handy?|Wie sehr hängst du an deinem Bett?
Wie gern würdest du ins Weltall fliegen?|Wie gern würdest du auf den Meeresgrund tauchen?
Wie sehr magst du Hunde?|Wie sehr magst du Katzen?
Wie gut kannst du handwerklich etwas reparieren?|Wie gut kannst du Möbel nach Anleitung aufbauen?
Wie sehr magst du Kaffee?|Wie sehr magst du Tee?
Wie schwer fällt es dir, Nein zu sagen?|Wie schwer fällt es dir, um Hilfe zu bitten?
Wie gern probierst du fremdes Essen?|Wie gern teilst du dein eigenes Essen?
Wie glaubwürdig wärst du als Anwalt oder Anwältin?|Wie glaubwürdig wärst du als Arzt oder Ärztin?
Wie gut könntest du ein Flugzeug mit Anweisungen vom Tower landen?|Wie gut könntest du ein Schiff im Hafen einparken?
Wie gern spielst du Brettspiele?|Wie ernst nimmst du Brettspiele?
Wie sehr glaubst du an Außerirdische?|Wie sehr glaubst du an Geister?
Wie peinlich ist dir dein altes Ich von vor zehn Jahren?|Wie sehr vermisst du die Zeit vor zehn Jahren?
Wie gut kannst du früh am Morgen freundlich sein?|Wie gut kannst du spät am Abend noch denken?
Wie gern gehst du einkaufen?|Wie gern gehst du auf Flohmärkte?
Wie gut kannst du ein Pokerface halten?|Wie gut kannst du bei einem Lachanfall aufhören?
Wie sehr magst du Überraschungen?|Wie gern überraschst du andere?
Wie gut kommst du mit Kindern klar?|Wie kindisch bist du manchmal?
Wie sehr magst du Musicals?|Wie sehr magst du Zirkus?
`);
// Kurztexte
const TXT=split(`
Nenne ein Tier, das du gern als Haustier hättest.|Nenne ein Tier, das du gern einen Tag lang wärst.
Nenne ein Essen, das du jeden Tag essen könntest.|Nenne ein Essen, das dich nach einem miesen Tag tröstet.
Nenne ein Land, in dem du gern leben würdest.|Nenne ein Land, das du nur im Urlaub sehen willst.
Nenne einen Gegenstand, den du aus einem brennenden Haus retten würdest.|Nenne einen Gegenstand, den du auf eine einsame Insel mitnimmst.
Nenne etwas, das immer in deiner Tasche ist.|Nenne etwas, das du ständig verlierst.
Nenne einen Beruf, den du gern einen Tag ausprobieren würdest.|Nenne einen Beruf, für den du viel zu ungeduldig wärst.
Nenne ein Geräusch, das du liebst.|Nenne ein Geräusch, das dich sofort weckt.
Nenne etwas, das man nie zu einem ersten Treffen mitbringen sollte.|Nenne etwas, das man nie verschenken sollte.
Nenne eine Superkraft, die du gern hättest.|Nenne eine Superkraft, die im Alltag am meisten nerven würde.
Nenne einen Belag, der auf jede Pizza gehört.|Nenne einen Belag, der auf ein gutes Brot gehört.
Nenne etwas, das in jeden Kühlschrank gehört.|Nenne etwas, das man nachts um zwei isst.
Nenne einen guten Namen für einen Hund.|Nenne einen guten Namen für ein Boot.
Nenne etwas, wovor viele Kinder Angst haben.|Nenne etwas, wovor viele Erwachsene Angst haben.
Nenne einen Ort, an dem man gut nachdenken kann.|Nenne einen Ort, an dem man sich gut verstecken kann.
Nenne etwas, das gut riecht.|Nenne etwas, das viel zu teuer ist.
Nenne eine Sache, die man im Bus nicht tun sollte.|Nenne eine Sache, die man im Kino nicht tun sollte.
Nenne etwas, das du bei Regen gern machst.|Nenne etwas, das du bei Langeweile immer machst.
Nenne ein Wort, das nach Urlaub klingt.|Nenne ein Wort, das nach Sommer in der Kindheit klingt.
Nenne ein Schulfach, das du gern gehabt hast.|Nenne ein Schulfach, das man im Leben wirklich braucht.
Nenne etwas, das in zehn Jahren niemand mehr benutzt.|Nenne etwas, das deine Großeltern besser konnten oder hatten.
Nenne eine Farbe, in der du nie ein Auto kaufen würdest.|Nenne eine Farbe, in der du nie ein Zimmer streichen würdest.
Nenne etwas, das morgens unbedingt sein muss.|Nenne etwas, das abends unbedingt sein muss.
Nenne eine Eissorte, die alle mögen.|Nenne eine Eissorte, die es noch geben müsste.
Nenne eine Ausrede fürs Zuspätkommen.|Nenne eine Ausrede, um früher zu gehen.
Nenne ein Tier, das heimlich die Welt regieren könnte.|Nenne ein Tier, das richtig schlechte Laune ausstrahlt.
Nenne ein Lied, das alle mitsingen können.|Nenne ein Lied, das dir tagelang im Kopf bleibt.
`);
const DECK={n:NUM,p:PER,s:SKA,t:TXT};
// Anregungen für „Zwei Wahrheiten, eine Lüge“
const IDEAS=split(`
Etwas, das du mal kaputt gemacht hast
Eine Begegnung mit einem Tier
Ein Ort, an dem du schon mal warst
Das Seltsamste, was du je gegessen hast
Ein Talent, von dem kaum jemand weiß
Eine Angst, die du hast oder hattest
Etwas, das du mal gewonnen hast
Dein erstes Haustier oder Wunschtier
Ein peinlicher Moment in der Schule
Etwas, das du als Kind geglaubt hast
Ein Spitzname, den du mal hattest
Etwas, das du heimlich sammelst
Eine Panne auf einer Reise
Ein Streich, den du gespielt hast
Etwas, das du noch nie gemacht hast
Eine Narbe und ihre Geschichte
Ein Job oder eine Aufgabe, die schiefging
Dein schlimmster Haarschnitt
Etwas, das du verloren und wiedergefunden hast
Ein Sport, den du mal ausprobiert hast
Etwas, das du als Kind werden wolltest
Ein Film, bei dem du geweint hast
Ein Lied, das du komplett auswendig kannst
Etwas, das in deinem Zimmer versteckt ist
Eine Nacht, in der du kaum geschlafen hast
Eine Begegnung mit jemandem aus dem Fernsehen
Der kälteste Ort, an dem du geschlafen hast
Etwas, das du mal verschlafen hast
Ein Geschenk, das du nicht leiden konntest
Etwas, das du jeden Tag tust
Ein Unfall in der Küche
Etwas, wogegen du allergisch bist
Eine Mutprobe
Eine Regel, die es nur bei euch zu Hause gab
Etwas, das du mit verbundenen Augen kannst
Ein seltsamer Traum
Der größte Umweg deines Lebens
Etwas, das du auf der Straße gefunden hast
Eine Verwechslung
Dein teuerster Fehlkauf
Etwas, das du in der Grundschule getan hast
Ein Wort, das du lange falsch gesagt hast
Ein Instrument, das du mal gespielt hast
Die längste Zeit, die du gewartet hast
Ein Tier, das dich gebissen oder verfolgt hat
Etwas, das deine Familie über dich erzählt
Ein Rekord, den du aufgestellt hast
Ein Kostüm, das du mal getragen hast
Etwas, das du mal aus Versehen verschickt hast
Ein Nachbar, den du nie vergisst
Etwas, das du gebaut oder gebastelt hast
Ein Moment, in dem du richtig Glück hattest
`).map(x=>x[0]);
const ONE={Stunden:'Stunde',Minuten:'Minute',Sekunden:'Sekunde',Tage:'Tag',Wochen:'Woche',Jahre:'Jahr',Kugeln:'Kugel',Stücke:'Stück',Teile:'Teil',Apps:'App',Nachrichten:'Nachricht',Fotos:'Foto',Bücher:'Buch',Folgen:'Folge',Tiere:'Tier',Sprachen:'Sprache',Länder:'Land',Stockwerke:'Stockwerk',Passwörter:'Passwort',Tabs:'Tab',Socken:'Socke',Leute:'Person'};
const unit=(v,u)=>+v===1&&ONE[u]||u;

// Figur: die Nase wächst mit n
const face=(n,m='')=>`<g stroke="#1c0a12" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<path d="M22 84Q12 26 66 24q54-6 62 50l-18-14-16 12-20-14-18 16-16-10z" fill="#ffe14d"/>
<path d="M28 78q44-34 92 0 8 62-20 80-30 18-56-2-22-20-16-78z" fill="#ffd0a8"/>
<path d="M24 82q6-46 50-46 46 0 52 42-14-14-28-12-10-12-24-2-16-10-26 6-14-2-24 12z" fill="#ffe14d"/>
<rect class="nose" x="78" y="107" width="${n+10}" height="19" rx="10" fill="#ff4f79"/>
<g fill="#fff"><circle cx="58" cy="94" r="13"/><circle cx="90" cy="92" r="13"/></g>
<path d="${m==='oh'?'M60 139q14-6 26 0 3 13-12 14-16 0-14-14z':'M50 138q18 14 42 2'}" fill="${m==='oh'?'#1c0a12':'none'}"/>
<path d="${m==='oh'?'M46 72l14-4M84 66l14 4':'M44 76l20 4M82 76l18-8'}" fill="none"/></g>
<g fill="#1c0a12"><circle cx="${m==='oh'?58:52}" cy="95" r="5.500"/><circle cx="${m==='oh'?90:84}" cy="93" r="5.500"/></g>`;
const ART=`<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M34 200q0-46 42-46t44 46z" fill="#00c2a8" stroke="#1c0a12" stroke-width="5"/>${face(94).replace('class="nose"','class="nose m" style="--t:scaleX(1.13);--o:80px 116px;--d:4s"').replace(/<g fill="#1c0a12">.*$/,'<g class="m" style="--a:m-kurz;--t:translateX(9px);--d:4.6s">$&</g>')}
<g stroke="#1c0a12" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="#ffd0a8"><path d="M142 200v-34q0-10 12-10h20q12 0 12 12v32z"/><g class="m" style="--a:m-kurz;--t:rotate(9deg);--o:168px 166px;--d:4.6s"><path d="M150 164l16-36q5-9 12-5t4 12l-14 32z"/><path d="M178 164l-18-36q-5-8-12-4t-4 12l16 32z"/></g><path d="M142 178q14-10 28 2" fill="none"/></g>
<g class="m" style="--a:m-licht;--l:.15;--d:2.3s"><path d="M154 62l8-14M174 66l14-10M182 84l14-2" stroke="#ffe14d" stroke-width="6" stroke-linecap="round"/></g></svg>`;
const fig=(n,m)=>`<svg class="fig" viewBox="10 14 190 156" aria-hidden="true">${face(n,m)}</svg>`;

if(!document.getElementById('css-luegt')){const st=document.createElement('style');st.id='css-luegt';st.textContent=`
.g-luegt .fig{display:block;width:150px;height:auto;margin:0 auto}
.g-luegt .fig .nose{transition:width .9s linear}
.g-luegt .q{padding:16px 18px;min-height:128px;display:flex;flex-direction:column;justify-content:center;gap:4px}
.g-luegt .q p{font:400 25px/1.2 Anton,Impact,"Arial Narrow",sans-serif;overflow-wrap:break-word;hyphens:auto}
.g-luegt .q small{font-size:15px;font-weight:700;color:#5b2bd9}
.g-luegt .opt{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.g-luegt .opt button{background:var(--soft);color:#1c0a12;text-align:left;padding:12px 14px;font-weight:500;font-size:15px;line-height:1.3;display:flex;flex-direction:column;gap:4px;hyphens:auto}
.g-luegt .opt b{font:400 21px/1.15 Anton,Impact,sans-serif}
.g-luegt .opt [aria-pressed=true]{background:#1c0a12;color:#fff}
@media(max-height:600px){.g-luegt .rank{gap:2px}}.g-luegt .sticky{position:sticky;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2;margin-top:auto}
.g-luegt .disp{background:#1c0a12;color:#ffe14d;border-radius:14px;min-height:64px;display:flex;align-items:baseline;justify-content:center;gap:10px;padding:8px;font:400 40px/1.2 Anton,Impact,sans-serif}
@media(max-height:680px){.g-luegt .figr{display:none}}
.g-luegt .disp small{font:700 18px Barlow,Arial,sans-serif;color:#fff}
.g-luegt .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.g-luegt .pad button{background:#fff;color:#1c0a12;font:400 27px Anton,Impact,sans-serif;min-height:54px;padding:4px}
.g-luegt .pad .aux{background:var(--soft);font:700 16px Barlow,Arial,sans-serif}
.g-luegt .scale{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.g-luegt .scale button{background:#fff;color:#1c0a12;font:400 28px Anton,Impact,sans-serif;min-height:68px;padding:0}
.g-luegt .scale .on{background:#ffe14d}
.g-luegt .ends{display:flex;justify-content:space-between;font-size:15px;font-weight:700}
.g-luegt .who{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.g-luegt .who button{background:var(--c);color:#fff;min-height:58px;border:4px solid #fff;padding:6px 8px;overflow-wrap:anywhere;font-size:18px;line-height:1.15}
.g-luegt .who .lg{font-size:15px;padding:6px 2px}
.g-luegt .sticky:disabled{opacity:1;background:#c9bdf0;color:#3a2478}
.g-luegt .center{text-wrap:balance}
.g-luegt .who [aria-pressed=true]{background:#ffe14d;color:#1c0a12;border-color:#1c0a12}
.g-luegt .txt{display:flex;gap:8px}.g-luegt .txt button{flex:none;background:#1c0a12;color:#fff}
.g-luegt .cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.g-luegt .card{background:#fff;color:#1c0a12;border-radius:14px;overflow:hidden;display:flex;flex-direction:column;animation:luegt-in .4s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:calc(var(--k)*140ms)}
.g-luegt .card.still{animation:none}
.g-luegt .card b{background:var(--c);color:#fff;padding:4px 10px;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.g-luegt .card span{flex:1;padding:8px 8px 10px;text-align:center;font:400 27px/1.12 Anton,Impact,sans-serif;overflow-wrap:anywhere;display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap}
.g-luegt .card small{font:700 15px Barlow,Arial,sans-serif}
.g-luegt .card.long span{font-size:19px}
.g-luegt .card.back span{color:#5b2bd9}
.g-luegt .clock{display:grid;grid-template-columns:104px auto 1fr;align-items:center;gap:12px}
.g-luegt .clock .fig{width:104px}
.g-luegt .clock .big{font-size:54px;min-width:66px;text-align:center}
.g-luegt .clock.hot .big{color:#ffe14d;animation:luegt-beat 1s infinite}
.g-luegt .huge{font-size:clamp(120px,46vw,200px);line-height:1}
.g-luegt .rank{list-style:none;margin:0;padding:10px 16px;display:grid}
.g-luegt .rank li{display:flex;gap:10px;align-items:center;min-height:40px;font-weight:700}
.g-luegt .rank li+li{border-top:2px solid #e8e2f8}
.g-luegt .rank i{font:400 19px Anton,Impact,sans-serif;min-width:22px}
.g-luegt .rank span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g-luegt .rank em{font-style:normal;background:#ffe14d;border-radius:8px;padding:0 8px}
.g-luegt .rank strong{font:400 23px Anton,Impact,sans-serif;min-width:28px;text-align:right}
.g-luegt .dot{width:16px;height:16px;border-radius:50%;background:var(--c);flex:none}
.g-luegt .two{display:grid;gap:12px;padding:16px 18px}
.g-luegt .two small{font-size:15px;font-weight:700;color:#5b2bd9;display:block}.g-luegt .two p{font-weight:700;line-height:1.3}
.g-luegt .ideas{margin:0;padding-left:20px;display:grid;gap:6px;font-weight:700}
.g-luegt .n3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.g-luegt .n3 button{background:#fff;color:#1c0a12;font:400 38px Anton,Impact,sans-serif;min-height:66px;padding:0}
.g-luegt .n3 [aria-pressed=true]{background:#ffe14d}
.g-luegt .wob .fig{animation:luegt-wob .16s infinite alternate}
@keyframes luegt-in{from{opacity:0;transform:rotateY(90deg)}to{opacity:1;transform:none}}
@keyframes luegt-beat{50%{transform:scale(1.14)}}
@keyframes luegt-wob{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
`;document.head.append(st)}

Rabatz.register({id:'luegt',daten:()=>[['Fragenpaare',Object.keys(DECK).map(k=>['luegt.'+k,DECK[k]])],['Ideen für Lügen',[['luegt.idee',IDEAS]]]],title:'Wer lügt?',tag:'Einer hatte heimlich eine andere Frage.',min:3,max:12,color:'#5b2bd9',ink:'#ffffff',accent:'#ffe14d',on:'#1c0a12',words:'lügner finden geheim frage bluff lügen lüge zwei wahrheiten eine lüge spion',art:ART,
rules:['Das Handy geht reihum. Jeder beantwortet heimlich eine Frage.','Eine Person bekommt unbemerkt eine leicht andere Frage.','Alle Antworten und die echte Frage werden gezeigt. Jetzt redet sich jeder raus.','Auf drei zeigt ihr auf eine Person. Wer hat gelogen?','Lügner entkommt: 2 Punkte. Lügner erwischt: 1 Punkt für alle anderen.'],
start(ctx){
 const R=ctx.root,P=ctx.players,N=P.length,rnd=n=>Math.floor(Math.random()*n);
 let S=ctx.saved,T=null,inp='';
 const o0=store.get('luegt.opt',{});
 if(!S)S={ph:'setup',mode:o0.mode==='w'?'w':'l',rounds:[0,3,5].includes(o0.rounds)?o0.rounds:3,sec:o0.sec===90?90:60};
 const save=()=>ctx.save(S),go=ph=>{S.ph=ph;save();render(true)};
 const stop=()=>{T?.stop();T=null};
 const set=h=>{R.innerHTML=h;scrollTo(0,0)};
 const later=(sec,f)=>T=ctx.timer(sec,null,()=>{if(!ctx.dead)f()});
 const nm=i=>esc(P[i].name);
 const btn=(a,t,c='btn sticky',x='')=>`<button class="${c}" data-a="${a}" ${x}>${t}</button>`;
 const total=()=>S.mode==='w'?(S.rounds?(S.rounds===5?2:1)*N:0):S.rounds;
 const head=()=>total()?`Runde ${S.r+1} von ${total()}`:`Runde ${S.r+1}`;
 const last=()=>total()&&S.r+1>=total();
 const pass=(i,cb,text)=>{ctx.pass(P[i].name,cb,text);const b=R.querySelector('[data-pass]');b.disabled=true;setTimeout(()=>b.disabled=false,450)};// schützt vor Doppeltipp

 function begin(){ctx.neu();store.set('luegt.opt',{mode:S.mode,rounds:S.rounds,sec:S.sec});S={mode:S.mode,rounds:S.rounds,sec:S.sec,r:-1,pts:P.map(()=>0),off:rnd(N)};next()}
 ctx.beimBeenden(()=>{if(['setup','end'].includes(S.ph)||!Math.max(0,...S.pts||[]))return false;if(!['res','wscore'].includes(S.ph)){if(S.r<1)return false;S.r--}go('end');return true});
 function next(){stop();S.r++;S.gain=null;S.pick=null;S.left=null;
  if(S.mode==='w'){S.i=(S.off+S.r)%N;S.lie=null;S.ideas=ideas();S.right=[];return go('wpick')}
  const ts=Object.keys(DECK).filter(x=>x!==S.q?.t),t=ts[Rabatz.topf(ts.map(x=>['luegt.'+x,DECK[x]]))];
  let[a,b,u,m]=draw('luegt.'+t,DECK[t]);if(rnd(2))[a,b]=[b,a];
  S.q={t,a,b,u:u||'',m:+m||0};S.liar=rnd(N);S.k=0;S.ans=[];S.first=rnd(N);go('ans')}
 const ideas=()=>[0,1,2].map(()=>draw('luegt.idee',IDEAS));
 const who=()=>(S.off+S.r+S.k)%N;

 const cards=(mode)=>`<div class="cards">${P.map((p,i)=>{const v=S.ans[i],t=S.q.t,s=t==='p'?P[v].name:t==='n'?Number(v).toLocaleString('de-DE'):String(v);
  return`<div class="card ${mode==='back'?'back still':mode} ${s.length>9?'long':''}" style="--c:${p.color};--k:${i}"><b>${nm(i)}</b><span>${mode==='back'?'?':esc(s)+(t==='n'?` <small>${esc(unit(v,S.q.u))}</small>`:t==='s'?' <small>von 10</small>':'')}</span></div>`}).join('')}</div>`;
 const people=(sel,skip=-1)=>`<div class="who">${P.map((p,i)=>i===skip?'':`<button data-p="${i}" style="--c:${p.color}" ${p.name.length>11?'class="lg"':''} aria-pressed="${[].concat(sel).includes(i)}">${nm(i)}</button>`).join('')}</div>`;
 const rank=()=>{const o=P.map((p,i)=>i).sort((a,b)=>S.pts[b]-S.pts[a]);
  return`<ol class="panel rank">${o.map(i=>`<li style="--c:${P[i].color}"><i>${1+S.pts.filter(x=>x>S.pts[i]).length}</i><div class="dot"></div><span>${nm(i)}</span>${S.gain?.[i]?`<em>+${S.gain[i]}</em>`:''}<strong>${S.pts[i]}</strong></li>`).join('')}</ol>`};
 const nextBtns=()=>btn('next',last()?'Zur Siegerehrung':'Nächste Runde')+(last()?'':btn('end','Schluss machen','link'));
 const clock=()=>`<div class="clock">${fig(26)}<span class="big" data-clock role="timer">${S.left??S.sec}</span><button class="btn2" data-a="pause">Pause</button></div>`;
 function runClock(){const c=R.querySelector('.clock'),b=R.querySelector('[data-clock]'),nose=R.querySelector('.nose');if((S.left??S.sec)<=0)return over();
  T=ctx.timer(S.left??S.sec,s=>{S.left=s;save();b.textContent=s;nose.setAttribute('width',Math.round(36+80*(1-s/S.sec)));if(s<=10&&s>0){c.classList.add('hot');sound.tick()}},()=>{sound.boom();buzz([200,80,200]);over()});
  function over(){S.left=0;save();b.textContent='0';nose.setAttribute('width',116);c.classList.remove('hot');c.querySelector('button').outerHTML='<b>Zeit um!</b>';fx.shake(c)}}
 function count(done,word){stop();let i=3;const step=()=>{set(`<div class="fill center"><p class="big" style="font-size:28px">${word}</p><h1 class="huge">${i||'Jetzt!'}</h1></div>`);if(!i)R.querySelector('h1').style.fontSize='clamp(70px,25vw,120px)';
   beep(i?440:880,i?140:420,'square',.14);buzz(i?40:200);if(i--)later(.85,step);else later(1.3,done)};step()}

 function ask(){const i=who(),q=S.q,text=i===S.liar?q.b:q.a;inp='';
  const F={n:()=>`<div class="disp" aria-live="polite"><span data-num>0</span><small data-u>${esc(q.u)}</small></div><div class="pad">${[1,2,3,4,5,6,7,8,9].map(d=>`<button data-d="${d}">${d}</button>`).join('')}<button class="aux" data-d="c">Leeren</button><button data-d="0">0</button><button class="aux" data-d="b" aria-label="Letzte Ziffer löschen" style="font-size:24px">⌫</button></div>`,
   p:()=>people(-1),
   s:()=>`<div><div class="scale">${[1,2,3,4,5,6,7,8,9,10].map(d=>`<button data-s="${d}" aria-pressed="false">${d}</button>`).join('')}</div><div class="ends"><span>1 = gar nicht</span><span>10 = total</span></div></div>`,
   t:()=>`<div class="txt"><input data-txt maxlength="28" autocomplete="off" enterkeyhint="done" placeholder="Kurz und knapp" aria-label="Deine Antwort"><button data-mic aria-label="Antwort einsprechen">${MIC}</button></div><p class="hint" data-hint role="status">Leise tippen. Laut sprechen nur, wenn niemand zuhört, auch mit dem Mikrofon der Tastatur.</p>`};
  set(`<div class="panel q"><small>Nur für ${nm(i)}</small><p>${esc(text)}</p></div>${F[q.t]()}<p class="hint center" data-err role="status">Vielleicht hat jemand eine andere Frage. Vielleicht du.</p>${btn('ok','Fertig','btn sticky','disabled')}`)}
 const ready=on=>{const b=R.querySelector('[data-a=ok]');if(b)b.disabled=!on};
 function submit(){const q=S.q;let v=q.t==='t'?inp.trim():+inp;if(inp===''||v==='')return;micStop();S.ans[who()]=v;S.k++;inp='';sound.pop();go(S.k>=N?'mid':'ans')}

 function result(anim){
  const hit=S.pick===S.liar,l=S.liar,q=S.q;
  const show=()=>{const v=S.ans[l],a=q.t==='p'?P[v].name:q.t==='n'?Number(v).toLocaleString('de-DE')+' '+unit(v,q.u):q.t==='s'?v+' von 10':v;
   set(`<div class="figr">${fig(hit?24:106,hit?'oh':'')}</div><h1 class="center" style="font-size:clamp(34px,11vw,54px)">${hit?'Erwischt!':'Entkommen!'}</h1><p class="center"><b>${nm(l)}</b> hatte die andere Frage${hit||S.pick<0?'':`, nicht ${nm(S.pick)}`}.<br><b>${hit?`Alle anderen bekommen 1 Punkt.`:`${nm(l)} bekommt 2 Punkte.`}</b></p>
<div class="panel two"><div><small>Frage für ${nm(l)}</small><p>${esc(q.b)}</p></div><div><small>Antwort</small><p>${esc(a)}</p></div><div><small>Frage für alle anderen</small><p>${esc(q.a)}</p></div></div>${rank()}${nextBtns()}`);
   if(anim){fx.stamp(R.querySelector('h1'));hit?sound.good():(sound.bad(),fx.shake(R.querySelector('.fig')));buzz(hit?[60,40,60]:300)}};
  if(!anim)return show();
  set(`<div class="fill center wob">${fig(60)}<p class="big" style="font-size:28px">${S.pick<0?'Ihr seid euch uneinig. Es war …':'Hat gelogen?'}</p>${S.pick<0?'':`<h1>${nm(S.pick)}</h1>`}</div>`);
  const n=R.querySelector('.nose');requestAnimationFrame(()=>n.setAttribute('width',116));sound.drum(1700);later(1.8,show)}
 function accuse(p){S.pick=p;const hit=p===S.liar;S.gain=P.map((_,i)=>hit?(i===S.liar?0:1):(i===S.liar?2:0));S.gain.forEach((g,i)=>S.pts[i]+=g);go('res')}

 function render(anim){stop();const ph=S.ph;
  if(ph==='setup')return set(`${fig(S.mode==='l'?70:100)}<div class="opt"><button data-o="mode" data-v="l" aria-pressed="${S.mode==='l'}"><b>Andere Frage</b>Das Handy geht reihum, einer bekommt eine andere.</button><button data-o="mode" data-v="w" aria-pressed="${S.mode==='w'}"><b>Zwei Wahrheiten, eine Lüge</b>Nur erzählen, nichts tippen.</button></div>
<div class="seg"><span>${S.mode==='l'?'Runden':'Jeder erzählt'}</span>${[[3,S.mode==='l'?'3':'1 mal'],[5,S.mode==='l'?'5':'2 mal'],[0,'Endlos']].map(([v,t])=>`<button data-o="rounds" data-v="${v}" aria-pressed="${S.rounds===v}">${t}</button>`).join('')}</div>
<div class="seg"><span>Redezeit</span>${[60,90].map(v=>`<button data-o="sec" data-v="${v}" aria-pressed="${S.sec===v}">${v} s</button>`).join('')}</div>${btn('begin','Los')}`);
  if(ph==='ans')return pass(who(),()=>ask(),`${head()}. Niemand sonst schaut hin.`);
  if(ph==='mid')return set(`<h2 class="center">Alle fertig</h2><p class="center">Handy in die Mitte, alle schauen hin.</p>${cards('back')}${btn('show','Antworten aufdecken')}`);
  if(ph==='show'){set(`<h2 class="center">Eure Antworten</h2><p class="center">Wer passt nicht dazu? Gleich seht ihr die Frage.</p>${cards(anim?'':'still')}${btn('talk','Frage aufdecken')}`);if(anim)P.forEach((_,i)=>setTimeout(()=>!ctx.dead&&beep(420+i*50,70,'triangle',.12),i*140));return}
  if(ph==='talk'){const body=()=>{set(`<div class="panel q" style="min-height:0"><small>Die echte Frage</small><p>${esc(S.q.a)}</p></div>${clock()}<p class="center"><b>${nm(S.first)}</b> fängt an. Jeder erklärt seine Antwort. Hattest du eine andere Frage? Dann rede dich raus!</p>${cards('still')}${btn('vote','Abstimmen')}`);if(anim){fx.stamp(R.querySelector('.q'));sound.pop()}runClock()};
   if(!anim)return body();set(`<div class="fill center wob">${fig(40)}<h2>Die Frage war …</h2></div>`);sound.drum(1000);return later(1.1,body)}
  if(ph==='vote')return set(`<h2 class="center">Auf wen zeigt ihr?</h2>${people(S.pick)}<div class="row">${btn('again3','Gleichstand, nochmal','btn2')}${btn('none','Keine Einigung','btn2')}</div>${btn('acc','Enthüllen','btn sticky',S.pick==null?'disabled':'')}`);
  if(ph==='res')return result(anim);
  if(ph==='wpick')return pass(S.i,()=>pickLie(),`${head()}. Denk dir gleich drei Geschichten aus.`);
  if(ph==='wtell'){set(`<h2 class="center">${nm(S.i)} erzählt</h2><p class="center">Zwei Geschichten sind wahr, eine ist gelogen. Fragt nach, bohrt nach.</p>${clock()}<div class="panel"><small class="hint">Anregungen</small><ul class="ideas">${S.ideas.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>${btn('wvote','Abstimmen')}`);return runClock()}
  if(ph==='wres'){const show=()=>{set(`<h1 class="center">Nummer ${S.lie}</h1><p class="center">war gelogen. Tippt an, wer richtig lag.</p>${people(S.right,S.i)}<p class="hint center">Richtig: 1 Punkt. ${nm(S.i)} bekommt 1 Punkt für jeden, der reingefallen ist.</p>${btn('wpts','Punkte verteilen')}`);if(anim){fx.stamp(R.querySelector('h1'));sound.good();buzz(200)}};
   if(!anim)return show();set(`<div class="fill center wob">${fig(60)}<h2>Gelogen war …</h2></div>`);const n=R.querySelector('.nose');requestAnimationFrame(()=>n.setAttribute('width',116));sound.drum(1700);return later(1.8,show)}
  if(ph==='wscore')return set(`<h2 class="center">Zwischenstand</h2><p class="center">${S.right.length===0?`${nm(S.i)} hat alle reingelegt!`:S.right.length===N-1?`${nm(S.i)} hat niemanden getäuscht.`:`${N-1-S.right.length} von ${N-1} reingefallen.`}</p>${rank()}${nextBtns()}`);
  if(ph==='end'){S.gain=null;const fair=S.mode!=='w'||(S.r+1)%N===0;ctx.ergebnis(fair?[...S.pts]:S.voll||null);const mx=Math.max(...S.pts),w=P.filter((_,i)=>S.pts[i]===mx);
   const t=!mx?'Unentschieden!':w.length===1?`${esc(w[0].name)} gewinnt!`:w.length>3?'Gleichstand!':w.map(p=>esc(p.name)).join(' und ')+' gewinnen!';
   return set(`${innerHeight<620&&N>3?'':fig(106)}<h1 class="center" style="font-size:clamp(34px,11vw,54px)">${t}</h1>${fair?'':`<p class="center hint">Nicht alle haben gleich oft erzählt. ${S.voll?'Für die Party zählt die letzte volle Reihe.':'Darum gibt es keine Partypunkte.'}</p>`}${rank()}${btn('re','Nochmal','btn sticky')}${btn('exit','Anderes Spiel','btn2')}`)}
 }
 function pickLie(){let mine=S.lie;const d=()=>{R.innerHTML=`<h2 style="font-size:28px">Denk dir drei Geschichten aus</h2><p>Zwei stimmen, eine ist gelogen. Ideen:</p><div class="panel"><ul class="ideas">${S.ideas.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>${btn('ideas','Andere Anregungen','btn2')}<p><b>Welche ist gelogen?</b> Merk dir die Nummer.</p><div class="n3">${[1,2,3].map(n=>`<button data-l="${n}" aria-pressed="${mine===n}" aria-label="Geschichte ${n}">${n}</button>`).join('')}</div>${btn('tell','Ich bin bereit','btn sticky',mine?'':'disabled')}`};d();
  R._lie=n=>{mine=S.lie=n;save();d()};R._ideas=()=>{S.ideas=ideas();save();d()}}

 const A={begin,ok:submit,show:()=>go('show'),talk:()=>go('talk'),
  vote:()=>count(()=>{S.pick=null;go('vote')},'Auf drei zeigt jeder auf eine Person'),again3:()=>A.vote(),none:()=>accuse(-1),acc:()=>S.pick!=null&&accuse(S.pick),
  next:()=>last()?go('end'):next(),end:()=>go('end'),re:begin,exit:()=>ctx.exit(),
  tell:()=>S.lie&&go('wtell'),ideas:()=>R._ideas(),wvote:()=>count(()=>go('wres'),'Auf drei zeigt jeder 1, 2 oder 3 Finger'),
  wpts:()=>{S.gain=P.map((_,i)=>i===S.i?N-1-S.right.length:S.right.includes(i)?1:0);S.gain.forEach((g,i)=>S.pts[i]+=g);if((S.r+1)%N===0)S.voll=[...S.pts];go('wscore')},
  pause:b=>{if(!T)return;S.pz=!S.pz;if(S.pz){T.pause();b.textContent='Weiter'}else{T.resume();b.textContent='Pause'}}};
 R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!R.contains(b))return;const d=b.dataset;
  if(d.a){if(d.a!=='pause')S.pz=false;return A[d.a](b)}
  if(d.o){S[d.o]=d.o==='mode'?d.v:+d.v;save();const y=scrollY;render();scrollTo(0,y);return}
  if(d.l)return R._lie(+d.l);
  if('mic'in d)return mic(b,R.querySelector('[data-txt]'),R.querySelector('[data-hint]'));
  if(d.d){const m=S.q.m,er=R.querySelector('[data-err]');let v=d.d==='c'?'':d.d==='b'?inp.slice(0,-1):String(+(inp+d.d));
   if(+v>m){er.textContent=`Höchstens ${m.toLocaleString('de-DE')}.`;fx.shake(R.querySelector('.disp'));buzz(60)}
   else{inp=v;R.querySelector('[data-num]').textContent=Number(v||0).toLocaleString('de-DE');R.querySelector('[data-u]').textContent=unit(v,S.q.u);fx.pop(R.querySelector('[data-num]'))}return ready(inp!=='')}
  if(d.s){inp=d.s;R.querySelectorAll('[data-s]').forEach(x=>{x.classList.toggle('on',+x.dataset.s<=+inp);x.setAttribute('aria-pressed',x===b)});beep(300+inp*60,80,'triangle',.1);return ready(true)}
  if(d.p){const i=+d.p;
   if(S.ph==='wres'){S.right=S.right.includes(i)?S.right.filter(x=>x!==i):[...S.right,i];save();b.setAttribute('aria-pressed',S.right.includes(i))}
   else{R.querySelectorAll('[data-p]').forEach(x=>x.setAttribute('aria-pressed',x===b));if(S.ph==='vote'){S.pick=i;save();R.querySelector('[data-a=acc]').disabled=false}else{inp=String(i);ready(true)}}
   fx.pop(b)}});
 R.addEventListener('input',e=>{if('txt'in e.target.dataset){inp=e.target.value;ready(inp.trim()!=='')}});
 R.addEventListener('keydown',e=>{if(e.key==='Enter'&&'txt'in e.target.dataset){e.preventDefault();if(inp.trim())submit()}});
 S.pz=false;save();render(false);
}});
})();
