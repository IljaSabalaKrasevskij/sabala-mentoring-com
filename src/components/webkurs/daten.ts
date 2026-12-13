/* Webseiten-Kurs mit Claude Code: Inhalte der Ankündigungsseite an einer Stelle.
   Die Seite, ihre maschinenlesbaren Angaben und die Karte auf der Übersichtsseite lesen von hier.
   Der Kurs ist angekündigt und noch nicht buchbar: Es gibt eine Warteliste, keinen Termin. */

export const KURS_PFAD = "/akademie/webseiten-mit-claude-code";
export const KURS_NAME = "Webseiten bauen mit Claude Code";

/* Preis je Platz, netto in Euro. Quelle: Vault, Sabala_Mentoring/Preise. */
export const WEBKURS_PREIS = 1500;
export const WEBKURS_PREIS_TEXT = `${WEBKURS_PREIS.toLocaleString("de-DE")} €`;
/* Die Gruppengröße nennt die Seite bewusst nicht: Ilja hat sie noch nicht festgelegt (12.11.2026). */
/* Live-Zeit für die maschinenlesbaren Angaben: 6 Workshops zu je 2 Stunden, 5 Fragestunden, 1 Einzelstunde, Technik-Check (30 Minuten). */
export const WEBKURS_LIVE_ZEIT = "PT18H30M";

/* Sechs Schichten einer Webseite, eine je Woche. `skills` sind die Anleitungen, nach denen Claude in dieser Woche arbeitet. */
export const SCHICHTEN = [
  { name: "Zielgruppe und Angebot", text: "Du beschreibst deine idealen Kunden, ihr Problem und dein Angebot. Daraus entwickelst du Botschaft, Seitenplan und den Weg zur Anfrage.", ergebnis: "Du weißt, wen du ansprichst.", skills: ["sabala-page-mastery", "client-brandguide"] },
  { name: "Sektionen und Conversion", text: "Du baust Abschnitte, die dein Angebot erklären und zur Anfrage führen: Header, Leistungen, Arbeitsbeispiele, Antworten und klare Buttons. Fertigen Code passt du an deine Gestaltung an.", ergebnis: "Deine Seite führt zur Anfrage.", skills: ["taste-design", "impeccable", "sabala-sektionen"] },
  { name: "Texte und Bilder", text: "Du erklärst dein Angebot verständlich und entwickelst passende Bilder. Deine Seite bekommt eine Sprache und Gestaltung, die zu dir passen.", ergebnis: "Dein Angebot wird klar.", skills: ["humanizer", "kie-image-gen"] },
  { name: "Animationen und Tempo", text: "Du ergänzt Scroll-Effekte, Übergänge und Reaktionen auf die Maus. Dabei prüfst du Lesbarkeit, Handyansicht und Ladezeit.", ergebnis: "Deine Seite wird lebendig.", skills: ["scroll-film-studio", "animate"] },
  { name: "Technik und Launch", text: "Du verbindest Domain und Hosting, richtest Formulare und E-Mail-Abläufe ein und prüfst die wichtigsten Sicherheitsgrundlagen. Dann veröffentlichst du deine Webseite.", ergebnis: "Deine Webseite ist live.", skills: ["vercel-deploy", "security-audit"] },
  { name: "SEO und KI-Suche", text: "Du bereitest Inhalte und Technik für Google und KI-Suche vor: Suchintention, Seitenstruktur und maschinenlesbare Angaben. Mit den SEO- und GEO-Skills prüfst du deine Seite und lernst, sie weiterzuentwickeln.", ergebnis: "Bereit für Google und KI.", skills: ["sabala-seo-geo-check", "sabala-seo"] },
] as const;

