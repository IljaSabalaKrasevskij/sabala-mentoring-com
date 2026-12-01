/* Live-Workshop „Dein Weihnachtsgruß als Video“ (Dezember 2026): alle Werte und Texte an einer Stelle.
   Bauplan im Vault: Akademie/Workshop-Dezember-2026_Weihnachtsgruss-Video_Bauplan.md.
   Werte in eckigen Klammern legt Ilja fest (Termine, Frühbucher-Frist). Der Preis ist der Vorschlag aus
   Preise-Geplant.md und wandert mit dem Livegang nach Preise.md. */

export const SEITE = "/weihnachtsvideo";
/* ThriveCart-Kasse: genau diese Adresse beim Anlegen vergeben, vor dem Livegang auf 200 prüfen. */
export const KASSE = "https://sabala-mentoring.thrivecart.com/workshop-weihnachtsvideo/";
export const PREIS = 97;
/* ponytail: null, wenn es keinen Frühbucherpreis gibt. Dann zeigt die Seite nur PREIS. */
export const FRUEH: { preis: number; bis: string } | null = { preis: 77, bis: "Fr 11.12." };
export const PREIS_JETZT = FRUEH?.preis ?? PREIS;

/* Termine bestätigt von Ilja am 1.12.2026 („Okay, die Daten“), alle drei um 16 Uhr deutscher Zeit. */
export const KOPF_TERMIN = "Do 17. Dezember, 16 Uhr";
export const WORKSHOP_START = "2026-12-17T16:00:00+01:00";
export const WORKSHOP_ENDE = "2026-12-17T18:30:00+01:00";

/* Festes Leerzeichen: Zahl und € brechen nie getrennt um. */
export const euro = (n: number) => `${n.toLocaleString("de-DE")} €`;

export const TERMINE = [
  {
    name: "Technik-Check",
    dauer: "30 Minuten",
    wann: "Mo 14.12., 16:00 bis 16:30 Uhr",
    text: "Claude Code läuft, deine Konten sind angelegt, der Bausatz startet auf deinem Laptop.",
  },
  {
    name: "Workshop",
    dauer: "2,5 Stunden",
    wann: "Do 17.12., 16:00 bis 18:30 Uhr",
    text: "Wir bauen deinen Gruß gemeinsam, Schritt für Schritt. Am Ende ist er fertig.",
  },
  {
    name: "Feinschliff",
    dauer: "60 Minuten",
    wann: "Fr 18.12., 16:00 bis 17:00 Uhr",
    text: "Du zeigst dein Video, wir machen es richtig gut. Danach geht es raus, vor Weihnachten.",
  },
] as const;

export const ABLAUF: [string, string][] = [
  ["0:00", "Das Ergebnis zuerst: mein Gruß an meine Kunden"],
  ["0:05", "Drehbuch mit Claude: dein Gruß in 60 Sekunden"],
  ["0:20", "Aufnahme: du vor der Handykamera oder nur deine Stimme"],
  ["0:35", "Dein eigenes Lied über den Suno-MCP"],
  ["0:50", "Pause"],
  ["1:00", "Bilder und Clips: echt aus dem Pexels-Archiv oder erzeugt über KIE.ai"],
  ["1:25", "Schnitt mit Remotion"],
  ["1:55", "Untertitel, KI-Hinweis und zwei Formate: quer und hoch"],
  ["2:15", "Verschicken und vom Gruß zum Erklärvideo"],
  ["2:25", "Deine Fragen"],
];

export const VORHER_NACHHER: [string, string][] = [
  ["Eine Karte oder Rundmail, die im Stapel landet", "60 Sekunden mit deiner Stimme und deinem eigenen Lied"],
  ["Video heißt Agentur oder ein Wochenende Schnitt", "Claude schneidet, du sagst, was du willst"],
  ["Ein Video, einmal gemacht", "Ein Setup für Erklärvideo, Produktvideo und Neujahrsgruß"],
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
    bild: "/weihnachtsvideo/tuer.jpg",
    alt: "Winterabend: Holztür mit Tannenkranz und goldener Schleife, Laterne, fallender Schnee",
    rec: false,
  },
] as const;

