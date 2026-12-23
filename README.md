# I Map – beste Reihenfolge, dann fährt Google Maps

Eine schlanke Web-App fürs Handy (und PC) für Auslieferungen mit vielen Paketen.
Sie macht genau zwei Dinge – und die beiden richtig gut:

1. **Alle Adressen einsammeln und in die beste Reihenfolge bringen.**
2. **Die nächsten Adressen an Google Maps übergeben** – den Rest fährst du dort.

Die eigene Navigation entfällt komplett: I Map plant, Google Maps fährt.

## So läuft der Alltag mit 20 Paketen

1. **Abfotografieren:** „Fotos erkennen“ öffnet die Kamera – so viele Lieferscheine
   hintereinander schießen, wie du willst. Einmal „Alle erkennen“ tippen, die App liest
   alle Bilder in einem Rutsch (Texterkennung, deutsch), findet die Adressen und fügt
   sie als Stopps hinzu. Danach berechnet sie automatisch die beste Reihenfolge.
2. **Route nutzen:** Der große orange Knopf übergibt die **ersten 8 Adressen an Google Maps**
   (als Fahrt mit allen Zwischenstopps, Navigation startet direkt). Die 8 verlassen
   deinen Stack und landen unter „Bereits übergeben“.
3. **Fahren:** Google Maps kümmert sich um Abbiegungen, Verkehr und Ankunft.
4. **Zurückkommen:** Wenn die Pakete weg sind, die App wieder öffnen – die nächsten
   8 warten. „Route nutzen“ erneut tippen. So lange, bis keine Adresse mehr da ist.

Alles bleibt lokal auf dem Gerät gespeichert (kein Account, kein Server).

## Weitere Wege, Adressen hinzuzufügen

- **Adresse eintippen** mit Live-Vorschlag (Nominatim).
- **Liste einfügen:** eine Adresse pro Zeile (aus WhatsApp, Excel, Nachricht) – wird
  nacheinander gesucht.
- **Absender-Adresse** (in den Einstellungen hinterlegen): Die Adresse, die auf deinen
  Etiketten als Absender steht, erkennt die App bei Foto und Liste – auch wenn drumherum
  viel anderer Text steht – und nimmt sie nie als Stopp (wörtlich im Text, per
  Straßen-/Hausnummern-/PLZ-Abgleich, über die Wort-Heuristik Absender/Retoure, auch in
  der Auto-Erkennung und beim Listen-Einfügen). Bei „Foto markieren“ kannst du sie mit
  einem Klick bewusst doch hinzufügen.
- **Notiz pro Stopp** (z. B. „Klingel, 2. Etage“), Reihenfolge per Griff ziehen ändern.
- Duplikate werden erkannt („Trotzdem hinzufügen“ überschreibbar).

## Die eine große Aktion und was drumherum ist

- **Route nutzen** (orange): übergibt bis zu 8 Adressen an Google Maps, inklusive
  Startpunkt (eigener Start aus den Einstellungen, sonst aktueller GPS-Stand).
  Die Adressen sind danach im Abschnitt „Bereits übergeben“ – mit **Zurück**-Knopf
  lässt sich jederzeit eine Adresse zurück in den Stack holen (z. B. wenn Google Maps
  nicht aufging) und mit **✕** endgültig entfernen.
- **Beste Reihenfolge berechnen** (schwarz): vergleicht alle Fahrten zwischen deinen
  Stopps (Matrix, bei sehr großen Touren schnelle geografische Sortierung) und zeigt,
  was du an Zeit und Kilometern sparst.
- **Routen-Vorschau:** dunkle Karte mit oranger Route – sie erscheint oben im Panel und
  wird beim Runterscrollen eingeklappt, beim Hochscrollen wieder eingeblendet.
- **Einstellungen:** Reihenfolge „Schnellste“ oder „Kürzeste“, Darstellung
  „Hell / Dunkel / System“, eigener Startpunkt (Lager/Zuhause),
  Absender-Adresse hinterlegen, alles löschen.

## Design

Schwarz-weiß mit einem bisschen Orange: flache Flächen, Haarlinien, keine Verläufe,
kein Glas-Effekt. Orange bleibt der Markenfarbe vorbehalten (Logo, Route, den einen
großen Aktionsknopf). Die dunkle Karten-Vorschau ist immer dunkel – die orange Route
kommt dadurch am besten raus. Dunkelmodus stellbar (Hell/Dunkel/System), ohne
Blitzeffekt beim Laden. Die Karte zoomt mit dem Seitenrad erst, wenn die Maus darüber
ist – die Seite scrollt sonst ganz normal weiter.

