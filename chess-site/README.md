# Schachübung – Trainingsbrett

Eine kleine, vollständig statische Schach-Übungsseite: Vollständiges Schachregelwerk
(Rochade, En passant, Umwandlung, Matt/Patt/Remis-Erkennung), zwei Spieler am gleichen
Gerät, inklusive Zugliste, erbeuteter Figuren und Materialstand.

**Läuft komplett lokal im Browser** – keine Serveranfrage, kein Account, keine
Daten werden hochgeladen. Die Spiellogik kommt von der Open-Source-Bibliothek
[chess.js](https://github.com/jhlywa/chess.js) (MIT-Lizenz, in `vendor/` mitgeliefert).

## Veröffentlichung

Die Seite liegt als Unterordner im Repo und wird automatisch mit auf GitHub Pages
veröffentlicht (Workflow `.github/workflows/deploy-pages.yml`):

- **Adresse:** https://serotoninen.github.io/I-Map/chess-site/
- Die Seite ist eine `*.github.io`-Domain – für Schulen praktisch nie gesperrt.

## Lokal testen

```bash
cd chess-site
python3 -m http.server 8000
# dann http://localhost:8000/ öffnen
```

## Aufbau

- `index.html` – Struktur und Lern-Erklärungstext
- `styles.css` – Anpassung (Brett-Farben, Optik)
- `app.js` – Spiellogik und Interaktion
- `vendor/chess.js` – die Spielregeln-Bibliothek (nicht verändern)
