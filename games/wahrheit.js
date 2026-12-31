// Wahrheit oder Pflicht + Ich hab noch nie
(()=>{
const R=window.Rabatz,{esc,draw,sound,buzz,store}=R;
const L=s=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean);
const STUFEN=['Locker','Mutig','Peinlich'];

// ---------- Wahrheiten: je Stufe eine Liste, {name} = andere Person aus der Runde ----------
const W=[L(`
Welches Essen könntest du eine ganze Woche lang jeden Tag essen?
Welche App würdest du als letzte von deinem Handy löschen?
Was war dein liebstes Kuscheltier und wie hieß es?
Welchen Film kannst du fast mitsprechen?
Was kaufst du im Supermarkt immer, obwohl du es gar nicht brauchst?
Welches Schulfach würdest du sofort abschaffen?
Bei welchem Lied drehst du immer lauter?
Was ist das Erste, was du morgens nach dem Aufwachen machst?
Welche Superkraft hättest du gern, aber nur für einen Tag?
Welches Tier passt am besten zu {name} und warum?
Was kannst du richtig gut, obwohl es niemandem etwas bringt?
Welche Pizza ist für dich ein Verbrechen?
Wofür hast du zuletzt viel zu viel Geld ausgegeben?
Was würdest du mit einer Million Euro als Allererstes machen?
Welchen Beruf wolltest du als Kind unbedingt haben?
In welcher Serie würdest du gern eine Woche wohnen?
Was ist dein liebster Geruch, den andere komisch finden?
Welche Angewohnheit von {name} würdest du gern übernehmen?
Was liegt gerade unter deinem Bett?
Welches Geschenk hat dich zuletzt richtig gefreut?
Was isst du heimlich direkt aus der Packung?
Welches Wort schreibst du immer falsch?
Wie viele Wecker stellst du dir und wie viele davon ignorierst du?
Mit welcher Zeichentrickfigur wärst du gern befreundet?
Was war das beste Essen deines Lebens?
Welche Jahreszeit könnte für dich komplett ausfallen?
Was würdest du auf eine einsame Insel mitnehmen, wenn {name} schon dort wäre?
Welcher Gegenstand in deinem Zimmer ist völlig nutzlos und bleibt trotzdem?
Welches Spiel verlierst du nur sehr ungern?
Wovon hast du zuletzt geträumt?
Welche Sprache würdest du gern über Nacht können?
Was machst du als Erstes, wenn du allein zu Hause bist?
Welches Gemüse hat bei dir keine Chance?
Was war dein schönster Tag in diesem Jahr?
Wie viele ungelesene Nachrichten hast du ungefähr gerade?
Welche Regel aus deiner Kindheit findest du heute noch ungerecht?
Welchen Star würdest du gern einmal zum Abendessen einladen?
Was würdest du kochen, wenn du {name} beeindrucken wolltest?
Bist du eher zu früh, pünktlich oder schon wieder zu spät?
Welche drei Dinge machen dir sofort gute Laune?
Welches Kleidungsstück trägst du viel zu oft?
Wo würdest du morgen hinreisen, wenn alles bezahlt wäre?
Was nervt dich im Bus oder in der Bahn am meisten?
Welchen Trick hast du, um dich vor dem Aufräumen zu drücken?
Was war das Letzte, worüber du Tränen gelacht hast?
Welches Tier wärst du gern für einen Tag?
Was ist auf deinem Brot das Wichtigste?
Welcher Feiertag ist überschätzt?
Was würde auf deinem eigenen Straßenschild stehen?
Wie sieht für dich der perfekte Sonntag aus?
Welche Erfindung fehlt der Welt noch?
Was kannst du nicht wegwerfen, obwohl du es solltest?
`),L(`
Wann hast du zuletzt so getan, als hättest du eine Nachricht nicht gesehen?
Welche Ausrede benutzt du am häufigsten?
Worin bist du besser als {name}? Sei ehrlich.
Was war deine letzte kleine Notlüge?
Welches Geschenk hast du schon einmal weiterverschenkt?
Mit wem aus der Runde würdest du für einen Tag das Leben tauschen?
Was hast du kaputt gemacht und nie zugegeben?
Wovor hast du Angst, obwohl du weißt, dass es albern ist?
Welche Meinung hast du, mit der du fast immer allein dastehst?
Wen aus der Runde würdest du bei einer Zombie-Plage als Ersten anrufen?
Was hast du dir zuletzt nur gekauft, weil andere es auch hatten?
Worauf bist du richtig stolz, erzählst es aber selten?
Welche Aufgabe im Haushalt schiebst du immer auf andere?
Was war dein erster Eindruck von {name}?
Wann hast du zuletzt geweint und worum ging es?
Welche Sache tust du nur, wenn dich garantiert niemand sieht?
Welchen Rat hast du bekommen, ignoriert und dann bereut?
Was würdest du an deinem Alltag sofort ändern, wenn du dich trauen würdest?
Bei welchem Spiel hast du schon geschummelt?
Welches Essen hast du schon höflich gelobt, obwohl es furchtbar war?
Was würdest du {name} niemals ausleihen?
Wie oft hast du „Bin gleich da“ geschrieben und lagst noch im Bett?
Was war der schlechteste Haarschnitt, den du je hattest?
Welche Eigenschaft an dir würdest du gern loswerden?
Wer in der Runde könnte ein Geheimnis am schlechtesten für sich behalten?
Was war die mutigste Sache, die du je gemacht hast?
Worüber hast du mit deinen Eltern am heftigsten gestritten?
Welchen Trend hast du mitgemacht und bereust ihn heute?
Was hast du schon einmal heimlich aufgegessen, obwohl es jemand anderem gehörte?
Bei welchem Thema tust du so, als hättest du Ahnung?
Wer in der Runde würde bei einer Quizshow am weitesten kommen?
Welche Entscheidung würdest du heute anders treffen?
Was denkst du, was {name} über dich denkt?
Was hast du jemandem versprochen und nie eingelöst?
Wann hast du dich zuletzt so richtig blamiert gefühlt?
Welche Serie oder welchen Film magst du nur heimlich?
Was ist das Verrückteste, das du für Geld tun würdest?
Wen aus der Runde würdest du als Chef haben wollen und wen lieber nicht?
Wann warst du zuletzt neidisch und worauf?
Was war deine schlechteste Note und wie hast du sie erklärt?
Welche Kritik hat dich getroffen, obwohl sie gestimmt hat?
Was würdest du tun, wenn du einen Tag lang unsichtbar wärst?
Worüber kannst du dich aufregen, obwohl es völlig unwichtig ist?
Was hast du schon einmal gegoogelt, weil du es eigentlich hättest wissen müssen?
Wann hast du zuletzt jemandem recht gegeben, nur um deine Ruhe zu haben?
Was wolltest du {name} schon lange einmal Nettes sagen?
Welche Verabredung hast du abgesagt, weil du einfach keine Lust hattest?
Welchen Fehler machst du immer wieder?
Was würde deine Familie über dich erzählen, wenn du gerade nicht dabei bist?
Bei wem müsstest du dich eigentlich noch entschuldigen?
Welches Geheimnis hast du als Kind am längsten bewahrt?
Was würdest du nur für {name} tun und sonst für niemanden hier?
`),L(`
Was war dein peinlichster Moment in der Schule?
Welche Worte probst du heimlich vor dem Spiegel?
Was ist das Peinlichste, was deine Eltern je vor anderen über dich erzählt haben?
Wen hast du schon einmal aus Versehen „Mama“ oder „Papa“ genannt?
Welches Lied singst du unter der Dusche und mit welcher Show dazu?
Was war dein peinlichster Benutzername im Internet?
Welche Nachricht hast du an die falsche Person geschickt?
Wann hast du jemandem zurückgewinkt, der gar nicht dich gemeint hat?
Was war deine peinlichste Schwärmerei für einen Star?
Wie lange hast du schon einmal dieselben Socken getragen?
Worüber führst du Selbstgespräche?
Was war das Unangenehmste, das dir je beim Essen passiert ist?
Welchen Namen hast du schon vergessen, obwohl du die Person gut kennst?
Was ist das älteste peinliche Foto von dir und was sieht man darauf?
Wann hast du dich zuletzt vor etwas erschreckt, das total harmlos war?
Was hast du als Kind geglaubt, bis dich jemand ausgelacht hat?
Welche Tanzbewegung machst du nur, wenn du allein bist?
Was war dein größter Reinfall in der Küche?
Wie hast du dich beim ersten Verliebtsein blamiert?
Welches Wort hast du jahrelang falsch ausgesprochen?
Wann bist du vor Publikum gestolpert oder hingefallen?
Was war der schlimmste Spitzname, den du je hattest?
Wobei hast du dich zuletzt selbst im Handy gefilmt und es sofort gelöscht?
Welchen Text hast du geschrieben, der dir heute peinlich ist?
Bei welcher Kinderserie bist du noch immer dabei?
Wann hast du laut gelacht, obwohl es absolut nicht gepasst hat?
Was hast du auf einem Klassenfoto Peinliches angehabt?
Welche Ausrede von dir ist komplett aufgeflogen?
Welche Sache hast du dreimal erklärt bekommen und immer noch nicht verstanden?
Wann hast du eine Tür gezogen, auf der groß „Drücken“ stand, und wer hat es gesehen?
Was war das Peinlichste, wobei dich ein Familienmitglied erwischt hat?
Was war dein schlimmstes Outfit und warum fandest du es damals großartig?
Welches Geräusch machst du manchmal, ohne es zu merken?
Mit welchem Gegenstand hast du schon geredet, als wäre er ein Mensch?
Wie peinlich wäre es, wenn {name} deinen Suchverlauf von heute vorlesen würde?
Wann hast du etwas gesucht, das du die ganze Zeit in der Hand hattest?
Was hast du zuletzt nur so getan, als würdest du es verstehen?
Wovor bist du als Kind schreiend weggelaufen?
Wie sah dein peinlichster Versuch aus, cool zu wirken?
Welche Geschichte über dich soll {name} bitte niemals weitererzählen?
Was ist dir in einem Bus, Zug oder Aufzug Unangenehmes passiert?
Was hast du einmal vor der ganzen Klasse oder Gruppe komplett verpatzt?
Welche schlechte Angewohnheit im Bad oder in der Küche gibst du jetzt zu?
Bei welchem traurigen Kinderfilm musst du immer heulen?
Wann hast du jemanden völlig falsch eingeschätzt und es laut gesagt?
Was war das Schlimmste, das du je auf dem Kopf hattest, Frisur oder Mütze?
Welches Kompliment hast du total missverstanden?
Wen hast du schon einmal mit jemand anderem verwechselt?
Was wäre der peinlichste Klingelton, der dich trotzdem perfekt beschreibt?
Wann bist du an einem völlig unpassenden Ort eingeschlafen?
Welchen Witz hast du erzählt, über den wirklich niemand gelacht hat?
Was war die peinlichste Sprachnachricht, die du je verschickt hast?
`)];

// ---------- Pflichten: „|30“ am Ende = Timer mit 30 Sekunden ----------
const P=[L(`
Sprich wie ein Nachrichtensprecher und verkünde, was heute in dieser Runde passiert ist.
Mach ein Tier nach, bis jemand errät, welches es ist.|45
Zähle zehn Obstsorten auf.|15
Gib {name} ein ehrliches Kompliment.
Balanciere auf einem Bein und singe dabei „Alle meine Entchen“.
Sag das Alphabet rückwärts auf, so weit du kommst.|30
Erfinde einen geheimen Handschlag mit {name} und führt ihn vor.
Lauf einmal in Zeitlupe durch den Raum.
Erzähle einen Witz. Wenn niemand lacht, erzähle noch einen.
Mach zehn Hampelmänner und zähle laut mit.
Sprich bis zu deinem nächsten Zug nur flüsternd.
Beschreibe {name} mit genau drei netten Wörtern.
Zeichne mit dem Finger ein Tier in die Luft. Die anderen raten.|45
Halte eine kurze Rede darüber, warum Kartoffeln die Welt regieren sollten.|30
Nenne zu jedem Buchstaben deines Vornamens ein Tier.|45
Klatsche den Rhythmus eines bekannten Liedes. Die Runde rät.|60
Tu so, als wärst du ein Roboter, dem langsam der Strom ausgeht.
Nenne acht Dinge, die rot sind.|15
Baue aus Dingen in Reichweite einen möglichst hohen Turm.|45
Sag dreimal schnell: Zwischen zwölf Zelten zwitschern zwanzig Zeisige.
Verkaufe der Runde den Gegenstand, der dir gerade am nächsten liegt.|30
Starre {name} in die Augen. Wer zuerst blinzelt, verliert.|60
Mach das Geräusch einer Waschmaschine vom Einschalten bis zum Schleudern.
Zähle von 30 in Dreierschritten rückwärts.|20
Lass dir von {name} eine Statue zuweisen und stelle sie dar.|15
Reime vier Zeilen über das Wetter.|60
Zeig deinen besten Moonwalk oder das, was du dafür hältst.
Rede wie Yoda, bis du wieder an der Reihe bist.
Stell pantomimisch dar, wie du einen riesigen Hund spazieren führst.
Nenne sieben Länder, die mit einem S beginnen.|40
Gib jeder Person in der Runde ein High five und sag dabei etwas Nettes.
Schreibe deinen Namen mit dem Ellbogen in die Luft.
Tu so, als hättest du gerade im Lotto gewonnen.
Finde im Raum fünf Dinge, die blau sind.|30
Pfeife oder summe ein Lied. {name} muss es erraten.|60
Mach ein Selfie-Gesicht für jede dieser Stimmungen: müde, verliebt, hungrig, König.
Erkläre, wie man ein Ei kocht, als wäre es streng geheim.
Tausche mit {name} den Sitzplatz und redet beide eine Runde lang wie der andere.
Sag einen Satz, in dem jedes Wort mit demselben Buchstaben beginnt.|45
Setz dich hin und steh wieder auf, ohne die Hände zu benutzen.
Mach das Geräusch eines alten Autos, das nicht anspringen will.
Nenne zehn Dinge, die in einen Kühlschrank gehören.|15
Denk dir einen neuen Feiertag aus und erkläre, wie man ihn feiert.
Trommle auf dem Tisch oder deinen Beinen ein Solo.|20
Zeig der Runde einen kleinen Trick, den nicht jeder kann.
Erzähle deinen heutigen Morgen wie einen Actionfilm.|30
Stell eine berühmte Filmszene ohne Worte nach. Die anderen raten.|60
Tippe mit dem Finger zehnmal auf deine Nase und kreise mit der anderen Hand auf dem Bauch.
Halte ein imaginäres Baby und versuche, es zum Schlafen zu bringen.|30
Erfinde einen Werbespruch für {name}.|30
Mach ein Gesicht wie ein Fisch und halte es.|20
Beschreibe eine Farbe, ohne ihren Namen zu nennen. Die Runde rät.|45
`),L(`
Halte die Unterarmstütze, so lange du kannst.|30
Sing den Refrain deines Lieblingslieds, laut und mit Gefühl.
Lass {name} eine Minute lang bestimmen, wie du sitzt oder stehst.|60
Tanz ohne Musik, bis die Zeit um ist.|30
Imitiere jemanden aus der Runde. Die anderen raten, wer es ist.|45
Lass die Runde dir einen neuen Namen geben. Er gilt, bis du wieder dran bist.
Rappe über alles, was du gerade im Raum siehst.|30
Mach fünfzehn Kniebeugen und erzähle dabei von deinem Tag.
Halte eine Lobrede auf {name}, als würdet ihr gerade einen Preis verleihen.|45
Trage deine Socken bis zu deinem nächsten Zug an den Händen.
Zeig das drittletzte Foto in deiner Galerie oder beschreibe es ganz genau.
Spiel mit geschlossenen Augen: Die anderen geben dir einen Gegenstand, du errätst ihn.|45
Führe ein Bewerbungsgespräch als Drachenbändiger. {name} stellt die Fragen.|60
Sprich in der nächsten Runde alles mit einem selbst erfundenen Akzent.
Lies eine Zutatenliste oder irgendeinen Text im Raum vor wie ein Liebesgedicht.
Mach einen Wandsitz, Rücken an der Wand und Knie gebeugt.|30
Verteidige die Meinung, dass Montag der beste Tag der Woche ist.|45
Erzähle eine Gruselgeschichte, in der {name} die Hauptrolle spielt.|60
Sag bis zu deinem nächsten Zug weder „ja“ noch „nein“.
Moderiere live, was {name} gerade macht, wie beim Fußball.|30
Sing alles, was du in den nächsten zwei Minuten sagst.|120
Lass die Runde ein Wort aussuchen und baue es unauffällig in eine kurze Geschichte ein.|60
Mach so viele Liegestütze, wie du schaffst. Auf den Knien zählt auch.|30
Werde zum Museumsführer und stelle drei Gegenstände im Raum als Kunst vor.
Bleib absolut ernst, während {name} versucht, dich ohne Berühren zum Lachen zu bringen.|45
Stell dich als deine eigene Oma oder dein eigener Opa vor.
Mach Yoga. Die Runde nennt dir drei erfundene Figuren und du zeigst sie.
Spiel Luftgitarre wie beim letzten Konzert deines Lebens.|25
Wiederhole alles, was {name} sagt, bis die Zeit um ist.|45
Tu so, als wärst du unsichtbar, und die Runde macht mit.|60
Halte beide Arme waagerecht ausgestreckt.|60
Erfinde einen Tanz mit vier Schritten und bring ihn der ganzen Runde bei.
Sag zu jeder Person, welches Möbelstück sie wäre. Nett bleiben!
Erkläre das Internet einem Ritter aus dem Mittelalter.|45
Lass {name} deine Haare neu frisieren, nur mit den Händen. So bleibt es drei Züge.
Kriech wie eine Raupe einmal quer durch den Raum.
Spiel einen Kellner, dem heute wirklich alles misslingt.|45
Stell dich hin und halte einen Wetterbericht für den Wohnzimmerboden.|30
Schreibe ein Kompliment mit dem Fuß in die Luft. {name} muss es lesen.|60
Sprich nur in Fragen, bis die Zeit um ist. Die anderen fragen dich aus.|60
Mach ein Kissen zu deinem besten Freund und stelle es allen vor.
Übersetze simultan, was {name} sagt, in eine Fantasiesprache.|30
Balanciere ein Kissen oder ein weiches Kleidungsstück auf dem Kopf durch den Raum.
Halte eine Trauerrede auf dein letztes leeres Marmeladenglas.|45
Führe ein Telefonat mit einem Außerirdischen. Wir hören nur dich.|45
Gib deine beste Schurkenlache zum Besten, dreimal und immer böser.
Spiel mit {name} eine Szene, in der ihr nur „Banane“ sagen dürft.|45
Setz dich auf den Boden und bleib dort bis zu deinem nächsten Zug.
Mach mit einem Schuh oder einer Socke eine kurze Modenschau.
Lass jede Person ein Wort sagen und baue daraus sofort einen Werbespot.|60
Spiel einen Hund, der zum ersten Mal Schnee sieht.|30
Beschreibe deinen Traumurlaub, ohne den Buchstaben E zu benutzen.|30
`),L(`
Sing der Runde ein Schlaflied und streichle dabei ein Kissen.
Tanz mit einem unsichtbaren Partner einen dramatischen Tango.|30
Sprich eine Minute lang wie ein Baby, das unbedingt Schokolade will.|60
Mach einem Stuhl oder Kissen einen romantischen Heiratsantrag.
Lies den letzten Text, den du geschrieben hast, dramatisch vor. Oder erfinde einen viel peinlicheren.
Lauf wie ein Model durch den Raum und erkläre dabei dein Outfit.
Gackere wie ein Huhn und lege am Ende ein imaginäres Ei.
Zeig den Tanz, den du als Kind am liebsten getanzt hast.|20
Erzähle eine peinliche Geschichte von dir, aber in der dritten Person.
Sing „Happy Birthday“ für {name}, so falsch wie möglich.
Weine theatralisch über ein verlorenes Pommes.|30
Heule wie ein Wolf, bis jemand mitheult.
Schwärme davon, wie wunderbar deine Füße sind.|30
Mach fünf übertriebene Fitnessposen und gib jeder einen Namen.
Lass die Runde dir ein Lied aussuchen und mach dazu eine Playback-Show ohne Ton.|30
Spiel ein Einhorn, das seinen Glitzer verloren hat.|30
Rede mit deinem Spiegelbild im Handy, als wärst du dein größter Fan.|30
Geh vor {name} auf die Knie und bitte um das letzte Stück einer imaginären Pizza.
Watschel wie ein Pinguin zu jeder Person und verbeuge dich.
Mach bis zu deinem nächsten Zug nach jedem deiner Sätze ein Schweinchengeräusch.
Trag ein Kleidungsstück verkehrt herum über deinen Sachen, bis du wieder dran bist.
Führe einen Balztanz auf wie ein seltener Vogel. {name} kommentiert als Tierfilmer.|45
Sing eine Oper über den Gang zum Kühlschrank.|45
Imitiere dich selbst direkt nach dem Aufstehen.
Mach das Gesicht, das du auf keinem Foto sehen willst, und halte es.|15
Sprich den Refrain eines Popsongs wie einen ernsten Vortrag.
Erfinde einen Schlachtruf für dich und rufe ihn mit voller Überzeugung. Die Nachbarn verzeihen es.
Gib eine Pressekonferenz, weil du beim Pupsen erwischt wurdest.|45
Lass dich von der Runde eine Minute lang wie ein störrisches Pony behandeln.|60
Lies deine letzte Suchanfrage vor. Oder erfinde eine, die noch schlimmer ist.
Spiel eine Szene, in der du dich in eine Zimmerpflanze verliebst.|45
Mach die Titelmelodie einer Serie nur mit Mundgeräuschen nach. Die Runde rät.|60
Zeig, wie du heimlich vor dem Spiegel tanzt.|20
Halte eine Dankesrede für den Preis „Peinlichster Mensch des Abends“.|45
Rolle dich wie ein Burrito in eine Decke oder Jacke und bleib so bis zum nächsten Zug.
Schnurre wie eine Katze, sobald {name} etwas sagt. Gilt bis zum Ende der Zeit.|90
Erkläre mit ernster Stimme, warum du eigentlich ein Prinz oder eine Prinzessin bist.|30
Mach eine Seifenopernszene mit {name}: Ihr seid heimliche Zwillinge.|60
Sag ein Gedicht auf und halte dir dabei die Nase zu.
Spiel einen Superhelden mit der nutzlosesten Kraft der Welt.|45
Mach Aerobic wie im Fernsehen der Achtziger und feuere alle an mitzumachen.|45
Sprich mit vorgeschobenem Unterkiefer, bis die Zeit um ist.|60
Tu so, als wärst du an einem unsichtbaren Klebeband hängen geblieben.|30
Beichte der Runde feierlich drei winzige Alltagssünden.
Erfinde eine Liebeserklärung an dein Lieblingsessen.|30
Lass {name} dir drei Wörter ins Ohr flüstern und singe spontan ein Lied damit.|45
Mach deinen eigenen Klingelton und klingle, bis {name} abnimmt.
Bewege nur die Augenbrauen zu einem Lied, das alle summen.|20
Rufe „Ich bin eine wunderschöne Kartoffel“ in drei verschiedenen Gefühlslagen.
Spiel den Moment nach, in dem du dich zuletzt blamiert hast.
Zieh ein Bein nach wie ein alter Pirat und suche im Raum nach deinem Schatz.|45
Lach eine halbe Minute lang ohne Grund. Wer mitlacht, macht mit.|30
`)];

// ---------- Nur zu zweit ----------
const W2=[L(`
Was machen wir zwei viel zu selten?
Welches Tier wäre {name} und welches wärst du?
Was hat {name} heute an, das du sofort klauen würdest?
Wer von euch würde sich im Möbelhaus zuerst verlaufen?
Welches Lied gehört in den Film über euch beide?
Was kocht {name} besser als du?
Welche drei Dinge würdet ihr zwei auf einen Roadtrip mitnehmen?
Was ist dein liebster gemeinsamer Moment mit {name}?
Wer von euch braucht im Bad länger? Nenn eine Zahl in Minuten.
Welches Hobby sollten du und {name} zusammen anfangen?
Wofür könntet ihr zwei gemeinsam einen Laden aufmachen?
`),L(`
Wer von euch beiden entschuldigt sich zuerst und warum?
Was macht {name}, das dich zum Lachen bringt, ohne es zu merken?
Welche Macke von {name} würdest du vermissen?
Was dachtest du in den ersten fünf Minuten über {name}?
Worin würdest du {name} haushoch schlagen?
Was wolltest du {name} schon immer mal fragen? Los, frag.
Bei welcher Geschichte von {name} hörst du nur noch höflich zu?
Wann hat {name} dich zuletzt überrascht?
Welche Gewohnheit von dir hält {name} tapfer aus?
Wer von euch gibt eher zu, dass er sich verfahren hat?
`),L(`
Wann hast du dich vor {name} richtig blamiert?
Was hast du {name} gesagt, das nicht ganz gestimmt hat?
Bei welchem Geschenk von {name} musstest du schauspielern? Notfalls: bei wem sonst?
Welches Foto von dir darf {name} niemals sehen? Beschreib es.
Welche Macke hast du dir heimlich von {name} abgeschaut?
Was sollte {name} nie über dich herausfinden? Eine Andeutung reicht.
Wann warst du auf {name} neidisch?
Was machst du anders, wenn {name} zu Besuch kommt?
Welche peinliche Geschichte über euch beide erzählt ihr nie?
`)];
const P2=[L(`
Sagt gleichzeitig ein Tier. Wiederholt das, bis ihr dasselbe sagt.|45
Schließ die Augen. Welche Farben trägt {name} gerade von oben bis unten?
Mach {name} wie ein Spiegel alles nach.|30
Spielt Schere, Stein, Papier. Wer verliert, macht dem anderen ein Kompliment.
Erzählt abwechselnd Wort für Wort eine Geschichte.|45
Sag drei Dinge über dich, eins ist gelogen. {name} findet die Lüge.
Daumenkampf gegen {name}. Verlierst du, gibt es Revanche.|45
Zeichne {name} mit dem Finger etwas auf den Rücken. {name} rät.|45
Zählt abwechselnd bis 21. Statt jeder Zahl mit 3 klatscht ihr.|45
Summt gleichzeitig zwei verschiedene Lieder. Wer rauskommt, verliert.|20
Stapelt abwechselnd Dinge zu einem Turm. Bei wem er fällt, der hat verloren.|60
`),L(`
Sprich eine Minute lang nur mit Fragen. {name} auch. Wer patzt, verliert.|60
Setzt euch Rücken an Rücken und steht ohne Hände zusammen auf.|30
Spiel eine typische Situation mit {name} nach, aber mit vertauschten Rollen.|45
Verkauf {name} die eigenen Schuhe zurück.|30
Seht euch in die Augen. Wer zuerst lacht, macht drei Kniebeugen.|45
Schließ die Augen. {name} lotst deinen Finger wie ein Navi zu einem Gegenstand auf dem Tisch.|30
Streitet 45 Sekunden lang erbittert darüber, ob Suppe ein Getränk ist.|45
{name} spricht, du bewegst nur den Mund dazu. Dann tauscht ihr.|45
Erratet gegenseitig euer Lieblingsessen. Du hast drei Versuche.
Erfinde einen Titelsong für euch zwei und sing ihn.|30
`),L(`
Imitiere {name} am Telefon.|30
Führt zusammen eine Seifenoper auf: {name} hat deinen Joghurt gegessen.|45
Lass {name} dir ein Gesicht vorgeben. Halte es.|20
Tanzt einen Walzer, aber {name} zählt absichtlich falsch.|30
{name} erfindet deinen neuen Vornamen. Stell dich damit feierlich vor.
Entschuldige dich dramatisch bei {name} für etwas völlig Unwichtiges.|30
Ruf {name} eine Liebeserklärung an Pommes entgegen, jedes Mal lauter.|15
Sei der persönliche Butler von {name}, bis du wieder dran bist.
Lass dich von {name} synchronisieren, während du stumm eine Rede hältst.|30
`)];

// ---------- Pflichten mit dem Handy, ohne Sensoren ----------
const HP=[L(`
Balancier das Handy im Sitzen auf dem Kopf.|20
Halt das Handy wie ein Mikrofon und moderiere diesen Abend an.|20
Stell das Handy hochkant auf den Tisch und halte beide Hände weg.|15
Mach ein Selfie mit {name}, auf dem ihr beide erschrocken guckt.
Lies die letzte Notiz auf deinem Handy mit Nachrichtensprecher-Stimme vor.
Schreib mit geschlossenen Augen „Ich bin ein Naturtalent“ in deine Notizen. Zeig das Ergebnis.
Spiel deinen Klingelton vor und tanz dazu.|20
Beschreib deinen Sperrbildschirm wie ein Gemälde im Museum.
Leg das Handy auf den Handrücken und geh einmal langsam um den Teppich oder das Sofa.|30
Fotografiere etwas im Raum ganz nah. {name} rät, was es ist.
Schätz deinen Akkustand auf ein Prozent genau. Dann sieh nach.
Schreib nur mit Wortvorschlägen der Tastatur einen Satz und lies ihn vor.
Halt das Handy als Telefonhörer ans Ohr und bestell eine Pizza bei einem Drachen.|30
Nenn aus dem Kopf fünf Apps von deinem ersten Startbildschirm. Prüf nach.|20
Mach ein Foto von deinem Schuh, als wäre er in der Werbung.
Tipp das Alphabet fehlerfrei in deine Notizen, nur mit dem kleinen Finger.|40
Leuchte mit der Taschenlampe an die Wand und mach ein Schattentier. {name} rät.|45
Stell den Timer deines Handys auf 10 Sekunden. Dreh es um und ruf Stopp, kurz bevor er klingelt.
Halt das Handy flach auf zwei Fingern.|20
Zeig ein Foto von etwas Essbarem aus deiner Galerie und schwärm davon.|20
`),L(`
Zeig dein drittes Foto, wenn du dich traust. Sonst beschreib es.
Lass {name} ein Foto von dir machen. Die Pose bestimmt auch {name}.
Mach ein Selfie, auf dem du wie {name} guckst.
Nimm eine Sprachnotiz als Bösewicht auf und spiel sie vor. Danach löschen.
Klemm dir das Handy im Sitzen zwischen die Knie und erzähl von deinem Tag.|30
Lies deinen letzten Einkaufszettel als Liebesgedicht vor. Keiner da? Erfinde einen.
Zeig deine Bildschirmzeit von heute. Oder gib eine ehrliche Schätzung ab.
Tipp mit der Nase „Hallo“ in deine Notizen.|45
Film dich fünf Sekunden als Tierreporter und zeig das Video. Danach darf es weg.
Lies deine letzten drei Weckzeiten vor und rechtfertige jede einzelne.
Halt das Handy vors Gesicht und spiel eine Nachrichtensendung im Fernseher.|30
Welche App hast du am längsten nicht geöffnet? Finde sie und erklär, warum sie bleibt.|45
Such ein Foto, auf dem du richtig lachst, und erzähl, was da los war.
Balancier das Handy auf der flachen Hand und steh dabei langsam auf und setz dich wieder.|20
Fotografiere {name} wie ein Star auf dem roten Teppich, wenn {name} mitmacht.|30
Mach drei Selfies in zehn Sekunden: traurig, wütend, verknallt in Käse.|10
Zeig das Emoji, das du am häufigsten benutzt, und spiel es nach.
Schreib {name} ein Kompliment in deine Notizen und überreich das Handy wie eine Urkunde.
Spiel den Handy-Kundendienst. {name} hat ein sehr dummes Problem.|45
Frag die Rechner-App feierlich nach deinem Alter mal 7 und verkünde es als Hundejahre.
`),L(`
Mach das hässlichste Selfie deines Lebens und zeig es herum. Löschen erlaubt.
Lies die letzte Nachricht vor, die du selbst geschrieben hast, als wäre sie ein Drama. Oder erfinde eine.
Nimm deinen besten Schlagerrefrain als Sprachnotiz auf und hör sie dir mit ernster Miene an.
Zeig das älteste Selfie, das du findest. Oder mach die Pose nach.
Halt dem Handy eine Liebeserklärung. Schau ihm dabei tief in die Kamera.|30
Lies deine letzten drei Suchanfragen vor. Schummeln erlaubt, aber mit ernstem Gesicht.
Entschuldige dich bei deinem Handy für alles, was es schon gesehen hat.|30
Mach ein Selfie mit deiner besten Grimasse. {name} vergibt Punkte von eins bis zehn.
Film dich beim Tanzen und spiel das Video in Ruhe vor. Danach darf es weg.
Wieg das Handy in den Schlaf und sing ihm etwas vor.|30
Lies den peinlichsten Namen in deiner Musikliste vor und sing eine Zeile daraus.
Lass {name} dein nächstes Hintergrundbild fotografieren. Es bleibt, bis das Spiel vorbei ist.
Dreh ein kurzes Werbevideo für deine Socken und führ es vor.
Leg das Handy auf den Bauch und lass es durch Atmen auf und ab wippen. Kommentiere als Kapitän.|30
Zeig den letzten Screenshot in deiner Galerie und erklär ihn. Oder erfinde einen schlimmeren.
Sprich eine Mailbox-Ansage als beleidigte Diva. Nur vorführen, nicht speichern.|30
Mach ein Bewerbungsfoto als Zirkusdirektor. {name} entscheidet, ob du die Stelle kriegst.
Spiel dein peinlichstes Lieblingslied ab und sing die ersten Zeilen voll mit.|30
Nimm dein Lachen als Sprachnotiz auf und lach dann über dein eigenes Lachen.
Führ mit dem Handy am Ohr ein Trennungsgespräch mit deinem Wecker.|45
`)];

// ---------- Ersatzaufgaben fürs Kneifen ----------
const E=L(`
Trink einen Schluck Wasser und sag dabei mit den Augen „Entschuldigung“.
Verbeuge dich einmal tief vor der ganzen Runde.
Sag laut: „Ich bin heute ein kleiner Hasenfuß, und das ist in Ordnung.“
Klopf dir selbst auf die Schulter, weil du wenigstens ehrlich gekniffen hast.
Mach fünf Hampelmänner.
Wackle zehn Sekunden lang mit den Ohren. Versuchen reicht.
Gib {name} einen Daumen hoch und lächle zu breit.
Zähle auf Deutsch, Englisch und in einer erfundenen Sprache bis drei.
Dreh dich langsam einmal um dich selbst und winke dabei wie ein König.
Mach drei Sekunden lang dein traurigstes Hundegesicht.
Miau einmal. Es reicht ein leises Miau.
Summe die ersten Töne von einem Kinderlied.
Sag „Fischers Fritze fischt frische Fische“ fehlerfrei auf.
Reibe dir den Bauch und klopfe dir auf den Kopf, fünf Sekunden lang.
Applaudiere der Runde, die so viel Geduld mit dir hat.
Bring jemandem etwas zu trinken oder versprich es für die nächste Pause.
Steh auf, streck dich und gähne wie ein Löwe.
Sag {name}: „Diese Farbe steht dir heute ausgezeichnet.“
Mach mit den Händen einen Schmetterling und lass ihn landen.
Atme tief ein und sag beim Ausatmen ganz lange „Schaaade“.
`);

// Zu zweit gibt es keine Runde: Karten anpassen oder weglassen
const zuZweit=l=>l.map(t=>t.replace(/Die (?:anderen raten|Runde rät)/g,'{name} rät')).filter(t=>!/Runde|Die anderen|jeder? Person|allen vor|alle an |alle summen/.test(t));
// Beide Fassungen einer Karte gelten als dieselbe
const NORM=t=>t.replace(/Die (?:anderen raten|Runde rät)|\{name\} rät/g,'#');
const W_2=W.map(zuZweit),P_2=P.map(zuZweit),E_2=zuZweit(E);

// ---------- Ich hab noch nie ... ----------
const PRE='Ich hab noch nie ';
const N=[L(`
eine Pflanze vertrocknen lassen.
eine ganze Pizza allein gegessen.
beim Kochen den Rauchmelder ausgelöst.
eine Serie an einem einzigen Tag durchgeschaut.
den Wecker im Schlaf ausgemacht.
im Kino geweint.
mein Handy ins Wasser fallen lassen.
meinen Schlüssel zu Hause vergessen und vor der Tür gestanden.
Nudeln ohne alles gegessen, weil sonst nichts da war.
einen Sonnenaufgang gesehen, ohne vorher geschlafen zu haben.
Frühstück zum Abendessen gemacht.
eine Schneeballschlacht verloren.
in Alltagskleidung in ein Becken oder einen See gesprungen.
versucht, mir selbst die Haare zu schneiden.
ein Möbelstück falsch zusammengebaut.
ein Buch gekauft und nie gelesen.
mich im eigenen Wohnort verlaufen.
im Bus oder Zug meine Haltestelle verpasst.
auf einem Pferd gesessen.
im Freien übernachtet.
Eis zum Frühstück gegessen.
einen Kuchen komplett verbrannt.
ein Musikinstrument angefangen und wieder aufgegeben.
mehr als zwanzig Tabs gleichzeitig offen gehabt.
einen Socken in der Wäsche verloren.
einen Regenschirm irgendwo liegen gelassen.
Karaoke gesungen.
einen Marienkäfer gerettet.
mit Kreide auf die Straße gemalt.
mir beim Essen auf die Zunge gebissen.
eine Sandburg gebaut, die größer war als mein Knie.
ein Puzzle mit mehr als 500 Teilen geschafft.
einen Film so gruselig gefunden, dass ich ausgeschaltet habe.
drei grüne Ampeln hintereinander erwischt und mich königlich gefühlt.
Popcorn aufgegessen, bevor der Film angefangen hat.
einen Brief mit der Hand geschrieben und abgeschickt.
beim Brettspiel das Brett umgeworfen.
eine Nacht komplett durchgemacht.
meinen Namen falsch geschrieben auf einem Becher bekommen.
etwas im Internet bestellt und vergessen, dass es kommt.
in einer Hängematte geschlafen.
beim Umrühren den Löffel im Topf versenkt.
einen Stern gesehen und mir etwas gewünscht.
im Urlaub etwas Merkwürdiges probiert und geliebt.
den Einkaufszettel geschrieben und dann zu Hause vergessen.
einen Drachen steigen lassen.
eine Sprachlern-App nach einer Woche wieder aufgegeben.
Kaugummi in den Haaren gehabt.
an einem Eis geleckt und die Kugel dabei verloren.
ein Haustier gehabt.
ein Gericht nur wegen des Fotos bestellt.
eine Decke mit Ärmeln oder einen Ganzkörperanzug besessen.
`),L(`
so getan, als wäre ich krank, um zu Hause zu bleiben.
eine Nachricht gelesen und tagelang absichtlich nicht geantwortet.
beim Kartenspielen geschummelt.
ein Geschenk weiterverschenkt.
etwas kaputt gemacht und es niemandem gesagt.
gelogen, um schneller von einer Feier wegzukommen.
heimlich Süßigkeiten von anderen gegessen.
Hausaufgaben erst auf dem Schulweg oder in der Pause gemacht.
so getan, als würde ich telefonieren, um nicht reden zu müssen.
über einen Zaun geklettert, um eine Abkürzung zu nehmen.
bei einem Test abgeschrieben.
eine Spinne im Zimmer gelassen und lieber selbst das Zimmer verlassen.
von etwas Hohem ins Wasser gesprungen, obwohl ich Angst hatte.
vor vielen Leuten auf einer Bühne gestanden.
mich nachts aus dem Bett geschlichen, um etwas zu essen.
behauptet, einen Film zu kennen, den ich nie gesehen habe.
eine Achterbahn ausgelassen, weil ich mich nicht getraut habe.
jemandem ein Geheimnis verraten, das ich behalten sollte.
eine Verabredung kurz vorher mit einer Ausrede abgesagt.
jemanden stummgeschaltet, der hier im Raum sitzt.
beim Verstecken so gut gewonnen, dass mich keiner mehr gesucht hat.
eine Mutprobe verweigert.
eine Unterschrift meiner Eltern nachgemacht.
im Unterricht oder bei der Arbeit geschlafen.
das letzte Stück genommen und so getan, als wüsste ich von nichts.
jemandem absichtlich den falschen Weg gezeigt oder erklärt.
so getan, als würde mir ein Geschenk gefallen.
etwas zurückgegeben, das ich schon benutzt hatte.
eine Wette verloren und den Einsatz nicht eingelöst.
allein eine Reise gemacht.
mich in einer Schlange vorgedrängelt.
jemandem einen Streich gespielt, der schiefgegangen ist.
eine Woche lang mein Bett nicht gemacht und es Lüften genannt.
im Streit eine Tür geknallt.
heimlich bei einem Spiel nachgeholfen, damit jemand anderes gewinnt.
nur so getan, als würde ich mitsingen.
ein ausgeliehenes Buch nie zurückgegeben.
jemanden nachgemacht und dabei nicht gemerkt, dass die Person hinter mir stand.
eine Insektenart gegessen, freiwillig oder nicht.
über einen Witz gelacht, den ich nicht verstanden habe.
mitten in der Nacht spontan irgendwohin gefahren.
eine Schulstunde geschwänzt.
jemandem die Schuld gegeben, obwohl ich es selbst war.
so getan, als hätte ich den Namen nicht vergessen.
einen Anruf weggedrückt und danach „Hatte kein Netz“ gesagt.
mir ein Kostüm gebastelt und es in der Öffentlichkeit getragen.
beim Autofahren oder Mitfahren völlig den falschen Ort erreicht.
einen Kassenzettel versteckt, weil der Preis peinlich hoch war.
ein ganzes Gespräch geführt und nur „Hm“ gesagt.
den Müll einfach noch etwas fester zusammengedrückt, statt ihn rauszubringen.
eine Bewertung im Internet aus reiner Wut geschrieben.
beim Aufräumen alles nur in den Schrank gestopft.
`),L(`
eine Lehrkraft aus Versehen „Mama“ oder „Papa“ genannt.
jemandem zugewunken, der gar nicht mich gemeint hat.
eine Nachricht über jemanden genau an diese Person geschickt.
vor dem Spiegel eine Dankesrede gehalten.
in der Öffentlichkeit gestolpert und dann so getan, als würde ich joggen.
einen ganzen Tag lang ein Kleidungsstück falsch herum getragen.
mit offenem Hosenstall vor Leuten gesprochen.
beim Lachen ein Getränk durch die Nase bekommen.
in einer stillen Runde laut mit dem Magen geknurrt.
gegen eine Glastür gelaufen.
mein eigenes Lied unter der Dusche komponiert.
zwei verschiedene Schuhe oder Socken an einem wichtigen Tag getragen.
uralte Fotos von jemandem angesehen und aus Versehen auf „Gefällt mir“ getippt.
mich selbst im Internet gesucht.
mit einem Haustier oder Kuscheltier ernsthafte Gespräche geführt.
an einer Tür gezogen, auf der „Drücken“ stand, und dann aufgegeben.
in einem Meeting oder Unterricht vergessen, mein Mikrofon auszuschalten.
jemanden umarmt, der mir nur die Hand geben wollte.
wegen eines Zeichentrickfilms geweint.
in das falsche Auto einsteigen wollen.
mein Handy gesucht, während ich damit telefoniert habe.
ein Lied laut und mit komplett falschem Text gesungen.
„Danke, dir auch“ gesagt, als es überhaupt nicht gepasst hat.
im Schlaf geredet und es am nächsten Tag erzählt bekommen.
Toilettenpapier am Schuh mit mir herumgetragen.
mit Kopfhörern laut gesungen und dabei Publikum gehabt.
eine Schaufensterpuppe für einen Menschen gehalten.
einen Pups auf jemand anderen oder den Hund geschoben.
mich vor meinem eigenen Schatten oder Spiegelbild erschreckt.
beim Vorlesen ein Wort so falsch gesagt, dass alle lachen mussten.
eine peinliche E-Mail-Adresse benutzt.
den ganzen Tag etwas zwischen den Zähnen gehabt und keiner hat es gesagt.
bei einem Selfie die Frontkamera aus Versehen geöffnet und mich erschreckt.
einem Star geschrieben und auf eine Antwort gehofft.
heimlich geübt, wie ich cool durch eine Tür komme.
jemandem gratuliert, der gar nicht Geburtstag hatte.
im Restaurant etwas bestellt, das ich nicht aussprechen konnte, und nur darauf gezeigt.
einen Stuhl verfehlt und auf dem Boden gelandet.
eine Frisur gehabt, von der alle Fotos verschwinden mussten.
einen Fremden für jemanden gehalten, den ich kenne, und losgeredet.
eine Sprachnachricht von mir selbst angehört und mich geschämt.
ein Tagebuch geführt, das niemand jemals finden darf.
mit vollem Mund antworten müssen und alles verteilt.
vor dem Einschlafen ein Gespräch von vor fünf Jahren bereut.
im Aufzug zu spät gemerkt, dass ich gar keinen Knopf gedrückt habe.
versucht, meine eigene Achsel unauffällig zu beschnuppern, und wurde erwischt.
eine Tanzeinlage gemacht, während jemand durchs Fenster zugesehen hat.
beim Sport in die völlig falsche Richtung gelaufen oder aufs falsche Tor gezielt.
einen Liebesbrief geschrieben und nie abgegeben.
nach dem Friseur gesagt, dass es toll aussieht, und danach fast geheult.
Selbstgespräche geführt und so getan, als wäre ich am Telefon.
mich bei einem Gegenstand entschuldigt, gegen den ich gelaufen bin.
`)];

const art=`<svg viewBox="0 0 200 200" aria-hidden="true">
<ellipse cx="100" cy="108" rx="92" ry="78" fill="#c2114e"/><ellipse cx="100" cy="108" rx="74" ry="61" fill="none" stroke="#f7b5d3" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/>
<g class="m" style="--a:m-kreisel;--o:100px 104px;--d:11s;animation-timing-function:cubic-bezier(.2,.7,.1,1)"><g transform="rotate(38 100 104)" stroke="#3a0622" stroke-width="5" stroke-linejoin="round">
<path d="M86 20h28v36q0 10 12 22 10 10 10 26v64q0 16-16 16H80q-16 0-16-16v-64q0-16 10-26 12-12 12-22z" fill="#17885a"/>
<rect x="82" y="6" width="36" height="20" rx="6" fill="#ffd23f"/>
<rect x="64" y="104" width="72" height="58" fill="#fff6e4"/>
<path d="M78 92q0-10 7-17" fill="none" stroke="#a6ecc9" stroke-width="7" stroke-linecap="round"/></g>
<g fill="none" stroke="#3a0622" stroke-width="5" stroke-linecap="round"><path d="M64 124q5-7 11-2M88 142q5-7 11-1"/><path d="M61 145q3 11 15 9"/></g>
<circle cx="55" cy="133" r="5" fill="#ff7fa9"/><circle cx="89" cy="158" r="5" fill="#ff7fa9"/></g>
<g fill="none" stroke="#3a0622" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><g class="m" style="--t:rotate(7deg);--o:100px 104px;--d:3.4s"><path d="M20 62Q34 30 68 22"/><path d="M54 12l16 9-10 15"/><path d="M182 146q-14 32-48 40"/><path d="M148 196l-16-9 10-15"/></g></g></svg>`;

const css=`.g-wahrheit{gap:12px}
.g-wahrheit .wheel{display:block;width:min(100%,330px,46vh);margin:0 auto;height:auto;touch-action:manipulation}
.g-wahrheit .wheel.live{touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none}.g-wahrheit .wheel.live .sec{opacity:.72;transition:none}.g-wahrheit .wheel.live .sec.at{opacity:1}
.g-wahrheit .wheel .sec{transition:opacity .3s}.g-wahrheit .wheel.done .sec:not(.hit){opacity:.35}
.g-wahrheit .wheel text{font:400 20px Anton,Impact,"Arial Narrow",sans-serif;fill:#fff}
.g-wahrheit .bottle{transform-origin:170px 170px}
.g-wahrheit .who{min-height:40px;font-size:34px}
.g-wahrheit .pick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.g-wahrheit .wk{position:relative;padding:8px;border-radius:18px;min-height:88px;display:flex;align-items:center;justify-content:center;gap:8px;color:#fff;font:400 24px/1.1 Anton,Impact,"Arial Narrow",sans-serif}
.g-wahrheit .wk svg{width:34px;height:34px;flex:none}
.g-wahrheit .t-w{background:#c2114e}.g-wahrheit .t-p{background:#3a0622}
.g-wahrheit .wk::after,.g-wahrheit .cov::after{content:"";position:absolute;inset:7px;border:3px dotted rgba(255,255,255,.55);border-radius:13px;pointer-events:none}
.g-wahrheit .pick.gross .wk{flex-direction:column;gap:18px;min-height:min(250px,38vh);font-size:31px}.g-wahrheit .pick.gross .wk svg{width:86px;height:86px}
.g-wahrheit .pick.gross .wk:nth-child(1){transform:rotate(-2deg)}.g-wahrheit .pick.gross .wk:nth-child(2){transform:rotate(2deg)}
.g-wahrheit .pick.zu .wk{opacity:.3}.g-wahrheit .pick.zu .wk.ja{opacity:1}
.g-wahrheit .coin{align-self:center;display:flex;align-items:center;gap:12px;touch-action:none;position:relative;z-index:3;min-height:56px}
.g-wahrheit .coin i{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#ffd23f;color:#3a0622;border:4px solid #3a0622;font:400 24px/1 Anton,Impact,"Arial Narrow",sans-serif}
.g-wahrheit .gross+.coin i{width:68px;height:68px;font-size:34px}
.g-wahrheit .duell{display:flex;justify-content:center;align-items:center;gap:10px;font-weight:700}.g-wahrheit .duell span{background:var(--c);color:#fff;border-radius:12px;padding:6px 12px;max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.55}.g-wahrheit .duell .an{opacity:1}
.g-wahrheit .cov{position:absolute;inset:0;z-index:2;border-radius:18px;display:grid;place-items:center;color:#fff}.g-wahrheit .cov svg{width:110px;height:110px}
.g-wahrheit .task{position:relative;border-left:14px solid var(--c);padding:22px 20px 24px;display:grid;gap:18px;align-content:center;min-height:230px}
.g-wahrheit .task .big{font-size:clamp(25px,7.4vw,34px);line-height:1.22}
.g-wahrheit .task .big.lang{font-size:clamp(22px,6.2vw,28px)}
.g-wahrheit .ring{position:relative;display:block;width:148px;height:148px;min-height:0;padding:0;border-radius:50%;margin:0 auto;color:#3a0622}
.g-wahrheit .ring svg{display:block;width:100%;height:100%}.g-wahrheit .ring circle{fill:none;stroke-width:12}.g-wahrheit .ring .fg{stroke:#c2114e;stroke-linecap:round;stroke-dasharray:327;transition:stroke-dashoffset 1s linear}
.g-wahrheit .ring>span{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.g-wahrheit .ring b{font:400 50px/1 Anton,Impact,"Arial Narrow",sans-serif;font-variant-numeric:tabular-nums}.g-wahrheit .ring small{font-size:16px;line-height:1.3}
.g-wahrheit .ring.eng{color:#c2114e}.g-wahrheit .ring.um{background:#c2114e;color:#fff}
.g-wahrheit .stmt{font-size:clamp(25px,7.6vw,36px);line-height:1.16;min-height:120px;display:flex;flex-direction:column;justify-content:center;position:relative;padding:14px 18px}
.g-wahrheit .stmt.re{background:#3a0622;color:#fff;text-align:center}
.g-wahrheit .hands{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.g-wahrheit .hands.few{grid-template-columns:minmax(0,1fr)}
.g-wahrheit .f{transform-box:fill-box;transform-origin:50% 100%;transition:transform .4s cubic-bezier(.3,1.5,.5,1),opacity .3s}.g-wahrheit .f.dm{transform-origin:0 100%}.g-wahrheit .f.zu{transform:scaleY(.24);opacity:.5}.g-wahrheit .f.dm.zu{transform:scale(.36)}
.g-wahrheit .bub{position:absolute;left:8px;bottom:-9px;z-index:2;background:#ffd23f;color:#3a0622;border-radius:2px 12px 12px 12px;padding:3px 10px;font-style:normal;font-size:16px;pointer-events:none}
.g-wahrheit .hand{position:relative;background:#fff;color:var(--c);border-radius:14px;padding:6px 10px;display:grid;grid-template-columns:minmax(0,1fr);gap:2px;text-align:left;align-items:center}
.g-wahrheit .hands.few .hand{grid-template-columns:minmax(0,1fr) 130px;min-height:66px;font-size:19px;line-height:1.25}
.g-wahrheit .hand[aria-pressed=true]{background:var(--c);color:#fff}
.g-wahrheit .hand:disabled{opacity:.6;cursor:default}
.g-wahrheit .hand .nm{display:flex;justify-content:space-between;gap:6px}
.g-wahrheit .hand .nm span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g-wahrheit .hands.few .bub{left:36%;bottom:calc(50% - 15px)}
.g-wahrheit .hands.few .nm{flex-direction:column;gap:0}
.g-wahrheit .hand .nm em{flex:none;font-style:normal;font-size:15px;white-space:nowrap}
.g-wahrheit .hand svg{width:100%;height:auto;max-height:54px;display:block}
.g-wahrheit .stick{position:sticky;bottom:env(safe-area-inset-bottom,0px);background:var(--bg);padding:8px 0 6px;margin:auto 0 -32px;display:grid;gap:10px}
.g-wahrheit .stick .row{margin-top:-6px}
.g-wahrheit .ask{display:flex;justify-content:space-between;gap:10px}
.g-wahrheit .rank{display:grid;gap:8px}
.g-wahrheit .rank div{display:flex;align-items:center;gap:12px;background:#fff;color:#1c0a12;border-radius:12px;padding:10px 14px;border-left:12px solid var(--c);font-weight:700}
.g-wahrheit .rank span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.g-wahrheit .rank b{white-space:nowrap}
.g-wahrheit .modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.g-wahrheit .modes button{background:var(--soft);color:#1c0a12;padding:16px 10px;border-radius:18px;min-height:210px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center}
.g-wahrheit .modes button[aria-pressed=true]{background:#3a0622;color:#fff}
.g-wahrheit .modes svg{height:78px;width:auto;max-width:100%}
.g-wahrheit .modes .ic{display:flex;justify-content:center;gap:6px}.g-wahrheit .modes .ic svg{height:58px}.g-wahrheit .modes>button>svg{height:58px}
.g-wahrheit .modes .big{font-size:25px}.g-wahrheit .modes small{font-size:15px;font-weight:500;line-height:1.3}
.g-wahrheit .stufen .chip{flex:1;padding:8px 6px}
@media(max-height:620px){.g-wahrheit .hands.few .hand{min-height:50px;grid-template-columns:minmax(0,1fr) 96px;padding:3px 10px}.g-wahrheit .hands.few .hand svg{max-height:40px}.g-wahrheit .hands.few .nm{flex-direction:row;gap:6px}.g-wahrheit .stmt{min-height:84px;padding:8px 14px;font-size:23px}}`;

// Zwei Hände, n = noch gestreckte Finger (0 bis 10). Eingeklappte Finger tragen die Klasse zu
const FX=[[14,20,24],[25,10,34],[36,6,38],[47,12,32]]; // kleiner Finger bis Zeigefinger: x, y, Höhe
function hands(n){
 const one=o=>FX.map(([x,y,h],j)=>`<rect class="f${n>o+j?'':' zu'}" x="${x}" y="${y}" width="9" height="${h+6}" rx="4.500" fill="currentColor"/>`).join('')
  +`<path class="f dm${n>o+4?'':' zu'}" d="M55 58L69 42" stroke="currentColor" stroke-width="10" stroke-linecap="round"/><path d="M14 46h42v18q0 14-14 14H28q-14 0-14-14z" fill="currentColor"/>`;
 return `<svg viewBox="8 2 144 78" aria-hidden="true"><g>${one(0)}</g><g transform="translate(160 0) scale(-1 1)">${one(5)}</g></svg>`}
const ICON={w:'<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 8h44q4 0 4 4v26q0 4-4 4H30L17 55V42H8q-4 0-4-4V12q0-4 4-4z" fill="#fff"/><path d="M22 20q1-7 8-7 8 0 8 6 0 4-5 6-3 2-3 5M30 36v.5" fill="none" stroke="#c2114e" stroke-width="5" stroke-linecap="round"/></svg>',
 p:'<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M36 3L10 34h16l-4 23 28-33H33z" fill="#ffd23f" stroke="#ffd23f" stroke-width="3" stroke-linejoin="round"/></svg>'};
const BUBE=['Erwischt!','Aha!','Na klar.','Oha!','War ja klar.','Echt jetzt?','Mutig!','So, so.'];
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// Flasche: Luftreibung (k) plus Reibung am Tisch (c). Weg und Dauer bis zum Stillstand
const FK=.6,FC=120,dauer=v=>Math.log(1+FK*v/FC)/FK,wegBei=(v,t)=>(v+FC/FK)/FK*(1-Math.exp(-FK*t))-FC/FK*t,weg=v=>wegBei(v,dauer(v));

function start(ctx){
 if(!document.getElementById('css-wahrheit')){const s=document.createElement('style');s.id='css-wahrheit';s.textContent=css;document.head.append(s)}
 const root=ctx.root,pl=ctx.players,n=pl.length,$=q=>root.querySelector(q);
 const opt={mode:'wop',lv:[0,1],wahl:'flasche',zuege:4,aus:0,hd:1,...store.get('wahrheit.opt',{})};
 let S=ctx.saved||{ph:'setup',o:opt},T=null,busy=false,tos=[],mehr=false,seit=0;S.o={...opt,...S.o};
 const duo=n===2,direkt=()=>duo||S.o.wahl!=='flasche';
 const save=()=>ctx.save(S),later=(f,ms)=>tos.push(setTimeout(()=>{if(!ctx.dead)f()},ms));
 ctx.onEnd(()=>tos.forEach(clearTimeout));
 const stopT=()=>{T?.stop();T=null};
 const rnd=a=>a[Math.floor(Math.random()*a.length)];
 const other=i=>rnd(pl.filter(p=>p.i!==i)).name;
 const fill=t=>{const o=other(S.cur);return t.replace(/\{name\}/g,()=>o)};
 const show=h=>{stopT();root.innerHTML=h;scrollTo(0,0)};
 const pulls=(key,lists)=>{const l=S.o.lv[R.topf(S.o.lv.map(x=>['wahrheit.'+key+x,lists[x],NORM]))];return draw('wahrheit.'+key+l,lists[l],NORM)},neu=(key,lists)=>S.o.lv.some(x=>R.offen('wahrheit.'+key+x,lists[x],NORM));
 // Zu zweit kommt fast jede zweite Karte aus dem Zweierstapel, bei Pflicht dazu die Handykarten
 function karte(art){const x=Math.random();S.hd=false;
  if(duo&&x<.4&&neu(art+'duo',art==='w'?W2:P2))return pulls(art+'duo',art==='w'?W2:P2);
  if(art==='p'&&S.o.hd&&x>.68&&neu('h',HP)){S.hd=true;return pulls('h',HP)}
  return duo?pulls(art,art==='w'?W_2:P_2):pulls(art,art==='w'?W:P)}
 // Karte umdrehen: el wird gezeigt, vorher liegt die Rückseite darauf. von = Rechteck, aus dem sie kommt
 function flip(el,inner,cls,von){if(calm()||!el?.animate)return;
  const c=document.createElement('div');c.className='cov '+cls;c.innerHTML=inner;el.append(c);
  const r=el.getBoundingClientRect(),st=von?`translate(${von.x+von.width/2-r.x-r.width/2}px,${von.y+von.height/2-r.y-r.height/2}px) scale(${von.width/r.width},${von.height/r.height})`:'translate(0,0) scale(1,1)';
  const a=el.animate([{transform:`perspective(900px) ${st} rotateY(0deg)`},{transform:'perspective(900px) translate(0,0) scale(1,1) rotateY(90deg)'}],{duration:260,easing:'ease-in',fill:'forwards'});
  later(()=>{c.remove();a.cancel();sound.pop();el.animate([{transform:'perspective(900px) rotateY(-90deg)'},{transform:'perspective(900px) rotateY(10deg)',offset:.7},{transform:'none'}],{duration:340,easing:'ease-out'})},260)}

 // ----- Einstellungen -----
 function setup(){const o=S.o,wop=o.mode==='wop',b=(k,v,t)=>`<button data-o="${k}" data-v="${v}" aria-pressed="${o[k]==v}">${t}</button>`;
  show(`<h2>Was spielt ihr?</h2>
<div class="modes"><button data-o="mode" data-v="wop" aria-pressed="${wop}"><span class="ic">${ICON.w}${ICON.p}</span><span class="big">Wahrheit oder Pflicht</span><small>Beichten oder blamieren</small></button>
<button data-o="mode" data-v="nie" aria-pressed="${!wop}">${hands(7)}<span class="big">Ich hab noch nie</span><small>Zehn Finger, null Ausreden</small></button></div>
<h3>Wie weit geht ihr?</h3><div class="chips stufen">${STUFEN.map((s,i)=>`<button class="chip" data-lv="${i}" aria-pressed="${o.lv.includes(i)}">${s}</button>`).join('')}</div>
<details class="more"${mehr?' open':''}><summary>Mehr Einstellungen</summary>
${wop?`${duo?'':`<div class="seg"><span>Wer ist dran?</span>${b('wahl','flasche','Flasche')}${b('wahl','reihum','Reihum')}</div>`}
<div class="seg"><span>Züge pro Person</span>${b('zuege',2,'2')}${b('zuege',4,'4')}${b('zuege',0,'Offen')}</div>
<div class="seg"><span>Handy-Pflichten</span>${b('hd',1,'Ja')}${b('hd',0,'Nein')}</div>`
:`<div class="seg"><span>Aussagen</span>${b('aus',15,'15')}${b('aus',30,'30')}${b('aus',0,'Bis null Finger')}</div>`}</details>
<div class="stick"><button class="btn" data-a="los">Auf geht’s</button></div>`)}
 function los(){S=S.o.mode==='wop'?{ph:'spin',o:S.o,turns:pl.map(()=>0),pts:pl.map(()=>0),cur:null,rot:20}:{o:S.o,f:pl.map(()=>10),nr:1};if(S.o.mode==='nie')newNie();save();render()}

 // ----- Flasche -----
 const pt=(r,a)=>[170+r*Math.sin(a*Math.PI/180),170-r*Math.cos(a*Math.PI/180)].map(v=>v.toFixed(1)).join(' ');
 // Bei 2 bis 4 Leuten liegen die Namen quer und damit gut lesbar
 const step=360/n,off=n===2?90:n===4?45:n===3?60:0,mid=i=>off+i*step;
 function wheel(rot,hit){return `<svg class="wheel ${hit!=null?'done':'live'}" viewBox="0 0 340 340" role="img" aria-label="Flasche im Kreis mit euren Namen">
${pl.map((p,i)=>{const m=mid(i),a=m-step/2,z=m+step/2,flip=((m%360)+360)%360>=180;
 return `<g class="sec${hit===i?' hit':''}" data-sec="${i}"><path d="M170 170L${pt(166,a)}A166 166 0 ${step>180?1:0} 1 ${pt(166,z)}z" fill="${p.color}" stroke="#f7b5d3" stroke-width="3"/><text transform="rotate(${m+(flip?90:-90)} 170 170)" x="${flip?12:328}" y="170" text-anchor="${flip?'start':'end'}" dominant-baseline="central">${esc(p.name)}</text></g>`}).join('')}
<circle cx="170" cy="170" r="72" fill="#ffe3ef"/>
<g class="bottle" style="transform:rotate(${rot}deg)"><path d="M161 112h18v22q0 8 8 15 7 7 7 18v52q0 10-10 10h-28q-10 0-10-10v-52q0-11 7-18 8-7 8-15z" fill="#17885a" stroke="#3a0622" stroke-width="3.500"/><rect x="158" y="102" width="24" height="13" rx="4" fill="#ffd23f" stroke="#3a0622" stroke-width="3.500"/><rect x="146" y="176" width="48" height="32" fill="#fff6e4" stroke="#3a0622" stroke-width="3.500"/><path d="M160 190v1M180 190v1M164 199q6 4 12 0" stroke="#3a0622" stroke-width="3.500" stroke-linecap="round" fill="none"/></g></svg>`}
 function fit(){root.querySelectorAll('.wheel text').forEach(t=>{const base=n<=6?26:n<=10?22:18;t.style.fontSize=base+'px';const w=t.getComputedTextLength();if(w>84){const f=Math.max(15,base*84/w);t.style.fontSize=f+'px';let x=t.textContent;while(t.getComputedTextLength()>88&&x.length>1){x=x.slice(0,-1);t.textContent=x+'…'}}})}
 ctx.beimBeenden(()=>{if(S.o.mode!=='wop'||!S.turns||S.ph==='end'||!Math.max(...S.pts))return false;if(S.ph==='pick')S.turns[S.cur]--;S.ph='end';save();render();return true});
 const total=()=>S.turns.reduce((a,b)=>a+b,0);
 const info=()=>S.o.zuege?`Zug ${Math.min(total()+(S.ph==='spin'?1:0)||1,S.o.zuege*n)} von ${S.o.zuege*n}`:`Zug ${total()+(S.ph==='spin'?1:0)||1}`;
 const ende=()=>total()>(S.ph==='pick'?1:0)?'<button class="link" data-a="ende">Jetzt auswerten</button>':'';
 const wahl=g=>`<div class="pick${g?' gross':''}"><button class="wk t-w" data-a="w">${ICON.w}<span>Wahrheit</span></button><button class="wk t-p" data-a="p">${ICON.p}<span>Pflicht</span></button></div><button class="coin" data-a="z"><i>?</i><span>Münze werfen</span></button>`;
 const pickBtns=()=>`<h2 class="center who">${esc(pl[S.cur].name)} ist dran</h2>${wahl(false)}`;
 function spin(){if(direkt())return dran();
  show(`<p class="center hint">${info()}</p>${wheel(S.rot,null)}<div class="fill" data-ctl style="gap:12px;justify-content:flex-start"><h2 class="center who">Wen trifft es?</h2><p class="center" data-tip>Schubs die Flasche mit dem Finger an.</p><button class="btn" data-a="dreh">Flasche drehen</button>${ende()}</div>`);fit();schubs()}
 // Ohne Flasche geht es einfach abwechselnd weiter
 function dran(){S.cur=S.cur==null?Math.floor(Math.random()*n):(S.cur+1)%n;S.turns[S.cur]++;S.ph='pick';S.txt=null;save();pick()}
 function pick(){if(direkt()){show(`<p class="center hint">${info()}</p>${duo?`<div class="duell">${pl.map(p=>`<span class="${p.i===S.cur?'an':''}" style="--c:${p.color}">${esc(p.name)}: ${S.pts[p.i]}</span>`).join('')}</div>`:''}<h2 class="center who">${esc(pl[S.cur].name)} ist dran</h2><div class="fill" style="gap:22px">${wahl(true)}</div>${ende()}`);
   if(!calm())root.querySelectorAll('.wk').forEach((w,i)=>w.animate([{transform:`translateY(60vh) rotate(${i?25:-25}deg)`},{transform:i?'rotate(2deg)':'rotate(-2deg)'}],{duration:380,delay:i*90,fill:'backwards',easing:'cubic-bezier(.2,.9,.3,1.15)'}));return}
  show(`<p class="center hint">${info()}</p>${wheel(S.rot,S.cur)}<div class="fill" data-ctl style="gap:12px;justify-content:flex-start">${pickBtns()}</div>`);fit()}
 const zeig=r=>{$('.bottle').style.transform=`rotate(${r}deg)`};
 const feld=r=>(Math.floor((r-off+step/2)/step)%n+n)%n;
 function marke(i){root.querySelectorAll('.sec').forEach((s,k)=>s.classList.toggle('at',k===i))}
 // Finger dreht die Flasche mit, beim Loslassen zählt der Schwung der letzten Zehntelsekunde
 function schubs(){const w=$('.wheel');let d=null;marke(feld(S.rot));
  w.addEventListener('pointerdown',e=>{if(busy||d)return;const r=w.getBoundingClientRect();d={id:e.pointerId,cx:r.x+r.width/2,cy:r.y+r.height/2,x0:e.clientX,y0:e.clientY,rot:S.rot,f:feld(S.rot),p:[]};d.a=Math.atan2(e.clientY-d.cy,e.clientX-d.cx);d.p.push([e.timeStamp,d.rot,e.clientX,e.clientY]);try{w.setPointerCapture(e.pointerId)}catch{}});
  w.addEventListener('pointermove',e=>{if(!d||busy||e.pointerId!==d.id)return;const dx=e.clientX-d.cx,dy=e.clientY-d.cy,a=Math.atan2(dy,dx);
   if(Math.hypot(dx,dy)>16){let q=(a-d.a)*180/Math.PI;q-=360*Math.round(q/360);d.rot+=q;zeig(d.rot);const f=feld(d.rot);if(f!==d.f){d.f=f;marke(f);sound.tick()}}
   d.a=a;d.p.push([e.timeStamp,d.rot,e.clientX,e.clientY]);while(d.p.length>2&&e.timeStamp-d.p[0][0]>100)d.p.shift()});
  const auf=e=>{if(!d||busy||e.pointerId!==d.id)return;const q=d;d=null;S.rot=((q.rot%360)+360)%360;
   if(e.type==='pointercancel')return;
   if(Math.hypot(e.clientX-q.x0,e.clientY-q.y0)<8&&Math.abs(q.rot-q.p[0][1])<4)return dreh();
   const A=q.p[0],B=q.p.at(-1),t=Math.max(16,B[0]-A[0])/1000,lin=Math.hypot(B[2]-A[2],B[3]-A[3])/t;let v=(B[1]-A[1])/t*1.3;
   if(e.timeStamp-B[0]>120)v=0;else if(Math.abs(v)<260&&lin>350)v=(v<0?-1:1)*lin;
   if(Math.abs(v)<120){const h=$('[data-tip]');if(h){h.textContent='Etwas mehr Schwung!';R.fx.shake(h)}return}
   dreh(v)};
  w.addEventListener('pointerup',auf);w.addEventListener('pointercancel',auf)}
 function dreh(v){if(busy||S.ph!=='spin')return;busy=true;
  v??=1300+Math.random()*700;const dir=v<0?-1:1,v0=Math.min(2400,Math.max(560,Math.abs(v)));
  // Fair: nur wer bisher am seltensten dran war, niemand zweimal direkt nacheinander. Der Schwung bestimmt nur Weg und Dauer
  const min=Math.min(...S.turns);let c=pl.map(p=>p.i).filter(i=>S.turns[i]===min);if(c.length>1)c=c.filter(i=>i!==S.cur);
  const i=rnd(c),target=mid(i)+(Math.random()-.5)*step*.7,from=S.rot,rest=(((target-from)*dir)%360+360)%360;
  const D=rest+360*Math.max(1,Math.round((weg(v0)-rest)/360));
  let lo=0,hi=4000;for(let k=0;k<40;k++){const m=(lo+hi)/2;weg(m)<D?lo=m:hi=m}const vs=hi,ms=dauer(vs)*1000;
  S.cur=i;S.turns[i]++;S.rot=((from+dir*D)%360+360)%360;S.ph='pick';S.txt=null;save(); // Neuladen mitten im Drehen zeigt gleich das Ergebnis
  $('[data-ctl]').innerHTML='<h2 class="center who" role="status">Und es trifft …</h2>';
  const fertig=()=>{busy=false;zeig(S.rot);sound.good();buzz(80);const w=$('.wheel');w.classList.remove('live');w.classList.add('done');marke(-1);const s=$(`[data-sec="${i}"]`);s.classList.add('hit');$('[data-ctl]').innerHTML=pickBtns();R.fx.pop($('[data-ctl] .pick'))};
  if(calm()){zeig(S.rot);return later(fertig,200)}
  const t0=performance.now();let f=feld(from),lt=0;
  requestAnimationFrame(function lauf(t){if(ctx.dead)return;const z=Math.min(ms,Math.max(0,t-t0)),r=from+dir*Math.min(D,wegBei(vs,z/1000)),g=feld(r);zeig(z<ms?r:S.rot);
   if(g!==f){f=g;marke(g);if(t-lt>32){lt=t;R.beep(620+380*(1-z/ms),30,'square',.07)}}
   if(z<ms)requestAnimationFrame(lauf);else later(fertig,260)})}
 function nimm(art,zuf){S.zuf=zuf;S.art=art;S.sw=false;pull($('.wk.t-'+art)?.getBoundingClientRect())}
 function muenze(){if(busy)return;busy=true;const art=rnd(['w','p']),m=$('.coin i'),fertig=()=>{m.textContent=art==='w'?'W':'P';sound.pop();buzz(40);$('.coin span').textContent=art==='w'?'Wahrheit!':'Pflicht!';$('.pick').classList.add('zu');const k=$('.wk.t-'+art);k.classList.add('ja');R.fx.pop(k);later(()=>{busy=false;nimm(art,true)},650)};
  $('.coin span').textContent='Und …';if(calm())return fertig();
  m.animate([{transform:'perspective(500px) translateY(0) rotateX(0)',easing:'cubic-bezier(.2,.7,.5,1)'},{transform:'perspective(500px) translateY(-210px) rotateX(1080deg) scale(1.35)',easing:'cubic-bezier(.5,0,.8,.4)'},{transform:'perspective(500px) translateY(0) rotateX(2160deg)'}],{duration:1050});
  for(let k=0;k<9;k++)later(()=>R.beep(1700+k%2*260,45,'triangle',.07),k*105);
  later(fertig,1050)}

 // ----- Aufgabe -----
 function pull(von){const[t,sec]=karte(S.art).split('|');S.txt=fill(t);S.sec=+sec||0;S.ph='task';save();task();flip($('.task'),ICON[S.art],'t-'+S.art,von);seit=performance.now()}
 function task(){const p=pl[S.cur],w=S.art==='w';
  show(`<h2>${esc(p.name)}</h2><p><b>${w?'Wahrheit':S.hd?'Pflicht mit Handy':'Pflicht'}</b>${S.zuf?', sagt die Münze':''}</p>
<div class="fill"><div class="panel task" style="--c:${p.color}"><p class="big${S.txt.length>95||S.sec&&S.txt.length>70?' lang':''}">${esc(S.txt)}</p>${S.sec?`<button class="ring" data-a="uhr"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" stroke="#f7d3e3"/><circle class="fg" cx="60" cy="60" r="52" transform="rotate(-90 60 60)"/></svg><span><b>${S.sec}</b><small>Start</small></span></button>`:''}</div></div>
<button class="btn" data-a="ok">Geschafft, 1 Punkt</button>
<div class="row"><button class="btn2" data-a="kneif">Kneifen</button><button class="btn2" data-a="tausch" ${S.sw?'disabled style="opacity:.55"':''}>${S.sw?'Schon getauscht':'Tauschen'}</button></div>`)}
 // Ring antippen: Start, Pause, weiter. Handykarten zählen erst drei Sekunden vor
 let vor=false,pause=false;
 function uhr(){const r=$('.ring'),num=r.querySelector('b'),sub=r.querySelector('small'),fg=r.querySelector('.fg'),sec=S.sec;
  if(T){if(vor)return;pause=!pause;pause?T.pause():T.resume();sub.textContent=pause?'Pause':'Sekunden';return}
  r.classList.remove('um','eng');fg.style.strokeDashoffset=0;pause=false;
  const lauf=()=>{vor=false;sub.textContent='Sekunden';T=ctx.timer(sec,s=>{num.textContent=s;fg.style.strokeDashoffset=327*(1-Math.max(0,s-1)/sec);
    if(s&&s<=5){r.classList.add('eng');R.fx.pop(num);R.beep(700+(5-s)*130,60,'square',.09);if(s<=3)later(()=>{if(!pause&&T)R.beep(700+(5-s)*130,50,'square',.07)},500)}},
   ()=>{T=null;num.textContent='0';sub.textContent='Zeit ist um!';r.classList.remove('eng');r.classList.add('um');R.fx.shake(r);sound.boom();buzz([120,60,120])})};
  if(!S.hd)return lauf();vor=true;sub.textContent='Mach dich bereit';T=ctx.timer(3,s=>{if(s){num.textContent=s;sound.tick()}},()=>{sound.good();lauf()})}
 function ersatz(){const p=pl[S.cur];show(`<h2>${esc(p.name)} kneift</h2><p>Kein Punkt, dafür eine Kleinigkeit:</p><div class="fill"><div class="panel task" style="--c:${p.color}"><p class="big">${esc(S.txt)}</p></div></div><button class="btn" data-a="weiter">Erledigt</button>`)}
 function next(){if(S.o.zuege&&total()>=S.o.zuege*n){S.ph='end';sound.good()}else S.ph='spin';save();render()}

 // ----- Ich hab noch nie -----
 const left=i=>S.f[i]-(S.did.includes(i)?1:0);
 const tile=p=>`<span class="nm"><span>${esc(p.name)}</span><em>${left(p.i)} Finger</em></span>${hands(left(p.i))}`;
 const nieBtn=()=>S.did.length?`Weiter, ${S.did.length} Finger weg`:'Niemand, weiter';
 function newNie(){S.txt=PRE+pulls('n',N);S.did=[];S.ph='nie'}
 function nie(){show(`<div class="panel stmt big" role="heading" aria-level="2">${esc(S.txt)}</div><p class="ask"><b>Doch getan? Finger weg!</b><span>${S.o.aus?`${S.nr} von ${S.o.aus}`:'Nr. '+S.nr}</span></p>
<div class="hands${n<=4?' few':''}">${pl.map(p=>`<button class="hand" style="--c:${p.color}" data-h="${p.i}" aria-pressed="${S.did.includes(p.i)}">${tile(p)}</button>`).join('')}</div>
<div class="stick"><button class="btn" data-a="nweiter">${nieBtn()}</button><div class="row"><button class="link" data-a="nskip">Andere Aussage</button>${S.nr>1?'<button class="link" data-a="ende">Auswerten</button>':''}</div></div>`)}
 const nieFlip=()=>flip($('.stmt'),hands(3),'t-w');
 function nweiter(){if(busy)return;const d=[...S.did];d.forEach(i=>S.f[i]--);S.did=[];
  const aus=S.f.some(x=>x<=0)||(S.o.aus&&S.nr>=S.o.aus);if(aus)S.ph='end';else{S.nr++;newNie()}save();
  // Kurze Reaktion der Karte, dann die nächste Aussage
  const s=$('.stmt');busy=true;s.classList.add('re');s.textContent=!d.length?rnd(['Niemand? Verdächtig.','Alle brav. Angeblich.','Keiner? Na gut.']):d.length===n?rnd(['Alle! Was für ein Haufen.','Volltreffer, alle schuldig.','Ihr passt zusammen.']):d.length===1?rnd(['Nur NAME. Interessant.','NAME, erzähl mal!','NAME ganz allein.']).replace('NAME',()=>pl[d[0]].name):rnd(['Schuldig im Rudel.',d.length+' Geständnisse. Weiter so.','Ihr kennt euch aus.']);
  R.fx.stamp(s);d.length?sound.pop():R.beep(300,160,'triangle',.12);if(aus)sound.drum(900);
  later(()=>{busy=false;render();if(!aus)nieFlip();else sound.good()},aus?1150:950)}
 function finger(t,i){if(busy)return;const an=!S.did.includes(i);S.did=an?[...S.did,i]:S.did.filter(x=>x!==i);save();
  const l=left(i);t.setAttribute('aria-pressed',an);t.querySelector('em').textContent=l+' Finger';t.querySelectorAll('.f').forEach((f,k)=>f.classList.toggle('zu',k>=l));
  t.querySelector('.bub')?.remove();const b=document.createElement('i');b.className='bub';b.textContent=!an?'Doch nicht?':l===0?'Alle weg!':l===1?'Letzter Finger!':rnd(BUBE);t.append(b);R.fx.stamp(b);later(()=>b.remove(),1100);
  if(an){sound.pop();if(l<2)R.fx.shake(t)}else R.beep(300,90,'triangle',.12);$('[data-a=nweiter]').textContent=nieBtn()}

 // ----- Ergebnis -----
 function end(){const wop=S.o.mode==='wop',v=wop?S.pts:S.f,max=Math.max(...v),win=pl.filter(p=>v[p.i]===max),names=win.map(p=>esc(p.name));const fair=!wop||new Set(S.turns).size===1||S.o.zuege&&total()>=S.o.zuege*n;ctx.ergebnis(max&&wop&&fair?[...v]:null);
  const all=win.length===n,list=names.length>1?names.slice(0,-1).join(', ')+' und '+names.at(-1):names[0];
  const head=all?'Unentschieden!':win.length>1?'Ihr gewinnt!':`${list} gewinnt!`;
  const sub=wop?(max?'Mutig, ehrlich oder beides. Respekt.':'Alle haben gekniffen. Auch eine Leistung.'):all?'Gleich viele Finger. Ihr seid euch erschreckend ähnlich.':'Die meisten Finger übrig. Brav gewesen oder gut gelogen?';
  const unit=x=>wop?(x===1?'1 Punkt':x+' Punkte'):x+' Finger';
  show(`<div class="center"><h1 style="font-size:clamp(34px,10.500vw,52px)">${head}</h1>${win.length>1&&!all?`<p class="big" style="font-size:24px;margin-top:8px">${list}</p>`:''}<p style="margin-top:8px">${sub}</p>${wop&&!fair?'<p class="hint">Nicht alle waren gleich oft dran. Darum gibt es keine Partypunkte.</p>':''}</div>
<div class="rank">${[...pl].sort((a,b)=>v[b.i]-v[a.i]).map(p=>`<div style="--c:${p.color}"><b>${1+v.filter(x=>x>v[p.i]).length}.</b><span>${esc(p.name)}</span><b>${unit(v[p.i])}</b></div>`).join('')}</div>
<div class="stick"><button class="btn" data-a="nochmal">${duo?'Revanche':'Nochmal'}</button><button class="btn2" data-a="raus" style="width:100%">Anderes Spiel</button></div>`)}

 const render=()=>({setup,spin,pick,task,ersatz,nie,end})[S.ph]();
 root.addEventListener('toggle',e=>{if(e.target.matches('.more'))mehr=e.target.open},true);
 // Münze: antippen oder nach oben schnippen
 let cy=null;root.addEventListener('pointerdown',e=>{cy=e.target.closest('.coin')?e.clientY:null});
 root.addEventListener('pointermove',e=>{if(cy!=null&&cy-e.clientY>24){cy=null;muenze()}});root.addEventListener('pointerup',()=>{cy=null});
 root.addEventListener('click',e=>{if(ctx.dead)return;
  const t=e.target.closest('button');if(!t||t.disabled)return;const d=t.dataset;if(d.a==='ende'&&!R.sure(t))return;
  if(d.o){S.o[d.o]=/^\d+$/.test(d.v)?+d.v:d.v;save();const y=scrollY;setup();return scrollTo(0,y)}
  if(d.lv){const l=+d.lv,o=S.o;if(!o.lv.includes(l))o.lv=[...o.lv,l].sort();else if(o.lv.length>1)o.lv=o.lv.filter(x=>x!==l);save();t.setAttribute('aria-pressed',o.lv.includes(l));return}
  if(d.h)return finger(t,+d.h);
  if(busy||(/^(ok|kneif|tausch)$/.test(d.a)&&performance.now()-seit<650))return; // kein Doppeltipp durch die umdrehende Karte
  switch(d.a){
   case'los':store.set('wahrheit.opt',S.o);los();break;
   case'dreh':dreh();break;
   case'w':case'p':nimm(d.a,false);break;
   case'z':muenze();break;
   case'uhr':uhr();break;
   case'tausch':S.sw=true;pull();break;
   case'ok':S.pts[S.cur]++;sound.good();next();break;
   case'kneif':S.txt=fill(draw('wahrheit.e',duo?E_2:E,NORM));S.ph='ersatz';save();sound.bad();ersatz();flip($('.task'),ICON.p,'t-p');break;
   case'weiter':next();break;
   case'nweiter':nweiter();break;
   case'nskip':newNie();save();nie();nieFlip();break;
   case'ende':if(S.did){S.did.forEach(i=>S.f[i]--);S.did=[]}if(S.ph==='pick'&&S.o.mode==='wop')S.turns[S.cur]--;S.ph='end';save();render();break;
   case'nochmal':ctx.neu();los();break;
   
   case'raus':ctx.exit();break}});
 save();render()}

R.register({id:'wahrheit',daten:()=>[['Wahrheit',W.map((l,i)=>['wahrheit.w'+i,l,NORM])],['Pflicht',P.map((l,i)=>['wahrheit.p'+i,l,NORM])],['Nur zu zweit',[...W2.map((l,i)=>['wahrheit.wduo'+i,l,NORM]),...P2.map((l,i)=>['wahrheit.pduo'+i,l,NORM])]],['Handyaufgaben',HP.map((l,i)=>['wahrheit.h'+i,l,NORM])],['Ich hab noch nie',N.map((l,i)=>['wahrheit.n'+i,l,NORM])],['Ersatzaufgaben',[['wahrheit.e',E,NORM]]]],title:'Wahrheit oder Pflicht',tag:'Beichten, blamieren oder „Ich hab noch nie“ spielen.',words:'saufen trinkspiele pflicht flaschendrehen trinken trinkspiel ich hab noch nie never have i ever beichten mutprobe',min:2,max:16,color:'#f7b5d3',ink:'#3a0622',accent:'#c2114e',on:'#ffffff',art,
rules:['Wahrheit oder Pflicht: Schubs die Flasche an. Wen sie trifft, der wählt eine Karte oder wirft die Münze. Zu zweit wechselt ihr euch ab.','Geschafft gibt einen Punkt. Einmal pro Zug darfst du tauschen. Kneifen geht immer.','Ich hab noch nie: Alle haben zehn Finger. Wer es doch getan hat, tippt sich an und verliert einen.','Was euch zu viel ist, lasst ihr einfach weg.'],
start});
})();
