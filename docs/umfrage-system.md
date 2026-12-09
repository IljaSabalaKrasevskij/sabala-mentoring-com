# Umfrage „KI im Business-Alltag 2027“

Stand 8.12.2026. Ersetzt die alte Bedürfnis-Umfrage über ActiveCampaign. Deren Tabelle `survey_responses` bleibt unangetastet liegen.

## Was es ist

- Seite `/umfrage`, Deutsch und Englisch (`?lang=en`, Umschalter oben rechts). Eine Frage pro Bildschirm, 33 Fragen in 7 Teilen, rund 5 Minuten. Offene Fragen gehen auch per Sprachnachricht.
- Gewinnspiel: drei Gutscheine für die KI-Akademie (150, 50 und 25 €). Mitmachen bis 17.1.2027, Auslosung am 18.1.2027. Danach zeigt die Seite nur noch den Dank, und die API antwortet mit 410.
- Abschnitt „Gewinne einen Gutschein für die KI-Akademie“ auf `/akademie-hub`. Er verschwindet nach dem 17.1. von selbst.
- Woher jemand kommt, steht im Link: `?von=newsletter`, `linkedin`, `instagram`, `akademie`, `kunde`. Ohne Angabe gilt `direkt`.
- Nicht bei Google (noindex), nicht in der Sitemap. Die Seite lebt sechs Wochen.

## Dateien

- `src/components/umfrage/fragen.ts`: alle Fragen, Regeln, Bilder und Texte. Die eine Quelle. `fragen.en.ts`: englische Texte, gleiche ids, gleiche Reihenfolge.
- `src/components/umfrage/Umfrage.tsx` und `umfrage.css`: die Oberfläche (Nachbau der Klick-Vorschau vom 8.12.2026).
- `src/app/umfrage/page.tsx`: die Seite. `src/app/umfrage/Hinweis.tsx`: der Abschnitt für die Akademie.
- `src/app/api/umfrage/route.ts`: nimmt die Antworten an. `src/lib/umfrage-pruefen.ts`: lässt nur Antworten durch, die es gibt.
- Test: `node --test src/lib/umfrage.test.mjs` (Deutsch und Englisch passen zusammen, die Prüfung lehnt Fremdes ab).

## Wo die Antworten landen

- Turso, Tabelle `umfrage_2027`: eine Zeile pro Teilnahme. Die Antworten stehen als JSON im deutschen Wortlaut darin, auch bei englischer Teilnahme.
- Newsletter nur mit Häkchen: Double-Opt-in über `einwilligungStarten` (Formular „Akademie-Newsletter“). Der englische Häkchen-Text ist Fassung 3 in `src/lib/einwilligung-text.ts`.
- Bei jeder Teilnahme kommt ein Push (ntfy).
- Danke-Mail (`umfrageDanke` in `src/lib/mail-html.ts`, DE oder EN): eine je Postfach, gemerkt in der Tabelle `umfrage_2027_danke`. `name+1@…` und Punkte in Gmail-Adressen zählen als dasselbe Postfach (`postfach()` in `src/lib/umfrage-pruefen.ts`). Höchstens 120 je Stunde über alle. Ohne Werbung und ohne Namen.
- Sprachnachrichten gehen beim Absenden direkt aus dem Browser an die Annahme-Stelle `vorschau-feedback`, Projekt `umfrage-2027`. Sie nimmt nur Anfragen von `https://sabala-mentoring.com` an. Das Feld `sendung` verbindet die Aufnahme mit der Zeile in `umfrage_2027`. Der Einsende-Schlüssel steht nur in Vercel (Umgebungsvariable `UMFRAGE_ANNAHME_SCHLUESSEL`, Production). Fehlt er, zeigt die Umfrage kein Mikrofon.

## Pflege

- Die Annahme-Stelle löscht Aufnahmen nach 14 Tagen. Darum mindestens alle 14 Tage holen und abtippen lassen:
  `node ~/code/vorschau-feedback/werkzeug/feedback.mjs holen umfrage-2027`
- Auswertung mit Claude: nur Antworten und Abschriften ausgeben, ohne Vorname, E-Mail und Telefon. So steht es in der Datenschutzerklärung (Abschnitt 12).
- Auslosung am 18.1.2027 lokal per Zufall. Gleiche E-Mail-Adresse zählt einmal.
- Spätestens am 31.12.2027 die Tabellen `umfrage_2027` und `umfrage_2027_danke` und die Abschriften löschen.
