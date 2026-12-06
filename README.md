# Touchdown Lernapp

Lern-App im Flag-Football-Stil: Karteikarten (Huddle), Quiz-Drives bis zum Touchdown und Two-Minute Drill.

- Biologie (Evolution & Erdzeitalter) ist fest eingebaut.
- Weitere Fächer lassen sich in der App über „+ Fach hinzufügen“ anlegen.
- Fortschritt und eigene Fächer werden im Browser des Geräts gespeichert.
- **Archiv:** 3 Tage nach einem Test oder einer Schularbeit wandert das Fach automatisch in den Archiv-Ordner (`archive.js`, wie in Emmas App). Dort bleibt es spielbar, in der Elternansicht steht es zugeklappt unter „Archiv“.

Die ganze App steckt in `index.html` und läuft über GitHub Pages.
- **Englisch (2. Schularbeit 2.12.):** Stoff in `content-englisch.js` (Unit 3 + 4), mit Schreibspiel zum Eintippen.
- **Probeschularbeiten:** `Probeschularbeit-Englisch-1.pdf` und `-2.pdf` (je 50 Min., mit Lösungen, Notenschlüssel und Hörtext zum Vorlesen), verlinkt in der Elternansicht. Neu erzeugen: `python3 tools/probeschularbeiten.py && node tools/pdf.js`.
- **Updates:** Vor jedem Hochladen `python3 tools/version.py` ausführen. Die App vergleicht beim Öffnen ihre Version mit `version.json` und lädt sich bei einer neuen Version selbst frisch (umgeht den Handy-Cache).
- **Deutsch (2. Schularbeit 14.12.):** 4 Probeschularbeiten zur Vorgangsbeschreibung im Passiv (`Probeschularbeit-Deutsch-1..4.pdf`). Neu erzeugen: `python3 tools/probeschularbeiten_deutsch.py && node tools/pdf.js deutsch`.
