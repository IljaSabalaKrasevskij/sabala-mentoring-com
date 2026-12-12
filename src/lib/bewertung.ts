import { z } from "zod";

/* ────────────────────────────────────────────────────────────────────────────
   Bewertung der Kurse (Seite /bewertung, Annahme src/app/api/bewertung/route.ts).
   Eine Quelle für Fragen, Freigabe-Stufen und die Prüfung. Nur zod als Abhängigkeit, damit
   bewertung.test.mjs die Prüfung ohne Next laufen lassen kann. Die Telefonnummer prüft die Route
   mit src/lib/telefon.ts, wie bei der Umfrage.
   ──────────────────────────────────────────────────────────────────────────── */

// ponytail: ein Kurs fest eingetragen. Kommt der nächste Durchgang, KURS ändern (die Spalte kurs trennt die Durchgänge).
export const KURS = { id: "second-brain-2026-11", name: "Second-Brain-Kurs", zeit: "ab 27. November 2026" } as const;

export const STERNE = [
  { id: "nutzen", frage: "Wie viel bringt dir der Kurs im Alltag?" },
  { id: "verstaendlich", frage: "Wie verständlich war alles erklärt?" },
  { id: "ablauf", frage: "Wie lief der Kurs ab: Tempo, Technik, Betreuung?" },
  { id: "unterlagen", frage: "Wie hilfreich waren Unterlagen, Spickzettel und Skills?" },
  { id: "empfehlung", frage: "Wie gern empfiehlst du den Kurs weiter?" },
] as const;

export const TEXTE = [
  { id: "learning", frage: "Was war dein größtes Learning?", pflicht: true, platzhalter: "Zum Beispiel: Seit dem Kurs lasse ich Claude …" },
  { id: "veraendert", frage: "Was hat sich seit dem Kurs für dich verändert?", pflicht: false, platzhalter: "Vorher … Heute …" },
  { id: "satz", frage: "Was würdest du jemandem sagen, der überlegt, den Kurs zu machen?", pflicht: false, platzhalter: "Ein, zwei Sätze reichen." },
  { id: "besser", frage: "Was kann ich besser machen?", pflicht: false, platzhalter: "Alles, was dir aufgefallen ist.", hinweis: "Bleibt nur bei mir, das zeige ich nie öffentlich." },
] as const;

export const FREIGABE_IDS = ["name", "initial", "anonym", "nein"] as const;
export type Freigabe = (typeof FREIGABE_IDS)[number];
export const FREIGABEN: Record<Freigabe, string> = {
  name: "Ja, mit meinem vollen Namen",
  initial: "Ja, mit Vorname und erstem Buchstaben des Nachnamens",
  anonym: "Ja, aber ohne meinen Namen",
  nein: "Nein, nur für dich",
};

// Gleiche Regeln wie FELDER in src/lib/anmeldung.ts (dort nicht importierbar, die Datei zieht Next mit).
const NAME = /^['’]?[\p{L}\p{M}]+\.?(?:[ '’-]+[\p{L}\p{M}]+\.?)*$/u;
const EMAIL = /^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/;
const MAX_TEXT = 3000;
const STERN_FEHLT = "Bitte vergib hier ein bis fünf Sterne.";

const stern = z.number({ error: STERN_FEHLT }).int(STERN_FEHLT).min(1, STERN_FEHLT).max(5, STERN_FEHLT);
const name = (wort: string) =>
  z.string({ error: `Bitte gib deinen ${wort} an.` }).trim().min(2, `Bitte gib deinen ${wort} an.`).max(80, `Der ${wort} ist zu lang.`).regex(NAME, `Im ${wort} gehen nur Buchstaben.`);
const text = (pflicht: boolean) =>
  pflicht
    ? z.string().trim().min(10, "Schreib hier bitte ein, zwei Sätze.").max(MAX_TEXT, "Das ist zu lang, bitte etwas kürzer.")
    : z.string().trim().max(MAX_TEXT, "Das ist zu lang, bitte etwas kürzer.").default("");

export const BewertungSchema = z.object({
  sterne: z.object(Object.fromEntries(STERNE.map((s) => [s.id, stern]))),
  texte: z.object(Object.fromEntries(TEXTE.map((t) => [t.id, text(t.pflicht)]))),
  freigabe: z.enum(FREIGABE_IDS, { error: "Bitte wähl aus, ob ich deine Bewertung zeigen darf." }),
  taetigkeit: z.string().trim().max(80, "Bitte kürzer, höchstens 80 Zeichen.").default(""),
  vorname: name("Vornamen"),
  nachname: name("Nachnamen"),
  email: z.string({ error: "Bitte gib deine E-Mail-Adresse an." }).trim().toLowerCase().max(160, "Bitte prüf deine E-Mail-Adresse.").regex(EMAIL, "Bitte prüf deine E-Mail-Adresse."),
  // Ob es die Nummer gibt, prüft die Route (src/lib/telefon.ts). Hier nur: Steht nach der Vorwahl überhaupt etwas?
  // Das Telefonfeld schickt bei leerer Nummer „+49 “. Wortlaut wie TELEFON_MELDUNG.fehlt (telefon.ts zieht eine große Bibliothek mit).
  telefon: z.string().max(60).refine((t) => /\d/.test(t.replace(/^\+\d{1,4} /, "")), "Bitte gib deine Telefonnummer an."),
  fax: z.string().max(200).optional().default(""), // unsichtbares Feld gegen Roboter
});

/** Durchschnitt der Sterne mit einer Nachkommastelle, für die Nachricht aufs Handy. */
export const schnitt = (sterne: Record<string, number>) => {
  const werte = Object.values(sterne);
  return Math.round((werte.reduce((a, b) => a + b, 0) / werte.length) * 10) / 10;
};
