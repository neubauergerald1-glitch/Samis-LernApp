/* =========================================================
   ENGLISCH – 2. Schularbeit am 2.12.2026 (Unit 3 + 4)
   Stoff laut Zettel vom 25.11.: Listening, Vocabulary U3+4,
   Grammar (past simple/continuous, adjectives, time linkers),
   Texte (holiday email, recommendation email, description).
   Quelle: Workbook S. 20–37, Student's Book S. 24–41.
   ========================================================= */
(function () {
  // Varianten einer englischen Vokabel, die beim Eintippen auch gelten
  const variants = en => {
    const v = new Set([en, en.replace(/\(([^)]*)\)/g, "$1"), en.replace(/\s*\([^)]*\)/g, "")]);
    [...v].forEach(x => v.add(x.replace(/\b(sb\.|sth\.)\s*/g, "").replace(/\s+/g, " ").trim()));
    return [...v].filter(Boolean);
  };
  const first = en => en.replace(/^to /, "").replace(/^\(/, "")[0];
  // Vokabelliste [englisch, deutsch, Beispielsatz] -> Karteikarten + Quiz
  function vocab(list) {
    const n = list.length;
    const cards = list.map(([en, de, ex]) => ({ q: en, a: de + (ex ? " · " + ex : "") }));
    const quiz = [];
    list.forEach(([en, de], i) => {
      quiz.push({ type: "write", q: `Wie heißt das auf Englisch? „${de}“`, a: variants(en), hint: `Tipp: beginnt mit „${first(en)}…“` });
      if (i % 2 === 0) {
        const opts = [de];
        for (const k of [3, 7, 11, 5, 9]) { const o = list[(i + k) % n][1]; if (!opts.includes(o) && opts.length < 4) opts.push(o); }
        quiz.push({ type: "mc", q: `Was bedeutet „${en}“?`, options: opts, correct: 0 });
      }
    });
    return { cards, quiz };
  }

  /* ---------- Vokabeln ---------- */
  const U3_TRAVEL = [
    ["to get to (the airport)", "(zum Flughafen) kommen, ankommen", "She gets to the airport at about 6.10 a.m."],
    ["to take off", "abheben, starten (Flugzeug)", "The plane takes off at 7.30 a.m."],
    ["to get on (a plane)", "(in ein Flugzeug) einsteigen", "She gets on the plane at 6.50 a.m."],
    ["to fly (back)", "(zurück)fliegen", "After a rest in Munich, she flies back."],
    ["to get off (the plane)", "(aus dem Flugzeug) aussteigen", "She gets off the plane at about 3 p.m."],
    ["to suffer from altitude sickness", "an Höhenkrankheit leiden", "Mum suffered from altitude sickness on the mountain."],
    ["to land", "landen", "The plane lands at about 9 a.m."],
    ["it takes (an hour)", "es dauert (eine Stunde)", "The journey takes about an hour and a half."],
    ["to get into (a car)", "(in ein Auto) einsteigen", "She gets into her car."],
    ["to rent (a car)", "(ein Auto) mieten", "We're going to rent a car for the weekend."],
    ["to get out of (the car)", "(aus dem Auto) aussteigen", "She gets out of the car at about 5 p.m."],
    ["to drive (home)", "(nach Hause) fahren", "She drives home."],
    ["to set off (for work)", "(zur Arbeit) aufbrechen, losfahren", "Minnie sets off for work at about 5.30 a.m."],
    ["to work on (a blog)", "an (einem Blog) arbeiten", "Every evening, I work on my blog."],
    ["to get close to (nature)", "(der Natur) nahekommen", "I wanted to get close to nature."],
    ["to sleep in a tent", "in einem Zelt schlafen", "Last night, we slept in a tent."],
    ["to escape (the midday heat)", "(der Mittagshitze) entkommen", "We stayed under a tree to escape the midday heat."],
    ["to cross (a river)", "(einen Fluss) überqueren", "We used a fallen tree to cross the river."],
    ["to meet up with (people)", "sich mit (Leuten) treffen", "I met up with my best friend after school."],
    ["to go up to (3,500 metres)", "auf (3.500 Meter) hinaufgehen", "The train goes up to the top of the mountain."],
    ["to meet (interesting people)", "(interessante Leute) kennenlernen, treffen", "We met some really interesting people on our holidays."]
  ];
  const U3_MORE = [
    ["to become", "werden", "His feet hurt so badly that walking became difficult."],
    ["curious", "neugierig", "Reading about all these places makes me curious."],
    ["decision", "Entscheidung", "Starting to travel was the best decision in his life."],
    ["experience", "Erfahrung, Erlebnis", "And in China he had a very painful experience."],
    ["to explore", "erkunden, erforschen", "He started to explore the streets of London."],
    ["journey", "Reise", "His first journey took him to France."],
    ["on foot", "zu Fuß", "He crossed Zanzibar and Tasmania on foot."],
    ["painful", "schmerzhaft", "Getting attacked by wasps can be very painful."],
    ["to reach", "(er)reichen", "He became the first blind person to reach the top of Mount Vesuvius."],
    ["to sail", "segeln", "He got on board of a ship to sail across the Atlantic."],
    ["traveller", "Reisender, Reisende", "James Holman was a record traveller."],
    ["lonely", "einsam", "Holman found his first journey to France lonely."],
    ["to criticise", "kritisieren", "She criticised the Europeans."],
    ["explorer", "Entdecker, Entdeckerin", "She was a great female explorer in the 19th century."],
    ["even though", "obwohl", "Even though my bike is old, I still like it."],
    ["hut", "Hütte", "She lived with the people in their huts."],
    ["to turn out", "sich herausstellen", "The Fang turned out to be quite friendly."],
    ["wilderness", "Wildnis", "In the wilderness she looked like a lady."],
    ["to behave", "sich verhalten", "You should behave well in other countries."],
    ["all in all", "alles in allem", "All in all, we had a great time."],
    ["awake", "wach", "By the time we got back, we felt really awake."],
    ["pretty", "ziemlich (pretty cold)", "The lake was pretty cold."],
    ["unfortunately", "leider", "Unfortunately, all good things come to an end."],
    ["departure", "Abflug, Abfahrt", "The check-in is two hours before departure."],
    ["flight", "Flug", "There's another flight to London at 3 p.m."],
    ["to make a reservation", "eine Reservierung vornehmen", "I want to make a reservation for dinner tonight."],
    ["to note", "beachten, feststellen", "Please note that you have to check in early."],
    ["to fix (sth.)", "(etw.) beheben, reparieren", "It took him exactly one minute to fix the problem."],
    ["thirsty", "durstig", "I felt really thirsty so I asked for a glass of water."],
    ["impossible", "unmöglich", "It was impossible to get some sleep."],
    ["recently", "vor Kurzem, kürzlich", "Your family went for a short holiday recently."],
    ["to get lost", "sich verirren", "We got lost on the way."],
    ["to get to know (sb./sth.)", "(jdn./etw.) näher kennenlernen", "I want to get to know the countryside."],
    ["to promise", "versprechen", "I'll call you tomorrow, I promise."],
    ["to recommend", "empfehlen", "I can recommend some very interesting books."],
    ["occasionally", "gelegentlich", "Occasionally he got a beautiful bright day."],
    ["to be suspicious of", "misstrauisch sein gegenüber", "Why was the man suspicious of Will?"]
  ];
  const U4_ADJ = [
    ["elegant", "elegant", "Swans are one of the most elegant of all birds."],
    ["aggressive", "aggressiv, angriffslustig", "Don't touch that dog. It's very aggressive and might attack you."],
    ["dangerous", "gefährlich", "It's a very dangerous part of town."],
    ["poisonous", "giftig", "Don't drink that! It's poisonous."],
    ["cuddly", "knuddelig, zum Kuscheln", "Her dog is so cuddly. I just want to hold it in my arms."],
    ["furry", "pelzig, flauschig (mit viel Fell)", "His rabbit's got a lot of hair. It's very furry."],
    ["stunning", "atemberaubend, umwerfend schön", "That bird is bright red, yellow and blue. It's absolutely stunning."],
    ["deadly", "tödlich", "That snake is deadly. One bite and it kills you."],
    ["cute", "süß, niedlich", "Look at that animal. It's cute!"]
  ];
  const U4_MORE = [
    ["cub", "(Bären-)Junges", "A baby bear is called a 'cub'."],
    ["Good luck!", "Viel Glück!", ""],
    ["polar bear", "Eisbär", "There are 3,000 polar bears on the Svalbard Islands in Norway."],
    ["adorable", "bezaubernd, liebenswert", "The baby seal's parents are not as adorable."],
    ["bite", "Biss", "A bite from a slow loris can be deadly."],
    ["to cause", "verursachen", "One bite can cause a lot of pain."],
    ["poison", "Gift", "The slow loris produces a poison to protect its young."],
    ["rabies", "Tollwut", "Chipmunks can spread diseases like rabies."],
    ["seal", "Robbe", "Everyone loves a baby leopard seal."],
    ["swan", "Schwan", "Swans are commonly found on lakes and rivers."],
    ["to bite (off)", "(ab)beißen", "His lizard tried to bite my finger off."],
    ["lizard", "Eidechse", "Dave's got a new lizard as a pet."],
    ["to chase away", "verjagen", "He managed to chase the big fish away."],
    ["to complain", "sich beschweren", "She smiles a lot and never complains."],
    ["injury", "Verletzung", "Charlie saw that his daughter had terrible injuries."],
    ["to lift", "(auf)heben", "He tried to lift the girl out."],
    ["to pull down", "hinunterziehen", "The shark was pulling Paige down into the water."],
    ["to accept", "akzeptieren", "Paige tries to accept her situation."],
    ["immediately", "sofort", "Why didn't they go back to the café immediately?"],
    ["to advise against (sth.)", "von etw. abraten, vor etw. warnen", "I would advise against swimming out too far."],
    ["to bleed", "bluten", "The great white shark lets people bleed to death."],
    ["death", "Tod", ""],
    ["to defend", "verteidigen", "Sharks attack to defend their territory."],
    ["to mistake (sth.) for (sth.)", "etw. mit etw. verwechseln", "They mistake humans for seals or sea lions."],
    ["on average", "durchschnittlich, im Durchschnitt", "They only kill one person every eight years on average."],
    ["scuba diver", "Sporttaucher, Sporttaucherin", "Swimmers are in more danger than a scuba diver."],
    ["shape", "Form", "From below, the shape of a swimmer can look like a seal."],
    ["to suppose", "vermuten, annehmen", "I suppose so."],
    ["to take care", "aufpassen, sich hüten", "People should take care when they go swimming."],
    ["victim", "Opfer", ""],
    ["to communicate", "kommunizieren", "Troodons can communicate."],
    ["audience", "Publikum", "There are different ways to reach an audience."],
    ["environment", "Umwelt", "Foxes are a part of our environment."],
    ["Hands off!", "Finger weg!", ""],
    ["to inform", "informieren", "You need to inform the public."],
    ["to lock (sb.) up", "(jdn.) einsperren", "You should lock up the chickens at night."],
    ["politician", "Politiker, Politikerin", ""],
    ["fin", "Flosse", "Their fins are used for medicine."],
    ["endangered", "gefährdet, vom Aussterben bedroht", "The mako shark is an endangered animal."]
  ];

  const t1 = vocab(U3_TRAVEL), t2 = vocab(U3_MORE), t3 = vocab(U4_ADJ), t4 = vocab(U4_MORE);

  // Zusatzübungen Travelling
  t1.quiz.push(
    { type: "mc", q: "We're going to rent …", options: ["a car for the weekend.", "in a tent.", "the river.", "altitude sickness."], correct: 0 },
    { type: "mc", q: "I felt ill at the top of the mountain as I got …", options: ["altitude sickness.", "the midday heat.", "a car.", "on my blog."], correct: 0 },
    { type: "mc", q: "We stayed under a tree to escape …", options: ["the midday heat.", "the river.", "a tent.", "interesting people."], correct: 0 },
    { type: "mc", q: "Das Flugzeug hebt um 7.30 Uhr ab.", options: ["The plane takes off at 7.30 a.m.", "The plane gets off at 7.30 a.m.", "The plane sets off at 7.30 a.m.", "The plane lands at 7.30 a.m."], correct: 0 },
    { type: "write", q: "Frank ___ ___ for work at 8.00 a.m. (losfahren)", a: ["sets off"] },
    { type: "write", q: "He gets ___ his bike. (aufs Rad steigen)", a: ["on"] },
    { type: "write", q: "He ___ ___ the underground station at 8.10 a.m. (ankommen)", a: ["gets to"] },
    { type: "write", q: "His train journey ___ about 50 minutes. (dauern)", a: ["takes"] },
    { type: "write", q: "He gets ___ the train at around 9.05 a.m. (aussteigen)", a: ["off"] },
    { type: "write", q: "She gets ___ ___ the car at about 5 p.m. (aussteigen aus dem Auto)", a: ["out of"] },
    { type: "write", q: "Yesterday we ___ up to Machu Picchu. (went / met / slept)", a: ["went"] },
    { type: "order", q: "Minnie the pilot: Bring ihren Tag in die richtige Reihenfolge.", items: ["She sets off for work.", "She gets into her car.", "She gets to the airport.", "She gets on the plane.", "The plane takes off.", "The plane lands in Munich.", "She flies back.", "She drives home."] },
    { type: "order", q: "Isaac's journey to school: richtige Reihenfolge?", items: ["Isaac sets off at 6.30 a.m.", "He gets into his dad's car.", "He gets to the station at 7 a.m.", "He gets on the train at 7.10 a.m.", "He gets off the train at 8 a.m.", "He walks to school."] }
  );
  // Zusatzübungen Adjektive
  t3.quiz.push(
    { type: "mc", q: "That snake is ___. One bite and it kills you.", options: ["deadly", "furry", "stunning", "cuddly"], correct: 0 },
    { type: "mc", q: "Her dog is so ___. I just want to hold it in my arms.", options: ["cuddly", "aggressive", "elegant", "poisonous"], correct: 0 },
    { type: "mc", q: "Dave wore a beautiful suit and tie to the party. He looked very ___.", options: ["elegant", "furry", "poisonous", "deadly"], correct: 0 },
    { type: "mc", q: "Don't touch that dog. It's very ___ and might attack you.", options: ["aggressive", "stunning", "cute", "furry"], correct: 0 },
    { type: "write", q: "Buchstabensalat: tuce", a: ["cute"] },
    { type: "write", q: "Buchstabensalat: ungintsn", a: ["stunning"] },
    { type: "write", q: "Buchstabensalat: osaendgru", a: ["dangerous"] },
    { type: "write", q: "Buchstabensalat: oopssioun", a: ["poisonous"] },
    { type: "write", q: "Buchstabensalat: gsrevasige", a: ["aggressive"] },
    { type: "write", q: "Buchstabensalat: dlycud", a: ["cuddly"] },
    { type: "tf", q: "„deadly“ ist ein positives Adjektiv.", answer: false, explain: "Negativ: aggressive, dangerous, poisonous, deadly. Positiv: elegant, cuddly, furry, stunning, cute." },
    { type: "mc", q: "Wort-Betonung: Welches Wort wird wie „CROcodile“ betont (1. Silbe)?", options: ["dangerous", "amazing", "exciting", "fantastic"], correct: 0, explain: "Wie crocodile: ambulance, dangerous, horrible, hospital, scientist. Wie expensive: amazing, exciting, fantastic." }
  );

  /* ---------- Grammatik ---------- */
  const IRR = [["go", "went"], ["get", "got"], ["meet", "met"], ["sleep", "slept"], ["take", "took"], ["see", "saw"], ["fly", "flew"], ["ride", "rode"], ["find", "found"], ["lose", "lost"], ["feel", "felt"], ["leave", "left"], ["buy", "bought"], ["eat", "ate"], ["hear", "heard"], ["spend", "spent"], ["wake", "woke"], ["think", "thought"], ["drive", "drove"], ["swim", "swam"], ["write", "wrote"], ["come", "came"], ["know", "knew"], ["speak", "spoke"], ["catch", "caught"], ["bring", "brought"], ["teach", "taught"], ["fall", "fell"], ["become", "became"], ["throw", "threw"], ["begin", "began"], ["give", "gave"], ["put", "put"], ["stand", "stood"], ["hurt", "hurt"]];
  const tPast = {
    id: "g-past", name: "Grammar: Past simple & past continuous",
    cards: [
      { q: "Past simple – wann verwende ich es?", a: "Für abgeschlossene Handlungen in der Vergangenheit, oft mit yesterday, last week, two days ago, in 2019. Auch für Handlungen nacheinander: He put up his tent, ate and went to sleep." },
      { q: "Past simple – wie bilde ich es?", a: "Regelmäßig: Verb + -ed (play → played, stop → stopped, study → studied). Unregelmäßig: 2. Form lernen (go → went). Verneinung: didn't + Grundform (I didn't go). Frage: Did + Grundform (Did you go?)." },
      { q: "Past continuous – wann verwende ich es?", a: "Für eine Handlung, die gerade im Gange war (Hintergrund): At 8 o'clock I was watching TV. Paige and the others were having fun …" },
      { q: "Past continuous – wie bilde ich es?", a: "was/were + Verb-ing: I was reading, they were playing. Verneinung: wasn't/weren't + -ing. Frage: Was he sleeping? What were you doing?" },
      { q: "Beide Zeiten zusammen", a: "Eine lange Handlung (past continuous) wird von einer kurzen (past simple) unterbrochen: While she was resting in her tent, she heard a noise. I was reading when the lights went out." },
      { q: "Fragen nach dem unterstrichenen Satzteil", a: "Fragewort + did + Person + Grundform: We visited Rome. → Where did you go? Fragt man nach der Person, die etwas tut (Subjekt), KEIN did: Tom called. → Who called? Past continuous: She was reading. → What was she doing?" },
      { q: "Wichtige unregelmäßige Verben", a: IRR.slice(0, 20).map(([a, b]) => a + " – " + b).join(", ") }
    ],
    quiz: [
      ...IRR.map(([a, b]) => ({ type: "write", q: `Past simple von „${a}“?`, a: [b] })),
      { type: "write", q: "Yesterday we ___ (go) up to Machu Picchu.", a: ["went"] },
      { type: "write", q: "While I ___ (read) my book, the lights went out.", a: ["was reading"] },
      { type: "write", q: "While we were having breakfast, we ___ (watch) TV.", a: ["were watching"] },
      { type: "write", q: "He ___ (fly) down to Punta Arenas in the south of Chile.", a: ["flew"] },
      { type: "write", q: "Will ___ (not / know) much Spanish.", a: ["didn't know", "did not know"] },
      { type: "write", q: "At 10 p.m. last night I ___ (sleep).", a: ["was sleeping"] },
      { type: "write", q: "They ___ (play) football when it started to rain.", a: ["were playing"] },
      { type: "write", q: "When I came home, my sister ___ (cook) dinner.", a: ["was cooking"] },
      { type: "write", q: "I ___ (lose) my keys while I was getting off the bus.", a: ["lost"] },
      { type: "write", q: "Paige and the others ___ (have) fun when she suddenly stepped on something.", a: ["were having"] },
      { type: "write", q: "James Holman ___ (never / give up).", a: ["never gave up"] },
      { type: "write", q: "We ___ (not / go) swimming on two mornings.", a: ["didn't go", "did not go"] },
      { type: "mc", q: "I ___ TV when the phone rang.", options: ["was watching", "watched", "were watching", "watch"], correct: 0 },
      { type: "mc", q: "___ you see the snake yesterday?", options: ["Did", "Were", "Was", "Do"], correct: 0 },
      { type: "mc", q: "What ___ you doing at 8 o'clock yesterday evening?", options: ["were", "did", "was", "are"], correct: 0 },
      { type: "mc", q: "Frage nach [ ]: We went to [Peru] last summer.", options: ["Where did you go last summer?", "Where did you went last summer?", "Where you went last summer?", "Where were you go last summer?"], correct: 0 },
      { type: "mc", q: "Frage nach [ ]: Will cycled [for 15 hours] each day.", options: ["How long did Will cycle each day?", "How long did Will cycled each day?", "How long Will cycled each day?", "How many did Will cycle each day?"], correct: 0 },
      { type: "mc", q: "Frage nach [ ]: [Mary Kingsley] wrote two bestsellers.", options: ["Who wrote two bestsellers?", "Who did write two bestsellers?", "Who did wrote two bestsellers?", "What wrote two bestsellers?"], correct: 0, explain: "Frage nach dem Subjekt (wer tut etwas?) → kein did." },
      { type: "mc", q: "Frage nach [ ]: She was reading [a book] at 9 p.m.", options: ["What was she reading at 9 p.m.?", "What did she reading at 9 p.m.?", "What was she read at 9 p.m.?", "What she was reading at 9 p.m.?"], correct: 0 },
      { type: "mc", q: "Frage nach [ ]: Will stayed with the couple [for a few days].", options: ["How long did Will stay with the couple?", "How long Will stayed with the couple?", "How long did Will stayed with the couple?", "When did Will stays with the couple?"], correct: 0 },
      { type: "mc", q: "Frage nach [ ]: The man pointed a gun at Will [because people were taking his sheep].", options: ["Why did the man point a gun at Will?", "Why the man pointed a gun at Will?", "Why did the man pointed a gun at Will?", "Why was the man point a gun at Will?"], correct: 0 },
      { type: "mc", q: "Frage nach [ ]: We met [some lovely people] in Peru.", options: ["Who did you meet in Peru?", "Who met you in Peru?", "Who did you met in Peru?", "Who you met in Peru?"], correct: 0 },
      { type: "mc", q: "Frage nach [ ]: At 8 o'clock I [was watching TV].", options: ["What were you doing at 8 o'clock?", "What did you do at 8 o'clock?", "What were you do at 8 o'clock?", "What you were doing at 8 o'clock?"], correct: 0 },
      { type: "mc", q: "Frage nach [ ]: Mary Kingsley was born [in 1862].", options: ["When was Mary Kingsley born?", "When did Mary Kingsley born?", "When Mary Kingsley was born?", "Where was Mary Kingsley born?"], correct: 0 },
      { type: "tf", q: "„Did you went to Italy?“ ist richtig.", answer: false, explain: "Nach did steht die Grundform: Did you go to Italy?" }
    ]
  };

  const tLinkers = {
    id: "g-linkers", name: "Grammar: when, while, during … & take time",
    cards: [
      { q: "when / before / after", a: "when = als, wenn · before = bevor, vor · after = nachdem, nach. When some hippos blocked her way, she hit them with her umbrella. Mary returned to Africa before the war broke out. After her travels, Mary wrote two bestsellers." },
      { q: "while oder during?", a: "Beide = während. Nach WHILE kommt ein Verb (Satz): While she was resting in her tent, she heard a noise. Nach DURING kommt ein Nomen: During his lifetime, he travelled more than 400,000 km." },
      { q: "until / by the time", a: "until = bis: He stayed in the Royal Navy until 1810. by the time = bis (zu dem Zeitpunkt, als … schon): By the time he was 25, Holman was completely blind." },
      { q: "take time to do", a: "it + take + Person + Zeit + to do: It takes me twenty minutes to cycle there. It only took us an hour and a half to fly there. Formen: it takes / it took / it has taken / it will take." }
    ],
    quiz: [
      { type: "mc", q: "___ I was shutting my suitcase, it broke.", options: ["While", "During"], correct: 0 },
      { type: "mc", q: "___ the trip to the airport, we got lost.", options: ["During", "While"], correct: 0 },
      { type: "mc", q: "There was lots of turbulence ___ the flight.", options: ["during", "while"], correct: 0 },
      { type: "mc", q: "I dropped my cola ___ the meal and got my trousers all wet.", options: ["during", "while"], correct: 0 },
      { type: "mc", q: "The man in front started talking loudly ___ I was trying to get to sleep.", options: ["while", "during"], correct: 0 },
      { type: "mc", q: "A baby kept crying ___ the film.", options: ["during", "while"], correct: 0 },
      { type: "mc", q: "___ I was waiting at passport control, I discovered my passport was still on the plane.", options: ["While", "During"], correct: 0 },
      { type: "write", q: "We waited in our jeep ___ it was dark. (bis)", a: ["until"] },
      { type: "write", q: "We didn't go into the swimming pool ___ the storm.", a: ["during"] },
      { type: "write", q: "___ we were watching the storm, the lights suddenly went out.", a: ["while"] },
      { type: "write", q: "___ the lights came on again, the storm was finished. (bis zu dem Zeitpunkt, als …)", a: ["by the time"] },
      { type: "write", q: "When we travel to Brazil, we always watch the movie Rio ___ we leave. (bevor)", a: ["before"] },
      { type: "write", q: "___ the last day of term, my brother and I go to our grandparents' place. (nach)", a: ["after"] },
      { type: "write", q: "___ the driver heard that, he only said: 'Crazy man!' (als)", a: ["when"] },
      { type: "write", q: "He stayed in the Royal Navy ___ 1810.", a: ["until"] },
      { type: "write", q: "___ he was 25, Holman was completely blind. (bis zu dem Zeitpunkt)", a: ["by the time"] },
      { type: "write", q: "___ his lifetime, he travelled more than 400,000 km.", a: ["during"] },
      { type: "write", q: "I started looking for my keys at 8 p.m. It took me 20 minutes. I found them at ___.", a: ["8.20 p.m.", "8.20", "8:20", "8.20 pm"] },
      { type: "write", q: "Lucy went to bed at 10 p.m. It took her ten minutes to fall asleep. She was asleep at ___.", a: ["10.10 p.m.", "10.10", "10:10", "10.10 pm"] },
      { type: "write", q: "We started the race at 12 p.m. It took us four hours. We finished at ___.", a: ["4 p.m.", "4", "4 pm", "4.00 p.m."] },
      { type: "write", q: "So far it ___ (take) me years to find all the plants for my garden.", a: ["has taken"] },
      { type: "write", q: "Last year, it ___ (take) me two months to plant some rare flowers.", a: ["took"] },
      { type: "write", q: "Now it ___ (take) me half a day to water them all.", a: ["takes"] },
      { type: "write", q: "A storm is coming and it ___ (take) the storm ten minutes to destroy them.", a: ["will take"] },
      { type: "mc", q: "Ich brauche 20 Minuten in die Schule.", options: ["It takes me 20 minutes to get to school.", "I take 20 minutes for school.", "It needs me 20 minutes to get to school.", "It takes 20 minutes me to school."], correct: 0 },
      { type: "mc", q: "Wir brauchten eine Stunde, um dorthin zu fliegen.", options: ["It took us an hour to fly there.", "It takes us an hour to fly there.", "We took an hour for fly there.", "It took an hour us to fly there."], correct: 0 }
    ]
  };

  const COMP = [["old", "older", "the oldest"], ["big", "bigger", "the biggest"], ["hot", "hotter", "the hottest"], ["nice", "nicer", "the nicest"], ["funny", "funnier", "the funniest"], ["easy", "easier", "the easiest"], ["early", "earlier", "the earliest"], ["cute", "cuter", "the cutest"], ["loud", "louder", "the loudest"], ["interesting", "more interesting", "the most interesting"], ["dangerous", "more dangerous", "the most dangerous"], ["expensive", "more expensive", "the most expensive"], ["beautiful", "more beautiful", "the most beautiful"], ["good", "better", "the best"], ["bad", "worse", "the worst"], ["far", "further", "the furthest"], ["many", "more", "the most"], ["friendly", "friendlier", "the friendliest"], ["aggressive", "more aggressive", "the most aggressive"], ["pretty", "prettier", "the prettiest"]];
  const CARS = "Auto A: 160 km/h, Baujahr 2013, 3 m, Komfort ★★★, £8,000 · Auto B: 180 km/h, 1985, 4 m, ★★, £8,000 · Auto C: 200 km/h, 1967, 3 m, ★, £25,000.";
  const tComp = {
    id: "g-compare", name: "Grammar: Comparatives, superlatives, as … as",
    cards: [
      { q: "Kurze Adjektive steigern", a: "-er / the -est: old – older – the oldest. Endung -e: nice – nicer – the nicest. Mitlaut verdoppeln: big – bigger – the biggest, hot – hotter. -y wird -i: funny – funnier – the funniest, easy – easier, early – earlier." },
      { q: "Lange Adjektive steigern", a: "more / the most: interesting – more interesting – the most interesting; dangerous, expensive, beautiful, exciting, aggressive." },
      { q: "Unregelmäßige Steigerung", a: "good – better – the best · bad – worse – the worst · far – further – the furthest · many/much – more – the most." },
      { q: "Vergleich mit than", a: "Ungleich: Swans are more dangerous than other birds. Brian's spider is cooler than his snake. (NIE „as“ nach der Steigerungsform!)" },
      { q: "as … as / not as … as", a: "Gleich: Paige thinks sharks are as fascinating as other creatures. Nicht gleich: The parents are not as adorable as the young. Grundform zwischen as … as!" },
      { q: "much / nearly", a: "much verstärkt den Vergleich: Swans are much more dangerous than other birds. not nearly as … as = nicht annähernd so … wie: The parents are not nearly as adorable as the young." }
    ],
    quiz: [
      ...COMP.map(([a, c, s]) => ({ type: "write", q: `Comparative von „${a}“?`, a: [c] })),
      ...COMP.filter((_, i) => i % 2 === 0).map(([a, c, s]) => ({ type: "write", q: `Superlative von „${a}“ (mit the)?`, a: [s] })),
      { type: "write", q: "Sequels are never usually as ___ (good) as the first film in a series.", a: ["good"] },
      { type: "write", q: "Creed II was ___ (bad) film ever made.", a: ["the worst"] },
      { type: "write", q: "Spiderman is ___ (exciting) superhero film I've seen.", a: ["the most exciting"] },
      { type: "write", q: "I think that Shrek II is ___ (good) than Shrek.", a: ["better"] },
      { type: "write", q: "I think that it is ___ (funny), and the story is more interesting.", a: ["funnier"] },
      { type: "write", q: "I think Shrek II is ___ (great) animated film ever made.", a: ["the greatest"] },
      { type: "write", q: "The test was easier ___ last week's. (as / the / than)", a: ["than"] },
      { type: "write", q: "This is ___ best holiday I've ever had. (as / the / than)", a: ["the"] },
      { type: "write", q: "I'm good at tennis, but I'm not as good ___ you! (as / the / than)", a: ["as"] },
      { type: "mc", q: "Anna is older than Janet. = ?", options: ["Janet is not as old as Anna.", "Janet is not as older as Anna.", "Janet is not so old than Anna.", "Janet is younger as Anna."], correct: 0 },
      { type: "mc", q: "Squash is more exciting than tennis. = ?", options: ["Tennis is not as exciting as squash.", "Tennis is not as more exciting as squash.", "Tennis is more exciting as squash.", "Tennis is the most exciting than squash."], correct: 0 },
      { type: "mc", q: "Finland is not as hot as Greece. = ?", options: ["Greece is hotter than Finland.", "Greece is more hot than Finland.", "Greece is hotter as Finland.", "Greece is as hot than Finland."], correct: 0 },
      { type: "mc", q: "Romantic films are not nearly as exciting as fantasy films. = ?", options: ["Fantasy films are much more exciting than romantic films.", "Fantasy films are much more exciting as romantic films.", "Fantasy films are much excitinger than romantic films.", "Fantasy films are the most exciting than romantic films."], correct: 0 },
      { type: "mc", q: "The hotel in Edinburgh was much worse than the hotel in Glasgow. = ?", options: ["The hotel in Glasgow was much better than the hotel in Edinburgh.", "The hotel in Glasgow was much gooder than the hotel in Edinburgh.", "The hotel in Glasgow was much better as the hotel in Edinburgh.", "The hotel in Glasgow was the best than the hotel in Edinburgh."], correct: 0 },
      { type: "mc", q: "It's ___ dog I've ever seen.", options: ["the cutest", "cuter than", "the most cute", "as cute as"], correct: 0 },
      { type: "mc", q: "It tried to bite my finger off. It's ___ pet ever.", options: ["the most aggressive", "the aggressivest", "more aggressive", "most aggressive than"], correct: 0 },
      { type: "tf", q: CARS + " Stimmt: Car A is as expensive as car B.", answer: true },
      { type: "tf", q: CARS + " Stimmt: Car C is more expensive than car B but not as expensive as car A.", answer: false },
      { type: "tf", q: CARS + " Stimmt: Car B is older than car A but not as old as car C.", answer: true },
      { type: "tf", q: CARS + " Stimmt: Car A is the most uncomfortable.", answer: false, explain: "Auto A hat am meisten Komfort (★★★) – es ist the most comfortable." },
      { type: "tf", q: CARS + " Stimmt: Car C is the fastest.", answer: true }
    ]
  };

  /* ---------- Lesen ---------- */
  const tRead3 = {
    id: "read3", name: "Reading U3: Travellers & holidays",
    cards: [
      { q: "James Holman – the record traveller", a: "Blind, litt an Rheuma. Geboren 1786 in Exeter, mit 12 in der Royal Navy. Reiste mit Gehstock (tap-tap-tap) über 400.000 km: Frankreich, Italien (erster Blinder auf dem Vesuv), Brasilien, Südafrika, Ceylon, China (Wespen!). Being blind made him more curious." },
      { q: "Mary Kingsley – a Victorian lady in Africa", a: "Geboren 1862 in London, pflegte ihre Mutter, lernte allein. Nach dem Tod der Eltern (1891) reiste sie allein nach Afrika (1893, 1895). Leopard: Wasserkrug, Hippos: Schirm, Krokodil: Paddel. Besuchte die Fang, schrieb zwei Bestseller, kritisierte die Europäer. Starb 1900 an Typhus." },
      { q: "Celia – off on an adventure", a: "Radelt den TransAmerica Bicycle Trail (3.200 km geschafft, 3.580 km fehlen). Will der Natur nahekommen und interessante Leute treffen. Schwierig: Regen im Zelt, Mittagshitze, Höhenkrankheit. Verdient Geld mit ihrem Blog. Trifft ihren Freund in Oregon." },
      { q: "Will – an Argentinian adventure", a: "Nach der Uni ein Jahr mit Rad und Zelt von Punta Arenas (Süden Chiles) Richtung Kolumbien. 15 Stunden radeln pro Tag. Nachts Schüsse: ein Bauer mit Gewehr, weil Leute seine Schafe gestohlen hatten. „Amigo!“ – blieb ein paar Tage bei dem Paar." },
      { q: "Tony: A holiday at the lake / Amy: Sightseeing in Barcelona", a: "Tony: mit Freund Marty bei den Großeltern, wollte ein Wochenende bleiben, blieb über eine Woche; jeden Morgen schwimmen, Pilze suchen, fischen mit Opa, Fußball. Amy: Barcelona mit Eltern und Brüdern, Sagrada Familia, Güell Park, Straßenkünstler, Strand, Tapas." }
    ],
    quiz: [
      { type: "mc", q: "How far did James Holman travel during his lifetime?", options: ["More than 400,000 km", "About 40,000 km", "From London to Paris", "Around Europe only"], correct: 0 },
      { type: "mc", q: "What did James Holman use to help him walk?", options: ["A walking stick", "A horse", "A dog", "A bicycle"], correct: 0 },
      { type: "mc", q: "Holman said his blindness …", options: ["made him want to know more about the world.", "made sightseeing more enjoyable.", "helped him meet new people.", "stopped him from travelling."], correct: 0, explain: "„Being blind doesn't stop me … It makes me more curious.“" },
      { type: "mc", q: "Holman became the first blind person to …", options: ["reach the top of Mount Vesuvius.", "sail around Africa.", "fly to China.", "write a book."], correct: 0 },
      { type: "tf", q: "Mary Kingsley's father didn't spend much time in the house.", answer: true },
      { type: "tf", q: "Mary started travelling after her parents' deaths.", answer: true },
      { type: "tf", q: "Mary didn't like to meet the local people when she travelled.", answer: false, explain: "She lived with the people in their huts and ate their food." },
      { type: "mc", q: "What did Mary do when a crocodile tried to climb into her boat?", options: ["She hit it with her paddle.", "She threw a water jug at it.", "She hit it with her umbrella.", "She ran away."], correct: 0 },
      { type: "mc", q: "Why did Mary criticise the Europeans?", options: ["They destroyed so much of the African culture.", "They didn't want women to travel.", "They didn't buy her books.", "They were cannibals."], correct: 0 },
      { type: "mc", q: "How does Celia pay for her adventure?", options: ["With her blog – clicks make her money.", "Her parents pay.", "She works in hotels.", "A radio station pays her."], correct: 0 },
      { type: "tf", q: "Will went on his adventure with a friend.", answer: false, explain: "Just him, his bike and a tent." },
      { type: "tf", q: "Will took a plane to the top of South America.", answer: false, explain: "He flew down to Punta Arenas in the SOUTH of Chile." },
      { type: "mc", q: "What woke Will up in the middle of the night?", options: ["A loud sound – a gun", "A wild animal", "Rain on his tent", "A car"], correct: 0 },
      { type: "mc", q: "Why was the farmer suspicious of Will?", options: ["Will was on his land, and people had taken his sheep.", "Will spoke Spanish.", "Will was very loud.", "Will had a gun."], correct: 0 },
      { type: "mc", q: "How long did Will stay with his new friend?", options: ["A few days", "A year", "One night", "A month"], correct: 0 },
      { type: "mc", q: "Tony planned to stay for a weekend, but …", options: ["in the end they stayed for more than a week.", "it rained all the time.", "they went home after one day.", "they got lost."], correct: 0 },
      { type: "mc", q: "Why did Amy's family order a lot of tapas?", options: ["To share them and try lots of new things.", "Because they were cheap.", "Because Dad was very hungry.", "Because the restaurant was closing."], correct: 0 },
      { type: "mc", q: "Who didn't go into the water in Barcelona?", options: ["Dad", "Amy", "Josh", "Mum"], correct: 0 }
    ]
  };
  const tRead4 = {
    id: "read4", name: "Reading U4: Wild & dangerous animals",
    cards: [
      { q: "Cute but deadly", a: "Slow loris (süß, aber giftiger Biss), Pfeffer's flamboyant cuttlefish (8 cm, so giftig wie der Blaugeringelte Krake), leopard seal (so gefährlich wie ein Killerwal), poison dart frog (bunte Farben = Warnung), swan (aggressiv beim Nisten), Siberian chipmunk (überträgt Tollwut)." },
      { q: "Paige Winter – an amazing young person", a: "2.6.2019, Fort Macon Beach, North Carolina: Ein Bullenhai biss die 17-jährige Paige im trüben Wasser. Ihr Vater Charlie schlug den Hai mit den Fäusten weg. Sie verlor ein Bein und zwei Finger, blieb aber optimistisch – und ist nicht wütend auf Haie." },
      { q: "The truth about shark attacks (Gillian Hitchcock)", a: "Wissenschaftlerin am Californian Shark Institute. Rät davon ab, zu weit hinauszuschwimmen/surfen. Der gefürchtetste Hai: great white. Er lässt Opfer verbluten. Haie greifen an, um Futter zu bekommen oder ihr Revier zu verteidigen – und verwechseln Menschen mit Robben. Schwimmer/Schnorchler sind mehr in Gefahr als Taucher." },
      { q: "The Animal Olympics", a: "Gepard 112 km/h (Mensch 43). Puma springt über 7 m hoch, Känguru fast 13 m weit, Grashüpfer 75 cm, Floh 350-mal seine Körperlänge. Segelfisch 110 km/h, Elefant hebt über 300 kg, Ameise trägt das 50-Fache ihres Gewichts, Wanderfalke 386 km/h." },
      { q: "Film review: Troodon World", a: "Dr Lydia Russell reist mit einer Zeitmaschine 65 Millionen Jahre zurück und findet Troodons – klein, aber die gefährlichsten Fleischfresser, intelligent, können kommunizieren. Sie freunden sich mit Creta an; ein Asteroid könnte die Erde treffen. Bewertung: 5 Sterne." }
    ],
    quiz: [
      { type: "mc", q: "Cute but deadly: Which animal produces a poison to protect its young?", options: ["The slow loris", "The swan", "The leopard seal", "The chipmunk"], correct: 0 },
      { type: "mc", q: "Why are swans dangerous?", options: ["They are very aggressive when they are nesting.", "They are poisonous.", "They spread rabies.", "They bite off fingers."], correct: 0 },
      { type: "mc", q: "Why is it best to stay away from Siberian chipmunks?", options: ["They spread diseases like rabies.", "They are very aggressive.", "Their colours are a warning.", "They attack penguins."], correct: 0 },
      { type: "mc", q: "The colours of the poison dart frog are …", options: ["a warning.", "for hiding.", "only blue.", "cute and safe."], correct: 0 },
      { type: "mc", q: "Paige couldn't really see what was in the water because …", options: ["the water was dirty after heavy rain.", "there were too many people in it.", "there was so much blood.", "it was dark."], correct: 0 },
      { type: "mc", q: "The shark left after …", options: ["her father beat it with his fists.", "Paige's sister screamed.", "the air ambulance came.", "a few seconds."], correct: 0 },
      { type: "tf", q: "The first person to stop the bleeding was a young doctor at the hospital.", answer: false, explain: "It was one of the people on the beach." },
      { type: "tf", q: "Paige tries to accept her situation and she doesn't even feel angry about sharks.", answer: true },
      { type: "mc", q: "Why do sharks attack humans?", options: ["They mistake them for seals or sea lions.", "It is in their nature.", "Because of the noise humans make.", "They like human meat."], correct: 0 },
      { type: "mc", q: "Who is in more danger from sharks?", options: ["Swimmers and people snorkelling", "Scuba divers", "People on boats", "Fast swimmers"], correct: 0 },
      { type: "write", q: "Animal Olympics: Cheetahs can run at ___ km/h.", a: ["112"] },
      { type: "write", q: "Animal Olympics: Pumas can jump ___ m.", a: ["7"] },
      { type: "write", q: "Animal Olympics: Grasshoppers can jump ___ cm.", a: ["75"] },
      { type: "write", q: "Animal Olympics: The sailfish has a top speed of ___ km/h.", a: ["110"] },
      { type: "write", q: "Animal Olympics: Elephants can lift ___ kg.", a: ["300"] },
      { type: "write", q: "Animal Olympics: The peregrine falcon can reach speeds of ___ km/h.", a: ["386"] },
      { type: "tf", q: "Humans can jump more than 2.5 m in the air.", answer: false, explain: "The best human high jump is just under 2.5 m." },
      { type: "mc", q: "For its size, who is the true weightlifting champion?", options: ["The ant", "The elephant", "The flea", "The kangaroo"], correct: 0 },
      { type: "mc", q: "Troodon World: What did Dr Russell build?", options: ["A time machine", "A spaceship", "A dinosaur zoo", "A robot"], correct: 0 },
      { type: "mc", q: "Brown bears (Teen Talk): There are about ___ brown bears in Europe.", options: ["17,000", "22,000", "1,700", "170,000"], correct: 0 }
    ]
  };

  /* ---------- Schreiben & Sprechen ---------- */
  const tWrite = {
    id: "writing", name: "Writing & Speaking: Emails, recommendations, descriptions",
    cards: [
      { q: "Text 1: Email about a holiday experience (good/bad) – ca. 120 Wörter", a: "Hi …, / Dear …, · How are you? I'm writing to tell you about my holiday in … · Wo, wann, mit wem, wie gereist (by plane / car / train) · Was passiert ist – past simple + past continuous + time linkers (when, while, during, after, by the time) · Gefühl: It was the best holiday ever! / Unfortunately … / The worst thing was … · Write back soon! Love / Best wishes, Sami" },
      { q: "Bad holiday – nützliche Sätze", a: "It was the worst journey I've ever made. · Suddenly, we noticed … · There was a problem with … · We missed our flight/train. · It was impossible to … · We got lost. · We were all very angry/frustrated/sad because … · The next day, we …" },
      { q: "Text 2: Email recommendation (film / hotel / book) – ca. 120 Wörter", a: "Sag, was/wo es war → was toll war → empfehlen. Useful language: I (really) recommend … · You should (definitely) … · What you should do is … · Let me tell you that … · I suggest … · It's a must! · You (really) have to … · Try the … · Don't forget to …" },
      { q: "Beispiel: hotel recommendation (Amy)", a: "Hi Tony, We've just come back from Italy. We stayed at the Amorosa Hotel and it was absolutely beautiful. The rooms are large, the view is excellent and it wasn't expensive. I really recommend the hotel to you and your family. You should book soon. It's very popular. Ciao, Amy" },
      { q: "Text 3: Description of a person or animal – 80–100 Wörter", a: "Was ist es / wer ist es · Aussehen (big, tiny, furry, long tail, curly hair) · Eigenschaften (cute, cuddly, elegant, stunning, dangerous, aggressive, poisonous, deadly / friendly, funny, shy, clever) · Wo es lebt · Vergleiche: It's bigger than … / as fast as … / the cutest animal I know." },
      { q: "Fact file about an animal – Tipps", a: "Was es ist und wie es aussieht · wo es lebt · warum es gefährlich/gefährdet ist · was man tun kann · warum es dir wichtig ist. Bullet points einheitlich, höchstens EIN Rufzeichen (!) in Folge. Eigene Wörter verwenden." },
      { q: "Speaking: recommending & checking information", a: "Recommend: You have to go to … · You should definitely start there. · Don't forget to bring a camera. · I'd recommend the long way. Check: Did you say …? · So that's … · Is that correct?" },
      { q: "Checkliste vor dem Abgeben", a: "Wortanzahl ok? · Anrede + Schluss? · Alle Punkte der Aufgabe? · past simple bei Vergangenem (went, saw, got)? · Nach did die Grundform? · than (nicht as) nach Steigerung? · while + Satz, during + Nomen?" }
    ],
    quiz: [
      { type: "write", q: "Liam: Yes, we're ___ to Salvador in the State of Bahia.", a: ["going"] },
      { type: "write", q: "Sally: You ___ definitely try some of the local food.", a: ["should"] },
      { type: "write", q: "Sally: Well, you've ___ to try Moqueca.", a: ["got"] },
      { type: "write", q: "Liam: Did you ___ Moqueca?", a: ["say"] },
      { type: "write", q: "Sally: It's delicious and don't ___ to put some chilli sauce in it.", a: ["forget"] },
      { type: "write", q: "Liam: OK, Moqueca with chilli sauce, is that ___?", a: ["correct"] },
      { type: "write", q: "Sally: I ___ you get that from the street sellers.", a: ["recommend"] },
      { type: "write", q: "Liam: So ___ Moqueca and Vapata.", a: ["that's", "that is"] },
      { type: "write", q: "Kate: ___ ___ ___ Cuckmere Haven? (Hast du … gesagt?)", a: ["did you say"] },
      { type: "write", q: "Kate: ___ ___ right at the King's Head … (Also das heißt …)", a: ["so that's", "so that is"] },
      { type: "write", q: "Kate: And then right. ___ ___ ___? (Stimmt das?)", a: ["is that correct"] },
      { type: "order", q: "Ordne die Empfehlung: go / have / Cuckmere Haven / to / to / you", items: ["You", "have", "to", "go", "to", "Cuckmere Haven"] },
      { type: "order", q: "Ordne: camera / bring / don't / to / a / forget", items: ["Don't", "forget", "to", "bring", "a", "camera"] },
      { type: "order", q: "Dialog in die richtige Reihenfolge bringen (Kai & Isra).", items: ["Kai: We're going to London for the weekend.", "Isra: London! Lucky you. What are you going to do there?", "Kai: Well, I'm not sure. Have you got any ideas?", "Isra: The first thing you have to do is visit Buckingham Palace.", "Kai: Yes, I want to see the palace.", "Isra: After the palace you should definitely go on the London Eye."] },
      { type: "order", q: "Dialog in die richtige Reihenfolge bringen (Connor & Donna).", items: ["Connor: Have you seen the baby elephant at the zoo?", "Donna: No, I haven't. What's it like?", "Connor: It's so cute. It's the cutest animal there.", "Donna: Even cuter than the baby monkeys?", "Connor: The baby monkeys are as big as the adults now.", "Donna: Really? Last time I was there, they were tiny."] },
      { type: "mc", q: "Welcher Satz ist eine Empfehlung?", options: ["It's a must!", "I missed the bus.", "It was raining.", "Did you say Moqueca?"], correct: 0 },
      { type: "mc", q: "Welche Zeit verwendest du in einer Email über deinen letzten Urlaub hauptsächlich?", options: ["Past simple (we went, we saw)", "Present simple (we go, we see)", "Future (we will go)", "Nur Present continuous"], correct: 0 },
      { type: "mc", q: "Welcher Satz passt in eine Email über einen schlechten Urlaub?", options: ["Unfortunately, it rained every day and our room was dirty.", "You should definitely try the local food.", "The swan is one of the most elegant birds.", "It's a must!"], correct: 0 },
      { type: "mc", q: "Welche Adjektive beschreiben den Charakter einer Person?", options: ["friendly, funny, shy", "tall, slim, curly", "furry, long, tiny", "red, blue, green"], correct: 0 },
      { type: "mc", q: "Ein guter Schluss für eine Email an einen Freund:", options: ["Write back soon! Love, Sami", "Yours faithfully, Mr Sami", "The end.", "Goodbye forever!!!"], correct: 0 },
      { type: "tf", q: "In einem Text darf man mehrere Rufzeichen in Folge verwenden (Save the shark!!!).", answer: false, explain: "Language tip: never use more than one exclamation mark in a row." },
      { type: "mc", q: "Oscar: Have you seen Liam's new dog? – Fatima: Yes, I have. – Oscar: …", options: ["Isn't it cute? It's much cuter than his last dog.", "Because it doesn't like people touching it.", "Well, of course it barked at you.", "What do you mean, it tried to bite you?"], correct: 0 }
    ]
  };

  BUILTIN.push({
    id: "englisch", name: "Englisch", test: "2026-12-02", testName: "2. Schularbeit",
    tests: [{ name: "2. Schularbeit", date: "2026-12-02" }],
    topics: [
      { id: "u3-travel", name: "U3 Vocabulary: Travelling", cards: t1.cards, quiz: t1.quiz },
      { id: "u3-words", name: "U3 More words & phrases", cards: t2.cards, quiz: t2.quiz },
      { id: "u4-adj", name: "U4 Adjectives describing animals", cards: t3.cards, quiz: t3.quiz },
      { id: "u4-words", name: "U4 More words & phrases", cards: t4.cards, quiz: t4.quiz },
      tPast, tLinkers, tComp, tRead3, tRead4, tWrite
    ]
  });
})();
