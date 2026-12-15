/* Fragen und Antworten der KI-Akademie-Übersicht (/akademie-hub). Eigene Datei ohne JSX, weil die Seite
   dieselben Texte auch als maschinenlesbare Angaben (FAQPage) an Google und KI-Suchen gibt.
   Einen Link schreibst du als [Linktext](/ziel). */
export const FRAGEN: [frage: string, antwort: string][] = [
  ["Welches Angebot passt zu meinem Vorwissen?", "Du startest mit Claude Code? Der [Kickstarter mit Second-Brain-Einrichtung](/akademie) führt dich durch Setup und erste Projekte. Für den Webseiten-Kurs bringst du erste Claude-Code-Erfahrung mit. Im Sparringsraum arbeitest du an einem laufenden Projekt. Bei einer einzelnen Frage passt die Beratungsstunde."],
  ["Muss ich programmieren können?", "Für den Kickstarter und den Webseiten-Kurs brauchst du keine Programmierkenntnisse. Du solltest bereit sein, selbst auszuprobieren und dein Ergebnis zu prüfen. Im Kickstarter gehen wir auch die ersten Schritte mit dem Terminal durch."],
  ["Wie viel Zeit sollte ich einplanen?", "Der Kickstarter hat zwei Workshops à drei Stunden und eine einstündige Fragestunde innerhalb von zwei Wochen. Der Webseiten-Kurs läuft sechs Wochen mit Workshops, Fragestunden und einer Einzelstunde. Plane zusätzlich Zeit für dein eigenes Projekt ein. Der Aufwand hängt davon ab, was du bauen willst."],
  ["Brauche ich eigene Software-Abos?", "Ja, abhängig vom Angebot. Für die Claude-Code-Kurse brauchst du einen geeigneten Claude-Zugang. Eigene Software-Abos, API-Verbrauch und Hosting sind zusätzlich zum Kurspreis zu bezahlen. Die [Vorbereitung zum Kickstarter](/akademie/vorbereitung) verlinkt die aktuellen Zugangsmöglichkeiten."],
  ["Was, wenn ich einen Live-Termin verpasse?", "Plane im Kickstarter beide Workshops fest ein: Wir richten dein System gemeinsam ein. Dieser Kurs ist kein Aufzeichnungsprodukt. Beim Webseiten-Kurs und im Sparringsraum gehören Aufzeichnungen dazu. Die genauen Leistungen stehen auf der jeweiligen Angebotsseite."],
  ["Kann ich auch mit Codex teilnehmen?", "Im KI-Sparringsraum sind Claude Code und Codex willkommen. Der Kickstarter und der Webseiten-Kurs arbeiten gezielt mit Claude Code. In einer persönlichen Beratung klären wir, was zu deiner Aufgabe passt."],
  // Artikel 4 in der Fassung seit 27.7.2026 (Digital-Omnibus): Kompetenz fördern, kein bestimmtes Niveau garantieren.
  ["Hilft mir ein Kurs bei der KI-Kompetenz nach dem EU AI Act?", "[Artikel 4 der EU-KI-Verordnung](https://ai-act-service-desk.ec.europa.eu/de/ai-act/article-4) verlangt von Firmen, die KI beruflich einsetzen, dass sie die KI-Kompetenz ihrer Mitarbeiter fördern. Seit Juli 2026 steht ausdrücklich darin, dass sie kein bestimmtes Niveau garantieren müssen. Ein Teamtraining kann ein Baustein dafür sein. Das ist keine Rechtsberatung."],
];

/* Zerlegt eine Antwort in [Text, Linktext, Ziel, Text, …]. */
export const teile = (antwort: string) => antwort.split(/\[([^\]]+)\]\(([^)]+)\)/);

/* Die Antwort so, wie sie auf der Seite zu lesen ist: der Linktext bleibt, das Ziel fällt weg. */
export const ohneLinks = (antwort: string) => teile(antwort).filter((_, i) => i % 3 !== 2).join("");
