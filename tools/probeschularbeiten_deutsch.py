#!/usr/bin/env python3
"""Erzeugt 4 Probeschularbeiten Deutsch (Vorgangsbeschreibung im Passiv, 2. SA am 14.12.).
Danach: node tools/pdf.js deutsch  -> Probeschularbeit-Deutsch-1..4.pdf
Aufbau: Teil A Passiv-Check (10 Min.), Teil B Vorgangsbeschreibung (40 Min.),
danach Lösungen, Musteraufsatz und Bewertungsraster für die Eltern."""
import html, math, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
# gleiches Druck-Design wie die Englisch-Probeschularbeiten
CSS = re.search(r'CSS = """(.*?)"""', (ROOT / "tools/probeschularbeiten.py").read_text(), re.S).group(1)
CSS += """
.notes{border:1.5px dashed var(--line);border-radius:8px;padding:8px 12px;font-size:10.5pt;margin-bottom:8px}
.notes h3{font-size:11.5pt;margin-bottom:4px}
.notes ul{margin:0;padding-left:18px}
.cols{display:grid;grid-template-columns:1fr 1.6fr;gap:10px}
.model{border:1.5px solid var(--accent);border-radius:8px;padding:10px 14px;font-size:11pt}
.model h3{font-size:13pt;margin:0 0 4px}
.model p{margin:0 0 6px}
.raster td:last-child{white-space:nowrap}
"""

def blank(kind=""): return f'<span class="blank {kind}"></span>'
def ol(items, cls="", start=1):
    return f'<ol class="{cls}" start="{start}">' + "".join(f"<li>{i}</li>" for i in items) + "</ol>"
def task(no, title, pts, body):
    p = f'<span class="pts">___ / {pts} P</span>' if pts else ""
    return f'<section class="task"><h2><span>{no} {title}</span>{p}</h2>{body}</section>'

TOTAL = 40
def scale_table():
    rows, upper = [], TOTAL
    for name, f in [("Sehr gut", .91), ("Gut", .80), ("Befriedigend", .64), ("Genügend", .50)]:
        lo = math.ceil(TOTAL * f - 1e-9)
        rows.append(f"<tr><td>{name}</td><td>{lo}–{upper} Punkte</td></tr>"); upper = lo - 1
    rows.append(f"<tr><td>Nicht genügend</td><td>0–{upper} Punkte</td></tr>")
    return '<table class="scale"><tr><th>Note</th><th>Punkte</th></tr>' + "".join(rows) + "</table>"

RASTER = """<table class="scale raster"><tr><th>Bereich</th><th>Darauf achten</th><th>Punkte</th></tr>
<tr><td>Inhalt</td><td>Alle Arbeitsschritte vorhanden, in der richtigen Reihenfolge, genau und nachvollziehbar. Zutaten/Material vollständig mit Mengen.</td><td>___ / 8</td></tr>
<tr><td>Aufbau</td><td>Überschrift · Einleitung (Was? Wie lange? Für wie viele?) · Zutaten-/Materialliste · Hauptteil in Absätzen · Schluss (Tipp, Servieren, Wunsch).</td><td>___ / 6</td></tr>
<tr><td>Passiv &amp; Ausdruck</td><td>Durchgehend Passiv (wird/werden + Partizip II), kein „ich/du/man“. Abwechslungsreiche Satzanfänge (zuerst, danach, anschließend, sobald, inzwischen, zum Schluss). Genaue Verben (verrühren, unterheben, bestreichen statt „machen“). Präsens.</td><td>___ / 8</td></tr>
<tr><td>Sprachrichtigkeit</td><td>Rechtschreibung (Groß-/Kleinschreibung, Partizipien), Grammatik (wird/werden passend zu Einzahl/Mehrzahl), Satzzeichen (Beistrich bei sobald, damit, bis, wenn).</td><td>___ / 8</td></tr>
</table>"""

