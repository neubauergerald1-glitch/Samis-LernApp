#!/usr/bin/env python3
"""Setzt eine neue App-Version (vor jedem Hochladen ausführen: python3 tools/version.py).
Die App vergleicht beim Öffnen ihre Version mit version.json und lädt sich bei Bedarf neu."""
import json, pathlib, re, datetime
root = pathlib.Path(__file__).resolve().parent.parent
v = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
(root / "version.json").write_text(json.dumps({"v": v}) + "\n")
for name in ["index.html", "eltern.html"]:
    p = root / name
    s = p.read_text(encoding="utf-8")
    s = re.sub(r'((?:src|href)="(?:app\.css|content\.js|content-englisch\.js|content-deutsch\.js|archive\.js))(?:\?v=[^"]*)?"', rf'\1?v={v}"', s)
    s = re.sub(r'const APP_VERSION = "[^"]*";', f'const APP_VERSION = "{v}";', s)
    p.write_text(s, encoding="utf-8")
print("Version", v)
