#!/usr/bin/env python3
"""Erzeugt probeschularbeit-1.html und -2.html (2. Schularbeit Englisch, Unit 3+4).
Danach: node tools/pdf.js  -> Probeschularbeit-Englisch-1.pdf / -2.pdf
Aufbau wie in Emmas App: Aufgaben, dann Lösungen, Notenschlüssel und Hörtext."""
import html, math, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
e = html.escape

CSS = """
@page{size:A4;margin:14mm 15mm 14mm 15mm}
:root{--ink:#14221a;--muted:#55665b;--line:#b9c8bd;--accent:#1d5a33;--gold:#b8860b;--soft:#eef4ef;color-scheme:light}
*{box-sizing:border-box}
html,body{background:#fff;color:var(--ink)}
body{margin:0;font-family:"Barlow",system-ui,-apple-system,"Segoe UI",Arial,sans-serif;font-size:11.5pt;line-height:1.45}
.wrap{max-width:190mm;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:16px 32px}
h1,h2,h3{font-family:"Barlow Condensed","Arial Narrow",sans-serif;font-weight:700;margin:0}
h1{font-size:21pt;letter-spacing:.01em}
.head{display:grid;grid-template-columns:1fr auto;gap:8px 16px;align-items:end;border-bottom:3px solid var(--accent);padding-bottom:8px;margin-bottom:10px}
.head .sub{color:var(--muted);font-size:10.5pt}
.fields{display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px;margin:10px 0 14px}
.fields div{border-bottom:1.5px solid var(--ink);padding-top:14px;font-size:9.5pt;color:var(--muted)}
.info{background:var(--soft);border-radius:8px;padding:8px 12px;font-size:10pt;margin-bottom:12px}
.task{margin:0 0 13px}
.task h2{font-size:13pt;display:flex;justify-content:space-between;gap:12px;align-items:baseline;border-bottom:1px solid var(--line);padding-bottom:3px;margin-bottom:6px;break-after:avoid}
.task h2 .pts{font-family:"Barlow",sans-serif;font-size:10pt;font-weight:700;white-space:nowrap}
.part{break-after:avoid;font-family:"Barlow Condensed",sans-serif;font-weight:700;font-size:12pt;color:var(--accent);text-transform:uppercase;letter-spacing:.12em;margin:16px 0 6px}
ol{margin:0;padding-left:22px}
li{margin:4px 0;break-inside:avoid}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:2px 24px}
.blank{display:inline-block;min-width:34mm;border-bottom:1.2px dotted var(--ink);height:1.1em;vertical-align:baseline}
.blank.s{min-width:18mm}
.blank.l{min-width:100%;display:block;height:7mm}
.box{border:1.5px solid var(--line);border-radius:6px;padding:3px 8px;font-size:10.5pt;margin-bottom:6px;display:flex;flex-wrap:wrap;gap:4px 14px}
.tf{display:grid;grid-template-columns:1fr auto;gap:2px 14px}
.lines .line{border-bottom:1.2px dotted var(--ink);height:8.5mm}
.crit{font-size:9.5pt;color:var(--muted)}
.sol{color:var(--accent);font-weight:700}
.scale{width:100%;border-collapse:collapse;font-size:10pt;margin-top:6px}
.scale td,.scale th{border:1px solid var(--line);padding:3px 6px;text-align:left}
.script{border:1.5px solid var(--gold);border-radius:8px;padding:10px 12px;background:#fffaf0}
.pagebreak{break-before:page}
.noprint{margin:0 0 12px;display:flex;gap:14px;align-items:center}
.noprint button{font:inherit;font-weight:700;border:2px solid var(--accent);background:var(--accent);color:#fff;border-radius:999px;padding:8px 18px;cursor:pointer}
@media print{.noprint{display:none}.wrap{padding:0}}
"""

def blank(kind=""): return f'<span class="blank {kind}"></span>'

def task(no, title, pts, body):
    return f'<section class="task"><h2><span>{no} {title}</span><span class="pts">___ / {pts} P</span></h2>{body}</section>'

def ol(items, cls=""):
    return f'<ol class="{cls}">' + "".join(f"<li>{i}</li>" for i in items) + "</ol>"