def page(n, t):
    passiv = ol([f"{s}<br>{blank('l')}" for s, _ in t["passiv"]])
    part = ol([f"{v} → {blank()}" for v, _ in t["partizip"]], "grid2", 7)
    notes = "<ul>" + "".join(f"<li>{x}</li>" for x in t["notes"]) + "</ul>"
    mat = "<ul>" + "".join(f"<li>{x}</li>" for x in t["material"]) + "</ul>"
    sol_a = ol([f'<span class="sol">{a}</span>' for _, a in t["passiv"]]) + ol([f'{v} → <span class="sol">{a}</span>' for v, a in t["partizip"]], "grid2", 7)
    model = "".join(f"<p>{p}</p>" for p in t["model"])
    return f"""<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Probeschularbeit Deutsch {n}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;600;700&family=Barlow+Condensed:wght@600;700&display=swap">
<style>{CSS}</style></head>
<body><main class="wrap">
<div class="noprint"><button onclick="print()">Drucken</button> <a href="eltern.html">Zur Elternansicht</a></div>
<div class="head"><div><h1>Probeschularbeit Deutsch {n}</h1><div class="sub">2. Schularbeit · 3. Klasse · Vorgangsbeschreibung im Passiv</div></div>
<div class="sub" style="text-align:right">{html.escape(t["kind"])} · 50 Minuten<br>Gesamt: ___ / {TOTAL} Punkte</div></div>
<div class="fields"><div>Name</div><div>Datum</div><div>Note</div></div>
<div class="info">Teil A: ca. 10 Minuten · Teil B: ca. 40 Minuten. Denk an: <b>Passiv</b> = wird/werden + Partizip II („Die Eier <b>werden</b> <b>getrennt</b>.“) · kein „ich“, „du“ oder „man“ · Präsens · Reihenfolge einhalten · abwechslungsreiche Satzanfänge.</div>
<div class="part">Teil A · Passiv-Check</div>
{task(1, "Schreib die Sätze im Passiv.", 6, passiv)}
{task(2, "Wie lautet das Partizip II?", 4, part)}
<div class="pagebreak"></div>
<div class="part">Teil B · Vorgangsbeschreibung</div>
{task(3, html.escape(t["title"]), 30, f'<p>{t["task"]}</p><div class="cols"><div class="notes"><h3>{t["mat_title"]}</h3>{mat}</div><div class="notes"><h3>Notizzettel (Arbeitsschritte)</h3>{notes}</div></div><p class="crit">Schreib eine passende Überschrift, eine Einleitung, die {t["mat_title"].split(" ")[0]}-Liste, den Hauptteil in Absätzen und einen Schluss. Länge: ca. 180–250 Wörter.</p>')}
<div class="lines">{'<div class="line"></div>' * 14}</div>
<div class="pagebreak"></div>
<div class="lines">{'<div class="line"></div>' * 27}</div>
<div class="pagebreak"></div>
<div class="head"><div><h1>Lösungen · Probeschularbeit Deutsch {n}</h1><div class="sub">Für Eltern zum Korrigieren</div></div><div class="sub" style="text-align:right">{TOTAL} Punkte</div></div>
{task(1, "Passiv (je 1 P – wird/werden muss zur Einzahl/Mehrzahl passen)", 6, sol_a)}
<section class="task"><h2><span>3 Musteraufsatz</span></h2><div class="model"><h3>{t["model_title"]}</h3>{model}</div></section>
<section class="task"><h2><span>Bewertungsraster Teil B</span></h2>{RASTER}</section>
<section class="task"><h2><span>Notenschlüssel (Teil A + B)</span></h2>{scale_table()}
<p class="crit">Häufige Fehler: „man“ statt Passiv · Zeitwechsel ins Präteritum („wurde“) · „wird“ bei Mehrzahl („Die Eier wird …“) · immer gleicher Satzanfang („Dann … Dann …“) · Partizip falsch („geschneidet“ statt geschnitten).</p></section>
</main></body></html>"""

