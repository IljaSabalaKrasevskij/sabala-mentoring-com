# Webdesign-Kurs: Die schwebende Werkstatt

Ilja hat am 13.12.2026 die Umsetzung der ganzen Kursseite freigegeben. Der Auftrag gilt für Sabala Mentoring und die lokale Vorschau von `/akademie/webseiten-mit-claude-code`. Keine Veröffentlichung, keine Verbindung zu Luxus Websites.

## Verbindlicher Stand nach der Überarbeitung

### Copywriting und Kursgeschichte, 14.12.2026

Ilja hat den im Chat abgestimmten Textaufbau zur Umsetzung auf der gesamten lokalen Kursseite freigegeben. Die kreative Inszenierung bleibt. Der Einstieg erklärt den Live-Kurs für Selbständige und Unternehmen mit ersten Claude-Code-Erfahrungen: eigene Webseite von der Idee über Gestaltung, Animationen und Code bis zu Domain, Hosting und Launch, danach selbst weiterentwickeln.

Der Header zeigt sechs Wochen, sechs Live-Workshops à zwei Stunden, fünf Fragestunden, eine Einzelstunde, Technik-Check, Aufzeichnungen, Preis und unverbindliche Warteliste. Danach: fehlender Weg zur fertigen Seite → wöchentliche Begleitung → sechs greifbare Kursergebnisse → eigene veröffentlichte Seite → Gestaltungsmöglichkeiten und wiederverwendbare Bausteine → persönliche Begleitung → Voraussetzungen, Kosten, Warteliste und Fragen. Die Bildwelten erhalten konkrete Lernziele. Kein Neustart bei der Ideenfindung nach dem sechsten Modul. Mobile Lesbarkeit hat Vorrang vor einem erzwungenen Bildschirmformat; längere Einstiegsinhalte dürfen normal scrollen. Kursangaben, FAQs und Metadaten werden synchronisiert. Formularlogik bleibt bestehen; keine Anmeldung auslösen. Kein Push oder Deployment.

Iljas Ergänzung im selben Auftrag: SEO und GEO, ICP/Zielgruppe, Conversion-Elemente, bereitgestellte Tools und Skills, Cybersecurity, Formulare und E-Mail-Automation gehören ausdrücklich in die Geschichte. Diese Aufgaben stehen im Einstieg, in den sechs Modulen und als zusammenhängender Abschnitt mit den jeweils passenden Werkzeugen. Sicherheitsgrundlagen und Prüfungen werden als Lerninhalte beschrieben; Rankings, KI-Erwähnungen und garantierte Anfragezahlen werden nicht versprochen.

### Ergänzung: Module werden zu Bildwelten

Die sechs Bilder öffnen sich unmittelbar auf den sechs Blender-Modulen. Ihre Ausgangspunkte und Neigungen werden aus derselben 3D-Kamera projiziert. Die Werkzeuge lösen sich in ihre zugehörigen Motive auf; die Motive richten sich auf, wachsen nach vorn und bilden anschließend die große Kursgalerie. Die übrigen Motive bleiben als kleine Bildflächen räumlich verbunden. Der bisherige separate Portal-Zwischenschnitt entfällt. Das letzte Bild setzt seine bestehende Reise in den Entwurf und das Bildakkordeon fort. Vorwärts- und Rückwärtslauf, Größenwechsel und die ruhige Ansicht sind geprüft.

`werkstatt-reiseablauf.ts` hält den gemeinsamen Scrollablauf fest. Das WebGL-Modell projiziert seine sechs Oberflächen synchron im selben Animationsframe. Dieselben sechs DOM-Bildflächen begleiten die Reise ab der Entfaltung bis zum eigenen Entwurf; keine neu startende Galerie. Die Inszenierung umfasst 760 Bildschirmhöhen-Prozent am Desktop und 800 auf dem Handy, mit Haltephasen für jede große Bildwelt. Kurze Bildschirme und reduzierte Bewegung behalten die normale Inhaltsübersicht.

