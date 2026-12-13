/* Der Trainingsablauf des Kurses: EINE Quelle für die Kursseite (Sessions, Werkzeuge) und für das PDF.
   Nach jeder Änderung hier das PDF neu bauen:  node scripts/trainingsablauf.mjs
   Das schreibt public/akademie/second-brain-trainingsablauf.pdf.
   Bewusst ohne Datum und ohne Minuten: der Ablauf gilt für jeden Lauf, die Termine stehen in cohorts.ts.
   Nur einfache Daten, kein JSX: das Bauskript liest diese Datei direkt mit Node. */

export const ABLAUF_PDF = "/akademie/second-brain-trainingsablauf.pdf";

/* Die vier Werkzeuge, die jeder am Ende eingerichtet hat. `id` wählt Logo oder Symbol. */
export type Werkzeug = { id: "comet" | "notebooklm" | "obsidian" | "claude"; name: string; zusatz: string; rolle: string; text: string; workshop: 1 | 2 };

export const WERKZEUGE: Werkzeug[] = [
  { id: "comet", name: "Comet Browser", zusatz: "mit Perplexity", rolle: "Deine Recherche", text: "Dein KI-Browser. Perplexity ist direkt eingebaut, du findest und liest Quellen ohne 20 offene Tabs.", workshop: 1 },
  { id: "notebooklm", name: "Gemini Notebook", zusatz: "früher NotebookLM", rolle: "Deine Expertendatenbank", text: "Videos, PDFs und Webseiten werden zu einer Wissensdatenbank, die du befragen kannst.", workshop: 1 },
  { id: "obsidian", name: "Obsidian", zusatz: "mit PARA-Struktur", rolle: "Dein Second Brain", text: "Dein Wissen als einfache Dateien auf deinem Rechner, verlinkt und geordnet. Es gehört dir.", workshop: 1 },
  { id: "claude", name: "Claude Code", zusatz: "mit deinem Projektkontext", rolle: "Dein Arbeitswerkzeug", text: "Claude arbeitet mit den Dateien und dem Kontext, die du für dein Projekt freigibst.", workshop: 1 },
];

/* Ein Schritt im Workshop. `art`: "werkzeug" = eines der vier Werkzeuge oben (mit `id`),
   "baustein" = was sie verbindet, "rahmen" = Ankommen und Abschluss (nur im PDF). */
export type Schritt = { art: "rahmen" | "werkzeug" | "baustein"; id?: Werkzeug["id"]; name: string; text: string };

export type Workshop = { nr: 1 | 2; art: string; titel: string; mit: string; schritte: Schritt[]; danach: string[] };

export const WORKSHOPS: Workshop[] = [
  {
    "nr": 1,
    "art": "Workshop 1 · 3 Stunden live",
    "titel": "Claude Code und dein Second Brain",
    "mit": "Claude Code, Obsidian und deiner CLAUDE.md",
    "schritte": [
      {
        "art": "rahmen",
        "name": "Dein Ziel",
        "text": "Welches Projekt bringst du mit? Wir wählen einen ersten Anwendungsfall und prüfen die Vorbereitung."
      },
      {
        "art": "werkzeug",
        "id": "claude",
        "name": "Claude Code startklar machen",
        "text": "Installation, Anmeldung, Terminal und erste Aufgabe. Du verstehst, wo Claude arbeitet und wie du Änderungen prüfst."
      },
      {
        "art": "werkzeug",
        "id": "obsidian",
        "name": "Dein Second Brain",
        "text": "Wir strukturieren Wissen, Projekte und Notizen in einem eigenen Ordner. Ein vorhandener Vault kann die Basis sein."
      },
      {
        "art": "baustein",
        "name": "Deine CLAUDE.md",
        "text": "Dein Kontext: Ziele, Arbeitsweise, Schreibstil und klare Grenzen für den Zugriff auf Dateien."
      },
      {
        "art": "baustein",
        "name": "Ein Setup für echte Arbeit",
        "text": "Projektordner, Sicherung und wiederholbare Abläufe. Wir prüfen Ergebnisse, bevor Änderungen übernommen werden."
      },
      {
        "art": "rahmen",
        "name": "Deine erste Anwendung",
        "text": "Du bearbeitest eine kleine Aufgabe aus deinem Projekt und hältst die nächsten Schritte fest."
      }
    ],
    "danach": [
      "Ein eingerichtetes Claude Code mit einem getesteten Arbeitsablauf",
      "Dein Second Brain und eine persönliche CLAUDE.md",
      "Eine erste Anwendung für dein eigenes Projekt"
    ]
  },
  {
    "nr": 2,
    "art": "Workshop 2 · 3 Stunden live",
    "titel": "Skills für deine Projekte",
    "mit": "deinem Setup, passenden Skills und eigenen Anwendungsfällen",
    "schritte": [
      {
        "art": "rahmen",
        "name": "Was hat funktioniert?",
        "text": "Wir klären offene Setup-Fragen und schauen auf deine Erfahrungen seit Workshop 1."
      },
      {
        "art": "baustein",
        "name": "Skills verstehen und prüfen",
        "text": "Was macht ein Skill, wann hilft er und wie passt du ihn an? Wir prüfen Quelle, Anforderungen und Zugriffe vor dem Einrichten."
      },
      {
        "art": "baustein",
        "name": "Wissen und Recherche",
        "text": "Quellen sammeln, Notizen strukturieren und Projektergebnisse im Second Brain wiederfinden."
      },
      {
        "art": "baustein",
        "name": "Schreiben und Projektarbeit",
        "text": "Texte in deinem Stil, klare nächste Schritte und wiederkehrende Aufgaben. Du wählst Skills passend zu deiner Arbeit."
      },
      {
        "art": "baustein",
        "name": "Verbindungen nach Bedarf",
        "text": "Wir besprechen, wann weitere Werkzeuge und MCP-Verbindungen deinem Projekt helfen, und richten einen passenden Anwendungsfall ein."
      },
      {
        "art": "rahmen",
        "name": "Dein Projekt weiterführen",
        "text": "Du testest den Ablauf, dokumentierst ihn und bringst offene Fragen zur Q&A mit."
      }
    ],
    "danach": [
      "Passende Skills für deine Arbeit, die du verstehst und anpassen kannst",
      "Ein erprobter Anwendungsfall aus deinem Projekt",
      "Eine Routine, mit der du dein Second Brain weiterführst"
    ]
  }
];