/* Was sich ändert: links heute, rechts nach dem Kurs. */
export const HEUTE_DANACH: [string, string][] = [
  ["Deine Seite hängt an einem Baukasten oder an jemandem, der sie für dich ändert.", "Du änderst sie selbst, in Minuten."],
  ["Jede kleine Änderung kostet Geld oder Nerven.", "Du sagst Claude, was du brauchst, prüfst die Vorschau und schaltest live."],
  ["Deine Seite sieht aus wie viele andere.", "Eigene Regeln, eigene Bilder, ein eigener Moment."],
  ["Du weißt nicht, ob Google und KI-Antworten dich finden.", "Du verstehst SEO und GEO und misst, was ankommt."],
  ["Du weißt nicht genau, wo deine Seite liegt und wem der Code gehört.", "Du verstehst dein Hosting. Code und Domain liegen in deinen Konten."],
];

/* Was jeder mitbekommt und behält. */
export const MITGABEN: [string, string][] = [
  ["Skills für Claude Code", "Meine Arbeitsanleitungen für Zielgruppe, Verkaufstexte, Design, SEO, GEO und Sicherheitsprüfungen. Du lernst, Claude damit gezielt an deiner Webseite arbeiten zu lassen."],
  ["Code-Bibliothek", "Fertige Sektionen und Animationen für deine Seite. Du bekommst den Code und lernst, Inhalte, Farben, Bilder und Bewegung anzupassen."],
  ["Prompts und Vorlagen", "Arbeitsaufträge für Claude, dein Seitenplan, Gestaltungsregeln und die Checkliste für den Launch. Damit kannst du auch später weiterbauen."],
  ["Workshop-Aufzeichnungen", "Alle sechs Workshops zum Nachsehen, dazu der Ablauf als PDF. So kannst du einzelne Schritte in deinem Tempo wiederholen."],
];

/* Sechs Abschnitte aus der Code-Bibliothek, als Vorschaubild (public/akademie/webkurs/bibliothek/<datei>.webp). */
export const BIBLIOTHEK: [string, string][] = [
  ["kopf-zwei-takt", "Header mit zwei Botschaften"],
  ["angebots-karten", "Karten für dein Angebot"],
  ["heute-und-danach", "Vorher und nachher zeigen"],
  ["themen-waehler", "Inhalte zum Entdecken"],
  ["fragen-zwei-spalten", "Häufige Fragen beantworten"],
  ["dreh-karten-treppe", "Karten mit Perspektivwechsel"],
];

export const BIBLIOTHEK_NUTZEN = [
  "Erkläre im Einstieg, was du anbietest. Du passt Überschrift, Bild und Handlungsaufforderung an.",
  "Mach deine Leistungen vergleichbar. Du änderst Texte, Farben und die Reaktion auf die Maus.",
  "Zeige, was dein Angebot verändert. Du füllst den Vergleich mit Beispielen aus deinem Unternehmen.",
  "Lass Besucher zwischen Themen wechseln. Du bestimmst die Auswahl und die Inhalte dahinter.",
  "Beantworte Fragen vor der Kontaktaufnahme. Du setzt deine eigenen Fragen und Antworten ein.",
  "Ergänze einen räumlichen Effekt. Du lernst, Bewegung und Inhalt aufeinander abzustimmen.",
] as const;

export const WEBSITE_AUFGABEN = [
  { titel: "Die richtigen Menschen ansprechen.", frage: "Für wen ist deine Seite?", text: "Du erarbeitest dein Kundenprofil, kurz ICP, und schärfst Angebot und Botschaft. Daraus entstehen Texte und Abschnitte, die zu deinen Kunden passen.", werkzeug: "Kundenprofil, Seitenplan und Copywriting-Skills" },
  { titel: "Bei Google und KI verständlich sein.", frage: "Wie kann deine Seite gefunden werden?", text: "Du lernst Suchintention, Seitenstruktur und technische Angaben für SEO und GEO kennen. GEO bereitet Inhalte für KI-Suchen und KI-Antwortsysteme auf.", werkzeug: "SEO- und GEO-Skills, Search Console und Prüflisten" },
  { titel: "Aus Interesse eine Anfrage machen.", frage: "Was soll nach dem Besuch passieren?", text: "Du setzt passende Conversion-Elemente ein: klare Angebote, Arbeitsbeispiele und Buttons. Du verbindest Formulare mit E-Mail-Abläufen, damit Anfragen ankommen und Antworten automatisch starten können.", werkzeug: "Code-Bausteine, Formulare und E-Mail-Automation" },
  { titel: "Die Technik in der Hand behalten.", frage: "Was muss hinter der Seite funktionieren?", text: "Du lernst Domain, Hosting und Veröffentlichung kennen. Cybersecurity-Grundlagen helfen dir, Eingaben, Zugänge und geheime Schlüssel zu prüfen. Änderungen testest du vor dem Livegang.", werkzeug: "GitHub, Vercel, Security-Skills und Launch-Checkliste" },
] as const;

