import { KURS_PREIS } from "@/components/akademie/cohorts";
import { WEBKURS_PREIS } from "@/components/webkurs/daten";

/* Special Offer 2026: Kassen und Gutscheinpreise an einer Stelle, für Seite und Umschalter.
   Die Statt-Preise kommen aus den Kursseiten (KURS_PREIS in cohorts.ts, WEBKURS_PREIS in webkurs/daten.ts). */
export const KASSE_SB = "https://sabala-mentoring.thrivecart.com/gutschein-2027-second-brain/";
export const KASSE_WEB = "https://sabala-mentoring.thrivecart.com/gutschein-2027-webseiten-kurs/";
// Ilja, 2.1.2027: genau die Hälfte, also 198,50 € (vorher 197 €). Die Kasse in ThriveCart steht auf demselben Betrag.
export const PREIS_SB = KURS_PREIS / 2;
export const PREIS_WEB = WEBKURS_PREIS / 2;
/* Ilja, 31.12.2026: verlängert bis Sonntag, 3. Januar. Danach steht auf der Angebotsseite „Aktion vorbei“, und die
   Akademie-Übersicht blendet ihren Hinweis aus. Die Kassen in ThriveCart schließen zur selben Zeit per Countdown. */
export const ANGEBOT_ENDE = Date.parse("2027-01-04T00:00:00+01:00");
export const ANGEBOT_BIS = "Sonntag, 3. Januar";
export const angebotLaeuft = (jetzt = Date.now()) => jetzt < ANGEBOT_ENDE;
/* Festes Leerzeichen: Zahl und € brechen nie getrennt um. Krumme Beträge mit zwei Stellen (198,50 €), glatte ohne. */
export const euro = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: n % 1 ? 2 : 0 })} €`;