def scale_table(total):
    rows = [("Sehr gut", .91), ("Gut", .80), ("Befriedigend", .64), ("Genügend", .50)]
    out, upper = [], total
    for name, f in rows:
        lo = math.ceil(total * f - 1e-9)
        out.append(f"<tr><td>{name}</td><td>{lo}–{upper} Punkte</td></tr>")
        upper = lo - 1
    out.append(f"<tr><td>Nicht genügend</td><td>0–{upper} Punkte</td></tr>")
    return '<table class="scale"><tr><th>Note</th><th>Punkte</th></tr>' + "".join(out) + "</table>"

def page(n, sections, solutions, script, script_questions_hint, total):
    return f"""<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Probeschularbeit {n}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;600;700&family=Barlow+Condensed:wght@600;700&display=swap">
<style>{CSS}</style></head>
<body><main class="wrap">
<div class="noprint"><button onclick="print()">Drucken</button> <a href="eltern.html">Zur Elternansicht</a></div>
<div class="head"><div><h1>Probeschularbeit Englisch {n}</h1><div class="sub">2. Schularbeit · 3. Klasse · Übungsversion</div></div>
<div class="sub" style="text-align:right">Unit 3 + 4 · 50 Minuten<br>Gesamt: ___ / {total} Punkte</div></div>
<div class="fields"><div>Name</div><div>Datum</div><div>Note</div></div>
<div class="info">Du hast 50 Minuten Zeit. <b>Aufgabe 1 (Listening) kommt zuerst:</b> Du hörst den Text zweimal. Lies vorher die Fragen. Denk an: past simple (went, saw, got) · nach <i>did</i> die Grundform · <i>than</i> nach der Steigerung · <i>while</i> + Satz, <i>during</i> + Nomen.</div>
{sections}
<div class="pagebreak"></div>
<div class="head"><div><h1>Lösungen · Probeschularbeit {n}</h1><div class="sub">Für Eltern zum Korrigieren</div></div><div class="sub" style="text-align:right">{total} Punkte</div></div>
{solutions}
<section class="task"><h2><span>Notenschlüssel</span></h2>{scale_table(total)}
<p class="crit">Schreibaufgabe (15 P): Inhalt – alle Punkte der Aufgabe, passende Länge (5) · Wortschatz – passende, abwechslungsreiche Wörter (4) · Grammatik – v. a. past simple, Steigerung, Satzbau (4) · Form – Anrede, Schluss, Absätze (2).</p></section>
<div class="pagebreak"></div>
<div class="head"><div><h1>Hörtext zu Aufgabe 1</h1><div class="sub">Zum Vorlesen durch Mama oder Papa</div></div></div>
<div class="info">{script_questions_hint}</div>
<div class="script">{script}</div>
</main></body></html>"""

# ------------------------------------------------------------------ Probeschularbeit 1
S1 = """<p><b>Lucy:</b> Hi, I'm Lucy. Last July my parents, my little brother Max and I went on holiday to Ireland.
We set off at five o'clock in the morning because our flight was at eight. It took us two hours to get to the airport.
While we were waiting at the check-in, Dad noticed that he didn't have his passport! He drove home again and came back just in time.</p>
<p>The flight took an hour and a half. In Dublin we rented a car and drove to a small village near the sea.
Our hotel was old but very nice, and the owner, Mrs O'Brien, cooked a fantastic breakfast every day.</p>
<p>On Wednesday we went on a boat trip. While we were watching some seals, it started to rain heavily and we all got wet.
But the best day was Friday. We climbed a mountain, and from the top we could see the sea.
All in all, it was a great holiday, and Max says Ireland is more beautiful than Spain!</p>"""

sec1 = '<div class="part">A · Listening</div>' + task(1, "Listen to Lucy. True or false? Then answer the questions.", 8,
    '<div class="tf">' + "".join(f"<span>{i}. {t}</span><span>T / F</span>" for i, t in enumerate([
        "Lucy went on holiday with her parents and her brother.",
        "Their flight was at five o'clock.",
        "Dad forgot his passport.",
        "They travelled around Ireland by train."], 1)) + "</div>" +
    ol([f"{q}<br>{blank('l')}" for q in [
        "How long did it take them to get to the airport?",
        "Who cooked breakfast every day?",
        "What were they watching when it started to rain?",
        "What did they do on Friday?"]]).replace("<ol", '<ol start="5"'))
