# KI-Akademie: Kompetenz und klare Kurswahl

Freigegeben von Ilja am 14.12.2026. Umsetzung als lokale Vorschau.

## Ziel und Zielgruppe
Selbständige und Teams wollen KI an einer echten Aufgabe anwenden. Die Übersicht erklärt zuerst, was man hier lernt, und führt danach zum passenden Angebot. Orientierung nach Vorhaben statt nach abstrakten Level-Nummern. Keine neuen Angebote, Teilnehmerzahlen oder Termine erfinden.

## Botschaft und Einwände
„KI verstehen. Sicher anwenden. Eigene Ideen umsetzen.“ Live lernen, am eigenen Projekt arbeiten und Ergebnisse beurteilen. Zu jedem Angebot stehen Gruppengröße, Start, Umfang, Preis, Einstieg und Voraussetzungen sichtbar zusammen. Softwarekosten sind getrennt vom Kurspreis. Unbestätigte Angaben heißen ausdrücklich „Noch offen“.

## Seitenfolge
1. Räumliche Werkstatt: große Bildwelt, verständliches Kursversprechen, Einstieg und Termine als Sprungziele.
2. KI-Kompetenz: Aufgabe, Kontext, Prüfung, Anwendung. Ein Werkstück wandert durch die ersten Szenen. Native Scrollbewegung, Text bleibt lesbar.
3. Dein Vorhaben: Wissen ordnen, Webseite bauen, Projekt weiterbringen, konkrete Frage klären.
4. Second Brain: Wissen wird Kontext. Große eigene Bibliotheksszene, Kursinfos und Link /akademie.
5. Webseiten-Kurs: große Werkstatt und räumlicher Website-Entwurf, von Zielgruppe bis Hosting und SEO/GEO. Link /akademie/webseiten-mit-claude-code.
6. Sparringsraum: offene Werkbank mit echten Anwendungen. Claude Code und Codex willkommen. Link /sparringsraum.
7. Lernweise: vormachen, selbst bauen, prüfen. Aktuelles Standardporträt, nachvollziehbare Begleitung.
8. Individuelle Hilfe: Beratungsstunde und Teamtraining, /beratung und /#anfrage-team.
9. Aktuelle Termine, saisonaler Workshop, bestehende Gutscheinaktion, kostenlose Ressourcen und echte Forschungsumfrage. Newsletter bleibt mit vorhandener Einwilligung und Übermittlung erhalten.

## Fakten und Preisarchitektur
Gemeinsame Darstellung auf Übersicht und Angebotsseiten: Second Brain, Webseiten-Kurs, Sparringsraum, Weihnachtsvideo, Beratung. Preise aus vorhandenen Datenmodulen. Second-Brain-Dauer aus den echten Sessions: aktuell 2 × 3 Stunden und 1 Stunde Q&A. Keine erfundenen Höchstzahlen beim Webkurs, Sparringsraum oder Weihnachtsworkshop. Webkurs weiter Warteliste. 3-Monats-Preis beim Sparringsraum nur mit klarer Laufzeit. Saisonale Aktionen verfallen anhand ihres Enddatums.

## Gestaltung
Cream #FAF8F5, warmer Grund #EDE8E0, Deep #2E2B26, Gold #B8963E und helles Gold #D4AE5A auf Dunkel. Instrument Serif für große Botschaften, Satoshi für Erklärung und Fakten, Mono nur sparsam. Fließende Wechsel zwischen bildfüllenden Szenen und ruhigen Informationsflächen. Keine Folge gleichartiger Kacheln.

Vorhandene, von Ilja gewünschte Werkstatt-Bildwelten weiterverwenden. Schrift und echte Links liegen als HTML darüber. Hintergrundbilder sind dekorativ; wichtige Informationen bleiben als Text zugänglich. Persönliches Bild: /hero/ilja-default.png. Keine neuen KI-Porträts.

## Komponenten
Neue Akademie-Übersicht mit klar getrennten Szenen; kleiner Client-Controller für Scroll und Zeigerbewegung. Gemeinsame TrainingFakten-Komponente und Datenadapter. Bestehende Newsletter-Übermittlung und Detailseiten behalten ihre Funktionen. Die Fakten stehen jeweils am Kopf der Angebotsseite.

## Mobil und Bewegung
Native Scrollbewegung ohne Scrollzwang. Auf kleinen oder niedrigen Bildschirmen lineare Szenen. Reduced Motion zeigt alles statisch. Text mindestens 16 px, Haupttext 18–22 px, sichtbare Tastaturfokusse, erreichbare Sprunglinks. Kein Informationsverlust ohne Hover oder JavaScript.

## Prüfung und Erfolg
TypeScript separat, gezielter Lint, Produktionsbuild. Tatsächliche Darstellung bei 375, 768 und 1024 px sowie Desktop, Bilder/Links/Konsole prüfen. Datenprüfungen für Laufzeiten und Stichtage. Erfolg: Besucher erkennen Angebot und Voraussetzungen und gelangen zur richtigen Detailseite. Vorhandenes Analytics bleibt, keine zusätzliche Erfassung persönlicher Daten.

