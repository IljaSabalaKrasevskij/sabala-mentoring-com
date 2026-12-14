/* Sparringsraum ab Januar 2027: alle Werte und Texte an einer Stelle.
   Iljas Angebot vom 12.12.2026: zwei Live-Termine im Monat per Zoom, je 75 Minuten, 97 € netto im Monat,
   wer gleich drei Monate bucht, zahlt 79 € netto im Monat. Inhalt: echte Fallbeispiele der Teilnehmenden,
   Tool-Vorstellungen, Hilfe mit Claude, offene Fragen, von der Idee über Umsetzung und Integration bis zur Vermarktung.
   Bauplan im Vault: Akademie/Sparringsraum-2027_Verkaufsseite_Bauplan.md. Die Preise stehen bis zum Livegang in
   Preise-Geplant.md und wandern dann nach Preise.md. */

export const SEITE = "/sparringsraum";

/* ThriveCart (Iljas Wahl am 12.12.2026). Genau diese Adressen beim Anlegen vergeben, vor dem Livegang auf 200 prüfen. */
export const KASSE_MONAT = "https://sabala-mentoring.thrivecart.com/sparringsraum/";
export const KASSE_DREI = "https://sabala-mentoring.thrivecart.com/sparringsraum-3-monate/";

export const PREIS_MONAT = 97;
/* Je Monat, drei Monate am Stück. Danach endet der Platz (Annahme im Bauplan). */
export const PREIS_DREI = 79;
export const ERSPARNIS = 3 * (PREIS_MONAT - PREIS_DREI);

export const START = "Januar 2027";

/* Iljas Termine bis April 2027 (12.12.2026): freitags 15:00 bis 16:15 Uhr deutscher Zeit, live per Zoom.
   Der 19.3. ersetzt Karfreitag (26.3.), im März liegen die Termine deshalb nur eine Woche auseinander. */
export const ERSTER = "15. Januar 2027";
export const SPARRING_TERMINE = ["2027-01-15", "2027-01-29", "2027-02-12", "2027-02-26", "2027-03-12", "2027-03-19", "2027-04-09", "2027-04-23"];
export function naechsterSparringTermin(jetzt = Date.now()) {
  const datum = SPARRING_TERMINE.find(d => jetzt < Date.parse(`${d}T15:00:00${d >= "2027-03-28" ? "+02:00" : "+01:00"}`));
  return datum ? datum.split("-").reverse().join(".") : "Termine folgen";
}
export const KALENDER: [string, string][] = [
  ["Jan", "15. · 29."],
  ["Feb", "12. · 26."],
  ["Mär", "12. · 19."],
];

/* Festes Leerzeichen: Zahl und € brechen nie getrennt um. */
export const euro = (n: number) => `${n.toLocaleString("de-DE")} €`;

export const VORHER_NACHHER: [string, string][] = [
  ["Eine Frage hängt dich tagelang auf", "Du bringst sie mit, und wir lösen sie live"],
  ["Jede Woche ein neues KI-Tool, keine Zeit zum Testen", "Ich zeige dir, was sich lohnt und wie es geht"],
  ["Deine Idee liegt seit Wochen in den Notizen", "Zweimal im Monat ein Termin, an dem es weitergeht"],
];

export const BAUSTEINE = [
  {
    name: "Fallbeispiele aus der Gruppe",
    satz: "Jemand zeigt, woran er gerade baut. Wir lösen es zusammen, alle lernen mit.",
    beispiel: "Kundenanfragen automatisch sortieren",
  },
  {
    name: "Tool-Vorstellungen",
    satz: "Ich zeige dir Werkzeuge, die sich gerade lohnen, und wie du sie einsetzt.",
    beispiel: "Recherche, die Quellen gleich mitliefert",
  },
  {
    name: "Hilfe mit Claude Code und Codex",
    satz: "Projekte, Skills, eigene Werkzeuge: Wo es hakt, schauen wir gemeinsam drauf.",
    beispiel: "Ein Skill, der in deinem Schreibstil textet",
  },
  {
    name: "Offene Fragen",
    satz: "Alles, was dich gerade beschäftigt. Keine Frage ist zu klein.",
    beispiel: "Darf ich Kundendaten mit KI bearbeiten?",
  },
] as const;