/* Die Werkzeuge, die im Kurs eingerichtet werden. Alle laufen in den Konten der Teilnehmer. */
export const WERKZEUGE: [string, string][] = [
  ["Claude Code", "baut mit dir"],
  ["GitHub", "bewahrt deinen Code"],
  ["Vercel", "bringt die Seite ins Netz"],
  ["Deine Domain", "deine eigene Adresse"],
  ["Search Console", "zeigt, wie Google dich findet"],
];

/* Der Rahmen des Kurses als Datenblatt: links das Stichwort, rechts die Angabe. */
export const RAHMEN: [string, string][] = [
  ["Dauer", "Sechs Wochen"],
  ["Live per Zoom", "6 Workshops à 2 Stunden und 5 Fragestunden"],
  ["Persönlich", "1 Einzelstunde und ein Technik-Check vor dem Start"],
  ["Gruppe", "Klein, damit in jedem Workshop Zeit für deine Seite bleibt"],
  ["Dein Projekt", "Deine eigene Unternehmenswebseite oder Landingpage, von der Idee bis zum Launch"],
  ["Danach", "Code und Hosting in deinen Konten. Du kannst deine Seite selbst ändern und erweitern."],
];

export const FRAGEN: [string, string][] = [
  ["Wann startet der Kurs?", "Der Termin steht noch nicht fest. Wer auf der Warteliste steht, erfährt ihn zuerst."],
  ["Was kostet ein Platz?", `${WEBKURS_PREIS_TEXT} netto zzgl. MwSt. Das Angebot richtet sich an Unternehmen und Selbständige.`],
  ["Wie läuft das Live-Training ab?", "Über sechs Wochen treffen wir uns zu sechs Workshops à zwei Stunden per Zoom. Du arbeitest an deiner eigenen Webseite und baust zwischen den Terminen weiter. Fünf Fragestunden, eine persönliche Einzelstunde und ein Technik-Check vor dem Start gehören dazu. Alle Workshops werden aufgezeichnet."],
  ["Was bekomme ich mit?", "Skills für Claude Code, fertige Sektionen und Animationen als Code, die Prompts jeder Woche, Vorlagen und die Aufzeichnungen aller sechs Workshops. Du lernst, die Bausteine an dein eigenes Projekt anzupassen."],
  ["Wie groß ist die Gruppe?", "Ich trainiere in kleinen Gruppen. So bleibt in jedem Workshop Zeit für deine Seite."],
  ["Brauche ich Programmierkenntnisse?", "Programmieren musst du nicht können. Erste Erfahrung mit Claude Code solltest du mitbringen. Du brauchst einen Rechner mit Claude Code und ein bezahltes Claude-Abo. Vor dem Start prüfen wir gemeinsam dein Setup. Für den Einstieg in Claude Code gibt es den Second-Brain-Kurs in der KI-Akademie."],
  ["Welche Webseite kann ich im Kurs bauen?", "Der Kurs ist für Selbständige und Unternehmen, die ihre eigene Unternehmenswebseite oder Landingpage bauen wollen. Bring dein Angebot und erste Ideen für Texte und Bilder mit. Shops, Mitgliederbereiche und umfangreiche Web-Apps gehören nicht zum Kursumfang."],
  ["Wie viel Zeit brauche ich zwischen den Terminen?", "Plane neben den Live-Terminen Zeit für deine eigene Webseite ein. Du sammelst Inhalte, baust Abschnitte und setzt Rückmeldungen um. Wie viel Zeit du brauchst, hängt von deinem Vorhaben und deiner Erfahrung ab."],
  ["Sind SEO und GEO Teil des Kurses?", "Ja. Du lernst, Suchintention, Inhalte, Seitenstruktur und technische Angaben für Google und KI-Suche aufzubauen und mit den bereitgestellten Skills zu prüfen. GEO bedeutet, Inhalte für KI-Suchen und KI-Antwortsysteme verständlich aufzubereiten. Bestimmte Rankings oder Erwähnungen in KI-Antworten lassen sich nicht zusichern."],
  ["Geht es auch um Anfragen, E-Mails und Sicherheit?", "Ja. Dazu gehören Conversion-Elemente, Kontaktformulare, die Anbindung von E-Mail-Abläufen und Sicherheitsgrundlagen für deine Webseite. Du lernst, Eingaben, Zugänge und geheime Schlüssel zu prüfen, und nutzt dafür passende Skills und Checklisten."],
  ["Sind Domain, Hosting und Veröffentlichung Teil des Kurses?", "Ja. Du lernst, deinen Code in GitHub zu verwalten, deine Webseite mit Vercel zu veröffentlichen und deine eigene Domain zu verbinden. Auch Formulare, E-Mail-Abläufe und die Routine für spätere Änderungen gehören dazu. Die Konten liegen bei dir."],
  ["Was habe ich am Ende?", "Deine eigene Webseite, live auf deiner Domain. Du kannst sie danach selbst ändern und erweitern."],
  ["Welche laufenden Kosten kommen dazu?", "Ein bezahltes Claude-Abo, deine Domain und das Hosting kommen zum Kurspreis hinzu. Die Kosten hängen von deinen gewählten Tarifen ab. Vor dem Start klären wir gemeinsam, welche Werkzeuge und Konten du für dein Projekt brauchst."],
  ["Verpflichtet mich die Warteliste zu etwas?", "Nein. Du bekommst eine Mail, sobald der Termin feststeht, und entscheidest dann."],
];

