import { after, NextResponse } from "next/server";
import { z } from "zod";
import { FRAGEN, THEMEN, umfrageLaeuft } from "@/components/umfrage/fragen";
import { FELDER, eingabePruefen, einwilligungStarten } from "@/lib/anmeldung";
import { ipAus, jsonAus, siegelAbsage, siegelPruefen } from "@/lib/botschutz";
import { getClient } from "@/lib/leads";
import { umfrageDankeSenden } from "@/lib/mail";
import { TELEFON_MELDUNG, telefonPruefen, type TelefonFehler } from "@/lib/telefon";
import { antwortenSchema, postfach } from "@/lib/umfrage-pruefen";

export const runtime = "nodejs";

/* ────────────────────────────────────────────────────────────────────────────
   Umfrage „KI im Business-Alltag 2027“ mit Gewinnspiel (Seite: /umfrage, Fragen: src/components/umfrage/fragen.ts).

   - Speichert jede Teilnahme in Turso, Tabelle umfrage_2027. Die Antworten stehen als JSON im deutschen Wortlaut,
     „sprache“ sagt, in welcher Sprache jemand geantwortet hat.
   - Sprachnachrichten gehen vom Browser direkt an die Annahme-Stelle (vorschau-feedback, Projekt umfrage-2027).
     „sendung“ verbindet sie mit der Teilnahme. Hier steht nur ihre Länge.
   - Newsletter nur mit Häkchen und nur über die Bestätigungsmail (src/lib/anmeldung.ts). Die Umfrage setzt keine Merkmale
     und ändert keinen Kontakt: Was hier steht, kann jeder mit fremder Adresse getippt haben.
   - Antwort immer gleich, egal ob die Adresse schon dabei ist. Eine Nachricht aufs Handy über ntfy.
   - Danke-Mail nach dem Absenden (umfrageDanke in src/lib/mail-html.ts): nur bei der ersten Teilnahme eines Postfachs,
     name+1@… und n.a.me@gmail.com zählen als dasselbe (postfach in src/lib/umfrage-pruefen.ts).
     Ohne Werbung und ohne getippten Text, so taugt sie nicht als Mailschleuder für Fremde.
   - Botschutz wie bei allen Formularen: unsichtbares Feld, Stempel, Obergrenze je Absender (src/lib/botschutz.ts).
   Mehrfach-Teilnahmen bleiben gespeichert. Bei der Auslosung zählt jede Adresse einmal.
   ──────────────────────────────────────────────────────────────────────────── */

const QUELLEN = ["newsletter", "linkedin", "instagram", "akademie", "kunde", "direkt"] as const;

/* Obergrenze für Danke-Mails über alle Absender, wie bei den Bestätigungsmails (anmeldung.ts). Je Absender begrenzt schon
   der Stempel (siegel.ts, 30 je Stunde). Darüber geht keine Mail raus, die Teilnahme zählt trotzdem.
   ponytail: gezählt werden die Teilnahmen der letzten Stunde, nicht die Mails. Das ist strenger als nötig: Wer die Grenze
   mit vielen Teilnahmen aufbraucht, verhindert eine Stunde lang Danke-Mails, mehr nicht. */
const DANKE_JE_STUNDE = 120;

const Schema = z.object({
  sprache: z.enum(["de", "en"]),
  quelle: z.enum(QUELLEN).catch("direkt"),
  sendung: z.string().regex(/^[a-z0-9-]{8,40}$/),
  antworten: antwortenSchema(FRAGEN, THEMEN),
  vorname: FELDER.vorname,
  email: FELDER.email,
  telefon: z.string().max(60),
  newsletter: z.boolean().default(false),
  einwilligungVersion: FELDER.einwilligungVersion,
  fax: FELDER.fax,
}).refine((d) => !d.newsletter || d.einwilligungVersion !== undefined, { path: ["newsletter"] }); // Häkchen nur mit dem Text, der daneben stand

const TABELLE = `CREATE TABLE IF NOT EXISTS umfrage_2027 (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sendung TEXT NOT NULL,
  vorname TEXT NOT NULL,
  email TEXT NOT NULL,
  telefon TEXT NOT NULL,
  sprache TEXT NOT NULL,
  quelle TEXT NOT NULL,
  newsletter INTEGER NOT NULL DEFAULT 0,
  antworten TEXT NOT NULL,
  erstellt_am TEXT NOT NULL DEFAULT (datetime('now'))
)`;