sec1 += '<div class="part">B · Vocabulary</div>'
sec1 += task(2, "Write the English words.", 10, ol([f"{w} – {blank()}" for w in [
    "mieten", "überqueren", "landen", "Reise", "neugierig", "leider", "Entscheidung", "einsam", "verjagen", "Verletzung"]], "grid2"))
sec1 += task(3, "Complete with the words from the box.", 6,
    '<div class="box"><span>set off</span><span>get on</span><span>take off</span><span>gets out of</span><span>altitude sickness</span><span>midday heat</span></div>' +
    ol([f"We {blank()} for the airport at 5 a.m.", f"The plane will {blank()} in ten minutes.",
        f"Please {blank()} the bus at the back door.", f"At 3,500 metres, Mum suffered from {blank()}.",
        f"We stayed in the shade to escape the {blank()}.", f"She {blank()} the car and walks to the office."]))
sec1 += task(4, "Which adjective fits? Use each word once.", 6,
    '<div class="box"><span>deadly</span><span>furry</span><span>elegant</span><span>poisonous</span><span>cuddly</span><span>aggressive</span></div>' +
    ol([f"Don't eat those berries – they're {blank()}.", f"My teddy bear is soft and {blank()}.",
        f"Swans move so beautifully – they are {blank()} birds.", f"One bite from this snake can kill you – it's {blank()}.",
        f"The dog barks and attacks everyone – it's very {blank()}.", f"Our rabbit has got lots of soft hair – it's very {blank()}."]))
sec1 += '<div class="part">C · Grammar</div>'
sec1 += task(5, "Past simple or past continuous? Put the verbs in the correct form.", 10,
    f"""<p style="line-height:2.1">Last Saturday, I <b>(1)</b> {blank()} (go) to the zoo with my cousin. While we <b>(2)</b> {blank()} (look) at the monkeys,
    one of them <b>(3)</b> {blank()} (take) my cousin's cap! We <b>(4)</b> {blank()} (not / know) what to do. A zookeeper <b>(5)</b> {blank()} (come)
    and <b>(6)</b> {blank()} (help) us. At five o'clock it <b>(7)</b> {blank()} (rain), so we <b>(8)</b> {blank()} (run) to the café.
    When we <b>(9)</b> {blank()} (arrive) home, my mum <b>(10)</b> {blank()} (cook) dinner.</p>""")
sec1 += task(6, "Ask questions about the underlined words.", 5, ol([f"{s}<br>{blank('l')}" for s in [
    "We flew to <u>Spain</u> last summer.", "Tom was reading <u>a comic</u> at 9 o'clock.",
    "They stayed in Rome <u>for a week</u>.", "<u>Anna</u> found the keys.", "The bus left <u>at 7.30</u>."]]))
sec1 += task(7, "Complete with <i>when, while, during, until</i> or <i>by the time</i>. Use each once.", 5, ol([
    f"{blank()} the film, my phone rang.", f"{blank()} I was cooking, the cat jumped on the table.",
    f"We waited {blank()} the rain stopped.", f"{blank()} we got to the station, it was already dark.",
    f"{blank()} I saw the spider, I screamed."]))
sec1 += task(8, "Comparatives and superlatives", 8,
    "<p>a) Put in the correct form.</p>" + ol([f"A cheetah is {blank()} (fast) than a horse.", f"This is {blank()} (bad) day of my life!",
        f"Swans are {blank()} (dangerous) than ducks.", f"My dog is not as {blank()} (big) as yours.",
        f"Paris is {blank()} (beautiful) city I've ever seen.", f"Maths is {blank()} (easy) than English for me."]) +
    '<p>b) Rewrite the sentences so that they mean the same.</p><ol start="7">' +
    f"<li>Tom is taller than Ben. → Ben {blank('l')}</li><li>The red car is not as expensive as the blue car. → The blue car {blank('l')}</li></ol>")
sec1 += task(9, "take time to do", 3, ol([f"It {blank()} (take) me 20 minutes to get to school every day.",
    f"Yesterday it {blank()} (take) us three hours to drive to Vienna.",
    f"Translate: <i>Ich brauche fünf Minuten zum Frühstücken.</i><br>{blank('l')}"]))