export const WEG = [
  {
    name: "Idee",
    satz: "Du bringst eine Idee oder ein Problem mit. Wir machen daraus einen Plan, mit dem du und deine KI arbeiten können.",
    bild: "/sparringsraum/idee.jpg",
    alt: "Aufgeschlagenes Notizbuch auf dem Schreibtisch im Licht einer Lampe, daneben ein Laptop",
    marke: "Dein Plan",
  },
  {
    name: "Umsetzung",
    satz: "Du baust mit Claude Code oder Codex eine Seite, ein Werkzeug oder einen Ablauf. Wir schauen gemeinsam drauf.",
    bild: "/sparringsraum/umsetzung.jpg",
    alt: "Erste Frage in Iljas Umfrage „KI im Business-Alltag 2027“, gebaut mit Claude Code",
    marke: "Beispiel: meine Umfrage",
  },
  {
    name: "Integration",
    satz: "Es läuft in deinem Alltag mit: in Mail, Kalender, Kundenliste und den Programmen, die du nutzt.",
    bild: "/akademie/mailprogramm/rundmail.jpg",
    alt: "Newsletter aus Iljas eigenem Mailprogramm",
    marke: "Beispiel: mein Mailprogramm",
  },
  {
    name: "Vermarktung",
    satz: "Du zeigst es deinen Kunden: mit Posts, Reels, Newsletter und deiner Webseite.",
    bild: "/akademie/cockpit/wochenplan.webp",
    alt: "Wochenplan für Social-Media-Beiträge in Iljas Social Cockpit",
    marke: "Beispiel: mein Wochenplan",
  },
] as const;

/* Vorschlag für die 75 Minuten (Bauplan, Ilja kann ihn ändern). */
export const ABLAUF: [string, string][] = [
  ["0:00", "Ankommen und was es Neues gibt"],
  ["0:10", "Ein Fall aus der Gruppe, live gelöst"],
  ["0:40", "Das Tool des Termins"],
  ["0:55", "Deine offenen Fragen"],
  ["1:15", "Schluss mit deinem nächsten Schritt"],
];

export const PASST = [
  "Du arbeitest schon mit KI, zum Beispiel seit dem Claude Code Kickstarter, und willst dranbleiben.",
  "Du hast eine Idee oder ein Projekt und willst es umsetzen, einbinden und zeigen.",
  "Du lernst gern an echten Fällen, zusammen mit anderen, die gerade Ähnliches bauen.",
];
export const PASST_NICHT = "Du suchst jemanden, der es für dich baut.";

export const DRIN = [
  "Zwei Live-Termine im Monat per Zoom, je 75 Minuten",
  "Dein Fall und deine Fragen, live gelöst in der Gruppe",
  "Tool-Vorstellungen und Hilfe mit Claude Code oder Codex",
  "Die Aufzeichnung jedes Termins",
];

export const FRAGEN: [string, string][] = [
  ["Wann sind die Termine?", "Zweimal im Monat, immer freitags von 15:00 bis 16:15 Uhr deutscher Zeit. Bis April: 15. und 29. Januar, 12. und 26. Februar, 12. und 19. März, 9. und 23. April 2027. Den Zoom-Link schicke ich dir nach deiner Buchung per Mail."],
  ["Was, wenn ich einen Termin nicht schaffe?", "Dann schaust du die Aufzeichnung. Deine Frage kannst du mir vorher per Mail schicken, wir nehmen sie trotzdem dran."],
  ["Wie kündige ich?", `Monatlich: jederzeit zum Ende des bezahlten Monats, eine kurze Mail an mich reicht. Bei drei Monaten zahlst du dreimal ${euro(PREIS_DREI)} netto, danach endet dein Platz von selbst. Weiter geht es dann monatlich oder mit neuen drei Monaten.`],
  ["Kann ich mit Claude Code oder mit Codex teilnehmen?", "Beides ist willkommen. Zum Zuhören und Fragen brauchst du keinen bezahlten KI-Zugang. Wenn du mitbauen willst, richte vorab einen passenden Zugang für das Werkzeug ein, mit dem du arbeitest. Software-Abos und Verbrauch sind nicht im Preis enthalten."],
  ["Muss ich meinen Fall vor der Gruppe zeigen?", "Nein. Du kannst zuhören, fragen oder deinen Fall zeigen. Vertrauliches zeigst du nur, wenn du willst. Kamera und Name dürfen aus bleiben."],
  ["Was ist der Unterschied zur Beratungsstunde?", "Die Beratungsstunde ist einmal 60 Minuten nur mit mir. Im KI-Sparringsraum bist du zweimal im Monat dabei, in der Gruppe, und lernst auch an den Fällen der anderen."],
  ["Muss ich programmieren können?", "Nein. Du beschreibst deine Aufgabe in normalen Sätzen. Claude Code oder Codex unterstützen dich beim Bauen. Die Ergebnisse schauen und prüfen wir gemeinsam."],
  ["Bekomme ich eine Rechnung?", "Ja, die Kasse schickt sie dir direkt nach jeder Zahlung. Die Preise sind netto, die Mehrwertsteuer rechnet die Kasse dazu."],
];

/* Marken-Regel (1.12.2026): „Claude“ nur beschreibend, nie im Produktnamen, dazu dieser Hinweis. */
export const UNABHAENGIG = "Unabhängiges Angebot von Sabala Mentoring, nicht mit Anthropic verbunden. Claude und Claude Code sind Marken von Anthropic.";
