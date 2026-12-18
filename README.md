#  I Map – die kostenlose Liefer-Navigation

Eine schlanke, minimalistische Web-App fürs Handy (und PC), die genau das Problem löst, das Google Maps für Auslieferungen hat:

- **Nicht nur 8 Adressen:** Du kannst **20 und mehr Stopps** auf einmal eingeben (kein hartes Limit wie bei Google Maps).
- **Beste Reihenfolge statt 1 → 2 → 3:** Die App vergleicht die Fahrten zwischen *allen* Stopps und berechnet die schnellste Reihenfolge (oder die kürzeste Strecke). Sie zeigt dir sogar an, wie viel Zeit und Kilometer du dadurch sparst.
- **Adressen fotografieren statt tippen – jetzt vollautomatisch:** Nimm einfach so viele Fotos von Lieferscheinen/Paketen auf, wie du willst. Die App liest jedes Foto selbst (Texterkennung Deutsch), findet die Adresse(n) darauf – auch mehrere auf einem Foto, z. B. einer Liste –, sucht die genaue Position in der Karte und fügt sichere Treffer direkt als Stopps hinzu. Un­sichere Fälle zeigt sie dir zur Auswahl an; wenn ein Foto gar nicht erkannt wird, kannst du die Adresse dort wie bisher von Hand markieren. Absender-Adressen auf Etiketten werden erkannt und zugunsten der Empfänger-Adresse verworfen.
- **Echte Navigation:** Mit Pfeil-Anweisungen, Sprachausgabe, Ankunftszeit pro Stopp, „Geliefert“-Häkchen und automatischem Nachrouten, wenn du von der Strecke abweichst.
- **Geschwindigkeit immer sichtbar:** Großes GPS-Tempo (im Normalmodus als Badge, in der Navigation oben rechts) plus aktuelle Straße.
- **Haus finden:** Kartenansicht mit Hausnummern, Satellitenbild, und das Ziel-Gebäude wird orange umrandet, wenn die Kartendaten es kennen. Per Liste aufs Haus-Symbol tippen → Karte zoomt genau auf die Haustür.
- **Wie Google Maps beim Fahren:** Tempolimit-Schild neben dem Tacho (aus OpenStreetMap, wird rot bei Überschreitung) · Richtungspfeil/Folgemodus in der Navigation · detaillierte Wegbeschreibung mit allen Manövern (antippen = Karte springt dorthin) · Abfahrtszeit planen für exakte Ankunftszeiten · **Vorfall melden** (Baustelle, Sperrung, Stau, Unfall … – Symbol auf der Karte, bei Bedarf Alternativvorschlag) · **Unterwegs suchen** wie „Search along route“: Tankstelle, Raststätte, Parkplatz, Supermarkt, Bäckerei, Restaurant, Werkstatt oder Hotel mit 1 Tipp als nächsten Zwischenstopp einfügen · **ETA teilen** mit Live-Position · **Parkplatz merken** und später „Zum Auto zurück“ navigieren · **Offline-Karten** für die Route speichern (Service Worker + Kartenkacheln auf dem Gerät).
- **Baustellen erkennen:** Offizielle Meldungen der Autobahn GmbH (Baustellen, Sperrungen, Warnungen) auf den von deiner Route befahrenen Autobahnen werden als / auf der Karte markiert. Liegt eine Sperrung direkt auf deiner Route, schlägt die App die graue Alternativroute zum Umfahren vor (1 Tipp auf die Alternativlinie oder den Banner-Button).
- **100 % kostenlos, ohne Schlüssel/Account:** OpenStreetMap-Karten, OSRM-Routing, Nominatim-Adresssuche und die Autobahn-API sind öffentlich und kostenlos. Keine Werbung, kein Abo.

## So startest du die App

### Einfachste Variante (empfohlen): GitHub Pages – schon eingerichtet
Die App läuft dauerhaft unter:

**https://serotoninen.github.io/I-Map/**

So kommt sie auf den Home-Screen (einmalig):

