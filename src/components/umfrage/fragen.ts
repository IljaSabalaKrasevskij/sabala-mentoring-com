/* Umfrage „KI im Business-Alltag 2027“: alle Fragen, Kapitel und das Gewinnspiel an einer Stelle.
   Die Seite (Umfrage.tsx), die Prüfung im Server (src/lib/umfrage-pruefen.ts) und der Akademie-Hinweis lesen von hier.
   Englische Texte stehen in fragen.en.ts, mit denselben ids und derselben Reihenfolge der Antworten.
   Gespeichert wird immer der deutsche Wortlaut, so landen beide Sprachen in einer Auswertung.

   art:  eins = eine Antwort (springt weiter) · mehrere = mehrere Antworten · skala = 0 bis 10
         offen = Text, mit stimme auch als Sprachnachricht · themen = Trainings in Gruppen · zuerst = eins aus den Themen
         kontakt = Vorname, Mail, Telefon
   wenn: Die Frage erscheint nur, wenn die genannte Antwort passt (nicht dabei / gefüllt).
   Ohne App-Importe, damit umfrage.test.mjs die Datei direkt mit Node laden kann. */

export type Option = string | readonly [string, string]; // Antwort, darunter klein ein Beispiel
export type Art = "eins" | "mehrere" | "skala" | "offen" | "themen" | "zuerst" | "kontakt";
export type Frage = {
  id: string;
  teil: number;
  art: Art;
  pflicht: boolean;
  frage: string;
  hinweis?: string;
  platzhalter?: string;
  optionen?: readonly Option[];
  max?: number;
  exklusiv?: string;
  enden?: readonly [string, string];
  gruppen?: readonly (readonly [string, readonly string[]])[];
  stimme?: boolean;
  kurz?: boolean;
  wenn?: { frage: string; nicht?: readonly string[]; gefuellt?: boolean };
};

export const label = (o: Option) => (typeof o === "string" ? o : o[0]);

/* Bis dahin läuft das Gewinnspiel: 17.1.2027, 23:59 Uhr deutscher Zeit. Danach schließt die Seite (page.tsx) und der Akademie-Hinweis verschwindet. */
export const ENDE = Date.parse("2027-01-17T23:59:59+01:00");
export const umfrageLaeuft = (jetzt = Date.now()) => jetzt <= ENDE;