/* Meldungen für Englisch. Auf Deutsch gelten die Meldungen der gemeinsamen Felder (FELDER, TELEFON_MELDUNG). */
const EN = {
  vorname: "Please enter your first name, using letters only.",
  email: "Please check your email address.",
  sonst: "Something went wrong with your answers. Please reload the page and try again.",
  telefon: {
    fehlt: "Please enter your phone number.",
    vorwahl: "Please enter the number with its country code, for example +44 7700 …",
    ungueltig: "This phone number doesn’t exist. Please check the digits and the country code.",
    sondernummer: "Please enter a mobile or landline number. Premium-rate or toll-free numbers don’t work here.",
    platzhalter: "That looks like a sample number. Please enter your real number.",
  } satisfies Record<TelefonFehler, string>,
};
const SONST_DE = "Da stimmt etwas mit deinen Antworten nicht. Lade die Seite bitte neu und versuch es noch einmal.";

const absage = (feld: string, meldung: string) => NextResponse.json({ ok: false, reason: "validation", feld, meldung }, { status: 422 });

async function melden(text: string): Promise<void> {
  const thema = process.env.NTFY_TOPIC;
  if (!thema) return;
  try {
    await fetch(process.env.NTFY_SERVER || "https://ntfy.sh", {
      method: "POST",
      signal: AbortSignal.timeout(4000),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic: thema, title: "Neue Umfrage-Antwort", message: text, tags: ["clipboard"], priority: 3 }),
    });
  } catch (err) {
    console.error("[umfrage] ntfy nicht erreichbar:", err);
  }
}

export async function POST(req: Request) {
  if (!umfrageLaeuft()) return NextResponse.json({ ok: false, reason: "vorbei" }, { status: 410 });
  const ip = ipAus(req);
  const json = await jsonAus(req);
  if (json === undefined) return NextResponse.json({ ok: false, reason: "bad_json" }, { status: 400 });

  const en = (json as { sprache?: unknown } | null)?.sprache === "en";
  const geprueft = eingabePruefen(Schema, json);
  if (!geprueft.success) {
    const fehler = geprueft.error.issues[0];
    const feld = String(fehler?.path[0] ?? "");
    if (feld === "vorname" || feld === "email") return absage(feld, en ? EN[feld] : fehler.message);
    return absage("", en ? EN.sonst : SONST_DE);
  }
  const d = geprueft.data;

  // Unsichtbares Feld gefüllt: still quittieren, nichts speichern.
  if (d.fax) return NextResponse.json({ ok: true });
  const tel = telefonPruefen(d.telefon);
  if ("fehler" in tel) return absage("telefon", en ? EN.telefon[tel.fehler] : TELEFON_MELDUNG[tel.fehler]);
  const urteil = await siegelPruefen(ip, json);
  if (urteil !== "ok") return siegelAbsage(urteil);

  const db = getClient();
  if (!db) return NextResponse.json({ ok: false, reason: "unconfigured" }, { status: 503 });
  let danke = false;
  try {
    const [, , zahl] = await db.batch(
      [
        TABELLE,
        {
          sql: `INSERT INTO umfrage_2027 (sendung, vorname, email, telefon, sprache, quelle, newsletter, antworten) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          args: [d.sendung, d.vorname, d.email, tel.nummer, d.sprache, d.quelle, d.newsletter ? 1 : 0, JSON.stringify(d.antworten)],
        },
        // Für die Danke-Mail, im selben Schritt: alle Adressen (diese eingeschlossen, verglichen je Postfach) und die Teilnahmen der letzten Stunde.
        // ponytail: liest jedes Mal alle Adressen, bei ein paar hundert Teilnahmen egal. Bei vielen tausend: eigene Spalte „postfach“ mit Index.
        `SELECT email, (SELECT count(*) FROM umfrage_2027 WHERE erstellt_am > datetime('now', '-1 hour')) AS stunde FROM umfrage_2027`,
      ],
      "write",
    );
    const zeilen = zahl?.rows ?? [];
    const mal = zeilen.filter((zeile) => postfach(String(zeile.email)) === postfach(d.email)).length;
    danke = mal === 1 && Number(zeilen[0]?.stunde) <= DANKE_JE_STUNDE;
  } catch (err) {
    console.error("[umfrage] Speichern gescheitert:", err);
    return NextResponse.json({ ok: false, reason: "unconfigured" }, { status: 503 });
  }

  const bestaetigung = d.newsletter
    ? await einwilligungStarten({ formular: "Akademie-Newsletter", email: d.email, vorname: d.vorname, nachname: "", version: d.einwilligungVersion, ip })
    : undefined;
  const a = d.antworten as Record<string, unknown>;
  await melden(`${d.vorname} (${d.sprache}, über ${d.quelle})\n${d.email}\nSparring: ${a.sparring ?? "keine Angabe"}`);
  // Erst nach der Antwort: Das Danke auf der Seite kommt sofort, auch wenn der Mailserver trödelt. Fehler landen nur im Protokoll.
  if (danke) after(() => umfrageDankeSenden(d.email, d.sprache === "en").catch((err) => console.error("[umfrage] Danke-Mail gescheitert:", err)));
  return NextResponse.json({ ok: true, ...(bestaetigung && { bestaetigung }) });
}