T = [
 dict(kind="Kochrezept", title="Beschreibe, wie ein Kaiserschmarrn zubereitet wird.",
  task="Deine Klasse gestaltet ein Kochbuch mit österreichischen Lieblingsgerichten. Beschreibe mit Hilfe des Notizzettels, wie ein Kaiserschmarrn für vier Personen zubereitet wird. Verwende das <b>Passiv</b>.",
  mat_title="Zutaten (4 Personen)", material=["4 Eier", "250 ml Milch", "150 g glattes Mehl", "1 Packung Vanillezucker, 1 Prise Salz", "2 EL Kristallzucker", "30 g Rosinen (nach Wunsch)", "40 g Butter", "Staubzucker zum Bestreuen"],
  notes=["Eier trennen", "Dotter mit Milch, Mehl, Vanillezucker und Salz glatt rühren", "Eiklar mit Kristallzucker zu steifem Schnee schlagen", "Schnee vorsichtig unter den Teig heben", "Butter in einer großen Pfanne erhitzen", "Teig eingießen, Rosinen darüberstreuen", "bei mittlerer Hitze backen, bis die Unterseite goldbraun ist", "vierteln und wenden", "mit zwei Gabeln in Stücke reißen", "mit Staubzucker bestreuen, mit Zwetschkenröster servieren"],
  passiv=[("Man schält die Äpfel.", "Die Äpfel werden geschält."), ("Man schneidet das Brot in Scheiben.", "Das Brot wird in Scheiben geschnitten."), ("Man gibt den Zucker dazu.", "Der Zucker wird dazugegeben."), ("Man bestreicht das Blech mit Butter.", "Das Blech wird mit Butter bestrichen."), ("Man heizt das Backrohr auf 180 °C vor.", "Das Backrohr wird auf 180 °C vorgeheizt."), ("Man muss die Butter langsam schmelzen. (mit „muss“!)", "Die Butter muss langsam geschmolzen werden.")],
  partizip=[("backen", "gebacken"), ("rühren", "gerührt"), ("schneiden", "geschnitten"), ("schlagen", "geschlagen")],
  model_title="Flaumiger Kaiserschmarrn",
  model=["Der Kaiserschmarrn ist eine der bekanntesten österreichischen Mehlspeisen. Er wird in etwa 30 Minuten zubereitet und reicht für vier Personen.",
         "<i>Zutaten: 4 Eier, 250 ml Milch, 150 g glattes Mehl, 1 Packung Vanillezucker, 1 Prise Salz, 2 EL Kristallzucker, 30 g Rosinen, 40 g Butter, Staubzucker</i>",
         "Zuerst werden die Eier getrennt. Die Dotter werden mit der Milch, dem Mehl, dem Vanillezucker und einer Prise Salz zu einem glatten Teig verrührt. Danach wird das Eiklar mit dem Kristallzucker zu steifem Schnee geschlagen. Der Schnee wird vorsichtig unter den Teig gehoben, damit die Masse schön flaumig bleibt.",
         "Anschließend wird die Butter in einer großen Pfanne erhitzt. Sobald die Butter schäumt, wird der Teig eingegossen und die Rosinen werden darübergestreut. Der Teig wird bei mittlerer Hitze so lange gebacken, bis die Unterseite goldbraun ist. Nun wird er geviertelt und vorsichtig gewendet. Mit zwei Gabeln wird der Schmarrn in kleine Stücke gerissen und noch kurz fertig gebacken.",
         "Zum Schluss wird der Kaiserschmarrn mit Staubzucker bestreut. Am besten schmeckt er, wenn er sofort mit Zwetschkenröster oder Apfelmus serviert wird. Gutes Gelingen!"]),
 dict(kind="Bastelanleitung", title="Beschreibe, wie ein Windlicht aus einem Marmeladeglas gebastelt wird.",
  task="Für den Adventmarkt eurer Schule werden Geschenke gebastelt. Schreib für die Bastelecke eine genaue Anleitung, wie ein Windlicht aus einem leeren Marmeladeglas hergestellt wird. Verwende das <b>Passiv</b>.",
  mat_title="Material", material=["1 leeres Marmeladeglas", "Transparentpapier in mehreren Farben", "Bastelleim (oder Kleister)", "1 breiter Pinsel", "Schere, Bleistift", "ca. 50 cm Juteschnur", "1 Teelicht"],
  notes=["Glas waschen, Etikett entfernen", "Transparentpapier in kleine Stücke reißen", "nach Wunsch Sterne aufzeichnen und ausschneiden", "Glas außen stückweise mit Leim bestreichen", "Papierstücke aufkleben, leicht überlappen", "ganzes Glas bekleben", "zum Schluss dünne Schicht Leim darüberstreichen", "ca. 2 Stunden trocknen lassen", "Juteschnur um den Glasrand binden, Schleife", "Teelicht hineinstellen, mit Erwachsenen anzünden"],
  passiv=[("Man reißt das Papier in kleine Stücke.", "Das Papier wird in kleine Stücke gerissen."), ("Man streicht den Leim auf.", "Der Leim wird aufgestrichen."), ("Man wäscht die Gläser.", "Die Gläser werden gewaschen."), ("Man bindet die Schnur um das Glas.", "Die Schnur wird um das Glas gebunden."), ("Man stellt die Kerzen hinein.", "Die Kerzen werden hineingestellt."), ("Man muss das Glas zwei Stunden trocknen lassen. (mit „muss“!)", "Das Glas muss zwei Stunden getrocknet werden.")],
  partizip=[("reißen", "gerissen"), ("binden", "gebunden"), ("streichen", "gestrichen"), ("kleben", "geklebt")],
  model_title="Ein leuchtendes Windlicht aus dem Marmeladeglas",
  model=["In der Adventzeit sorgt ein selbst gebasteltes Windlicht für gemütliches Licht. Es wird aus einfachen Materialien hergestellt und ist in etwa einer Stunde fertig. Dazu kommt noch die Zeit zum Trocknen.",
         "<i>Material: 1 leeres Marmeladeglas, buntes Transparentpapier, Bastelleim, 1 breiter Pinsel, Schere, Bleistift, ca. 50 cm Juteschnur, 1 Teelicht</i>",
         "Zuerst wird das Glas gründlich gewaschen und das Etikett wird entfernt. Danach wird das Transparentpapier in kleine Stücke gerissen. Wahlweise können auch kleine Sterne aufgezeichnet und ausgeschnitten werden.",
         "Anschließend wird ein Teil des Glases außen mit Bastelleim bestrichen. Die Papierstücke werden auf die feuchte Stelle geklebt, wobei sie sich ein wenig überlappen sollen. Auf diese Weise wird nach und nach das ganze Glas beklebt. Sobald kein Glas mehr durchscheint, wird noch eine dünne Schicht Leim darübergestrichen. Dadurch werden die Papierstücke gut festgehalten und das Windlicht glänzt schön. Nun wird das Glas etwa zwei Stunden lang zum Trocknen beiseitegestellt.",
         "Zum Schluss wird eine Juteschnur um den Glasrand gebunden und zu einer Schleife geknüpft. Ein Teelicht wird hineingestellt und – am besten gemeinsam mit einem Erwachsenen – angezündet. Fertig ist ein stimmungsvolles Geschenk!"]),
 dict(kind="Kochrezept", title="Beschreibe, wie Vanillekipferl gebacken werden.",
  task="Deine Oma möchte heuer zum ersten Mal Vanillekipferl backen und bittet dich um eine genaue Anleitung. Beschreibe mit Hilfe des Notizzettels, wie die Kekse gebacken werden. Verwende das <b>Passiv</b>.",
  mat_title="Zutaten (ca. 60 Stück)", material=["280 g glattes Mehl", "210 g kalte Butter", "70 g Zucker", "100 g geriebene Mandeln", "1 Prise Salz", "zum Wälzen: 100 g Staubzucker und 2 Packungen Vanillezucker"],
  notes=["Mehl, Mandeln, Zucker und Salz mischen", "kalte Butter in Stücke schneiden und dazugeben", "rasch zu einem glatten Teig kneten", "Teig in Frischhaltefolie wickeln, 30 Min. kühl stellen", "Backrohr auf 180 °C vorheizen, Blech mit Backpapier auslegen", "Teig zu fingerdicken Rollen formen", "kleine Stücke abschneiden, zu Kipferln biegen", "auf das Blech legen, ca. 12 Min. hellgelb backen", "Staubzucker und Vanillezucker mischen", "Kipferl noch warm darin wälzen"],
  passiv=[("Man knetet den Teig.", "Der Teig wird geknetet."), ("Man legt das Blech mit Backpapier aus.", "Das Blech wird mit Backpapier ausgelegt."), ("Man wälzt die Kipferl im Zucker.", "Die Kipferl werden im Zucker gewälzt."), ("Man reibt die Nüsse.", "Die Nüsse werden gerieben."), ("Man gießt die Milch dazu.", "Die Milch wird dazugegossen."), ("Man muss die Kekse in einer Dose aufbewahren. (mit „muss“!)", "Die Kekse müssen in einer Dose aufbewahrt werden.")],
  partizip=[("kneten", "geknetet"), ("reiben", "gerieben"), ("gießen", "gegossen"), ("formen", "geformt")],
  model_title="Zarte Vanillekipferl",
  model=["Vanillekipferl gehören in Österreich zu den beliebtesten Weihnachtskeksen. Aus diesem Rezept werden ungefähr 60 Stück gemacht. Die Zubereitung dauert etwa eine Stunde.",
         "<i>Zutaten: 280 g glattes Mehl, 210 g kalte Butter, 70 g Zucker, 100 g geriebene Mandeln, 1 Prise Salz, 100 g Staubzucker, 2 Packungen Vanillezucker</i>",
         "Zuerst werden das Mehl, die geriebenen Mandeln, der Zucker und eine Prise Salz in einer Schüssel vermischt. Danach wird die kalte Butter in kleine Stücke geschnitten und dazugegeben. Alles wird rasch zu einem glatten Teig geknetet. Der Teig wird in Frischhaltefolie gewickelt und für 30 Minuten in den Kühlschrank gelegt.",
         "In der Zwischenzeit wird das Backrohr auf 180 °C vorgeheizt und ein Backblech mit Backpapier ausgelegt. Anschließend wird der Teig zu fingerdicken Rollen geformt. Von den Rollen werden kleine Stücke abgeschnitten, die zu Kipferln gebogen werden. Die Kipferl werden mit etwas Abstand auf das Blech gelegt und etwa zwölf Minuten lang gebacken, bis sie hellgelb sind.",
         "Zum Schluss werden der Staubzucker und der Vanillezucker vermischt. Die Kipferl werden noch warm vorsichtig darin gewälzt, weil sie sonst leicht brechen. In einer Keksdose bleiben sie mehrere Wochen frisch. Frohe Weihnachten!"]),
 dict(kind="Arbeitsanleitung", title="Beschreibe, wie ein Fahrradschlauch geflickt wird.",
  task="In eurer Schülerzeitung gibt es die Rubrik „Selbst gemacht“. Beschreibe mit Hilfe des Notizzettels, wie ein Loch in einem Fahrradschlauch geflickt wird. Verwende das <b>Passiv</b>.",
  mat_title="Material", material=["Flickzeug (Flicken, Vulkanisierlösung, Schleifpapier)", "2 Reifenheber", "Luftpumpe", "Kübel mit Wasser", "Kreide", "Tuch zum Abtrocknen"],
  notes=["Rad ausbauen (Schnellspanner öffnen)", "restliche Luft auslassen", "Reifen mit Reifenhebern vom Felgenrand hebeln", "Schlauch herausziehen", "Schlauch etwas aufpumpen, in Wasser halten → Bläschen zeigen das Loch", "Stelle mit Kreide markieren, abtrocknen", "Stelle mit Schleifpapier aufrauen", "Vulkanisierlösung auftragen, ca. 3 Min. warten", "Flicken fest aufdrücken", "Schlauch einlegen, Reifen auf die Felge drücken, aufpumpen, Rad einbauen"],
  passiv=[("Man pumpt den Reifen auf.", "Der Reifen wird aufgepumpt."), ("Man sucht das Loch.", "Das Loch wird gesucht."), ("Man drückt den Flicken fest an.", "Der Flicken wird fest angedrückt."), ("Man zieht die Schläuche heraus.", "Die Schläuche werden herausgezogen."), ("Man baut das Rad wieder ein.", "Das Rad wird wieder eingebaut."), ("Man muss die Stelle gut abtrocknen. (mit „muss“!)", "Die Stelle muss gut abgetrocknet werden.")],
  partizip=[("ziehen", "gezogen"), ("tragen", "getragen"), ("finden", "gefunden"), ("drücken", "gedrückt")],
  model_title="So wird ein Fahrradschlauch geflickt",
  model=["Ein Loch im Fahrradschlauch ist ärgerlich, aber es kann ganz einfach selbst repariert werden. Dafür werden etwa 30 Minuten und ein Flickzeug benötigt.",
         "<i>Material: Flickzeug (Flicken, Vulkanisierlösung, Schleifpapier), 2 Reifenheber, Luftpumpe, Kübel mit Wasser, Kreide, Tuch</i>",
         "Zuerst wird das Rad ausgebaut. Dazu wird der Schnellspanner geöffnet. Danach wird die restliche Luft aus dem Schlauch gelassen. Mit zwei Reifenhebern wird der Reifen an einer Seite vom Felgenrand gehebelt und der Schlauch wird vorsichtig herausgezogen.",
         "Um das Loch zu finden, wird der Schlauch ein wenig aufgepumpt und Stück für Stück in einen Kübel mit Wasser gehalten. Dort, wo kleine Luftbläschen aufsteigen, ist das Loch. Diese Stelle wird mit Kreide markiert und gut abgetrocknet. Anschließend wird sie mit Schleifpapier aufgeraut. Danach wird eine dünne Schicht Vulkanisierlösung aufgetragen. Nach etwa drei Minuten wird der Flicken fest auf die Stelle gedrückt.",
         "Zum Schluss wird der Schlauch wieder eingelegt und der Reifen wird zurück auf die Felge gedrückt. Der Reifen wird aufgepumpt und das Rad wird eingebaut. Vor der ersten Fahrt sollte noch geprüft werden, ob die Luft hält. Gute Fahrt!"]),
]

for n, t in enumerate(T, 1):
    (ROOT / f"probeschularbeit-deutsch-{n}.html").write_text(page(n, t), encoding="utf-8")
    print("geschrieben:", f"probeschularbeit-deutsch-{n}.html")