export const UMFRAGE = {
  titel: "KI im Business-Alltag 2027",
  // Erste Folie: ein Satz, dann drei Vorteile. {1} {2} {3} stehen für die Preise im Gewinnspiel.
  intro: "Nimm dir 5 Minuten. Das bekommst du dafür:",
  nutzen: [
    ["Gewinne bis zu {1}", "Drei Gutscheine für meine KI-Akademie"],
    ["Die Auswertung bekommst du zuerst", "Wie andere KI nutzen und was sie dafür zahlen."],
    ["Du bestimmst mit, was ich 2027 beibringe", "Was die meisten brauchen, wird ein KI-Training."],
  ] as const,
  // Steht vor der ersten Aufnahme. Gleicher Wortlaut wie bei der Annahme-Stelle (Fassung 1), dort wird die Zustimmung mit Zeit gespeichert.
  einwilligungStimme:
    "Deine Sprachnachricht wird in der EU gespeichert und auf Iljas Rechner in Tbilisi abgetippt, von einem Programm, das ohne Internet arbeitet. Spätestens nach 30 Tagen ist sie gelöscht. Den abgetippten Text liest auch Iljas KI-Assistent Claude (Anthropic, USA), deine Stimme hört nur Ilja.",
  bilder: { start: "/umfrage/ilja.jpg", ende: "/umfrage/ilja-ende.jpg" },
  gewinnspiel: {
    preise: [150, 50, 25] as const,
    titel: "Drei Gutscheine für meine KI-Akademie",
    satz: "Ich verlose sie unter allen, die bis 17.1.2027 mitmachen. Einlösbar in allen meinen KI-Trainings.",
    frist: "Mitmachen bis 17.1.2027",
    lostopf: "Mit dem Absenden bist du im Lostopf für die drei Gutscheine.",
    danke: "Am 18.1.2027 lose ich die drei Gutscheine aus. Wer gewinnt, bekommt eine Mail von mir.",
    bedingungen: [
      ["Veranstalter", "Sabala Mentoring LLC, 30 N Gould St Ste N, Sheridan, WY 82801, USA, vertreten durch Ilja Krasevskij. Kontakt: sabala@sabala-mentoring.com"],
      ["Wer mitmacht", "Alle, die die Umfrage bis zum 17.1.2027 um 23:59 Uhr (MEZ) abschicken und eine gültige E-Mail-Adresse angeben. Du musst mindestens 18 Jahre alt sein. Jede Person kann einmal teilnehmen. Die Teilnahme kostet nichts und hängt nicht von einem Kauf ab."],
      ["Die Gewinne", "1. Preis: ein Gutschein über {1}. 2. Preis: ein Gutschein über {2}. 3. Preis: ein Gutschein über {3}. Die Gutscheine gelten für alle KI-Trainings der Sabala KI-Akademie und sind bis zum 31.12.2027 einlösbar. Eine Auszahlung in Geld ist nicht möglich."],
      ["Auslosung", "Am 18.1.2027 lose ich die Gewinner per Zufall aus allen gültigen Teilnahmen aus und schreibe ihnen eine Mail. Meldet sich jemand nicht innerhalb von 14 Tagen, lose ich diesen Preis neu aus."],
      ["Deine Daten", "Deine Angaben nutze ich für die Auswertung der Umfrage, für die Auslosung, für eine Bestätigung per Mail und um die Gewinner zu benachrichtigen. Meine KI-Updates bekommst du nur, wenn du das Häkchen setzt und es per Mail bestätigst. Mehr in der Datenschutzerklärung auf sabala-mentoring.com."],
      ["Sonst noch", "Wer falsche Angaben macht oder mehrfach teilnimmt, kann ausgeschlossen werden. Das Gewinnspiel hat nichts mit Instagram, Facebook oder LinkedIn zu tun und wird von ihnen weder gesponsert noch betreut."],
    ] as const,
  },
  // Bilder in Iljas Bildsprache (Bleistift und Gouache), alle schon auf der Webseite. fokus = Bildmitte (object-position).
  teile: [
    { name: "Du und dein Business", satz: "Zwei schnelle Fragen zum Start.", bild: "/images/onepager/differential-begleiter.jpg", fokus: "50% 40%" },
    { name: "Dein Alltag", satz: "Wohin deine Zeit wirklich geht.", bild: "/beratung/fragen.jpg", fokus: "60% 50%" },
    { name: "Deine Programme", satz: "Wofür du zahlst und was dich nervt.", bild: "/blog/webseite-mit-ki-bauen-2026/layers.jpg", fokus: "66% 55%" },
    { name: "Du und KI", satz: "Halbzeit. Jetzt geht es um KI.", bild: "/blog/eu-ai-act-coach-2026/rules.jpg", fokus: "82% 60%" },
    { name: "Was du lernen willst", satz: "Deine Themen für 2027.", bild: "/beratung/gespraech.jpg", fokus: "45% 50%" },
    { name: "Dein Invest", satz: "Worauf es dir bei einem Training ankommt.", bild: "/blog/was-kostet-ki-webseite/scale.jpg", fokus: "62% 55%" },
    { name: "Zum Schluss", satz: "Danach bist du im Lostopf.", bild: "/images/onepager/werte-schluss-meer.jpg", fokus: "48% 60%" },
  ],
};