1. Adresse oben auf dem **Handy** im Browser öffnen (Safari/Chrome).
2. **iPhone (Safari):** Teilen-Knopf (Quadrat mit Pfeil) → **„Zum Home-Bildschirm“** → Hinzufügen.
3. **Android (Chrome):** Menü ⋮ → **„App installieren“** bzw. **„Zum Startbildschirm hinzufügen“**.
4. Fertig – **I Map** liegt mit eigenem Icon wie eine normale App auf dem Homescreen und öffnet im Vollbild (standalone).

### Lokal testen (PC)
```bash
python3 -m http.server 8000
```
Dann `http://localhost:8000` im Browser öffnen. Für GPS und Kamera braucht der Browser aus Sicherheitsgründen eine **`https`-Adresse** (bzw. localhost) – daher fürs echte Handy-Nutzen die GitHub-Pages-Version verwenden.

### Repository-Struktur
```
index.html            Die komplette App (Karte, Routing, Navigation, Foto-OCR)
sw.js                 Service Worker (Offline-Karten, Cache „imap-v1")
manifest.webmanifest  PWA-Manifest (Name „I Map", Icons, Vollbild)
icon.svg / icon-192.png / icon-512.png / apple-touch-icon.png   App-Icons
README.md             Diese Anleitung
docs/00_UEBERGABE.txt               Ausführliche technische Übergabe (Idee, Funktionen, Grenzen, Backlog)
docs/00_START_HIER.md               Struktur-Übersicht (Stand aus der Dropbox)
docs/README-LieferRoute-original.md Ursprüngliche Anleitung vor der Umbennung „LieferRoute"
```
Wichtig: `index.html`, `sw.js`, `manifest.webmanifest` und die Icons müssen immer zusammen im selben Ordner bleiben.

> Internet ist nötig (Karten, Routing und Foto-Erkennung laden ihre Daten online). Deine Adressen selbst werden nur lokal auf dem Gerät gespeichert.

## So arbeitest du damit

1. **Stopps sammeln** (alle Wege möglich, mischen erlaubt):
   - Adresse oben eintippen und Vorschlag antippen (genaueste Position).
   - **Fotos aufnehmen (Mehrfach)**: Knopf öffnet die Kamera – du schießt so viele Fotos hintereinander, wie du willst (jedes landet in der Liste darunter). Einmal **„Alle erkennen“** tippen und die App liest alle Bilder in einem Rutsch. Alternativ mehrere Fotos auf einmal aus der Galerie wählen. Unsichere Treffer tippst du zur Auswahl an; nur wenn gar nichts erkannt wird, markierst du die Adresse auf dem Foto von Hand.
   - ** „Liste einfügen“**: Mehrere Adressen als Zeilen einfügen (z. B. aus einer Nachricht kopiert) – die App sucht alle nacheinander.
   - **⌖ „Auf Karte tippen“**: Falls eine Adresse nicht gefunden wird, einfach auf der Karte genau auf das Haus tippen.
   - Pro Stopp kannst du eine Notiz hinterlassen (z. B. „Klingel, 2. Etage“, „bei Nachbarin abgeben“).
   - Reihenfolge lässt sich auch von Hand per Ziehen am ⠿-Griff ändern.
2. ** „Beste Reihenfolge berechnen“** tippen. Die Route wird auf der Karte gezeichnet, mit Gesamtzeit, Strecke und Ankunftszeiten. Grau gestrichelte Linie = Alternativroute.
3. ** „Navigation starten“**: Die App führt dich Stopp für Stopp, sagt Abbiege-Anweisungen an, berechnet bei Abweichung neu und meldet sich mit „Du bist da“. Dort tippst du auf ** Geliefert** (oder ⏭ Überspringen) und es geht automatisch weiter zum nächsten Stopp. Der Bildschirm bleibt während der Navigation an. Während der Fahrt gibt es unten vier Zusatz-Knöpfe:  Vorfall melden,  Unterwegs suchen (Tankstelle/Parkplatz … als Zwischenstopp), ↗ ETA mit Live-Position teilen und  Parkplatz merken. Das Tempolimit steht oben rechts neben dem Tempo; der ◎-Knopf schaltet das Karte-Folgen ein/aus.
4. Oben links auf  beendest du die Navigation – die Liste bleibt gespeichert.

