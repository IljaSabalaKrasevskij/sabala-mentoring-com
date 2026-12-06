/* Live-Workshop „Dein Weihnachtsgruß als Video“ (Dezember 2026): alle Werte und Texte an einer Stelle.
   Bauplan im Vault: Akademie/Workshop-Dezember-2026_Weihnachtsgruss-Video_Bauplan.md.
   Werte in eckigen Klammern legt Ilja fest (Termine, Frühbucher-Frist). Der Preis ist der Vorschlag aus
   Preise-Geplant.md und wandert mit dem Livegang nach Preise.md. */

export const SEITE = "/weihnachtsvideo";
/* ThriveCart-Kasse: genau diese Adresse beim Anlegen vergeben, vor dem Livegang auf 200 prüfen. */
export const KASSE = "https://sabala-mentoring.thrivecart.com/workshop-weihnachtsvideo/";
export const PREIS = 97;
/* Frühbucher 67 € bis Fr 11.12. (deutsche Zeit), danach 97 € (Ilja, 2.12.2026). Die Seite stellt sich selbst um:
   page.tsx baut sich stündlich neu (revalidate), und preisJetzt() rechnet bei jedem Bauen.
   ponytail: Funktion statt Konstante, sonst behält ein warmer Server den Preis vom ersten Laden des Moduls. */
const FRUEH_ENDE = Date.parse("2026-12-12T00:00:00+01:00");
export function preisJetzt() {
  const frueh = Date.now() < FRUEH_ENDE ? { preis: 67, bis: "Fr 11.12." } : null;
  return { frueh, preis: frueh?.preis ?? PREIS };
}

/* Termine von Ilja (1.12. und 2.12.2026): Workshop Do 17.12. um 16 Uhr, Technik-Check als 30 Minuten Q&A am Abend
   vorher um 18 Uhr, kein dritter Termin („viel zu viel Zeitaufwand“). Deutsche Zeit. */
export const KOPF_TERMIN = "Do 17. Dezember, 16 Uhr";
export const WORKSHOP_START = "2026-12-17T16:00:00+01:00";
export const WORKSHOP_ENDE = "2026-12-17T18:00:00+01:00";
/* Nach dem Workshop: Hinweise auf anderen Seiten fallen weg. Beim Bauen gerechnet, wie preisJetzt(). */
export const workshopVorbei = () => Date.now() > Date.parse(WORKSHOP_ENDE);

/* Festes Leerzeichen: Zahl und € brechen nie getrennt um. */
export const euro = (n: number) => `${n.toLocaleString("de-DE")} €`;

export const TERMINE = [
  {
    name: "Technik-Check",
    dauer: "30 Minuten Q&A",
    wann: "Mi 16.12., 18:00 bis 18:30 Uhr",
    wt: "Mi",
    tag: "16",
    text: "Am Abend vorher: Q&A für alle, die noch Hilfe brauchen, damit Claude Code bei ihnen läuft. Die Checkliste bekommst du vorab.",
  },
  {
    name: "Live-Training",
    dauer: "2 Stunden live",
    wann: "Do 17.12., 16:00 bis 18:00 Uhr",
    wt: "Do",
    tag: "17",
    text: "Wir bauen deinen Gruß gemeinsam mit meiner Vorlage. Du lernst die Schritte und wie du sie für deine nächsten Videos wiederholst.",
  },
] as const;

export const ABLAUF: [string, string][] = [
  ["0:00", "Beispiel ansehen, Vorlage öffnen und deinen Gruß planen"],
  ["0:10", "Drehbuch mit Claude: dein Gruß in 60 Sekunden"],
  ["0:25", "Deine Aufnahme oder Stimme für den Gruß vorbereiten"],
  ["0:35", "Dein eigenes Lied mit Suno erstellen"],
  ["0:45", "Bilder und Clips für deine Geschichte auswählen"],
  ["0:55", "Fünf Minuten Pause"],
  ["1:00", "Das Video mit Claude Code und meinen Skills zusammensetzen"],
  ["1:25", "Untertitel, KI-Hinweis und Export in quer und hoch"],
  ["1:40", "Den Ablauf für Reels und Erklärvideos weiterverwenden"],
  ["1:50", "Deine Fragen und letzte Anpassungen bis 18 Uhr"],
];

export const VORHER_NACHHER: [string, string][] = [
  ["Eine Karte oder Rundmail, die im Stapel landet", "60 Sekunden mit deiner Stimme und deinem eigenen Lied"],
  ["Video heißt Agentur oder ein Wochenende Schnitt", "Claude schneidet, du sagst, was du willst"],
  ["Ein Video, einmal gemacht", "Ein Ablauf für Reels, Erklärvideos und dein Angebot"],
];

