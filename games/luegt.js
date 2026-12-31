// Wer lügt? Eine Person bekommt heimlich eine ganz andere Frage.
(()=>{
const {esc,shuffle,draw,sound,fx,buzz,beep,mic,micStop,MIC,store}=Rabatz;
const split=s=>s.trim().split('\n').map(l=>l.trim().split('|'));
// Regel für alle Paare: Thema ganz verschieden, Antwort der gleichen Art. Wer die falsche Frage hatte, muss eine seltsame Antwort erklären
// Zahlen: Frage A | Frage B | Einheit (muss zu beiden passen, sonst leer) | Höchstwert
const NUM=split(`
Wie alt darf dein Date höchstens sein?|In welchem Alter sollte man spätestens aufhören, in Clubs zu gehen?|Jahre|120
Wie viele Leute hast du schon geküsst?|Wie viele Unterhosen nimmst du für eine Woche Urlaub mit?||500
Nach wie vielen Dates sollte man sich küssen?|Nach wie vielen Tagen wechselst du deine Bettwäsche?||365
Wie viele Tage wartest du, bis du nach einem Date schreibst?|Wie viele Tage kann man kalte Pizza noch essen?|Tage|100
Wie viele Minuten dauert der perfekte Kuss?|Wie viele Minuten sitzt du normalerweise auf dem Klo?|Minuten|180
Wie viele Beziehungen sollte man vor der Hochzeit gehabt haben?|Wie viele Stücke Pizza schaffst du am Stück?||50
Wie viel Euro darf ein erstes Date kosten?|Für wie viel Euro würdest du an fremden Füßen riechen?|Euro|99999
Wie viele Stunden am Tag denkst du an deinen Schwarm?|Wie viele Stunden am Tag hängst du am Handy?|Stunden|24
Wie oft im Monat spionierst du jemandem im Netz hinterher?|Wie oft im Monat putzt du dein Bad?|Mal|999
Wie viele Ex-Beziehungen darf dein Date haben?|Wie viele Chicken Nuggets schaffst du?||200
Wie viele Nachrichten ohne Antwort darf man hintereinander schicken?|Wie viele Kissen liegen in deinem Bett?||100
Wie viel Prozent Chance hat jemand aus dieser Runde bei dir?|Wie viel Prozent Akku hat dein Handy gerade?|Prozent|100
Wie viele Kinder willst du mal haben?|Wie viele Löffel Nutella schaffst du pur?||50
Wie viele Jahre Altersunterschied sind in einer Beziehung okay?|Wie viele Jahre würdest du für zehn Millionen Euro ins Gefängnis gehen?|Jahre|60
Für wie viel Euro dürfte die Runde eine Stunde lang dein Handy durchlesen?|Wie viel Euro hat dein teuerstes Kleidungsstück gekostet?|Euro|99999
Für wie viel Euro würdest du jetzt deine letzte Liebe anrufen?|Wie viel Euro darf ein Geschenk für deine Mutter kosten?|Euro|99999
Für wie viel Euro würdest du nackt durch die Fußgängerzone rennen?|Wie viel Euro gibst du im Monat für Essen aus?|Euro|99999
Für wie viel Euro würdest du das größte Geheimnis deiner Freunde verraten?|Wie viel Euro kostet dein Traumurlaub?|Euro|99999
Für wie viel Euro würdest du eine Haltestange in der U-Bahn ablecken?|Wie viel Euro hast du beim letzten Einkauf ausgegeben?|Euro|99999
Für wie viel Euro würdest du dir das Gesicht deines Chefs oder Lehrers tätowieren lassen?|Wie viel Euro bekäme man auf dem Flohmarkt für alles, was du besitzt?|Euro|99999
Für wie viel Euro würdest du eine Nacht allein auf dem Friedhof schlafen?|Wie viel Euro sollte ein Abendessen mit dir kosten?|Euro|99999
Für wie viel Euro würdest du dein Leben lang Horst heißen?|Wie viel Euro hättest du gern jeden Monat als Taschengeld?|Euro|99999
Wie viele Lügen erzählst du am Tag?|Wie viele Gläser Wasser trinkst du am Tag?||100
Wie viele Minuten könntest du jemandem tief in die Augen sehen?|Wie viele Minuten stehst du unter der Dusche?|Minuten|180
Wie oft hast du schon in die Dusche gepinkelt?|Wie oft hast du schon Schule oder Arbeit geschwänzt?|Mal|999
Wie oft pupst du am Tag?|Wie oft sagst du am Tag Danke?|Mal|100
Wie viele Tage ohne Dusche merkt bei dir keiner?|Wie viele Tage Urlaub brauchst du, um dich zu erholen?|Tage|100
Wie viele aus der Runde würden dir helfen, eine Leiche zu verstecken?|Wie viele aus der Runde hast du schon weinen sehen?|Leute|20
Wie viele aus der Runde würdest du küssen, wenn du müsstest?|Wie viele aus der Runde schlägst du im Armdrücken?|Leute|20
Wie viele aus der Runde sind klüger als du?|Wie viele aus der Runde hast du schon angelogen?|Leute|20
Wie viele aus der Runde sind heimlich verknallt?|Wie viele aus der Runde würden auf einer einsamen Insel sterben?|Leute|20
Wie oft bist du schon irgendwo rausgeflogen?|Wie oft warst du schon richtig verliebt?|Mal|100
Wie viele Körbe hast du schon bekommen?|Wie viele Haustiere hattest du schon?||200
Wie viele Selfies machst du, bis eins gut genug ist?|Wie viele Kniebeugen schaffst du am Stück?||500
In welchem Alter sollte man spätestens bei Mama ausziehen?|Auf welches Alter schätzen dich Fremde?|Jahre|120
Ab welchem Alter ist man alt?|Wie alt darf jemand sein, der sich noch die Wäsche waschen lässt?|Jahre|120
Wie viele Stunden nach einer Trennung würdest du wieder flirten?|Wie viele Stunden schläfst du an einem freien Tag?|Stunden|999
Wie viele Tage dauert dein Liebeskummer?|Wie viele Tage hältst du ohne Süßigkeiten aus?|Tage|999
Wie viele Sekunden starrst du jemanden an, den du heiß findest?|Wie viele Sekunden brauchst du, um ein Glas auf ex zu leeren?|Sekunden|300
Wie viele Sekunden dauert die perfekte Umarmung?|Wie viele Sekunden darf Essen auf dem Boden liegen?|Sekunden|300
Wie viel Prozent deiner Freunde lästern über dich?|Wie viel Prozent deiner Klamotten ziehst du nie an?|Prozent|100
Wie viel Prozent von dir sind böse?|Wie viel Prozent deines Geldes gehen für Essen drauf?|Prozent|100
Zu wie viel Prozent bist du der schönste Mensch im Raum?|Zu wie viel Prozent glaubst du an Geister?|Prozent|100
Wie viel Prozent deiner Suchanfragen sind dir peinlich?|Zu wie viel Prozent hast du dein Leben im Griff?|Prozent|100
Zu wie viel Prozent würdest du fremdflirten, wenn es keiner merkt?|Wie viel Prozent der Serien schaust du bis zum Ende?|Prozent|100
Wie oft schaust du am Tag in den Spiegel?|Wie oft hast du dieses Jahr geweint?|Mal|365
Wie viele Geheimnisse nimmst du mit ins Grab?|Wie viele Eier isst du in der Woche?||200
Wie viele Feinde hast du?|Wie viele Zimmerpflanzen hast du schon getötet?||200
Wie viele Leute braucht eine richtig gute Party?|Wie viele Gänse könntest du im Kampf besiegen?||500
Wie viele Leute kommen zu deiner Beerdigung?|Wie viele Nummern in deinem Handy kannst du niemandem mehr zuordnen?||999
Wie viele Stunden hältst du auf einer Party durch?|Wie viele Stunden könntest du mit deinen Eltern im Auto sitzen?|Stunden|72
Wie viele Kilo kannst du hochheben?|Wie viele Kilo Schokolade isst du im Jahr?|Kilo|500
Wie viele Kilometer würdest du für ein Date fahren?|Wie viele Kilometer kannst du am Stück rennen?|Kilometer|9999
Wie viele Tattoos sind zu viele?|Wie viele Gummibärchen passen gleichzeitig in deinen Mund?||500
Wie oft hast du schon über jemanden gelästert und es ihm dann selbst geschickt?|Wie oft gehst du im Monat feiern?|Mal|100
Wie oft hast du dich schon krank gestellt?|Wie oft bist du schon bei Rot über die Ampel gegangen?|Mal|999
Wie viele Tage überlebst du eingesperrt mit deiner letzten Liebe?|Wie viele Tage hältst du es ohne Handy aus?|Tage|999
Wie viele Leute passen gemütlich in dein Bett?|Wie viele Burger schaffst du?||50
Nach wie vielen Monaten darf man zusammenziehen?|Nach wie vielen Monaten wechselst du deine Zahnbürste?|Monate|120
Nach wie vielen Monaten sagt man „Ich liebe dich“?|Wie viele Monate könntest du ohne Einkommen überleben?|Monate|120
Wie viele Jahre hält deine nächste Beziehung?|Wie viele Jahre hat deine älteste Unterhose auf dem Buckel?|Jahre|80
Wie viele Stunden würdest du vor dem Hotel deines Lieblingsstars warten?|Wie viele Stunden hast du höchstens am Stück gezockt oder geglotzt?|Stunden|99
Wie viele Minuten darf dein Date nur über sich selbst reden?|Wie viele Minuten brauchst du zum Einschlafen?|Minuten|300
Wie vielen Leuten hast du schon das Herz gebrochen?|Wie oft hintereinander kannst du Achterbahn fahren?||100
Wie viele Leute hast du schon blockiert?|Wie viele Liter Cola könntest du in einer Woche trinken?||300
Wie viele Gäste kommen auf deine Hochzeit?|Wie viele Käsesorten kennst du?||999
Wie oft im Jahr suchst du im Netz nach dir selbst?|Wie oft im Jahr gehst du zum Friseur?|Mal|365
Wie viele Minuten brauchst du, um dich für ein Date fertig zu machen?|Wie viele Minuten kannst du beleidigt sein?|Minuten|999
Wie viele peinliche Fotos von anderen hast du auf dem Handy?|Wie viele Paar Socken besitzt du?||999
Wie viele Punkte von 100 gibst du deinem Flirttalent?|Wie viele Punkte von 100 gibst du deinen Kochkünsten?|Punkte|100
Wie viele Leute wissen, in wen du verknallt bist oder warst?|Wie viele Tassen Kaffee machen dich verrückt?||100
Wie viele Tage könntest du nur die Wahrheit sagen, bis alle Freunde weg sind?|Wie viele Tage trägst du dieselbe Hose?|Tage|100
Wie viele Stunden würdest du mit Handschellen an die Person links von dir gekettet aushalten?|Wie viele Stunden könntest du auf einem Pferd sitzen?|Stunden|99
Wie oft hast du schon jemandem ein Geschenk gemacht, das du selbst geschenkt bekommen hast?|Wie oft bist du schon nachts heimlich an den Kühlschrank gegangen?|Mal|999
Mit wie vielen Leuten schreibst du gerade ein bisschen zu nett?|Wie viele Fernbedienungen gibt es bei dir zu Hause?||50
`);
// Personen aus der Runde
const PER=split(`
Wen würdest du am ehesten daten?|Wer könnte einen Mord am besten vertuschen?
Mit wem würdest du nackt in die Sauna gehen?|Wen würdest du bei einem Zombieangriff als Erstes opfern?
Wer küsst bestimmt am besten?|Wer würde für Geld alles tun?
Wer hat die meisten Geheimnisse?|Wer hat den schlimmsten Musikgeschmack?
Wer landet irgendwann im Gefängnis?|Wer wird mal richtig reich?
Wer hat schon mal betrunken seine Ex-Liebe angerufen?|Wer schnarcht am lautesten?
Wer flirtet, ohne es zu merken?|Wer würde sich im eigenen Viertel verlaufen?
Wer hat das meiste Liebeschaos?|Wer hat das unordentlichste Zimmer?
Wen würdest du heiraten, wenn ihr mit 40 beide allein seid?|Wen würdest du als Trainer für einen Boxkampf nehmen?
Wer würde die eigene Hochzeit verschlafen?|Wer sieht heute am besten aus?
Wer würde nackt baden gehen, ohne zu überlegen?|Wer würde ein Baby aus Versehen im Supermarkt vergessen?
Wer hat die dunkelste Vergangenheit?|Wer hat die schönsten Augen?
Wer lästert am meisten?|Wer hat das größte Herz?
Wem würdest du niemals dein Handy geben?|Wer würde im Dschungel zuerst Würmer essen?
Wer würde sofort bei einer Datingshow mitmachen?|Wer weint heimlich auf dem Klo?
Wer hat den stärksten Körpergeruch nach dem Sport?|Wer hat das ansteckendste Lachen?
Wer führt ein Doppelleben?|Wer isst anderen immer die Pommes weg?
Mit wem würdest du eine Bank ausrauben?|Mit wem würdest du am liebsten kuscheln?
Wer hat die peinlichsten Fotos auf dem Handy?|Wer hat den besten Kleidungsstil?
Wer würde für die Liebe ans andere Ende der Welt ziehen?|Wer würde im Restaurant die Zeche prellen?
Wer war schon in jemanden aus dieser Runde verknallt?|Wer kann am schlechtesten verlieren?
Wer wäre ein furchtbarer Mitbewohner?|Wer wäre ein toller Star?
Wer würde eine Sekte gründen?|Wer würde einen Marathon gewinnen?
Wer hat den besten Po?|Wer hat die nervigste Stimme am frühen Morgen?
Wen würdest du auf eine einsame Insel mitnehmen?|Wer ist hier der größte Tollpatsch?
Wer hat am meisten auf dem Kerbholz?|Wer ist Mamas Liebling?
Wer bekommt auf einer Party den ersten Kuss?|Wer schläft auf einer Party zuerst ein?
Wer datet am ehesten zwei Leute gleichzeitig?|Wer vergisst am ehesten deinen Geburtstag?
Wer hat am wenigsten Ahnung vom Flirten?|Wer hat am wenigsten Geld auf dem Konto?
Wessen Suchverlauf würdest du gern lesen?|Wessen Klamotten würdest du gern klauen?
Wer würde nach drei Tagen heiraten?|Wer würde nach drei Tagen einen neuen Job kündigen?
Wer tanzt am heißesten?|Wer würde bei einer Schlägerei zuerst wegrennen?
Wer erzählt im Bett bestimmt nur Quatsch?|Wer wäre der beste Politiker?
Wer kriegt mit einem Lächeln alles?|Wer hat noch nie selbst Wäsche gewaschen?
Wer hat heute etwas zu verbergen?|Wer hat heute Hunger?
Wer würde seinen Partner heimlich überwachen?|Wer würde mit seinem Hund in einem Bett schlafen?
Vor wessen Eltern hättest du beim ersten Treffen Angst?|Wessen Leben würdest du gern einen Tag lang tauschen?
Wer ist die gefährlichste Person hier?|Wer ist die süßeste Person hier?
Wer würde im Horrorfilm zuerst sterben?|Wer wird zuerst heiraten?
Wen würdest du nachts um drei anrufen, wenn du verhaftet wirst?|Mit wem würdest du nie im Leben eine Wohnung teilen?
Wer hat schon mal etwas geklaut?|Wer hat das hübscheste Lächeln?
Wer würde bei einem Verhör alle verraten?|Wer macht die besten Massagen?
Wer bekommt die meisten Liebesnachrichten?|Wer bekommt die meisten Mahnungen?
Wer ist heimlich in seinen Nachbarn verliebt?|Wer redet heimlich mit seinen Pflanzen?
Wer hätte im Mittelalter keine Woche überlebt?|Wer hätte im Mittelalter alle Herzen gebrochen?
Wer würde sich für eine Wette die Haare abrasieren?|Wer würde sich nie im Bikini oder in Badehose zeigen?
Wer hat heimliche Verehrer?|Wer singt vor dem Spiegel?
Wer hat die schärfste Zunge?|Wer hat die sauberste Wohnung?
Mit wem würdest du beim Flaschendrehen gern landen?|Mit wem würdest du nie in den Urlaub fahren?
Wen findest du manchmal ein bisschen unheimlich?|Wen würdest du als Babysitter nehmen?
Wer übertreibt bei jeder Geschichte?|Wer ist beim Küssen bestimmt schüchtern?
Wer könnte als Model arbeiten?|Wer könnte als Clown arbeiten?
Wer würde auf einen Liebesbetrüger im Netz reinfallen?|Wer würde einen Bären streicheln?
Wer würde dem Schwarm vor allen Leuten die Liebe gestehen?|Wer würde sich vor der Polizei im Gebüsch verstecken?
Wen würdest du am liebsten mal so richtig anschreien?|Wen würdest du am liebsten mal so richtig umarmen?
Wer ist heute am schlechtesten gelaunt?|Wer ist gerade verliebt?
`);
// Skala 1 bis 10 (1 = gar nicht, 10 = total)
const SKA=split(`
Wie heiß findest du dich selbst?|Wie sehr magst du scharfes Essen?
Wie gut küsst du?|Wie gut fährst du Auto oder Rad?
Wie eifersüchtig bist du?|Wie kitzlig bist du?
Wie treu bist du?|Wie pünktlich bist du?
Wie schlimm wäre es, wenn alle deine Chats lesen?|Wie schlimm findest du Spinnen?
Wie gut kannst du flirten?|Wie gut kannst du kochen?
Wie sehr stehst du auf Tattoos?|Wie sehr stehst du auf Ananas auf Pizza?
Wie oft denkst du an deine letzte Liebe?|Wie oft isst du Fast Food?
Wie skrupellos bist du für Geld?|Wie sportlich bist du?
Wie gern würdest du nackt baden?|Wie gern würdest du ins Weltall fliegen?
Wie laut bist du beim Streiten?|Wie laut schnarchst du?
Wie leicht bist du rumzukriegen?|Wie leicht fällt dir das Aufstehen?
Wie gern hättest du gerade ein Date?|Wie gern hättest du gerade eine Pizza?
Wie verknallt bist du im Moment?|Wie müde bist du im Moment?
Wie sehr magst du die Person rechts von dir?|Wie sehr magst du Regen?
Wie gefährlich bist du, wenn du wütend bist?|Wie gefährlich bist du am Steuer oder auf dem Rad?
Wie gern lästerst du?|Wie gern gehst du in den Zoo?
Wie viel Mist hast du als Teenager gebaut?|Wie viel Glück hattest du dieses Jahr?
Wie sexy klingt deine Stimme am Telefon?|Wie gut kannst du singen?
Wie gut riechst du gerade?|Wie gut hast du letzte Nacht geschlafen?
Wie wichtig ist dir Geld bei einem Date?|Wie wichtig ist dir ein gutes Frühstück?
Wie sehr würdest du für die Liebe dein Leben ändern?|Wie sehr freust du dich auf Weihnachten?
Wie leicht kann man dich betrügen?|Wie leicht kann man dich zum Lachen bringen?
Wie gern spielst du Wahrheit oder Pflicht?|Wie gern gehst du zum Zahnarzt?
Wie schüchtern bist du beim ersten Date?|Wie ordentlich ist dein Zimmer?
Wie sehr nervt dich jemand aus dieser Runde?|Wie sehr nervt dich lautes Kauen?
Wie gern wärst du berühmt?|Wie gern hättest du ein Schwein als Haustier?
Wie viel hast du heute schon geflunkert?|Wie viel hast du heute schon gegessen?
Wie gut würdest du bei einer Datingshow ankommen?|Wie gut würdest du im Wald überleben?
Wie nah am Wasser bist du gebaut?|Wie nah stehst du deinen Nachbarn?
Wie sehr glaubst du an die Liebe auf den ersten Blick?|Wie sehr glaubst du an Außerirdische?
Wie nachtragend bist du?|Wie abergläubisch bist du?
Wie peinlich sind dir deine Eltern?|Wie peinlich war deine letzte Frisur?
Wie gut kannst du ein Geheimnis für dich behalten?|Wie gut kannst du Mathe?
Wie gern würdest du mal jemanden aus der Runde küssen?|Wie gern würdest du mal Fallschirm springen?
Wie schnell verliebst du dich?|Wie schnell isst du?
Wie sehr magst du Kuscheln?|Wie sehr magst du Horrorfilme?
Wie wild waren deine letzten Ferien?|Wie wild sehen deine Haare morgens aus?
Wie gern hättest du mehr Macht über andere?|Wie gern hättest du mehr Schlaf?
Wie gut bist du im Bett, also beim Liegenbleiben?|Wie gut bist du im Tischtennis?
Wie arrogant wirkst du auf Fremde?|Wie groß ist dein Hunger gerade?
Wie oft tust du nur so, als würdest du zuhören?|Wie oft singst du unter der Dusche?
Wie eklig ist dein Kühlschrank gerade?|Wie eklig findest du Oliven?
Wie sehr würdest du dich über einen Heiratsantrag vor Publikum freuen?|Wie sehr freust du dich über Schnee?
Wie sehr hängst du noch an jemandem von früher?|Wie sehr hängst du an deinem Handy?
Wie gern zeigst du dich am Strand?|Wie gern hältst du eine Rede?
Wie viel verschweigst du deinen Eltern?|Wie viel Kaffee oder Cola brauchst du am Tag?
Wie gut wärst du als Auftragskiller?|Wie gut wärst du als Kindergärtner oder Kindergärtnerin?
Wie heftig war dein schlimmster Absturz?|Wie heftig war dein letzter Muskelkater?
Wie gut stehen deine Chancen, diese Runde zu überleben?|Wie gut kannst du tanzen?
`);
// Kurztexte
const TXT=split(`
Nenne einen Ort, an dem du gern jemanden küssen würdest.|Nenne einen Ort, an dem man eine Leiche verstecken könnte.
Nenne etwas, das dich an jemandem sofort anmacht.|Nenne etwas, das in jeden Kühlschrank gehört.
Nenne einen Grund, sofort Schluss zu machen.|Nenne einen Grund, nicht zur Arbeit oder Schule zu gehen.
Nenne einen Promi, den du daten würdest.|Nenne einen Promi, der dich zur Weißglut bringt.
Nenne etwas, das du nackt tust.|Nenne etwas, das du bei Langeweile tust.
Nenne etwas unter deinem Bett, das keiner finden soll.|Nenne etwas, das du zu einem Picknick mitbringst.
Nenne einen Kosenamen für deinen Schwarm.|Nenne einen guten Namen für ein Meerschweinchen.
Nenne das schlimmste Geschenk zum Jahrestag.|Nenne etwas, das du im Baumarkt kaufen würdest.
Nenne ein Tier, das du im Kampf besiegen könntest.|Nenne ein Tier, das dir beim Flirten ähnelt.
Nenne einen Satz, den man beim ersten Date nie sagen darf.|Nenne einen Satz, den deine Mutter ständig sagt.
Nenne etwas, wofür du dich heimlich schämst.|Nenne etwas, das du gestern gemacht hast.
Nenne einen Beruf, den dein Date nicht haben sollte.|Nenne einen Beruf, den du als Kind haben wolltest.
Nenne etwas, das nachts um drei plötzlich eine gute Idee ist.|Nenne etwas, das man im Flugzeug nicht tun sollte.
Nenne einen Spitznamen, den du dir im Knast geben würdest.|Nenne einen guten Namen für ein Boot.
Nenne etwas, das du aus einem Hotel mitgehen lassen würdest.|Nenne etwas, das man auf der Toilette braucht.
Nenne ein Essen, das beim ersten Date verboten ist.|Nenne ein Essen, das du jeden Tag essen könntest.
Nenne ein Körperteil, auf das du zuerst schaust.|Nenne ein Körperteil, das bei dir am häufigsten wehtut.
Nenne eine Ausrede, wenn du beim Fremdflirten erwischt wirst.|Nenne eine Ausrede fürs Zuspätkommen.
Nenne ein Lied für eine heiße Nacht.|Nenne ein Lied für deine Beerdigung.
Nenne etwas, wofür du ins Gefängnis kommen könntest.|Nenne ein Hobby, das du gern anfangen würdest.
Nenne etwas, das du niemals mit jemandem teilen würdest.|Nenne etwas, das du ständig verlierst.
Nenne etwas, das deine Eltern nie erfahren dürfen.|Nenne etwas, das du als Kind geliebt hast.
Nenne etwas Klebriges.|Nenne etwas Romantisches.
Nenne eine Waffe gegen Zombies.|Nenne etwas, das auf deinem Nachttisch liegt.
Nenne einen Ort, an dem du schon mal eingeschlafen bist.|Nenne einen Ort, an dem man sich trennen sollte.
Nenne etwas, das du nach einem miesen Tag brauchst.|Nenne etwas, das man nie ablecken sollte.
Nenne etwas, das bei anderen eklig ist, bei dir aber nicht.|Nenne etwas, das du richtig gut kannst.
Nenne ein Wort, das deine letzte Beziehung oder Schwärmerei beschreibt.|Nenne ein Wort, das deinen letzten Urlaub beschreibt.
Nenne eine Superkraft, mit der du nur Unsinn machen würdest.|Nenne etwas, das dich an deinem Chef oder Lehrer stört.
Nenne etwas, das auf deinem Grabstein stehen soll.|Nenne etwas, das auf deinem T-Shirt stehen könnte.
Nenne etwas, das man nie googeln sollte.|Nenne etwas, das man zum Camping mitnimmt.
Nenne etwas, das du mit verbundenen Augen erkennen würdest.|Nenne etwas, das du nie anfassen würdest.
Nenne den peinlichsten Moment beim Kennenlernen der Schwiegereltern.|Nenne etwas, das in der Schule ständig passiert ist.
Nenne etwas, das du mit einer Million Euro als Erstes tust.|Nenne etwas, das du tust, wenn niemand zu Hause ist.
Nenne ein Tier, das im Bett liegen darf.|Nenne ein Tier, das gut schmeckt.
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
const ONE={Stunden:'Stunde',Minuten:'Minute',Sekunden:'Sekunde',Tage:'Tag',Wochen:'Woche',Jahre:'Jahr',Monate:'Monat',Punkte:'Punkt',Kugeln:'Kugel',Stücke:'Stück',Teile:'Teil',Apps:'App',Nachrichten:'Nachricht',Fotos:'Foto',Bücher:'Buch',Folgen:'Folge',Tiere:'Tier',Sprachen:'Sprache',Länder:'Land',Stockwerke:'Stockwerk',Passwörter:'Passwort',Tabs:'Tab',Socken:'Socke',Leute:'Person'};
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
@media(max-height:600px){.g-luegt .rank{gap:2px}}@media(max-height:600px){.g-luegt .q:has(~.pad){min-height:0;padding:8px 14px}.g-luegt .q:has(~.pad) p{font-size:20px}.g-luegt .pad~.hint{display:none}.g-luegt .pad{gap:6px}}.g-luegt .sticky{position:sticky;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2;margin-top:auto}
.g-luegt .disp{background:#1c0a12;color:#ffe14d;border-radius:14px;min-height:64px;display:flex;align-items:baseline;justify-content:center;gap:10px;padding:8px;font:400 40px/1.2 Anton,Impact,sans-serif}
@media(max-height:680px){.g-luegt .figr{display:none}}
.g-luegt .disp small{font:700 18px Barlow,Arial,sans-serif;color:#fff}
.g-luegt .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.g-luegt .pad button{background:#fff;color:#1c0a12;font:400 27px Anton,Impact,sans-serif;min-height:54px;padding:4px}
.g-luegt .pad .aux{background:var(--soft);font:700 16px Barlow,Arial,sans-serif}
@media(max-height:600px){.g-luegt .pad button{min-height:44px;font-size:23px}.g-luegt .disp{min-height:50px;padding:2px;font-size:32px}}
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
rules:['Das Handy geht reihum. Jeder beantwortet heimlich eine Frage.','Eine Person bekommt unbemerkt eine ganz andere Frage.','Alle Antworten und die echte Frage werden gezeigt. Passt deine nicht dazu? Dann erklär dich.','Auf drei zeigt ihr auf eine Person. Wer hat gelogen?','Lügner entkommt: 2 Punkte. Lügner erwischt: 1 Punkt für alle anderen.'],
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
