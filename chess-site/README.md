# Schachübung – Trainingsbrett

Eine kleine, vollständig statische Schach-Übungsseite: Vollständiges Schachregelwerk
(Rochade, En passant, Umwandlung, Matt/Patt/Remis-Erkennung), zwei Spieler am gleichen
Gerät, inklusive Zugliste, erbeuteter Figuren und Materialstand. Außerdem kann man
gegen **Bots** spielen – mit gewähltem Elo (500 / 800 / 1000 / 1300) und zufällig
neu vergebenem Verhaltensstil (aggressiv, defensiv, ausgeglichen, chaotisch).

**Läuft komplett lokal im Browser** – keine Serveranfragen, kein Account, keine
Daten werden hochgeladen. Die Spiellogik kommt von der Open-Source-Bibliothek
[chess.js](https://github.com/jhlywa/chess.js) (MIT-Lizenz, in `vendor/` mitgeliefert).
Die Bots laufen mit dem localen [Stockfish.js](https://github.com/nmrugg/stockfish.js)
(GPLv3, Chess.com LLC, basierend auf dem offiziellen Stockfish) in einem Web Worker –
die Engine selbst wird mitgeliefert, es werden keine Rechenleistungen externer Server
verbraucht.

## Bots

- **Elo vor Spielbeginn auswählbar:** 500, 800, 1000 oder 1300 (Dropdown).
- **Verhaltensstil wird zufällig neu vergeben** zu Beginn jeder Partie:
  - *aggressiv* – bevorzugt Angriff und Schlag
  - *defensiv* – hält Material und sucht Sicherheit
  - *ausgeglichen* – spielt die beste Engine-Bewertung
  - *chaotisch* – wählt weitgehend wahllos
- Der Bot kann als **Weiß oder Schwarz** spielen.
- Die zugrundeliegende Engine (Stockfish) wird mitgeliefert; die Stärke wird per
  `UCI_LimitStrength`/`UCI_Elo` eingestellt, die Suchtiefe an den Elo-Level angepasst.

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
- `bots.js` – Bot-Steuerung (Stockfish-Worker, Elo, Verhaltensstil)
- `vendor/chess.js` – die Spielregeln-Bibliothek (nicht verändern)
- `vendor/stockfish.js` + `vendor/stockfish.wasm` – die Schach-Engine (nicht verändern)