export const WEGE = [
  {
    nr: 1,
    name: "Mit dir im Bild",
    satz: "Du sprichst deinen Gruß in die Handykamera, 20 bis 30 Sekunden. Den Text schreibt vorher Claude mit dir.",
    punkte: ["Die Aufnahme bleibt auf deinem Laptop", "Claude baut Einstieg, Lied, Untertitel und Abspann drumherum", "Am persönlichsten für deine Kunden"],
    bild: "/akademie/ilja-trainer-2026.jpg",
    alt: "Ilja Krasevskij nimmt seinen Gruß mit dem Handy auf",
    rec: true,
  },
  {
    nr: 2,
    name: "Ganz ohne Kamera",
    satz: "Kein Dreh. Bilder und Clips kommen echt aus dem Pexels-Archiv oder erzeugt über KIE.ai.",
    punkte: ["Dazu deine Stimme, echt eingesprochen oder als Klon", "Dein eigenes Lied unter dem Ganzen", "Ideal, wenn du nicht gern vor der Kamera stehst"],
    bild: "/weihnachtsvideo/kerze-hoch.jpg",
    alt: "Kerzenflamme in Nahaufnahme: Standbild aus Iljas Weihnachtsgruß-Video",
    rec: false,
  },
] as const;

export type Werkzeug = { name: string; rolle: string; kosten: string; art: "nötig" | "inklusive" | "für den KI-Weg" | "freiwillig" };
export const WERKZEUGE: Werkzeug[] = [
  { name: "Claude Code", rolle: "Deine Grundausstattung: Drehbuch, Aufbau und Schnitt. Vor dem Training eingerichtet.", kosten: "Claude Pro oder höher, ab 20 $ im Monat (US-Preis)", art: "nötig" },
  { name: "Skill-Paket", rolle: "Meine Skills für Drehbuch, Lied, Bilder und Schnitt, ganz ohne Schnittprogramm", kosten: "im Training dabei", art: "inklusive" },
  { name: "Suno", rolle: "Dein eigenes Lied, über den neuen Suno-MCP", kosten: "Pro ab 10 $ im Monat, geschäftlich nutzbar", art: "nötig" },
  { name: "KIE.ai", rolle: "Bilder und KI-Clips, ein Schlüssel für viele Modelle", kosten: "Guthaben ab 5 $, ein Gruß kostet rund 1 bis 3 $", art: "für den KI-Weg" },
  { name: "Pexels", rolle: "Echte Videoclips aus dem Archiv", kosten: "kostenlos, auch geschäftlich", art: "freiwillig" },
  { name: "ElevenLabs", rolle: "Deine Stimme als Klon", kosten: "6 $ im Monat", art: "freiwillig" },
];

export const MITGABEN = [
  "Dein fertiges Video in zwei Formaten: quer für Mail und Webseite, hoch für Handy und Instagram",
  "Das Skill-Paket: meine eigenen Skills für Drehbuch, Lied, Bilder, Clips und Schnitt",
  "Alle Prompts aus dem Training",
  "Die Aufzeichnung zum Nachschauen",
  "Mein Muster-Video als Vorlage für deinen Gruß und deine nächsten Videos",
  "Die Checkliste zum Einrichten",
];

export const NAECHSTE: [string, string][] = [
  ["Reels", "aus einer Idee ein kurzes Video für Instagram machen"],
  ["Erklärvideos", "dein Wissen mit passenden Bildern und deiner Stimme erklären"],
  ["Angebotsvideos", "zeigen, wie dein Produkt oder deine Dienstleistung hilft"],
];

export const PASST = [
  "Du bist selbständig oder hast eine kleine Firma und Kunden, denen du danken willst.",
  "Du willst KI praktisch anwenden und danach eigene Reels oder Erklärvideos umsetzen.",
  "Du hast einen Laptop, Claude Pro oder höher und richtest Claude Code vorab ein.",
];
export const PASST_NICHT = "Du willst ein fertiges Video bestellen, ohne selbst Hand anzulegen.";

