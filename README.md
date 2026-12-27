# KI-Dorf Vertrieb

Lernspiel zum Kurs KI im B2B-Vertrieb, online unter https://agstnr.github.io/ki-dorf-vertrieb/. Ein Haus je Kurstag, dazu der Dorfplatz mit dem Kursplan. Durchgehendes Beispiel ist die erfundene Revora GmbH.

Das Dorf ist eine eigenständige Kopie von `agstnr/ki-dorf`. Lernstand und Offline-Speicher sind getrennt, beide können unter derselben Adresse laufen.

## Starten

`index.html` im Browser öffnen. Eine Installation ist nicht nötig.

## Aufbau

| Ort | Inhalt |
|---|---|
| `daten/woche1.js` bis `woche4.js` | Dorfplatz und die 20 Häuser mit Karten, Aufgaben und Vorlagen |
| `daten/dorf.js` | Bewohner:innen, Tipps, Impressum |
| `daten/prompts.js` | Promptsammlung und Glossar |
| `daten/bibliothek.js` | Anleitungen, Set-up-Vorlage, Skill-Liste, Links |
| `js/` | Programm: `kern` (Lernstand), `aufgaben`, `figuren`, `welt` (3D), `app` (Oberfläche) |
| `bild/` | Logo und Icon |

## Ändern

Texte stehen nur in `daten/`. Die Werte `id` und `slot` eines Hauses bleiben, sonst passen gespeicherte Lernstände und Codes nicht mehr. Nach jeder Änderung in `sw.js` die `VERSION` erhöhen.