## Installation aufs Handy

**https://serotoninen.github.io/I-Map/**

1. Adresse im Browser auf dem **Handy** öffnen (Safari/Chrome).
2. **iPhone (Safari):** Teilen-Knopf → „Zum Home-Bildschirm“ → Hinzufügen.
3. **Android (Chrome):** Menü (drei Punkte) → „App installieren“.
4. Fertig – I Map liegt mit eigenem Icon auf dem Homescreen und öffnet im Vollbild.

### Lokal testen (PC)

```bash
python3 -m http.server 8000
```

Dann `http://localhost:8000` öffnen. Für GPS und Kamera braucht der Browser aus
Sicherheitsgründen eine `https`-Adresse (bzw. localhost) – fürs echte Handy-Nutzen
die GitHub-Pages-Version verwenden.

### Repository-Struktur

```
index.html            Die komplette App (Karte, Routing, Foto-OCR, Übergabe)
sw.js                 Service Worker (Cache „imap-v4")
manifest.webmanifest  PWA-Manifest (Name „I Map", Icons, Vollbild)
icon.svg / icon-192.png / icon-512.png / apple-touch-icon.png   App-Icons
README.md             Diese Anleitung
docs/00_UEBERGABE.txt               Ausführliche technische Übergabe (Idee, Funktionen, Grenzen, Backlog)
docs/00_START_HIER.md               Struktur-Übersicht (Stand aus der Dropbox)
docs/README-LieferRoute-original.md Ursprüngliche Anleitung vor der Umbennung „LieferRoute"
```

Wichtig: `index.html`, `sw.js`, `manifest.webmanifest` und die Icons müssen immer
zusammen im selben Ordner bleiben.

> Internet ist nötig (Karten, Routing und Foto-Erkennung laden ihre Daten online).
> Deine Adressen selbst werden nur lokal auf dem Gerät gespeichert.

## Ehrliche Hinweise zu den Gratis-Diensten

- **Routing & Karten (OSRM/OpenStreetMap/Esri)** sind öffentlich betrieben und
  kostenlos – sporadisch kann ein Server langsam sein; die App versucht gleich zwei
  Rechner mit kurzem Timeout und zeigt einen Knopf „Erneut versuchen“. Die
  die dunkle Vorschau-Karte kommt von Esri (Dark Gray Canvas, ohne API-Schlüssel) mit OpenStreetMap als Rückfall, das Routing von OSRM.
- **Adresssuche (Nominatim):** faire Nutzung wird automatisch eingehalten
  (höchstens ~1 Anfrage/Sekunde beim Listen-Import). Hausnummern-Genauigkeit hängt
  von den OpenStreetMap-Daten ab.
- **Foto-Erkennung:** läuft lokal im Browser (Tesseract, Deutsch). Der erkannte Text
  wird vor der Suche gereinigt – Telefonnummern, E-Mails, URLs und andere Ballast-Zeilen
  fallen raus, die Adresse wird aus dem Rauschen herausgelöst (auch über Zeilenumbrüche
  hinweg, „Hauptstr.5“ ohne Leerzeichen, „str“ ohne Punkt, Nummer vor der Straße,
  „45127Essen“ ohne Leerzeichen). Nur saubere Adress-Strings gehen an die Kartensuche,
  und jeder Treffer wird vor dem Vorschlag gegen Straße/Hausnummer/PLZ gegengeprüft:
  Nur sichere Treffer werden automatisch übernommen, unsichere musst du antippen, und
  jeder übernommene Stopp lässt sich in der Liste löschen. Ohne Markieren probiert die
  App bei Bedarf eine zweite Lesart mit höherem Kontrast, und der erkannte Text steht
  pro Foto zum Nachlesen. Am zuverlässigsten wird sie, wenn die Adresse auf dem Foto
  groß, gerade und gut lesbar ist. Schräg fotografierte Etiketten werden automatisch
  gerade gedreht und auf die Inhaltsregion zugeschnitten; die Kartensuche versucht die
  Adresse zusätzlich ohne den (möglicherweise falsch gelesenen) Ort und mit reiner
  Straße+PLZ, bevor sie aufgibt. Im Zweifel bleibt die Hand-Markierung als Fallback.