## Reihenfolge und Grenzen
Daten und gemeinsame Fakten → Akademie-Szenen → Detailseiten → lokale Prüfung und Korrektur. Kein Deployment, keine neuen Preise, keine Buchungsänderungen, keine Änderungen an Luxus Websites. Keine Zertifizierungs-, Sicherheits- oder Rankinggarantien.

## Geprüfter lokaler Stand
14.12.2026: Vorschau auf http://127.0.0.1:4328/akademie-hub. TypeScript und gezielter ESLint ohne Fehler; Produktionsbuild mit 68 Seiten erfolgreich. Fünf Datentests prüfen Kursdauer, Kurswechsel und Sparring-Termine einschließlich Sommerzeit. Kursfakten auf allen fünf Detailseiten bei 375 px kontrolliert. Übersicht bei 375, 768, 1024 und 1280 px geprüft, ohne horizontalen Seitenüberstand. Bewegungsumschaltung, Sprunglinks, tatsächliche Mausneigung und Bildpfade geprüft; keine Browserfehler im Prüfverlauf. Noch keine Veröffentlichung und kein Commit dieser Akademie-Änderungen.

## Überarbeitung vom 14.12.2026: Bibliothek und Orientierung
Iljas Auftrag: fliegende, anvisierbare Bücher im Header; jede Sektion mit eigenem Raum und verständlicher Aufgabe. Kursname künftig „Claude Code Kickstarter“, Unterzeile „+ Second-Brain-Einrichtung“. Bestehende URLs, Kurskennungen und Zahlungsziele bleiben bestehen. „Second Brain“ bleibt als Bezeichnung für das Wissenssystem erhalten.

Recherche:
- Google AI Essentials, https://grow.google/ai-essentials/: Vorerfahrung, praktische Aufgaben und Lernformat unmittelbar erklären.
- DeepLearning.AI, https://www.deeplearning.ai/courses/ai-for-everyone: Level, Zeitaufwand, Lernziele, Kursaufbau und Voraussetzungen gemeinsam auffindbar machen.
- Elements of AI, https://www.elementsofai.com/faq/is-there-any-math-in-the-course: Voraussetzungen konkret benennen, nicht pauschal „für alle“ versprechen.
- Three.js Journey, https://threejs-journey.com/: räumliche, erkundbare Kurswelt mit sichtbarem Lernziel, Preis, Gliederung und Fragen verbinden. Bruno Simon, https://www.bruno-simon.com/: Objekte als verständliche Navigation. Eigenständige Sabala-Gestaltung, keine Übernahme fremder Assets.

Änderungen:
1. Header mit vier echten HTML-Buchschaltflächen, räumlichen Einbänden, Mausneigung und Auswahl. Erklärung und nächster Schritt neben der Szene. Per Touch und Tastatur vollständig bedienbar; ruhiger Modus stoppt alle Bewegungen. Bücher sofort sichtbar, unabhängig vom Hintergrundbild.
2. Weniger Einleitungstext, klarer Bezug auf Live-Lernen und eigene Aufgaben. Die vier Bücher erklären Verstehen, Wissen, Webseite und Projekt.
3. Jede Kurswelt nennt ein konkretes Ergebnis. Kein allgemeines Zertifikat oder Erfolg versprochen. Fakten bleiben mit sechs beschrifteten Icons vergleichbar.
4. Kompetenz bekommt ein konkretes Arbeitsbeispiel. Persönliche Hilfe und Teamtraining erhalten eine deutlichere räumliche Gliederung.
5. Termine, aktueller Workshop, häufige Fragen und kostenlose Materialien werden eigenständige Abschnitte. Keine lange Sammlung unter einem einzigen Titel. Terminliste wird chronologisch sortiert.
6. Fragen klären Einstieg, Live-Teilnahme, Zusatzkosten und passendes Angebot. Nur belegte Leistungen, keine erfundenen Zugangsfristen oder Aufzeichnungszusagen.

Teilnehmergrenzen von Ilja am 14.12.2026 bestätigt: Webkurs maximal 10; Sparringsraum und Weihnachtsvideo vorerst ohne feste Grenze. Der Webkurs bleibt mit angekündigter Warteliste ohne erfundenen Starttermin. Header-Ergänzung: tiefer Bibliotheksraum mit getrennten Ebenen für hinteres Bild, Regale, Vordergrund und anklickbare Bücher. Gedämpfte Mausbewegung verändert den Blick, Text bleibt fest. Nach Umsetzung erneut visuell und technisch prüfen; die Prüfung des vorherigen Stands gilt nicht automatisch für diese Überarbeitung.

