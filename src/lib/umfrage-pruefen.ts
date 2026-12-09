import { z } from "zod";
import type { Frage, Option } from "../components/umfrage/fragen";

/* Prüft die Antworten der Umfrage gegen die Fragen (src/components/umfrage/fragen.ts):
   nur bekannte Fragen, nur Antworten, die es dort gibt, Texte mit Obergrenze. Ob jede Pflichtfrage beantwortet ist,
   prüft die Seite. Hier geht es darum, dass nichts Fremdes in die Datenbank und in die Auswertung kommt.
   Die Fragen kommen als Werte herein (nicht per Import), damit umfrage.test.mjs die Datei direkt mit Node laden kann. */

const wert = (o: Option) => (typeof o === "string" ? o : o[0]);
const einmalig = (liste: string[]) => new Set(liste).size === liste.length;
const auswahl = (werte: readonly string[]) => z.enum(werte as [string, ...string[]]);

/** Offene Frage: Text, und bei einer Sprachnachricht ihre Länge in Sekunden (die Aufnahme selbst geht an die Annahme-Stelle). */
const offen = (max: number) =>
  z.object({ text: z.string().trim().max(max), sekunden: z.number().int().min(1).max(200).optional(), tonFehler: z.literal(true).optional() }).strict();

/** Ein Postfach in einer Schreibweise: ohne „+zusatz“, bei Gmail ohne Punkte, googlemail.com wie gmail.com.
 *  Für die Danke-Mail (eine je Postfach): Sonst bekäme dasselbe Postfach über name+1@…, name+2@… oder n.a.me@gmail.com
 *  für jede Schreibweise eine eigene. Die Adresse kommt schon klein geschrieben und geprüft herein (FELDER.email). */
export function postfach(email: string): string {
  const [lokal = "", domain = ""] = email.split("@");
  const kern = lokal.split("+")[0];
  return domain === "gmail.com" || domain === "googlemail.com" ? `${kern.replaceAll(".", "")}@gmail.com` : `${kern}@${domain}`;
}

/* Wer schon eine Danke-Mail bekommen hat, je Postfach eine Zeile (route.ts, im selben Schritt wie das Speichern).
   Der Schlüssel macht „eine je Postfach“ zur Regel der Datenbank, der Index hält die Zählung je Stunde klein:
   Keine Anfrage liest die ganze Tabelle, egal wie voll sie wird. Vormerken klappt nur für ein neues Postfach und nur,
   solange die Stunde nicht voll ist (Argumente: Postfach, Obergrenze je Stunde). Als Text hier, damit umfrage.test.mjs
   es gegen SQLite prüfen kann. ponytail: Scheitert der Versand, bleibt das Postfach vorgemerkt, eine zweite Teilnahme
   bringt dann keine Mail. */
export const DANKE_TABELLEN = [
  `CREATE TABLE IF NOT EXISTS umfrage_2027_danke (postfach TEXT PRIMARY KEY, am TEXT NOT NULL DEFAULT (datetime('now')))`,
  `CREATE INDEX IF NOT EXISTS umfrage_2027_danke_am ON umfrage_2027_danke (am)`,
];
export const DANKE_VORMERKEN = `INSERT OR IGNORE INTO umfrage_2027_danke (postfach) SELECT ? WHERE (SELECT count(*) FROM umfrage_2027_danke WHERE am > datetime('now', '-1 hour')) < ?`;

export function antwortenSchema(fragen: readonly Frage[], themen: readonly string[]) {
  const felder: Record<string, z.ZodType> = {};
  for (const f of fragen) {
    const werte = (f.optionen ?? []).map(wert);
    if (f.art === "eins") felder[f.id] = auswahl(werte);
    else if (f.art === "zuerst") felder[f.id] = auswahl(themen);
    else if (f.art === "mehrere") felder[f.id] = z.array(auswahl(werte)).min(1).max(f.max ?? werte.length).refine(einmalig);
    else if (f.art === "themen") felder[f.id] = z.array(auswahl(themen)).min(1).max(themen.length).refine(einmalig);
    else if (f.art === "skala") felder[f.id] = z.number().int().min(0).max(10);
    else if (f.art === "offen") felder[f.id] = offen(f.kurz ? 120 : 4000);
    else continue; // kontakt: Vorname, Mail und Telefon stehen außerhalb der Antworten
    felder[f.id] = felder[f.id].optional();
  }
  return z.object(felder).strict();
}