export const FRAGEN: [string, string][] = [
  ["Kann ich das auch für Reels und andere Videos nutzen?", "Ja. Du lernst, eine Idee in einen kurzen Text zu übersetzen, Stimme und Bilder zusammenzustellen und mit Claude Code ein Video daraus zu machen. Diesen Ablauf und die Vorlagen kannst du danach für Reels, Erklärvideos und deine Angebote nutzen. Im Live-Training üben wir gemeinsam am Weihnachtsgruß."],
  ["Welches Claude-Abo brauche ich?", "Claude Pro oder höher. Claude Code ist darin enthalten und muss vor dem Training auf deinem Laptop eingerichtet sein. Das kostenlose Claude-Konto reicht für die Teilnahme nicht aus. Eine Checkliste bekommst du vorher; beim Technik-Check am 16. Dezember helfen wir bei offenen Fragen."],
  ["Wie lange dauert das Live-Training?", "Zwei Stunden: Donnerstag, 17. Dezember 2026, von 16 bis 18 Uhr deutscher Zeit (MEZ). Der freiwillige Technik-Check am Vortag von 18 bis 18:30 Uhr ist ein zusätzlicher Termin. Wir arbeiten mit vorbereiteten Vorlagen, damit du direkt mitmachen kannst."],
  ["Muss ich programmieren können?", "Nein. Claude Code schreibt den Code, du sagst in normalen Sätzen, was du willst. Mit der Checkliste richtest du vorher alles ein. Wer Hilfe braucht, kommt am Abend vorher zum Technik-Check, 30 Minuten Q&A."],
  ["Was kostet mich das zusätzlich?", "Rund 35 $ im ersten Monat: Claude Pro, Suno Pro und ein kleines KIE-Guthaben. Mit Stimmklon kommen 6 $ dazu. Alles ist monatlich kündbar."],
  ["Mac oder Windows?", "Beides geht. Wichtig ist ein Laptop, auf dem du Programme installieren darfst, und rund 10 GB freier Platz. Für die Aufnahme reicht dein Handy."],
  ["Was, wenn ich den Termin nicht schaffe?", "Du bekommst die Aufzeichnung und baust in deinem Tempo nach."],
  ["Brauche ich ein Schnittprogramm?", "Nein. Claude schneidet mit meinen Skills, du brauchst kein Schnittprogramm und musst nichts davon bedienen können."],
  ["Darf ich Lied, Bilder und Clips geschäftlich nutzen?", "Ja. Mit Suno Pro darfst du dein Lied geschäftlich nutzen. Pexels-Clips sind kostenlos, auch geschäftlich. Bei KIE.ai nehmen wir Modelle, deren Bilder du geschäftlich nutzen darfst."],
  ["Was, wenn ich noch keinen Zugang zum Suno-MCP habe?", "Der Suno-MCP ist noch in der Testphase mit Warteliste. Melde dich gleich nach dem Kauf an. Ohne Zugang machst du dein Lied direkt auf suno.com, das Ergebnis ist dasselbe."],
  ["Muss mein Gesicht ins Video?", "Nein. Beim Weg ohne Kamera brauchst du kein Bild von dir. Als Ausblick zeige ich dir, wie dein Foto deinen Gruß spricht."],
  ["Brauche ich OpenRouter oder andere Schnittstellen?", "Nein. Claude Code läuft über dein Claude-Abo, Bilder und Clips kommen über KIE.ai."],
  ["Muss ich das Video als KI kennzeichnen?", "Ja, sobald Stimme oder Bilder künstlich erzeugt sind, gehört ein sichtbarer Hinweis ins Video (EU-KI-Verordnung). Wie das unaufdringlich aussieht, ist in meinen Skills schon drin."],
  ["Bekomme ich eine Rechnung?", "Ja, die Kasse schickt sie dir direkt nach dem Kauf. Die Preise sind netto, die Mehrwertsteuer rechnet die Kasse dazu."],
];

/* Marken-Regel (1.12.2026): „Claude Code“ nur beschreibend, nie im Produktnamen, dazu dieser Hinweis. */
export const UNABHAENGIG = "Unabhängiger Workshop von Sabala Mentoring, nicht mit Anthropic verbunden. Claude und Claude Code sind Marken von Anthropic.";

/* Fertige eigene Reels aus dem Sabala-Archiv. Die Originaldateien bleiben unverändert.
   Alle Beispiele sind Anwendungen der Video-Fähigkeiten; im Training wird der Weihnachtsgruß umgesetzt. */
export const REEL_BEISPIELE = [
  {
    id: "skill-paket",
    titel: "Ein Angebot verständlich zeigen",
    beispiel: "Mein Skill-Paket",
    dauer: "0:33",
    text: "Eine klare Idee, kurze Sätze und passende Einblendungen. So erklärst du, was in deinem Angebot steckt.",
  },
  {
    id: "drei-regeln",
    titel: "Wissen als Reel weitergeben",
    beispiel: "Drei Regeln gegen KI-Klang",
    dauer: "0:32",
    text: "Du machst aus deinem Wissen ein kurzes Drehbuch und zeigst zu jedem Tipp ein verständliches Beispiel.",
  },
  {
    id: "mooni-voice",
    titel: "Eine Anwendung erklären",
    beispiel: "Mooni Voice",
    dauer: "0:31",
    text: "Bildschirmaufnahmen, Stimme und Untertitel machen sichtbar, wie ein Produkt funktioniert und wofür es hilft.",
  },
] as const;
