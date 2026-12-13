import nodemailer from "nodemailer";
import { EINWILLIGUNG_TEXT } from "@/lib/einwilligung-text";
import { wahlFuerMail, type Wahl } from "@/components/skill-pakete/daten";
import { anlassVon, bestaetigungHtml, bestaetigungText, downloadHtml, downloadText, downloadVon, skillPaketeDownload, streckenHtml, streckenText, umfrageDanke } from "@/lib/mail-html";
import type { StreckenMail } from "@/lib/strecken";

/* ──────────────────────────────────────────────────────────────────────────
   Bestätigungsmail für das Double-Opt-in. Geht über das eigene Postfach raus (SMTP),
   kein Newsletter-Dienst dazwischen. Die Mail enthält keine Werbung: nur die Bitte
   um Bestätigung, den Wortlaut der Einwilligung, die Signatur und das Impressum.
   Wie sie aussieht, steht in mail-html.ts (dasselbe Kleid wie der Newsletter).

   In der Mail steht nichts, was jemand ins Formular getippt hat, auch kein Name.
   Sonst könnte ein Fremder über unser Postfach eigenen Text an beliebige Adressen schicken.

   Env (Vercel, Production). Das Passwort trägt Ilja selbst ein, es steht in keiner Datei:
     SMTP_HOST   mail.sabala-mentoring.com
     SMTP_PORT   465 (Standard, verschlüsselt ab dem ersten Byte)
     SMTP_USER   Postfach, von dem die Mail kommt
     SMTP_PASS   Passwort dieses Postfachs
     MAIL_VON    optional, Standard: Sabala Mentoring <SMTP_USER>

   ponytail: ein Postfach reicht für die paar Bestätigungen am Tag. Wird es viel mehr,
   kommt hier ein Versanddienst hin (geplant: Amazon SES Frankfurt), der Rest bleibt.
   ────────────────────────────────────────────────────────────────────────── */

export const mailBereit = () => !!process.env.SMTP_HOST && !!process.env.SMTP_USER;

/** Text und HTML der Mail. Eigene Funktion, damit man sie ansehen kann, ohne etwas zu verschicken.
 *  quelle: das Formular aus der Datenbank. Leadmagnete wie das Startpaket bekommen ihren eigenen Betreff (anlassVon in mail-html.ts). */
export function bestaetigungsMail(link: string, quelle = "") {
  const anlass = anlassVon(quelle);
  return { betreff: anlass.betreff, text: bestaetigungText(link, EINWILLIGUNG_TEXT, anlass), html: bestaetigungHtml(link, EINWILLIGUNG_TEXT, anlass) };
}

/** Schickt eine fertige Mail über das eigene Postfach. Wirft, wenn der Mailserver ablehnt. kopf: zusätzliche Kopfzeilen (Abmelden). */
async function senden(an: string, m: { betreff: string; text: string; html: string }, kopf?: Record<string, string>): Promise<void> {
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER!;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: process.env.SMTP_PASS ? { user, pass: process.env.SMTP_PASS } : undefined,
    connectionTimeout: 8000,
    socketTimeout: 10000,
  });
  // Empfänger als fertige Adresse übergeben: So liest nodemailer die Zeichenkette nicht als Liste von Empfängern.
  await transport.sendMail({ from: process.env.MAIL_VON || `Sabala Mentoring <${user}>`, to: { name: "", address: an }, subject: m.betreff, text: m.text, html: m.html, headers: kopf });
}

/** Eine Mail aus einer Strecke (strecken.ts). basis: Adresse der Webseite für die Abmelde-Links.
 *  Im Test geht sie ins Test-Postfach, mit dem echten Empfänger im Betreff. Ihr Abmelde-Link ist nur eine Probe und meldet niemanden ab.
 *  Echte Mails tragen die Ein-Klick-Abmeldung im Kopf (RFC 8058): Gmail und Apple Mail zeigen dann ihren eigenen Abmelde-Knopf. */
export async function streckenMailSenden(m: StreckenMail, basis: string): Promise<void> {
  if (!mailBereit()) throw new Error("Postfach nicht eingerichtet");
  const d = {
    betreff: m.test ? `[Test für ${m.fuer}] ${m.betreff}` : m.betreff,
    vorschau: m.vorschau,
    inhalt: m.inhalt,
    vorname: m.vorname,
    abmelden: `${basis}/newsletter/abmelden?t=${m.abmelden ?? "probe"}`,
  };
  const kopf = m.abmelden ? { "List-Unsubscribe": `<${basis}/api/newsletter/abmelden?t=${m.abmelden}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } : undefined;
  await senden(m.an, { betreff: d.betreff, text: streckenText(d), html: streckenHtml(d) }, kopf);
}

/** Schickt die Bestätigungsmail. false, wenn kein Postfach eingerichtet ist. Wirft, wenn der Mailserver ablehnt. */
export async function bestaetigungSenden(an: string, link: string, quelle = ""): Promise<boolean> {
  if (!mailBereit()) return false;
  await senden(an, bestaetigungsMail(link, quelle));
  return true;
}

/** Die Mail mit dem Paket zum Aufheben. null: Diese Quelle hat kein Paket.
 *  wahl: bei den Skill-Paketen die angehakten Pakete und das Setup (aus dem Link, nur bekannte Kürzel). Ohne Wahl gelten alle sechs. */
export function downloadMail(quelle: string, wahl?: Wahl | null) {
  const d = quelle === "skill-paket" && wahl ? skillPaketeDownload(wahlFuerMail(wahl)) : downloadVon(quelle);
  return d && { betreff: d.betreff, text: downloadText(d), html: downloadHtml(d) };
}

/** Schickt die Download-Mail nach dem ersten Klick in der Bestätigungsmail. false: kein Postfach oder kein Paket. Wirft, wenn der Mailserver ablehnt. */
export async function downloadSenden(an: string, quelle: string, wahl?: Wahl | null): Promise<boolean> {
  const m = downloadMail(quelle, wahl);
  if (!m || !mailBereit()) return false;
  await senden(an, m);
  return true;
}

/** Die Danke-Mail nach der Umfrage (umfrageDanke in mail-html.ts). false: kein Postfach. Wirft, wenn der Mailserver ablehnt. */
export async function umfrageDankeSenden(an: string, en: boolean): Promise<boolean> {
  if (!mailBereit()) return false;
  await senden(an, umfrageDanke(en));
  return true;
}

/** Kursorganisation ohne Newsletter-Zwang. Marketing bekommt weiterhin den Abmeldelink. */
export async function kursMailSenden(m: import("./kurse").KursSendung, basis: string) {
  if (!mailBereit()) throw new Error("Postfach nicht eingerichtet");
  const d = { betreff: m.betreff, vorschau: m.vorschau, inhalt: m.inhalt, vorname: m.vorname, abmelden: `${basis}/newsletter/abmelden?t=${m.abmelden ?? "probe"}`, kurs: !m.marketing };
  const kopf: Record<string,string> = { "Message-ID": `<kurs-${m.id}@sabala-mentoring.com>` };
  if (m.marketing && m.abmelden) { kopf["List-Unsubscribe"] = `<${basis}/api/newsletter/abmelden?t=${m.abmelden}>`; kopf["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click"; }
  await senden(m.an, { betreff: d.betreff, text: streckenText(d), html: streckenHtml(d) }, kopf);
}