export const FRAGEN: Frage[] = [
  // ── Teil 1 · Du und dein Business ──
  { id: "arbeit", teil: 1, art: "eins", pflicht: true, frage: "Wie arbeitest du?",
    optionen: ["Selbständig, allein", "Selbständig mit kleinem Team (bis 10)", "Firma mit mehr als 10 Leuten", "Agentur oder Studio", "Angestellt", "Ich gründe gerade"] },
  { id: "branche", teil: 1, art: "eins", pflicht: true, frage: "In welcher Branche bist du?",
    optionen: ["Coaching, Training, Beratung", "Gesundheit und Therapie", "Kreativ: Design, Foto, Text", "Handwerk und Produktion", "Handel und E-Commerce", "Agentur, IT, Marketing", "Immobilien, Finanzen, Recht", "Etwas anderes"] },

  // ── Teil 2 · Dein Alltag ──
  { id: "stunden", teil: 2, art: "eins", pflicht: true, frage: "Wie viele Stunden pro Woche gehen für Aufgaben drauf, die dir kein Geld bringen?",
    hinweis: "Mails, Verwaltung, Rechnungen, Organisation",
    optionen: ["Unter 5", "5 bis 10", "10 bis 20", "Mehr als 20", "Weiß ich nicht"] },
  { id: "zeitfresser", teil: 2, art: "mehrere", max: 3, pflicht: true, frage: "Was frisst am meisten Zeit?", hinweis: "Wähle bis zu drei.",
    optionen: ["E-Mails und Nachrichten", "Social Media und Inhalte", "Angebote und Rechnungen", "Belege und Buchhaltung", "Termine und Organisation", "Kundenbetreuung", "Recherche", "Webseite pflegen", "Präsentationen und Unterlagen", "Neue Kunden finden"] },
  { id: "bremse", teil: 2, art: "eins", pflicht: true, frage: "Was bremst dein Business gerade am meisten?",
    optionen: ["Zu wenig Zeit", "Zu wenig Kunden oder Anfragen", "Zu wenig Sichtbarkeit", "Zu viel Verwaltung", "Meine Preise sind zu niedrig", "Mir fehlt Hilfe im Team", "Ich weiß nicht, was ich automatisieren kann", "Nichts, es läuft"] },
  { id: "beschaeftigt", teil: 2, art: "offen", stimme: true, pflicht: false, frage: "Was beschäftigt dich in deinem Business gerade am meisten?",
    hinweis: "Schreib es auf oder sprich es einfach ein, bis zu drei Minuten." },

  // ── Teil 3 · Deine Programme ──
  { id: "abos", teil: 3, art: "mehrere", pflicht: true, exklusiv: "Keins davon", frage: "Für welche Programme zahlst du gerade?",
    hinweis: "Tipp alles an, wofür du ein Abo hast.",
    optionen: [
      ["E-Mail und Newsletter", "KlickTipp, ActiveCampaign, Mailchimp, Brevo"],
      ["Webseite und Hosting", "Wix, Squarespace, WordPress, Webflow"],
      ["Kurse und Mitgliederbereich", "Elopage, Digistore24, Kajabi, Memberspot"],
      ["Termine und Buchung", "Calendly, Acuity, TidyCal"],
      ["Videocalls", "Zoom, Teams"],
      ["Design und Bilder", "Canva Pro, Adobe"],
      ["Social Media planen", "Later, Metricool, Hootsuite"],
      ["CRM und Vertrieb", "HubSpot, Pipedrive"],
      ["Buchhaltung und Rechnungen", "lexoffice, sevDesk"],
      ["Projekte und Notizen", "Notion, Asana, ClickUp"],
      ["Funnel und Landingpages", "Funnelcockpit, systeme.io"],
      ["KI-Abos", "ChatGPT, Claude, Midjourney"],
      "Keins davon",
    ] },
  { id: "ausgaben", teil: 3, art: "eins", pflicht: true, frage: "Was zahlst du ungefähr im Monat für alle Programme zusammen?",
    optionen: ["Unter 50 €", "50 bis 150 €", "150 bis 300 €", "300 bis 600 €", "Mehr als 600 €", "Keine Ahnung"] },
  { id: "mailprogramm", teil: 3, art: "eins", pflicht: true, frage: "Womit schickst du deinen Kunden Newsletter oder Rundmails?",
    optionen: ["Ich verschicke keine", "Direkt aus Gmail oder Outlook", "KlickTipp", "ActiveCampaign", "Mailchimp", "Brevo", "CleverReach", "rapidmail", "MailerLite", "Kit (früher ConvertKit)", "Quentn", "systeme.io", "HubSpot", "Ein anderes"] },
  { id: "mailkosten", teil: 3, art: "eins", pflicht: true, wenn: { frage: "mailprogramm", nicht: ["Ich verschicke keine", "Direkt aus Gmail oder Outlook"] },
    frage: "Was kostet dich dein Mailprogramm im Monat?",
    optionen: ["Nichts, kostenlose Version", "Bis 20 €", "20 bis 50 €", "50 bis 100 €", "100 bis 200 €", "Mehr als 200 €"] },
  { id: "kuendigen", teil: 3, art: "offen", kurz: true, pflicht: false, frage: "Welches Abo würdest du am liebsten sofort kündigen?",
    platzhalter: "z. B. mein Newsletter-Programm" },
  { id: "kuendigen_warum", teil: 3, art: "mehrere", pflicht: false, wenn: { frage: "kuendigen", gefuellt: true }, frage: "Warum würdest du es kündigen?",
    optionen: ["Zu teuer für das, was ich nutze", "Wird ständig teurer", "Zu kompliziert", "Ich nutze nur einen Bruchteil", "Meine Daten liegen bei denen", "Schlechter Support"] },
  { id: "selbst_bauen", teil: 3, art: "eins", pflicht: true, frage: "Würdest du so ein Programm selbst bauen, wenn KI dir dabei hilft?",
    optionen: ["Ja, sofort", "Vielleicht, wenn es einfach ist", "Nein, ich kaufe lieber fertig"] },

  // ── Teil 4 · Du und KI ──
  { id: "ki_seit", teil: 4, art: "eins", pflicht: true, frage: "Seit wann nutzt du KI für deine Arbeit?",
    optionen: ["Noch gar nicht", "Weniger als 6 Monate", "6 bis 12 Monate", "1 bis 2 Jahre", "Länger als 2 Jahre"] },
  { id: "ki_oft", teil: 4, art: "eins", pflicht: true, wenn: { frage: "ki_seit", nicht: ["Noch gar nicht"] }, frage: "Wie oft nutzt du KI?",
    optionen: ["Täglich", "Mehrmals pro Woche", "Ab und zu", "Fast nie"] },
  { id: "ki_tools", teil: 4, art: "mehrere", pflicht: true, wenn: { frage: "ki_seit", nicht: ["Noch gar nicht"] }, frage: "Welche KI-Programme nutzt du?",
    optionen: ["ChatGPT", "Claude", "Gemini", "Microsoft Copilot", "Perplexity", "NotebookLM", ["Bilder", "z. B. Midjourney"], ["Stimme und Video", "z. B. ElevenLabs, HeyGen"], ["Automatisierung", "z. B. Make, Zapier, n8n"], "Claude Code", "Codex", "Cursor", "Ein anderes"] },
  { id: "lokale_ki", teil: 4, art: "eins", pflicht: true, wenn: { frage: "ki_seit", nicht: ["Noch gar nicht"] },
    frage: "Nutzt du lokale KI, also KI, die ganz auf deinem eigenen Rechner läuft, ohne Internet?",
    optionen: ["Ja", "Nein", "Ich weiß nicht, was das ist"] },
  { id: "ki_bremse", teil: 4, art: "mehrere", max: 3, pflicht: true, exklusiv: "Nichts, es läuft gut", frage: "Was hat dich bei KI bisher am meisten gebremst?",
    hinweis: "Wähle bis zu drei.",
    optionen: ["Ich weiß nicht, wo ich anfangen soll", "Die Ergebnisse klingen nicht nach mir", "Zu viele Programme, ich verliere den Überblick", "Keine Zeit zum Lernen", "Sorge um Datenschutz", "Es klappt einmal, dann nicht mehr", "Ich bekomme es nicht in meinen Alltag", "Gute Anleitungen gibt es nur auf Englisch", "Die Kosten", "Nichts, es läuft gut"] },
  { id: "ueberforderung", teil: 4, art: "skala", pflicht: true, frage: "Wie überfordert fühlst du dich gerade beim Thema KI?", enden: ["gar nicht", "komplett"] },
  { id: "sicherheit", teil: 4, art: "skala", pflicht: true, frage: "Wie sicher fühlst du dich, KI so einzusetzen, dass sie dir wirklich Zeit spart?", enden: ["gar nicht", "sehr sicher"] },
  { id: "ki_geschichte", teil: 4, art: "offen", stimme: true, pflicht: false, frage: "Erzähl kurz: Wann hast du zuletzt etwas mit KI versucht, und was ist passiert?",
    hinweis: "Gern als Sprachnachricht. Gerade die Pannen interessieren mich." },

  // ── Teil 5 · Was du lernen willst ──
  { id: "themen", teil: 5, art: "themen", pflicht: true, frage: "Welche Trainings würden dir helfen?", hinweis: "Kreuz alles an, was dich reizt.",
    gruppen: [
      ["Claude im Alltag", ["Claude richtig einrichten", "Dein Second Brain mit Obsidian und Claude", "Sprechen statt tippen"]],
      ["Recherche und Wissen", ["Recherche mit NotebookLM", "Präsentationen mit KI", "Dashboards aus deinen Daten"]],
      ["Automatisieren", ["Eigene Skills bauen", "Agenten und Routinen, die von selbst laufen", "Excel, Belege und Büro mit KI"]],
      ["Inhalte", ["Social Media mit KI", "Videos, Shorts, Stimme und Avatar", "Bilder und Musik mit KI"]],
      ["Sichtbar werden", ["Deine Webseite mit Claude Code", "Bei Google und ChatGPT gefunden werden", "Newsletter und Mails mit eigenem System"]],
      ["Eigene Werkzeuge", ["Eigene kleine Apps bauen", "Gespräche und Calls mit KI auswerten", "Datenschutz und Sicherheit mit KI"]],
    ] },
  { id: "zuerst", teil: 5, art: "zuerst", pflicht: true, wenn: { frage: "themen", gefuellt: true }, frage: "Und welches davon zuerst?" },
  { id: "abnehmen", teil: 5, art: "offen", stimme: true, pflicht: false, frage: "Wenn ich dir eine Sache mit KI abnehmen oder beibringen könnte: Welche wäre das?",
    hinweis: "Auch gern etwas, das oben fehlt." },
  { id: "format", teil: 5, art: "eins", pflicht: true, frage: "Wie lernst du am liebsten?", optionen: ["Live zum Mitmachen", "Als Aufzeichnung zum Nachschauen", "Beides"] },
  { id: "aufbau", teil: 5, art: "eins", pflicht: true, frage: "Wie soll ein Training aufgebaut sein?",
    optionen: [["Ein Termin", "rund 90 Minuten"], ["Zwei Termine", "je 2 bis 2,5 Stunden, eine Woche Übungszeit dazwischen"], ["Mehrere Termine über einige Wochen", "Schritt für Schritt, bis alles läuft"], "Ein ganzer Intensiv-Tag", "Kommt aufs Thema an"] },
  { id: "zeit", teil: 5, art: "mehrere", pflicht: true, frage: "Wann passt es dir?", hinweis: "Mehrere Antworten möglich.", optionen: ["Vormittags", "Nachmittags", "Abends", "Samstags"] },

  // ── Teil 6 · Dein Invest ──
  { id: "wichtig", teil: 6, art: "skala", pflicht: true, frage: "Wie wichtig ist es dir, 2027 mit KI richtig loszulegen?", enden: ["gar nicht", "sehr wichtig"] },
  { id: "invest_bisher", teil: 6, art: "eins", pflicht: true, frage: "Hast du schon einmal Geld in ein Online-Training zu KI investiert?",
    optionen: ["Nein, noch nie", "Ja, bis 300 €", "Ja, 300 bis 1.000 €", "Ja, mehr als 1.000 €"] },
  { id: "invest_wichtig", teil: 6, art: "mehrere", max: 3, pflicht: true, frage: "Was ist dir am wichtigsten, wenn du in ein Online-Training zu KI investierst?",
    hinweis: "Wähle bis zu drei.",
    optionen: ["Ich kann es sofort im Alltag einsetzen", ["Ich gehe mit einem fertigen Ergebnis raus", "z. B. eingerichteter Assistent, fertige Vorlagen"], "Ich kann live Fragen stellen", "Kleine Gruppe", ["Begleitung nach dem Training", "z. B. Fragen per Mail, Sprechstunde"], ["Ein Nachweis meiner KI-Kompetenz", "Teilnahmebescheinigung"], "Der Trainer setzt KI selbst jeden Tag ein", "Auf Deutsch und einfach erklärt", "Geld-zurück-Garantie", "Zahlung in Raten", "Ein günstiger Preis"] },
  { id: "invest_budget", teil: 6, art: "eins", pflicht: true, frage: "Wie viel willst du 2027 in deine KI-Weiterbildung investieren?", hinweis: "Alles zusammen, fürs ganze Jahr.",
    optionen: ["Erst mal nichts", "Bis 500 €", "500 bis 1.500 €", "1.500 bis 3.000 €", "Mehr als 3.000 €", "Weiß ich noch nicht"] },
  { id: "sparring", teil: 6, art: "eins", pflicht: true,
    frage: "KI-Sparring: einmal im Monat 90 Minuten live mit mir in der Gruppe. Deine Fragen, Use Cases zum Mitbauen, How-tos. 97 € netto im Monat, monatlich kündbar. Wäre das was für dich?",
    optionen: ["Ja, ich bin dabei", "Vielleicht", "Nein"] },

  // ── Teil 7 · Zum Schluss ──
  { id: "kontakt", teil: 7, art: "kontakt", pflicht: true, frage: "Wohin darf ich dir die Auswertung schicken?",
    hinweis: "Deine Angaben bleiben bei mir. Ich nutze sie für die Auswertung und die Auslosung. Wann dein Thema startet, erfährst du im Newsletter, wenn du unten das Häkchen setzt." },
];

/** Alle 18 Trainingsthemen in der Reihenfolge der Gruppen. */
export const THEMEN = FRAGEN.find((f) => f.id === "themen")!.gruppen!.flatMap((g) => g[1]);

/** Ist eine Antwort gegeben? Bei offenen Fragen zählt Text oder eine Aufnahme. */
export function gefuellt(a: unknown): boolean {
  if (Array.isArray(a)) return a.length > 0;
  if (a && typeof a === "object") return Boolean(String((a as { text?: string }).text ?? "").trim() || (a as { ton?: unknown }).ton);
  return a !== undefined && a !== "";
}

/** Erscheint die Frage bei diesen Antworten? */
export function sichtbar(f: Frage, antworten: Record<string, unknown>): boolean {
  if (!f.wenn) return true;
  const a = antworten[f.wenn.frage];
  if (f.wenn.gefuellt) return gefuellt(a);
  return typeof a === "string" && !(f.wenn.nicht ?? []).includes(a);
}