/* Für Suchergebnisse. Mit dem Zusatz „ · Sabala Studios“ aus dem Layout bleibt der Titel unter 60 Zeichen, die Beschreibung unter 160. */
export const SEITEN_TITEL = "KI-Webdesign lernen: Kurs mit Claude Code";
export const SEITEN_BESCHREIBUNG = "Baue deine eigene Webseite mit Claude Code: 6 Wochen Live-Training, 6 Workshops, Code-Bausteine und Begleitung. Von der Idee bis zu Domain, Hosting und Launch.";
/* Die Antwort in Kurzform (40 bis 60 Wörter): wer, was, für wen. Steht sichtbar am Anfang des ersten Abschnitts. */
export const ANTWORT = "Ein sechswöchiges Live-Training für Selbständige und Unternehmen. Du baust deine eigene Webseite mit Claude Code: von Zielgruppe, Angebot und Gestaltung über SEO, GEO, Formulare und Sicherheitsgrundlagen bis zu Domain, Hosting und Launch. Sechs Workshops à zwei Stunden, fünf Fragestunden, eine Einzelstunde und bereitgestellte Skills und Code-Bausteine begleiten dich. Die Warteliste ist unverbindlich.";
/* Kopf: Überschrift in zwei Takten und der Satz darunter (höchstens 20 Wörter, mit den Werkzeugen). */
export const KOPF_ZEILE_1 = "Baue deine eigene Webseite.";
export const KOPF_ZEILE_2 = "Von der Idee bis zum Launch.";
export const KOPF_SATZ = "In sechs Wochen baust du deine Webseite: von Zielgruppe, Angebot und Design über SEO und KI-Suche bis zu Formularen, Domain und Hosting. Mit Code-Bausteinen, Skills und persönlicher Begleitung.";