sec1 += '<div class="pagebreak"></div><div class="part">D · Writing</div>'
sec1 += task(10, "Choose ONE task: A or B.", 15,
    """<p><b>A</b> · A holiday that went wrong. Write an email to a friend (about 120 words). Tell him/her:
    where you went and who was with you · how you travelled · what the problems were · how you felt.</p>
    <p><b>B</b> · Describe an animal (80–100 words). Use at least four of these adjectives: <i>cute, furry, dangerous, elegant, stunning, poisonous, cuddly, aggressive</i>.
    Say what it looks like, where it lives, why it is dangerous or cute, and compare it with another animal.</p>
    <div class="lines">""" + '<div class="line"></div>' * 18 + "</div>")

sol1 = task(1, "Listening", 8, ol(['<span class="sol">T</span>', '<span class="sol">F</span> (at eight)', '<span class="sol">T</span>',
    '<span class="sol">F</span> (they rented a car)', '<span class="sol">two hours</span>', '<span class="sol">Mrs O\'Brien (the owner of the hotel)</span>',
    '<span class="sol">(some) seals</span>', '<span class="sol">They climbed a mountain.</span>'], "grid2"))
sol1 += task(2, "Vocabulary", 10, ol([f'<span class="sol">{w}</span>' for w in ["(to) rent", "(to) cross", "(to) land", "journey", "curious",
    "unfortunately", "decision", "lonely", "(to) chase away", "injury"]], "grid2"))
sol1 += task(3, "Travelling", 6, ol([f'<span class="sol">{w}</span>' for w in ["set off", "take off", "get on", "altitude sickness", "midday heat", "gets out of"]], "grid2"))
sol1 += task(4, "Adjectives", 6, ol([f'<span class="sol">{w}</span>' for w in ["poisonous", "cuddly", "elegant", "deadly", "aggressive", "furry"]], "grid2"))
sol1 += task(5, "Past simple / continuous", 10, ol([f'<span class="sol">{w}</span>' for w in ["went", "were looking", "took", "didn't know", "came",
    "helped", "was raining", "ran", "arrived", "was cooking"]], "grid2"))
sol1 += task(6, "Questions (je 1 P, Wortstellung muss stimmen)", 5, ol([f'<span class="sol">{w}</span>' for w in ["Where did you fly last summer?",
    "What was Tom reading at 9 o'clock?", "How long did they stay in Rome?", "Who found the keys?", "When / What time did the bus leave?"]]))
sol1 += task(7, "Time linkers", 5, ol([f'<span class="sol">{w}</span>' for w in ["During", "While", "until", "By the time", "When"]], "grid2"))
sol1 += task(8, "Comparison", 8, ol([f'<span class="sol">{w}</span>' for w in ["faster", "the worst", "more dangerous", "big", "the most beautiful", "easier",
    "Ben is not as tall as Tom.", "The blue car is more expensive than the red car."]]))
sol1 += task(9, "take time", 3, ol([f'<span class="sol">{w}</span>' for w in ["takes", "took", "It takes me five minutes to eat (my) breakfast. / … to have breakfast."]]))

# ------------------------------------------------------------------ Probeschularbeit 2
S2 = """<p><b>Interviewer:</b> Welcome to Radio Wild. Today I'm talking to Josh, who works at a wildlife park in Scotland. Josh, which animal is the most dangerous in your park?</p>
<p><b>Josh:</b> People think it's the wolves, but actually it's the wild boar. They are much more aggressive than the wolves.</p>
<p><b>Interviewer:</b> And which animal do visitors love most?</p>
<p><b>Josh:</b> The red squirrels. They're tiny, furry and really cute. Children always want to stroke them, but they bite!</p>
<p><b>Interviewer:</b> How did you start working here?</p>
<p><b>Josh:</b> When I was fifteen, I came here on a school trip. While we were walking through the park, a baby deer came up to me. That was the moment I decided to work with animals.</p>
<p><b>Interviewer:</b> What do you do every day?</p>
<p><b>Josh:</b> I set off at six in the morning. It takes me forty minutes to get here by bike. First I feed the animals, then I clean their houses.</p>
<p><b>Interviewer:</b> Have you ever been in danger?</p>
<p><b>Josh:</b> Once, during a storm, a tree fell on the fence and two wolves escaped. It took us five hours to find them. By the time we caught them, it was dark.</p>
<p><b>Interviewer:</b> Wow. Thank you, Josh.</p>"""