Nützliche Kleinigkeiten: Duplikate werden erkannt (mit „Trotzdem hinzufügen“ überschreibbar) · **↩** macht Geliefert/Übersprungen rückgängig · Fortschrittsbalken zeigt gelieferte Stopps · **Teilen/Kopieren** schickt die Liste z. B. per WhatsApp weiter · **Google Maps öffnen** übergibt dieselbe Route an Google, falls du es doch einmal dort brauchst · eigene Startadresse (Lager/Zuhause) in den Einstellungen möglich, sonst ist es dein GPS-Standort bzw. der erste Stopp.

## Einstellungen (Zahnrad-Bereich in der App)
- **Schnellste** oder **kürzeste** Route (optimiert auch die Reihenfolge danach)
- Baustellen-/Verkehrsmeldungen an/aus
- Sprachnavigation an/aus
- Tempolimit-Anzeige an/aus
- Abfahrtszeit für die Ankunftszeiten-Planung
- Karten für die aktuelle Route offline speichern
- Startpunkt: GPS, eigener Lager-Standort oder erster Stopp (automatisch)

## Ehrliche Hinweise zu den Gratis-Diensten
- **Routing & Karten (OSRM/OpenStreetMap)** sind öffentlich betrieben und kostenlos – sporadisch kann ein Server langsam sein; dann einfach kurz erneut tippen. Für sehr starken Dauerbetrieb (viele Fahrzeuge) würde man später einen eigenen OSRM-Server aufsetzen – für einzelne Fahrer ist der öffentliche Dienst ausreichend.
- **Adresssuche (Nominatim):** faire Nutzung wird automatisch eingehalten (höchstens ~1 Anfrage/Sekunde beim Listen-Import). Hausnummern-Genauigkeit hängt von den OpenStreetMap-Daten ab; mit „⌖ Auf Karte tippen“ kannst du notfalls selbst auf das Haus zeigen.
- **Baustellen:** Gezeigt werden die offiziellen Meldungen der Autobahn GmbH für die Autobahnen auf deiner Route (das ist der kostenlose, öffentliche Datenbestand für Deutschland). Kommunale Baustellen meldet die App nicht – es gibt dafür keine kostenlose Echtzeit-Quelle. Bei einer Sperrung auf der Route schlägt die App die OSRM-Alternativroute vor; letzte Entscheidung bleibt wie immer bei dir vor Ort.
- **Foto-Erkennung:** Sie läuft lokal im Browser (Tesseract, Deutsch). Die Vollauto-Erkennung sucht im Text nach Adress-Mustern (Straße + Hausnummer + PLZ/Ort) und gleicht Hausnummer/PLZ mit dem Kartentreffer ab: Nur sichere Treffer werden automatisch übernommen, un­sichere musst du antippen, und jeder übernommene Stopp lässt sich in der Liste löschen. Am zuverlässigsten wird sie, wenn die Adresse auf dem Foto groß, gerade und gut lesbar ist. Im Zweifel bleibt die Hand-Markierung als Fallback.
- **Tempolimit:** Kommt aus den OpenStreetMap-Daten (Feld `maxspeed` an der Straße, wo eingetragen). Eigentlich zeigt die Karte nicht überall ein Limit – dann bleibt das Schild einfach aus. Es gilt immer das Schild an der Straße.
- **Vorfall-Meldungen:** Werden nur auf deinem Gerät gespeichert (es gibt keinen zentralen Server, an den sie geschickt werden). Sie dienen dir selbst zur Erinnerung und für den Alternativ-Vorschlag; andere Fahrer sehen sie nicht.
- **Unterwegs-Suche:** Treffer stammen aus der freien OpenStreetMap-Suche (Namenssuche in der Nähe deiner Route, sortiert nach Umweg). Die Qualität hängt von den Kartendaten ab; über die freie Suche findest du auch einzelne Betriebe.

## Technik
Wenige Dateien (`index.html` + `sw.js` für Offline-Karten, Vanilla-JS + Leaflet + Tesseract.js per CDN), dazu `manifest.webmanifest`/`icon.svg` für die Installation aufs Handy. Keine Datenbank, kein Server-Code, keine Accounts. Adressen, Route, Parkplatz und Meldungen liegen im `localStorage` des Geräts.