- **Foto-Erkennung (Runde 10):** Statt Tesseract liest jetzt PaddleOCR (PP-OCRv5,
  lateinisches Modell, Umlaute/ß inklusive) direkt auf dem Gerät: erst die Textflächen
  suchen, dann jede Zeile einzeln hochauflöst erkennen – nach demselben Prinzip wie
  Apples Texterkennung. Die Modelle (~13 MB, einmalig) liegen mit im Repository
  (`ocr-models/`) und werden nach dem ersten Laden gecacht; nur wenn das Modell nicht
  ladbar ist, greift weiterhin Tesseract als Rückfall. Neu im Foto-Dialog: „Adresse
  automatisch finden“ liest das ganze Foto ganz ohne Markieren. Die Markierung selbst
  lässt sich jetzt verschieben, an den Ecken ziehen und mit Vergrößern/Verkleinern
  anpassen – dabei kam ein alter Fehler im Zieh-Fluss heraus (die gezogene Markierung
  wurde nie gespeichert) und ist behoben. Schräg stehende Etiketten werden an ihrer
  Zeilenrichtung ausgerichtet erkannt. Findet die direkte Suche nichts, wird die
  PLZ aus dem Text zuverlässig gelesen und zuerst die PLZ-Region gesucht, dann die
  Straße genau im Umfeld dieser PLZ – die PLZ ist auf Fotos fast immer sauber erkannt.
  Auch OCR-Fälle ohne Leerzeichen („Lepperhammer17“, „51766Engelskirchen“) und Straßen
  ohne klassisches Suffix („…hammer“, „…bach“, „…berg“) werden zuverlässig erkannt.
  Und: Bei erkannter PLZ wird nur nach Treffern in genau dieser PLZ gefragt – fremde
  Städte erscheinen nie in der Auswahl, sonst heißt es ehrlich „selbst markieren“.
  OCR-Verwechslungen bei Ziffern werden mitgerechnet („S1766“ =51766), und ist das
  GPS aktiv, wird unter den getesteten Treffern automatisch der nächstgelegene
  übernommen – als Zusteller ist man ja vor Ort.
  Drei weitere allgemeine OCR-Fallen sind abgefangen: Eine erkannte PLZ wird nie als
  Hausnummer durchgereicht („51647 Gummersbach“), angehängte Ortsteile am Stadtnamen
  („GummersbachFlaberg“) werden getrennt mitgesucht, und liest die OCR ein Straßen-„1“
  als „l/I“ („Lepperhammerl7“), sucht die Erkennung automatisch ohne das letzte l/I weiter.
  Erkennt die Kette am Ende nichts, ist der Notfallweg direkt da: Das Eingabefeld öffnet
  sich leer zum Eintippen – oder zum Einsprechen. Adressen lassen sich mit dem Mikrofon
  einsprechen (Web Speech API, `de-DE`, ohne API-Schlüssel): im Foto-Dialog als eine
  Adresse, beim Listen-Einfügen eine pro Satz; nach kurzer Pause stoppt die Aufnahme
  automatisch. Browser ohne Sprachunterstützung blenden den Knopf aus.
- **Google Maps:** Die Übergabe nutzt die offizielle Maps-Webadresse (bis zu
  8 Adressen pro Fahrt inklusive Startpunkt). Es ist kein Google-Account und kein
  API-Schlüssel nötig; Google Maps muss auf dem Gerät verfügbar sein (App oder Browser).

## Technik

Wenige Dateien (`index.html` + `sw.js`, Vanilla-JS + Leaflet + Tesseract.js per CDN
als Rückfall, PaddleOCR-ONNX-Modelle in `ocr-models/` mit onnxruntime-web),
dazu `manifest.webmanifest`/`icon.svg` für die Installation aufs Handy. Keine
Datenbank, kein Server-Code, keine Accounts. Adressen, Route und Einstellungen liegen
im `localStorage` des Geräts (`lieferroute-*`). Jede Änderung wird sofort geschrieben,
beim Verlassen der Seite zusätzlich nachgesichert, und die App fordert beim Start
`navigator.storage.persist()` an, damit das System den Speicher bei Speicherdruck nicht
still leert. In den Einstellungen steht, wie viele Adressen gerade gespeichert sind
(mit Standzeit), und „Liste sichern/laden“ exportiert oder importiert die ganze Liste
als JSON – zurückholbar, auch wenn das Gerät den Speicher gelöscht hat.