- Eigener KI-Werkzeugkasten aus Blender ersetzt das kleine Portal im Header. Sechs geometrisch unterschiedliche Werkzeugmodule, eine Abdeckung und eine Webseiten-Vorschau lassen sich unabhängig bewegen. Natives Scrollen öffnet und zerlegt den Baukasten; Mausbewegungen verändern die räumliche Ansicht.
- Die Webseiten-Vorschau im Werkzeugkasten zeigt dasselbe Motiv wie die folgende Bildwelt. Der Blick führt vom Werkzeug in die Gestaltung.
- Sechs neue Bildmotive ersetzen die Papierkarten: Plan, Aufbau, Texte und Bilder, Bewegung, Technik, Google und KI. Die aktive Fläche steht groß vorn. Verschiedene Bildtiefen, Lichtreflexe und leichte Neigung reagieren auf die Maus.
- Jede Fläche bekommt eine längere Haltephase zum Lesen. Nur nativer Scrollstand, keine Abspielsteuerung und kein Abfangen des Scrollrads.
- Die letzte Fläche wandert als dasselbe DOM-Objekt in den folgenden Entwurf. Dessen Bild löst sich beim Weiterscrollen aus dem Rahmen und geht in das Bildakkordeon über. Die Übergänge funktionieren auch rückwärts.
- Danach führen Bildakkordeon, Werkzeugmappen, räumliche Code-Bibliothek, Porträt, Kurskarte, Warteliste und FAQ die Seite weiter. Langsame Bildverschiebungen und ein gemeinsamer dunkler Raum verbinden die visuellen Abschnitte.
- Weniger Text: pro Schicht ein Titel und ein kurzer Satz. Die Porträtbotschaft lautet „Du baust. Ich begleite dich.“ Die dekorative Ilja-Signatur und kleinteilige Beschriftungen sind entfernt.
- Fließtexte und Kursinformationen sind auf dem Handy mindestens 18 px groß, am Desktop überwiegend 20–25 px. Navigation mindestens 14 px. Einwilligungstext im Formular 16 px. Sichtbarer Tastaturfokus, normale native Formulare und Details.
- „Ohne Bewegung ansehen“ schaltet über `?bewegung=aus` die Inszenierung ab. Alle sechs Inhalte erscheinen dann in normalem Lesefluss mit Bildern. Die Betriebssystempräferenz `prefers-reduced-motion` wird ebenfalls respektiert. Sehr kurze schmale Ansichten erhalten die statische Kursübersicht.
- Alle Kursinhalte sind für Screenreader auch ohne Scrollen durch die Animationsphasen verfügbar. Animationen und Bilder transportieren keine exklusiven Pflichtinformationen. Keine Behauptung vollständiger WCAG-Konformität ohne umfassenden Audit.
- Aktuelles Standardporträt `/hero/ilja-default.png`. Das Foto bleibt unter der scrollgesteuerten Pixelanimation sichtbar; mobil entspricht das Partikelraster exakt der Bildfläche.

## Angebot und Handlungsziele

Live-Kurs für Selbständige und Unternehmen: sechs Wochen, sechs Workshops zu je zwei Stunden, fünf Fragestunden, eine Einzelstunde, Technik-Check vor dem Start. 1.500 € netto je Platz zzgl. MwSt. Der Termin ist offen. Warteliste unverbindlich, keine Buchung und keine erfundene Gruppengröße. Spezialisiertes Claude-Code-Angebot, keine pauschale Umbenennung.

Hauptziel `#warteliste`, Kursorientierung `#kurs`, Schichten `#schichten`, Begleitung `#begleitung`, Rahmen `#rahmen`, Fragen `#fragen`. Einstieg `/akademie`, Übersicht `/akademie-hub`. Bestehender Anmelde-Endpunkt, Validierung, Einwilligung und Double-Opt-in bleiben erhalten. Keine echte Testanmeldung versenden.

## Dateien und Reproduzierbarkeit

- Seitenroute: `src/app/akademie/webseiten-mit-claude-code/page.tsx`.
- Komponenten `WerkstattReise`, `WerkstattObjekt`, `WerkstattModell`, `WerkstattAtelier`, `WerkstattVerbindungen`, `WerkstattGalerie`, `WerkstattSpirale`, `WerkstattMentor`, `WerkstattInhalte`.
- Neue Gestaltungsregeln: `src/components/webkurs/werkstatt-zukunft.css`, nach den bestehenden Werkstattstilen geladen.
- Blender-Quelle: `docs/Brandstrategie/3d/werkzeugkasten.blend`.
- Reproduzierbarer Modellbau: `scripts/werkstatt-baukasten.py`. Ausführung mit Blender im Hintergrund erstellt GLB und gerenderten PNG-Fallback.
- Webmodell: `public/akademie/webkurs/3d/werkzeugkasten.glb`, rund 3 MB und 7.694 indizierte Dreiecke. Modellgruppen `Module_01` bis `Module_06`, `Lid`, `ProjectScreen`.
- Bildmotive: `public/akademie/webkurs/holo/{plan,aufbau,bildwelt,bewegung,technik,sichtbarkeit}.png`.
- Bilder werden über Next Image mit angepassten Größen geladen. Das WebGL-Modul lädt dynamisch; ein gerenderter Bildfallback bleibt verfügbar. Renderframes entstehen bei Scroll- oder Mausänderungen. Außerhalb der 3D-Szene und im verborgenen Tab wird das Modell nicht weiter gerendert.
- Arbeitszweig `codex/webkurs-schwebende-werkstatt`. Lokalen Commit am 14.12.2026 von Ilja freigegeben; kein Push oder Deployment beauftragt.

## Bildgenerierung

Sechs Motive mit der integrierten Bildgenerierung; generierte Gestaltungsbeispiele, keine Kundenreferenzen. Gemeinsame Promptvorgaben: cinematic photoreal CGI, futuristic spatial design laboratory, warm charcoal, smoked glass, brushed champagne-gold metal, fine amber light, three-quarter perspective, quiet left area, no text or logos.

