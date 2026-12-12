import { NextResponse } from "next/server";
import { eingabePruefen } from "@/lib/anmeldung";
import { BewertungSchema, FREIGABEN, KURS, schnitt } from "@/lib/bewertung";
import { ipAus, jsonAus, siegelAbsage, siegelPruefen } from "@/lib/botschutz";
import { getClient } from "@/lib/leads";
import { TELEFON_MELDUNG, telefonPruefen } from "@/lib/telefon";

export const runtime = "nodejs";

/* Bewertungen der Kurse (/bewertung). Speicher: Turso, Tabelle bewertungen, eine Zeile je Abgabe.
   Schickt jemand zweimal, bleiben beide stehen; bei der Auswertung zählt die neueste.
   freigabe_text hält den Wortlaut fest, dem jemand zugestimmt hat: Nachweis, falls die Seite später anders formuliert.
   Ilja bekommt eine Nachricht aufs Handy (ntfy, wie bei der Umfrage). Botschutz wie bei allen Formularen (src/lib/botschutz.ts). */

const TABELLE = `CREATE TABLE IF NOT EXISTS bewertungen (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kurs TEXT NOT NULL,
  vorname TEXT NOT NULL,
  nachname TEXT NOT NULL,
  email TEXT NOT NULL,
  telefon TEXT NOT NULL,
  taetigkeit TEXT NOT NULL DEFAULT '',
  sterne TEXT NOT NULL,
  texte TEXT NOT NULL,
  freigabe TEXT NOT NULL,
  freigabe_text TEXT NOT NULL,
  erstellt_am TEXT NOT NULL DEFAULT (datetime('now'))
)`;

// feld: der letzte Teil des Pfads (sterne.nutzen heißt nutzen). Die Seite zeigt die Meldung an diesem Feld.
const absage = (feld: string, meldung: string) => NextResponse.json({ ok: false, reason: "validation", feld, meldung }, { status: 422 });

async function melden(titel: string, text: string): Promise<void> {
  const thema = process.env.NTFY_TOPIC;
  if (!thema) return;
  try {
    await fetch(process.env.NTFY_SERVER || "https://ntfy.sh", {
      method: "POST",
      signal: AbortSignal.timeout(4000),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic: thema, title: titel, message: text, tags: ["star"], priority: 3 }),
    });
  } catch (err) {
    console.error("[bewertung] ntfy nicht erreichbar:", err);
  }
}

export async function POST(req: Request) {
  const ip = ipAus(req);
  const json = await jsonAus(req);
  if (json === undefined) return NextResponse.json({ ok: false, reason: "bad_json" }, { status: 400 });

  const geprueft = eingabePruefen(BewertungSchema, json);
  if (!geprueft.success) {
    const fehler = geprueft.error.issues[0];
    return absage(String(fehler?.path.at(-1) ?? ""), fehler?.message ?? "Bitte prüf deine Angaben.");
  }
  const d = geprueft.data;

  // Unsichtbares Feld gefüllt: still quittieren, nichts speichern.
  if (d.fax) return NextResponse.json({ ok: true });
  const tel = telefonPruefen(d.telefon);
  if ("fehler" in tel) return absage("telefon", TELEFON_MELDUNG[tel.fehler]);
  const urteil = await siegelPruefen(ip, json);
  if (urteil !== "ok") return siegelAbsage(urteil);

  const db = getClient();
  if (!db) return NextResponse.json({ ok: false, reason: "unconfigured" }, { status: 503 });
  try {
    await db.batch(
      [
        TABELLE,
        {
          sql: `INSERT INTO bewertungen (kurs, vorname, nachname, email, telefon, taetigkeit, sterne, texte, freigabe, freigabe_text) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          args: [KURS.id, d.vorname, d.nachname, d.email, tel.nummer, d.taetigkeit, JSON.stringify(d.sterne), JSON.stringify(d.texte), d.freigabe, FREIGABEN[d.freigabe]],
        },
      ],
      "write",
    );
  } catch (err) {
    console.error("[bewertung] Speichern gescheitert:", err);
    return NextResponse.json({ ok: false, reason: "unconfigured" }, { status: 503 });
  }

  const s = String(schnitt(d.sterne)).replace(".", ",");
  await melden(`Neue Bewertung: ${s} von 5`, `${d.vorname} ${d.nachname[0]}. (Freigabe: ${d.freigabe})\n${String(d.texte.learning).slice(0, 300)}`);
  return NextResponse.json({ ok: true });
}