sec2 = '<div class="part">A · Listening</div>' + task(1, "Listen to the interview with Josh. True or false? Then answer the questions.", 8,
    '<div class="tf">' + "".join(f"<span>{i}. {t}</span><span>T / F</span>" for i, t in enumerate([
        "Josh works at a zoo in London.", "The wild boar are more aggressive than the wolves.",
        "Red squirrels never bite.", "Josh goes to work by bike."], 1)) + "</div>" +
    ol([f"{q}<br>{blank('l')}" for q in ["How old was Josh when he came on the school trip?", "Which animal came up to him?",
        "What happened during the storm?", "How long did it take them to find the wolves?"]]).replace("<ol", '<ol start="5"'))
sec2 += '<div class="part">B · Vocabulary</div>'
sec2 += task(2, "Write the English words.", 10, ol([f"{w} – {blank()}" for w in [
    "einsteigen (ins Auto)", "Flug", "erkunden", "zu Fuß", "schmerzhaft", "sich verirren", "empfehlen", "verteidigen", "Umwelt", "sofort"]], "grid2"))
sec2 += task(3, "Circle the correct word.", 6, ol([
    "We used a fallen tree to <i>(cross / land / rent)</i> the river.", "I really need to <i>(work on / get off / set off)</i> my blog tonight.",
    "Last night we slept <i>(in / on / at)</i> a tent.", "The check-in is two hours before <i>(departure / journey / experience)</i>.",
    "It was <i>(impossible / painful / curious)</i> to sleep because of the noise.", "I'll call you tomorrow, I <i>(promise / suppose / behave)</i>."]))
sec2 += task(4, "Which adjective is it?", 6, ol([f"{d} – {blank()}" for d in [
    "so beautiful that you can't stop looking at it", "can kill you", "has got a lot of fur",
    "sweet and lovely, like a baby animal", "dangerous to eat or drink", "moves in a beautiful way"]]))
sec2 += '<div class="part">C · Grammar</div>'
sec2 += task(5, "Past simple or past continuous? Put the verbs in the correct form.", 10,
    f"""<p style="line-height:2.1">Last summer my friend Sam and I <b>(1)</b> {blank()} (cycle) along the Danube. On the first day we <b>(2)</b> {blank()} (ride) 80 km.
    In the evening, while we <b>(3)</b> {blank()} (put up) our tent, a big dog <b>(4)</b> {blank()} (run) towards us. We <b>(5)</b> {blank()} (be) scared,
    but it only <b>(6)</b> {blank()} (want) our sandwiches! The next day it <b>(7)</b> {blank()} (rain) all morning, so we <b>(8)</b> {blank()} (not / cycle) far.
    While Sam <b>(9)</b> {blank()} (repair) his bike, I <b>(10)</b> {blank()} (write) on my blog.</p>""")
sec2 += task(6, "Ask questions about the underlined words.", 5, ol([f"{s}<br>{blank('l')}" for s in [
    "Mary Kingsley travelled to Africa <u>in 1893</u>.", "Holman joined the Royal Navy <u>at the age of twelve</u>.",
    "<u>Paige's father</u> chased the shark away.", "Celia was cycling <u>across the USA</u>.",
    "They ate a lot of tapas <u>because they wanted to try new things</u>."]]))
sec2 += task(7, "Complete with <i>before, after, while, during</i> or <i>until</i>. Use each once.", 5, ol([
    f"I fell asleep {blank()} the lesson.", f"{blank()} we were swimming, it started to rain.", f"{blank()} breakfast, we went for a walk.",
    f"Wait here {blank()} I come back.", f"Wash your hands {blank()} you eat."]))
sec2 += task(8, "Comparatives and superlatives", 8,
    "<p>a) Put in the correct form.</p>" + ol([f"An elephant is {blank()} (heavy) than a hippo.", f"The cheetah is {blank()} (fast) animal on land.",
        f"A mouse is not as {blank()} (big) as a rat.", f"For me, spiders are {blank()} (scary) than snakes.",
        f"This is {blank()} (good) pizza in town.", f"Sharks are {blank()} (interesting) than goldfish."]) +
    '<p>b) Find the mistake and write the sentence correctly.</p><ol start="7">' +
    f"<li>My sister is more tall than me.<br>{blank('l')}</li><li>This film is more exciting as the book.<br>{blank('l')}</li></ol>")
