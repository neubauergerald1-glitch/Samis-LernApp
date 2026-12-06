/* =========================================================
   DEUTSCH – 2. Schularbeit am 14.12.2026
   Stoff laut Elternbrief: Vorgangsbeschreibungen im Passiv
   (Kochrezepte, Bastelanleitungen, andere Vorgänge).
   ========================================================= */
(function () {
  // [Aktivsatz mit "man", Passivsatz]
  const PASSIV = [
    ["Man trennt die Eier.", "Die Eier werden getrennt."],
    ["Man schält die Kartoffeln.", "Die Kartoffeln werden geschält."],
    ["Man schneidet die Zwiebel klein.", "Die Zwiebel wird klein geschnitten."],
    ["Man heizt das Backrohr vor.", "Das Backrohr wird vorgeheizt."],
    ["Man rührt den Teig glatt.", "Der Teig wird glatt gerührt."],
    ["Man gibt das Mehl dazu.", "Das Mehl wird dazugegeben."],
    ["Man schlägt das Eiklar zu Schnee.", "Das Eiklar wird zu Schnee geschlagen."],
    ["Man knetet den Teig.", "Der Teig wird geknetet."],
    ["Man legt das Blech mit Backpapier aus.", "Das Blech wird mit Backpapier ausgelegt."],
    ["Man bestreut den Kuchen mit Staubzucker.", "Der Kuchen wird mit Staubzucker bestreut."],
    ["Man wälzt die Kipferl im Zucker.", "Die Kipferl werden im Zucker gewälzt."],
    ["Man gießt die Milch dazu.", "Die Milch wird dazugegossen."],
    ["Man serviert die Palatschinken warm.", "Die Palatschinken werden warm serviert."],
    ["Man faltet das Papier in der Mitte.", "Das Papier wird in der Mitte gefaltet."],
    ["Man schneidet die Sterne aus.", "Die Sterne werden ausgeschnitten."],
    ["Man klebt die Teile zusammen.", "Die Teile werden zusammengeklebt."],
    ["Man bindet die Schnur um das Glas.", "Die Schnur wird um das Glas gebunden."],
    ["Man bemalt die Steine bunt.", "Die Steine werden bunt bemalt."],
    ["Man pumpt den Reifen auf.", "Der Reifen wird aufgepumpt."],
    ["Man zieht den Schlauch heraus.", "Der Schlauch wird herausgezogen."],
    ["Man trägt die Lösung auf.", "Die Lösung wird aufgetragen."],
    ["Man baut das Rad wieder ein.", "Das Rad wird wieder eingebaut."],
    ["Man muss die Butter schmelzen.", "Die Butter muss geschmolzen werden."],
    ["Man muss die Kekse gut kühlen.", "Die Kekse müssen gut gekühlt werden."],
    ["Man kann die Rosinen weglassen.", "Die Rosinen können weggelassen werden."],
  ];
  const PART = [["backen", "gebacken"], ["schneiden", "geschnitten"], ["rühren", "gerührt"], ["schlagen", "geschlagen"], ["schälen", "geschält"], ["kneten", "geknetet"], ["gießen", "gegossen"], ["reiben", "gerieben"], ["braten", "gebraten"], ["kochen", "gekocht"], ["streichen", "gestrichen"], ["reißen", "gerissen"], ["binden", "gebunden"], ["kleben", "geklebt"], ["falten", "gefaltet"], ["ziehen", "gezogen"], ["tragen", "getragen"], ["finden", "gefunden"], ["schmelzen", "geschmolzen"], ["waschen", "gewaschen"], ["heben", "gehoben"], ["streuen", "gestreut"], ["wenden", "gewendet"], ["legen", "gelegt"], ["vorheizen", "vorgeheizt"], ["dazugeben", "dazugegeben"], ["ausschneiden", "ausgeschnitten"], ["aufpumpen", "aufgepumpt"], ["umrühren", "umgerührt"], ["abgießen", "abgegossen"]];

  const tPassiv = {
    id: "passiv", name: "Passiv bilden",
    cards: [
      { q: "Wie wird das Passiv gebildet?", a: "wird/werden + Partizip II: Die Eier werden getrennt. Das Mehl wird dazugegeben. Das Partizip steht am Satzende." },
      { q: "Warum Passiv in der Vorgangsbeschreibung?", a: "Wichtig ist der Vorgang, nicht wer ihn macht. Darum kein „ich“, „du“ oder „man“: statt „Man trennt die Eier“ → „Die Eier werden getrennt.“" },
      { q: "Passiv mit muss / kann / soll", a: "Modalverb + Partizip II + werden (am Ende): Die Butter muss geschmolzen werden. Die Rosinen können weggelassen werden." },
      { q: "Trennbare Verben im Passiv", a: "Die Vorsilbe bleibt beim Partizip: dazugeben → dazugegeben, vorheizen → vorgeheizt, ausschneiden → ausgeschnitten, aufpumpen → aufgepumpt." },
      { q: "Welche Zeit?", a: "Präsens! „wird geschnitten“ – nicht „wurde geschnitten“ (das wäre Präteritum)." },
    ],
    quiz: [
      ...PASSIV.map(([a, p]) => ({ type: "write", q: `Schreib im Passiv: „${a}“`, a: [p, p.replace(/\.$/, "")] })),
      { type: "mc", q: "Welcher Satz steht im Passiv?", options: ["Die Nudeln werden gekocht.", "Man kocht die Nudeln.", "Ich koche die Nudeln.", "Koche die Nudeln!"], correct: 0 },
      { type: "mc", q: "Welcher Satz passt in eine Vorgangsbeschreibung?", options: ["Danach wird der Teig ausgerollt.", "Danach rollst du den Teig aus.", "Danach rollte ich den Teig aus.", "Danach wurde der Teig ausgerollt."], correct: 0 },
      { type: "tf", q: "„Zuerst wurden die Eier getrennt.“ ist richtig für eine Vorgangsbeschreibung.", answer: false, explain: "Das ist Präteritum. Richtig: Zuerst werden die Eier getrennt." },
      { type: "tf", q: "„Man“ darf in einer Vorgangsbeschreibung im Passiv nicht vorkommen.", answer: true },
    ]
  };

  const tPart = {
    id: "partizip", name: "Partizip II",
    cards: [
      { q: "Regelmäßige Verben", a: "ge- + Stamm + -t: rühren → gerührt, kleben → geklebt, falten → gefaltet." },
      { q: "Unregelmäßige Verben", a: "ge- + (oft neuer Vokal) + -en: schneiden → geschnitten, schlagen → geschlagen, gießen → gegossen, reiben → gerieben, ziehen → gezogen, schmelzen → geschmolzen." },
      { q: "Trennbare Verben", a: "Das ge- steht in der Mitte: vorheizen → vorgeheizt, dazugeben → dazugegeben, umrühren → umgerührt." },
      { q: "Verben ohne ge-", a: "Verben auf -ieren und mit be-/ver-/zer-/er-: servieren → serviert, bestreuen → bestreut, verrühren → verrührt, zerkleinern → zerkleinert." },
    ],
    quiz: [
      ...PART.map(([v, p]) => ({ type: "write", q: `Partizip II von „${v}“?`, a: [p] })),
      { type: "write", q: "Partizip II von „servieren“?", a: ["serviert"] },
      { type: "write", q: "Partizip II von „verrühren“?", a: ["verrührt"] },
      { type: "write", q: "Partizip II von „bestreuen“?", a: ["bestreut"] },
      { type: "write", q: "Partizip II von „zerkleinern“?", a: ["zerkleinert"] },
      { type: "mc", q: "Richtig geschrieben?", options: ["geschnitten", "geschneidet", "geschnittet", "geschniten"], correct: 0 },
      { type: "mc", q: "Richtig geschrieben?", options: ["vorgeheizt", "gevorheizt", "vorheizt", "vorgeheitzt"], correct: 0 },
    ]
  };

  const WW = [["Die Eier ___ getrennt.", "werden"], ["Der Teig ___ geknetet.", "wird"], ["Das Mehl ___ gesiebt.", "wird"], ["Die Äpfel ___ geschält.", "werden"], ["Die Butter ___ geschmolzen.", "wird"], ["Die Kipferl ___ gewälzt.", "werden"], ["Das Papier ___ gefaltet.", "wird"], ["Die Teile ___ zusammengeklebt.", "werden"], ["Der Schnee ___ untergehoben.", "wird"], ["Die Zutaten ___ vermischt.", "werden"], ["Der Reifen ___ aufgepumpt.", "wird"], ["Die Rosinen ___ darübergestreut.", "werden"]];
  const tWW = {
    id: "wirdwerden", name: "wird oder werden?",
    cards: [{ q: "wird oder werden?", a: "Einzahl → wird (Der Teig wird geknetet.) · Mehrzahl → werden (Die Eier werden getrennt.). Auch bei zwei Dingen Mehrzahl: Mehl und Zucker werden vermischt." }],
    quiz: [
      ...WW.map(([q, a]) => ({ type: "mc", q, options: a === "wird" ? ["wird", "werden"] : ["werden", "wird"], correct: 0 })),
      { type: "mc", q: "Das Mehl und der Zucker ___ vermischt.", options: ["werden", "wird"], correct: 0, explain: "Zwei Dinge = Mehrzahl." },
      { type: "write", q: "Ergänze: Der Kuchen ___ mit Staubzucker bestreut.", a: ["wird"] },
      { type: "write", q: "Ergänze: Die Kekse ___ zwölf Minuten gebacken.", a: ["werden"] },
    ]
  };

  const tSatz = {
    id: "satzanfaenge", name: "Satzanfänge & Verbindungswörter",
    cards: [
      { q: "Abwechslungsreiche Satzanfänge", a: "Zuerst · Zu Beginn · Danach · Anschließend · Nun · Inzwischen / In der Zwischenzeit · Sobald … · Nachdem … · Daraufhin · Zum Schluss · Zuletzt. Nie „Dann … Dann … Dann …“!" },
      { q: "Verb an zweiter Stelle", a: "Nach dem Satzanfang kommt gleich „wird/werden“: Danach wird der Teig ausgerollt. (nicht: Danach der Teig wird …)" },
      { q: "Beistrich bei sobald, bis, damit, wenn, nachdem", a: "Sobald die Butter schäumt, wird der Teig eingegossen. Der Teig wird gebacken, bis die Unterseite goldbraun ist." },
    ],
    quiz: [
      { type: "mc", q: "Welcher Satz ist richtig?", options: ["Danach wird der Teig ausgerollt.", "Danach der Teig wird ausgerollt.", "Danach wird ausgerollt der Teig.", "Danach der Teig ausgerollt wird."], correct: 0 },
      { type: "mc", q: "Welcher Satz ist richtig?", options: ["Sobald die Butter schäumt, wird der Teig eingegossen.", "Sobald die Butter schäumt wird der Teig eingegossen.", "Sobald schäumt die Butter, wird der Teig eingegossen.", "Sobald die Butter schäumt, der Teig wird eingegossen."], correct: 0 },
      { type: "mc", q: "Was ist das beste erste Wort für den ersten Arbeitsschritt?", options: ["Zuerst", "Zum Schluss", "Anschließend", "Daraufhin"], correct: 0 },
      { type: "mc", q: "Was passt für den letzten Arbeitsschritt?", options: ["Zum Schluss", "Zuerst", "Zu Beginn", "Inzwischen"], correct: 0 },
      { type: "mc", q: "Was passt, wenn zwei Dinge gleichzeitig passieren? „___ wird das Backrohr vorgeheizt.“", options: ["In der Zwischenzeit", "Zuerst", "Zum Schluss", "Nachdem"], correct: 0 },
      { type: "tf", q: "„Dann wird … Dann wird … Dann wird …“ ist ein guter Stil.", answer: false, explain: "Wechsle ab: zuerst, danach, anschließend, nun, sobald, zum Schluss." },
      { type: "write", q: "Ergänze den Beistrich-Satz: Der Teig wird gebacken ___ die Unterseite goldbraun ist. (bis)", a: [", bis", "bis"] },
      { type: "order", q: "Bring die Satzanfänge in eine sinnvolle Reihenfolge.", items: ["Zuerst", "Danach", "Anschließend", "Nun", "Zum Schluss"] },
    ]
  };

  const tAufbau = {
    id: "aufbau", name: "Aufbau der Vorgangsbeschreibung",
    cards: [
      { q: "Die 5 Teile", a: "1. Überschrift · 2. Einleitung (Was wird gemacht? Wie lange dauert es? Für wie viele?) · 3. Zutaten/Material mit Mengen · 4. Hauptteil: Arbeitsschritte in der richtigen Reihenfolge, in Absätzen · 5. Schluss (Servieren, Tipp, guter Wunsch)." },
      { q: "Merkmale", a: "Passiv · Präsens · sachlich (keine Gefühle, keine Erlebnisse) · genau (Mengen, Zeiten, Temperaturen) · treffende Verben (verrühren, unterheben, bestreichen, bestreuen statt „machen/tun“)." },
      { q: "Beispiel-Einleitung", a: "Der Kaiserschmarrn ist eine der bekanntesten österreichischen Mehlspeisen. Er wird in etwa 30 Minuten zubereitet und reicht für vier Personen." },
      { q: "Beispiel-Schluss", a: "Zum Schluss wird der Kaiserschmarrn mit Staubzucker bestreut. Am besten schmeckt er mit Zwetschkenröster. Gutes Gelingen!" },
      { q: "Treffende Verben (Küche)", a: "verrühren, unterheben, verquirlen, schmelzen, erhitzen, anbraten, dünsten, würzen, abschmecken, abgießen, ausrollen, ausstechen, bestreichen, bestreuen, wälzen, servieren." },
      { q: "Treffende Verben (Basteln)", a: "aufzeichnen, ausschneiden, falten, knicken, lochen, bekleben, bemalen, auffädeln, festbinden, trocknen lassen." },
    ],
    quiz: [
      { type: "order", q: "Bring die Teile einer Vorgangsbeschreibung in die richtige Reihenfolge.", items: ["Überschrift", "Einleitung", "Zutaten / Material", "Arbeitsschritte (Hauptteil)", "Schluss"] },
      { type: "mc", q: "Was gehört in die Einleitung?", options: ["Was gemacht wird, wie lange es dauert, für wie viele", "Alle Arbeitsschritte", "Wie gut es geschmeckt hat", "Wer mir geholfen hat"], correct: 0 },
      { type: "mc", q: "Welcher Satz passt NICHT in eine Vorgangsbeschreibung?", options: ["Letzten Sonntag haben Oma und ich Kekse gebacken.", "Die Kekse werden zwölf Minuten gebacken.", "Das Backrohr wird auf 180 °C vorgeheizt.", "Zum Schluss werden die Kekse mit Zucker bestreut."], correct: 0, explain: "Das ist eine Erlebniserzählung, keine Anleitung." },
      { type: "mc", q: "Welches Verb ist am genauesten? „Der Schnee wird vorsichtig unter den Teig ___.“", options: ["gehoben", "gemacht", "getan", "gegeben"], correct: 0 },
      { type: "mc", q: "Welches Verb ist am genauesten? „Der Kuchen wird mit Staubzucker ___.“", options: ["bestreut", "gemacht", "gegeben", "angezogen"], correct: 0 },
      { type: "mc", q: "Welches Verb passt? „Das Fett wird in der Pfanne ___.“", options: ["erhitzt", "gefaltet", "geklebt", "geschält"], correct: 0 },
      { type: "tf", q: "In der Zutatenliste stehen die Mengen (z. B. 250 ml Milch).", answer: true },
      { type: "tf", q: "Gefühle und eigene Erlebnisse gehören in eine Vorgangsbeschreibung.", answer: false },
      { type: "tf", q: "Der Hauptteil wird in Absätze gegliedert.", answer: true },
    ]
  };

  const tOrder = {
    id: "reihenfolge", name: "Arbeitsschritte ordnen",
    cards: [{ q: "Tipp: Reihenfolge prüfen", a: "Lies deinen Notizzettel und frag dich bei jedem Schritt: Kann ich das jetzt schon machen? (Backrohr vorheizen, bevor die Kekse hineinkommen; Leim trocknen lassen, bevor die Schnur gebunden wird.)" }],
    quiz: [
      { type: "order", q: "Kaiserschmarrn: richtige Reihenfolge?", items: ["Die Eier werden getrennt.", "Die Dotter werden mit Milch und Mehl verrührt.", "Das Eiklar wird zu Schnee geschlagen.", "Der Schnee wird untergehoben.", "Der Teig wird in die heiße Butter gegossen.", "Der Schmarrn wird in Stücke gerissen.", "Er wird mit Staubzucker bestreut."] },
      { type: "order", q: "Vanillekipferl: richtige Reihenfolge?", items: ["Mehl, Mandeln und Zucker werden vermischt.", "Die kalte Butter wird dazugegeben.", "Der Teig wird geknetet und gekühlt.", "Kipferl werden geformt.", "Die Kipferl werden gebacken.", "Sie werden in Vanillezucker gewälzt."] },
      { type: "order", q: "Windlicht: richtige Reihenfolge?", items: ["Das Glas wird gewaschen.", "Das Papier wird in Stücke gerissen.", "Das Glas wird mit Leim bestrichen.", "Die Papierstücke werden aufgeklebt.", "Das Glas wird getrocknet.", "Eine Schnur wird um den Rand gebunden."] },
      { type: "order", q: "Fahrradschlauch flicken: richtige Reihenfolge?", items: ["Das Rad wird ausgebaut.", "Der Schlauch wird herausgezogen.", "Das Loch wird im Wasser gesucht.", "Die Stelle wird aufgeraut.", "Die Lösung wird aufgetragen.", "Der Flicken wird aufgedrückt.", "Der Reifen wird aufgepumpt."] },
      { type: "order", q: "Palatschinken: richtige Reihenfolge?", items: ["Mehl, Milch und Eier werden verrührt.", "Der Teig wird zehn Minuten zur Seite gestellt.", "Etwas Öl wird in der Pfanne erhitzt.", "Ein Schöpfer Teig wird eingegossen.", "Die Palatschinke wird gewendet.", "Sie wird mit Marmelade bestrichen und eingerollt."] },
      { type: "order", q: "Nudeln kochen: richtige Reihenfolge?", items: ["Wasser wird in einem Topf aufgekocht.", "Das Wasser wird gesalzen.", "Die Nudeln werden hineingegeben.", "Sie werden etwa zehn Minuten gekocht.", "Die Nudeln werden abgegossen."] },
    ]
  };

  BUILTIN.push({
    id: "deutsch", name: "Deutsch", test: "2026-12-14", testName: "2. Schularbeit",
    tests: [{ name: "2. Schularbeit", date: "2026-12-14" }],
    topics: [tPassiv, tPart, tWW, tSatz, tAufbau, tOrder]
  });
})();
