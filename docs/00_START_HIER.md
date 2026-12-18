# 🗺️ I Map – Start hier

**I Map** ist deine Karten-App für Lieferfahrten (vormals „LieferRoute“).
Sie liegt jetzt sauber sortiert in deiner Dropbox unter:

```
LieferRoute/
└── I Map/            ← NEU: die eingerichtete App
```

Die bisherigen Dateien in `LieferRoute/` (außerhalb von `I Map`) sind
unverändert geblieben – nichts wurde gelöscht oder verschoben.

---

## 📁 Was liegt wo in „I Map“?

| Datei / Ordner | Was ist das? |
|---|---|
| `index.html` | **Die komplette App** (Karte, Routen-Optimierung, Navigation, Foto-Erkennung). Das ist die Startdatei. |
| `sw.js` | Service Worker – macht App + Karten offline verfügbar. Muss im selben Ordner wie `index.html` liegen (tut er). |
| `manifest.webmanifest` | PWA-Einstellungen (App-Name „I Map“, Icon, Vollbild). |
| `icon.svg` | Das App-Icon (Route/Pin). |
| `README.md` | Bedienungsanleitung für dich (Endnutzer, Deutsch). |
| `00_START_HIER.md` | Diese Übersicht: Struktur + Einrichtung. |
| `docs/00_UEBERGABE.txt` | Die ausführliche technische Erklärung zum Karten-Typ / zur ganzen App (Funktionen, Datenquellen, Grenzen, Backlog). |
| `docs/README-LieferRoute-original.md` | Die ursprüngliche Anleitung vor der Umbenennung (Sicherung). |
| `archiv/I-Map.zip` | Komplettes I-Map-Paket zum Weitergeben / Hochladen auf einen Webspace. |
| `archiv/LieferRoute-original.zip` | Das ursprüngliche, unveränderte Paket (Sicherung). |

**Wichtig für die Technik:** `index.html`, `sw.js`, `manifest.webmanifest`
und `icon.svg` müssen immer zusammen im selben Ordner bleiben – so steht
es auch in der Erklärung (`docs/00_UEBERGABE.txt`).

---

## ✅ Was wurde eingerichtet?

1. Neuer Ordner **`I Map`** in `LieferRoute` angelegt – gut sortiert
   (App, Doku, Archiv getrennt).
2. App komplett auf den Namen **I Map** umgestellt:
   Browser-Titel, Kopfzeile in der App, App-Name für den Startbildschirm,
   Teilen-Texte („I Map ETA“ usw.) und Offline-Cache (`imap-v1`).
3. Alle Funktionen bleiben wie in der Erklärung beschrieben:
   20+ Stopps, beste Reihenfolge automatisch, Adressen fotografieren
   (automatische Erkennung), Navigation mit Sprachausgabe, Tempo +
   Tempolimit, Baustellen auf Autobahnen, Offline-Karten.
4. Geprüft: JavaScript-Syntax fehlerfrei (`node --check`), lokaler
   Server-Test bestanden (App, Service Worker und Manifest laden).
5. Die gespeicherten Daten im Browser heißen intern weiter
   `lieferroute-*` – das ist absichtlich so (unsichtbar für dich),
   damit keine gespeicherten Touren verloren gehen.

---

## 🚀 So nutzt du I Map auf dem Handy

Die App braucht eine **sichere Internet-Adresse (https)** – z. B. für
GPS und Kamera. Dropbox selbst ist nur der Speicherort, kein Web-Hoster:
Die `index.html` direkt aus Dropbox heraus zu öffnen, reicht für die
volle Nutzung (GPS/Kamera/Installation) nicht aus.

**Einfachster Weg (einmalig, kostenlos, ohne Account-Daten hier):**

1. Lade den Inhalt von `archiv/I-Map.zip` herunter und entpacke ihn
   – oder nimm direkt den Ordner `I Map`.
2. Lade diese Dateien auf einen kostenlosen statischen Web-Hoster,
   z. B. **Netlify Drop** (netlify.com/drop, Ordner per Drag & Drop)
   oder **GitHub Pages**. Es gibt nichts zu konfigurieren:
   keine Datenbank, keine Schlüssel, keine `.env`.
3. Öffne die erhaltene https-Adresse auf dem Handy.
4. Im Browser-Menü **„Zum Startbildschirm hinzufügen“** tippen –
   fertig: **I Map** liegt wie eine normale App auf dem Homescreen.

**Nur am PC testen (ohne Handy-Funktionen):**

```bash
cd "I Map"
python3 -m http.server 8000
```

Dann im Browser `http://localhost:8000` öffnen.

---

## ℹ️ Gut zu wissen

- **100 % kostenlos, ohne Konto:** Karten (OpenStreetMap), Routing (OSRM),
  Adresssuche (Nominatim) und Autobahn-Meldungen sind öffentliche,
  kostenlose Dienste – genau wie in der Erklärung vorgegeben.
- **Deine Adressen bleiben auf deinem Gerät** (nur Browser-Speicher,
  kein Tracking, keine Cloud).
- **Internet ist nötig** für Karten, Routen und Foto-Erkennung.
- Ehrliche Grenzen (aus der Erklärung): Baustellen nur für Autobahnen,
  Tempolimit nur, wo es in OpenStreetMap eingetragen ist, kein echtes
  Live-Verkehrs-Rerouting wie bei Google.
- Nächste mögliche Schritte stehen in `docs/00_UEBERGABE.txt`
  (Abschnitt 10, „Backlog“).

*Stand: eingerichtet am 18.12.2026 – App-Version: I Map (Cache `imap-v1`).*