export const FRAGESTUNDE = {
  art: "Fragestunde · 1 Stunde live",
  titel: "Dein Sicherheitsnetz",
  text: "Nach dem zweiten Workshop arbeitest du ein paar Tage mit deinem Setup. Was dabei offen bleibt, klären wir hier gemeinsam.",
};

/* Was du mitbekommst. Quelle: Kurs-Handout („Alle Befehle, Prompts & Skills“), Kurspaket Teil 2 und die
   Aufzeichnung vom Oktober 2026, in der Ilja das Design-Paket ausgegeben hat.
   `symbol` ist der Name eines lucide-Symbols (Seite: Werkzeuge der Bibliothek, PDF: dieselbe Datei). */
export type Posten = { symbol: string; name: string; text: string };

/* Aus diesen Skills wählen wir in Workshop 2 passend zum Projekt aus. Die Sätze sind bewusst kurz:
   auf der Seite steht jeder Posten in einer Zeile, damit der Abschnitt in ein Laptop-Fenster passt. */
export const SKILLS: Posten[] = [
  { symbol: "notebook-pen", name: "Closing-Routine", text: "Ein Wort am Ende, und Claude schreibt deine Tagesnotiz." },
  { symbol: "shield-check", name: "Repo-Vetting", text: "Cybersecurity für GitHub: erst prüfen, dann installieren." },
  { symbol: "pen-line", name: "Humanizer", text: "Nimmt deinen Texten den KI-Klang, in deinem Stil." },
  { symbol: "book-open-check", name: "Notebook-Skill", text: "Claude bedient dein Gemini Notebook selbst." },
  { symbol: "brain", name: "Memory", text: "Claude merkt sich, woran ihr arbeitet." },
];

export const VORLAGEN: Posten[] = [
  { symbol: "book-open-check", name: "Weitere Skills mit Anwendungsfällen", text: "Die Bibliothek unterstützt Wissen, Recherche, Schreiben und Projektarbeit." },
  { symbol: "folder-tree", name: "Starter-Vault mit PARA-Struktur", text: "Acht Ordner, fertig angelegt." },
  { symbol: "file-text", name: "Vorlage für deine CLAUDE.md", text: "Claude befragt dich und schreibt die Datei." },
  { symbol: "clipboard-copy", name: "Alle Prompts und Befehle", text: "Zum Kopieren auf deiner Kurs-Seite." },
];

export const DESIGN_PAKET: Posten[] = [
  { symbol: "palette", name: "Design-Skills für Claude", text: "UI UX Pro Max, Frontend Design, Taste Design." },
  { symbol: "swatch-book", name: "Über 50 Design-Vorlagen", text: "Design-Systeme im Stil bekannter Marken." },
];

/* Was die vier Werkzeuge verbindet: alle Bausteine aus beiden Workshops, für die Zeile unter den Werkzeugen. */
export const BAUSTEINE = WORKSHOPS.flatMap((w) => w.schritte.filter((s) => s.art === "baustein").map((s) => ({ ...s, workshop: w.nr })));