1. Plan: materialisierte Architekturzeichnung und schwebendes Prisma.
2. Aufbau: sechs schwebende Architekturplatten an einer goldenen Achse.
3. Bildwelt: Flüssigmetall, optische Glasrahmen und imaginäre Landschaften.
4. Bewegung: kinetische Orbit-Skulptur mit Lichtspuren.
5. Technik: zerlegter Glas-Siliziumkern.
6. Sichtbarkeit: gläserner Globus mit verbundenen Satelliten und Pavillon.

Die Originale bleiben im lokalen Codex-Verzeichnis für generierte Bilder. Die Projektkopien liegen im oben genannten Repository.

## Prüfung

- Copywriting-Überarbeitung vom 14.12.2026: Header mit vollständigem Live-Umfang, Preis und zwei Sprunglinks; konkrete sechs Wochen, ICP/Conversion, SEO/GEO, Formulare, E-Mail-Abläufe und Sicherheitsgrundlagen in den sichtbaren Kursinhalten. Metadaten und strukturierte Kurs-/FAQ-Daten verwenden denselben Inhaltsstand.
- Desktop 1280 × 720, Laptop 1024 × 768, Tablet 768 × 1024 und Handy 375 × 800 geprüft. Der vollständige mobile Einstieg scrollt vor dem Anheften der 3D-Bühne. Eine Überlappung im Problem-Lösung-Abschnitt wurde behoben; der zweite Kursbutton ist auch auf dem Tablet sichtbar. Kein horizontaler Überlauf in den geprüften Größen.
- Kursinhalte-Link erreicht Woche 1; Preis-Link und Wartelisten-Link geprüft. Keine fehlenden Hash-Ziele oder kaputten geladenen Bilder. FAQ per Enter geöffnet. Ruhige Ansicht mit sechs Inhaltsmodulen und normalem Dokumentfluss geprüft. Keine Anmeldung versendet.
- `tsc --noEmit --incremental false`, gezieltes ESLint und `git diff --check` ohne Fehler. Produktionsbuild erfolgreich; separate Typprüfung erforderlich, weil die Next-Konfiguration die Typprüfung überspringt. Finale Produktionsvorschau auf 127.0.0.1:4318 mit geladenem Blender-Modell und ohne Konsolenfehler oder Warnungen geprüft.

- Nach der Verbindung von Modulen und Bildwelten erneut geprüft: direkte Übernahme der sechs Modulpositionen, Vergrößerung der ersten Bildwelt, Rückwärtslauf in denselben Zwischenzustand, Ankunft des letzten Motivs im Entwurf. Desktop bei 1107 × 692 CSS-Pixeln und Handy bei 375 × 800; kein horizontaler Überlauf, mobile Fließtexte 18 px.
- Ruhige Ansicht erneut bestätigt: sechs statische Inhalte, Bühne im normalen Dokumentfluss, bewegte Bildflächen ausgeblendet. Browserkonsole ohne Fehler oder Warnungen. TypeScript und gezieltes ESLint nach der letzten Materialkorrektur ohne Meldungen.

- TypeScript separat geprüft, weil die vorhandene Next-Konfiguration Typfehler im Build überspringt. Gezieltes ESLint ohne Meldungen.
- Desktop- und Handyansichten visuell geprüft, unter anderem bei 1280 × 800 und 375 × 667 CSS-Pixeln. Keine horizontale Seitenüberbreite. Karten, Bildwechsel, Mausreaktion und Öffnung der sechs Blender-Module geprüft.
- Mobile Fließtexte 18 px, FAQ-Fragen 28 px und Antworten 18 px am DOM gemessen. FAQ per Enter geöffnet, sichtbarer Fokus mit 3-px-Kontur.
- Ruhige Ansicht über den tatsächlichen Link aufgerufen: sechs statische Bildkarten, normale Dokumenthöhe, keine angeheftete Bühne. Screenreader-Gliederung enthält alle sechs Inhalte.
- Aktuelles Porträt geladen, dekorative Signatur nicht mehr im DOM; Desktop-Fließtext dort 21,12 px. Mobile Partikelgröße an die tatsächliche Fotofläche angepasst.
- Frühere Formularprüfung: leeres Absenden fokussiert das erste Pflichtfeld; keine Anmeldung versendet. Versand ohne Produktionsumgebungsvariablen nicht als End-to-End-Test ausgeführt.
- Eine Entwicklungswarnung zur Position des 3D-Fallbackbilds wurde durch eine explizite positionierte Hülle behoben. Kein neuer Konsolenfehler bei den anschließenden Prüfungen.
- Produktionsbuild erfolgreich. Abschließende Prüfung auf Port 4318: Blender-Baukasten geschlossen und geöffnet, Übergang in die Bildwelten und Schriftgrößen visuell bestätigt; keine Browserwarnungen oder Konsolenfehler. Vorschau am Einstieg geöffnet.