sec2 += task(9, "take time to do", 3, ol([f"It {blank()} (take) me ten minutes to walk to the bus stop.",
    f"Last weekend it {blank()} (take) us two hours to climb the mountain.",
    f"Translate: <i>Wie lange brauchst du, um in die Schule zu kommen?</i><br>{blank('l')}"]))
sec2 += '<div class="pagebreak"></div><div class="part">D · Writing</div>'
sec2 += task(10, "Choose ONE task: A or B.", 15,
    """<p><b>A</b> · A recommendation. You recently saw a great film <u>or</u> stayed in a great hotel. Write an email to a friend (about 120 words):
    say what you saw / where you were · say what was great about it · recommend it (<i>You should …, I really recommend …, It's a must!</i>).</p>
    <p><b>B</b> · Describe a person you know well (80–100 words): what he/she looks like · what he/she is like (character) · what you do together.
    Use at least one comparison (<i>taller than, the funniest, as … as</i>).</p>
    <div class="lines">""" + '<div class="line"></div>' * 18 + "</div>")

sol2 = task(1, "Listening", 8, ol(['<span class="sol">F</span> (wildlife park in Scotland)', '<span class="sol">T</span>', '<span class="sol">F</span> (they bite)',
    '<span class="sol">T</span>', '<span class="sol">fifteen</span>', '<span class="sol">a baby deer</span>',
    '<span class="sol">A tree fell on the fence and two wolves escaped.</span>', '<span class="sol">five hours</span>'], "grid2"))
sol2 += task(2, "Vocabulary", 10, ol([f'<span class="sol">{w}</span>' for w in ["(to) get into", "flight", "(to) explore", "on foot", "painful",
    "(to) get lost", "(to) recommend", "(to) defend", "environment", "immediately"]], "grid2"))
sol2 += task(3, "Circle", 6, ol([f'<span class="sol">{w}</span>' for w in ["cross", "work on", "in", "departure", "impossible", "promise"]], "grid2"))
sol2 += task(4, "Adjectives", 6, ol([f'<span class="sol">{w}</span>' for w in ["stunning", "deadly", "furry", "cute", "poisonous", "elegant"]], "grid2"))
sol2 += task(5, "Past simple / continuous", 10, ol([f'<span class="sol">{w}</span>' for w in ["cycled", "rode", "were putting up", "ran", "were",
    "wanted", "rained (was raining)", "didn't cycle", "was repairing", "wrote / was writing"]], "grid2"))
sol2 += task(6, "Questions (je 1 P, Wortstellung muss stimmen)", 5, ol([f'<span class="sol">{w}</span>' for w in ["When did Mary Kingsley travel to Africa?",
    "How old was Holman when he joined the Royal Navy? / When did Holman join the Royal Navy?", "Who chased the shark away?",
    "Where was Celia cycling?", "Why did they eat a lot of tapas?"]]))
sol2 += task(7, "Time linkers", 5, ol([f'<span class="sol">{w}</span>' for w in ["during", "While", "After", "until", "before"]], "grid2"))
sol2 += task(8, "Comparison", 8, ol([f'<span class="sol">{w}</span>' for w in ["heavier", "the fastest", "big", "scarier", "the best", "more interesting",
    "My sister is taller than me.", "This film is more exciting than the book."]]))
sol2 += task(9, "take time", 3, ol([f'<span class="sol">{w}</span>' for w in ["takes", "took", "How long does it take you to get to school?"]]))

HINT = ("Lies den Text vor, bevor Sami mit den anderen Aufgaben beginnt: zuerst 1 Minute Zeit zum Durchlesen der Fragen geben, "
        "dann den Text <b>zweimal</b> langsam und deutlich vorlesen (wie bei der Schularbeit). Danach arbeitet Sami die restlichen Aufgaben selbstständig – insgesamt 50 Minuten.")

TOTAL = 76
for n, sec, sol, script in [(1, sec1, sol1, S1), (2, sec2, sol2, S2)]:
    (ROOT / f"probeschularbeit-{n}.html").write_text(page(n, sec, sol, script, HINT, TOTAL), encoding="utf-8")
    print("geschrieben:", f"probeschularbeit-{n}.html")