## Neues Bild für den Bibliotheksraum
Mit dem eingebauten Imagegen-Werkzeug erzeugt, anschließend für die Webseite als WebP gespeichert: `public/akademie/bibliothek-raum-2026.webp`, 1672 × 941 px, 195.410 Bytes. Das Original bleibt unter `~/.codex/generated_images/01a26f01-0dfc-7260-9790-60f43148eaa1/exec-ecc96228-5a0c-407e-958b-e2138eac74e3.png` erhalten. Keine CLI/API-Generierung. Die Bücher und Interaktionen liegen unabhängig davon als zugängliches HTML/CSS vor.

Generierungsprompt:
> Use case: stylized-concept. Asset type: full-bleed website hero background for Sabala KI-Akademie, a sophisticated creative learning library, integrated later into a mouse-driven multilayer parallax scene. Create one breathtaking cinematic architectural render of a future library with extraordinary believable spatial depth. Landscape 16:9. Camera at human eye level looking along a vast long gallery into deep space; vanishing point approximately 72% across the image. Near tall bookshelves frame the right edge, successive finer shelving bays and bronze structural ribs recede far into the distance. Warm illuminated leather and linen book spines, polished brass shelf edges, deep warm charcoal walls, restrained cream travertine floor with subtle reflections. At right midground a few open illuminated reading surfaces. Elegant contemporary architecture, warm and human, crafted physical materials, no neon. The whole left 42% is a calm dark charcoal and umber architectural recess with very low contrast suitable for large cream website headlines; don't fill it with objects. The right 58% is luminous, richly detailed but coherent, visually feels like one can move their head to look deep between the shelves. Atmospheric depth and amber practical lighting integrated in shelves, crisp foreground details fading toward distance, premium architectural photography meets refined science fiction. Color palette warm black-brown #201a13, brass #b8963e, muted cream. No humans, no faces, no text, no logos, no interface, no floating books (real interactive books will be overlaid in code), no globe, no sphere, no holographic orb, no doorway as focal object, no magical portal. Do not show a website or mockup. This is the pure environment image with dramatic depth.

## Abschlussprüfung der Bibliotheksfassung, 14.12.2026

Der aktuelle Header verwendet den neuen Bibliotheksraum in drei maskierten Bildebenen. Hintergrund, vordere Regale, Lichtpunkte und Bücher reagieren mit unterschiedlichen, gedämpften Wegen auf den Mauszeiger. Die Überschrift bleibt fest. Alle Ebenen verwenden dasselbe optimierte Bild. Auf kleinen Bildschirmen entfallen die zusätzlichen Bildebenen.

Ein Buch öffnet eine native Dialogseite direkt im sichtbaren Bereich. Geprüft: Öffnen per Klick und Enter, korrekter Lernweg, Schließen mit Escape, Rückgabe des Tastaturfokus sowie Schließen und Navigation über den Kurslink. Mobile Buchseite bei 375 px ohne Überstand und mit 48-px-Schließen-Schaltfläche. Die üblichen Einstiegslinks bleiben unabhängig von der Buchauswahl vorhanden.

Erneute Browserprüfung bei 375, 768, 1024 und 1280 CSS-Pixeln: kein horizontaler Seitenüberstand, keine abgeschnittenen geprüften Überschriften, Absätze oder Kursfakten. Erklärtexte und Fakten mindestens 16 px, Haupttexte größer. Alle internen Sprungziele vorhanden; keine defekten geladenen Bilder oder Konsolenfehler im Prüfverlauf. Bibliothek, Kompetenzbeispiel, Kurswelten, Beratung/Teamtraining, Kalender, Fragen und Ressourcen visuell kontrolliert. Kickstarter und Gutscheinseite zusätzlich mit dem längeren Kursnamen mobil geprüft. Bewegungsabschaltung stoppt die Animationen; Mausbewegung verändert die Bildebenen, aber nicht den Text. Dies ist eine praktische Prüfung, keine vollständige Barrierefreiheitszertifizierung.

TypeScript separat ohne Fehler. ESLint für alle 28 geänderten TypeScript-Dateien ohne Fehler. Fünf Datenprüfungen erfolgreich. Produktionsbuild erzeugt alle 68 Seiten erfolgreich. `git diff --check` ohne Fehler. Lokale Vorschau: http://127.0.0.1:4328/akademie-hub. Weiterhin keine Veröffentlichung dieser Akademie-Fassung.

## Freigabe zur Veröffentlichung

Ilja hat am 14.12.2026 nach der lokalen Prüfung ausdrücklich den Livegang beauftragt. Vor Veröffentlichung wurde `origin/main` abgeglichen: weiterhin `c631c75`, keine zwischenzeitlichen Änderungen. Die tatsächlichen Änderungsdaten der betroffenen Seiten werden in der Sitemap auf den 14.12.2026 gesetzt. Veröffentlichung über den bestehenden GitHub/Vercel-Ablauf; anschließend öffentliche Seite, Buchinteraktion, Bilder, Kursinfos und Laufzeitfehler prüfen.