export type Werkzeug = { name: string; rolle: string; kosten: string; art: "nötig" | "für den KI-Weg" | "freiwillig" };
export const WERKZEUGE: Werkzeug[] = [
  { name: "Claude Code", rolle: "Führt Regie: Drehbuch, Aufbau und Schnitt", kosten: "mit Claude Pro, 20 $ im Monat", art: "nötig" },
  { name: "Suno", rolle: "Dein eigenes Lied, über den neuen Suno-MCP", kosten: "Pro ab 10 $ im Monat, geschäftlich nutzbar", art: "nötig" },
  { name: "Remotion", rolle: "Macht aus Code ein fertiges Video", kosten: "kostenlos für Einzelne und Firmen bis drei Mitarbeitende", art: "nötig" },
  { name: "KIE.ai", rolle: "Bilder und KI-Clips, ein Schlüssel für viele Modelle", kosten: "Guthaben ab 5 $, ein Gruß kostet rund 1 bis 3 $", art: "für den KI-Weg" },
  { name: "Pexels", rolle: "Echte Videoclips aus dem Archiv", kosten: "kostenlos, auch geschäftlich", art: "freiwillig" },
  { name: "ElevenLabs", rolle: "Deine Stimme als Klon", kosten: "6 $ im Monat", art: "freiwillig" },
];

export const MITGABEN = [
  "Dein fertiges Video in zwei Formaten: quer für Mail und Webseite, hoch für Handy und Instagram",
  "Der Bausatz: meine Remotion-Vorlage zum Wiederverwenden",
  "Das Skill-Paket: meine eigenen Skills für Drehbuch, Lied, Bilder, Clips und Schnitt",
  "Alle Prompts aus dem Workshop",
  "Die Aufzeichnung aller drei Termine",
  "Mein Muster-Video als Projekt zum Nachbauen",
];

export const NAECHSTE: [string, string][] = [
  ["Erklärvideo", "für deine Startseite: was du machst, in 60 Sekunden"],
  ["Produktvideo", "für dein Angebot oder deine Dienstleistung"],
  ["Neujahrsgruß", "falls es vor Weihnachten knapp wird"],
];

export const PASST = [
  "Du bist selbständig oder hast eine kleine Firma und Kunden, denen du danken willst.",
  "Du willst KI selbst anwenden und gleich etwas Fertiges in der Hand haben.",
  "Du hast einen Laptop und Lust, etwas auszuprobieren.",
];
export const PASST_NICHT = "Du willst ein fertiges Video bestellen, ohne selbst Hand anzulegen.";

export const FRAGEN: [string, string][] = [
  ["Muss ich programmieren können?", "Nein. Claude Code schreibt den Code, du sagst in normalen Sätzen, was du willst. Im Technik-Check richten wir vorher alles gemeinsam ein."],
  ["Was kostet mich das zusätzlich?", "Rund 35 $ im ersten Monat: Claude Pro, Suno Pro und ein kleines KIE-Guthaben. Mit Stimmklon kommen 6 $ dazu. Alles ist monatlich kündbar."],
  ["Mac oder Windows?", "Beides geht. Wichtig ist ein Laptop, auf dem du Programme installieren darfst, und rund 10 GB freier Platz. Für die Aufnahme reicht dein Handy."],
  ["Was, wenn ich einen Termin nicht schaffe?", "Du bekommst die Aufzeichnung aller drei Termine und baust in deinem Tempo nach."],
  ["Darf ich Lied, Bilder und Clips geschäftlich nutzen?", "Ja. Mit Suno Pro darfst du dein Lied geschäftlich nutzen. Pexels-Clips sind kostenlos, auch geschäftlich. Bei KIE.ai nehmen wir Modelle, deren Bilder du geschäftlich nutzen darfst."],
  ["Was, wenn ich noch keinen Zugang zum Suno-MCP habe?", "Der Suno-MCP ist noch in der Testphase mit Warteliste. Melde dich gleich nach dem Kauf an. Ohne Zugang machst du dein Lied direkt auf suno.com, das Ergebnis ist dasselbe."],
  ["Muss mein Gesicht ins Video?", "Nein. Beim Weg ohne Kamera brauchst du kein Bild von dir. Als Ausblick zeige ich dir, wie dein Foto deinen Gruß spricht."],
  ["Brauche ich OpenRouter oder andere Schnittstellen?", "Nein. Claude Code läuft über dein Claude-Abo, Bilder und Clips kommen über KIE.ai."],
  ["Muss ich das Video als KI kennzeichnen?", "Ja, sobald Stimme oder Bilder künstlich erzeugt sind, gehört ein sichtbarer Hinweis ins Video (EU-KI-Verordnung). Wie das unaufdringlich aussieht, ist im Bausatz schon drin."],
  ["Bekomme ich eine Rechnung?", "Ja, die Kasse schickt sie dir direkt nach dem Kauf. Die Preise sind netto, die Mehrwertsteuer rechnet die Kasse dazu."],
];

/* Marken-Regel (1.12.2026): „Claude Code“ nur beschreibend, nie im Produktnamen, dazu dieser Hinweis. */
export const UNABHAENGIG = "Unabhängiger Workshop von Sabala Mentoring, nicht mit Anthropic verbunden. Claude und Claude Code sind Marken von Anthropic.";
