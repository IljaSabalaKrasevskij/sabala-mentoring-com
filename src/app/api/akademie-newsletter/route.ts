import { NextResponse } from "next/server";
import { z } from "zod";
import { istBeruf, istPaket, wahlLesen, wahlQuery, wahlText } from "@/components/skill-pakete/daten";
import { eingabeAbsage, eingabePruefen, einwilligungStarten, FELDER, type Formular } from "@/lib/anmeldung";
import { ipAus, jsonAus, siegelAbsage, siegelPruefen } from "@/lib/botschutz";
import { insertLead } from "@/lib/leads";
import { LEADMAGNETE, nischeVon, type Leadmagnet, type Quelle } from "@/lib/quellen";

export const runtime = "nodejs";

/* ──────────────────────────────────────────────────────────────────────────
   Akademie-Newsletter und Wartelisten
   - Vorname, Nachname, E-Mail, Telefon und das Häkchen für Mails. Alles Pflicht.
     Ohne Häkchen gibt es keine Anmeldung: Der Newsletter ist der Zweck dieses Formulars.
   - Legt die Anfrage in den Briefkasten (Turso). Von dort holt Sabala Mail sie ins CRM.
   - Speichert den Nachweis der Einwilligung und schickt die Bestätigungsmail.
     Erst nach dem Klick darin kommt der Kontakt ins Newsletter-Werkzeug (Liste + Tag,
     der Tag startet die Willkommens-Strecke). Siehe src/lib/anmeldung.ts.
   - Mit "warteliste" eigene Quelle und eigener Tag: So lässt sich die Warteliste
     getrennt anschreiben, und die Willkommens-Mail bleibt aus.
   - Mit "quelle" kommt die Anmeldung von einem Leadmagneten (Kürzel aus src/lib/quellen.ts). Quelle und Nische
     stehen dann im Briefkasten, nach dem Klick kommen die Tags „Leadmagnet: …“ und „Nische: …“ dazu.
     Unbekannte Kürzel werden abgelehnt, die Nische kommt nie aus der Anfrage.
   - Skill-Pakete (Quelle skill-paket): „pakete“ (Kürzel mit Komma, leer heißt alle sechs) und „beruf“ (Setup, leer heißt keins).
     Nur Kürzel aus src/components/skill-pakete/daten.ts. Die Wahl steht im Briefkasten und reist im Link der
     Bestätigungsmail mit. Nach dem Klick werden daraus Merkmale, die Download-Mail und die Dankeseite.
   - Botschutz: unsichtbares Feld, Stempel und Obergrenze (src/lib/botschutz.ts).
   ────────────────────────────────────────────────────────────────────────── */

const WARTELISTE = {
  kurs: { formular: "Warteliste Kurs", anliegen: "Warteliste: möchte den nächsten Termin des Second-Brain-Kurses erfahren." },
  webinar: { formular: "Warteliste Webinar", anliegen: "Warteliste: möchte den nächsten Webinar-Termin erfahren." },
  webkurs: { formular: "Warteliste Webseiten-Kurs", anliegen: "Warteliste: möchte den Start des Kurses „Webseiten bauen mit Claude Code“ erfahren." },
  workshop: { formular: "Warteliste Workshop", anliegen: "Warteliste: schafft den Live-Workshop „Dein Weihnachtsgruß als Video“ am 17.12. nicht und möchte den nächsten Termin erfahren." },
} as const satisfies Record<string, { formular: Formular; anliegen: string }>;

const Schema = z.object({
  warteliste: z.enum(["kurs", "webinar", "webkurs", "workshop"]).optional(),
  quelle: z.enum(Object.keys(LEADMAGNETE) as [Leadmagnet, ...Leadmagnet[]], { error: "Dieses Formular kenne ich nicht." }).optional(),
  vorname: FELDER.vorname,
  nachname: FELDER.nachname,
  email: FELDER.email,
  telefon: FELDER.telefon,
  einwilligung: FELDER.einwilligungPflicht,
  einwilligungVersion: FELDER.einwilligungVersion,
  pakete: z.string().max(120).optional().default("").refine((t) => t === "" || t.split(",").every(istPaket), "Dieses Paket kenne ich nicht."),
  beruf: z.string().max(40).optional().default("").refine((t) => t === "" || istBeruf(t), "Dieses Setup kenne ich nicht."),
  fax: FELDER.fax,
});

export async function POST(req: Request) {
  const ip = ipAus(req);

  const json = await jsonAus(req);
  if (json === undefined) return NextResponse.json({ ok: false, reason: "bad_json" }, { status: 400 });
  const parsed = eingabePruefen(Schema, json);
  if (!parsed.success) return eingabeAbsage(parsed.error);
  const data = parsed.data;
  const liste = data.warteliste ? WARTELISTE[data.warteliste] : null;
  // Woher die Anmeldung kommt: von einem Leadmagneten, einer Warteliste oder dem Newsletter-Formular selbst
  const quelle: Quelle = data.quelle ?? liste?.formular ?? "Akademie-Newsletter";
  const wahl = data.quelle === "skill-paket" ? wahlLesen(data.pakete, data.beruf) : null;
  const anliegen = data.quelle
    ? `Leadmagnet: ${LEADMAGNETE[data.quelle].name}${wahl ? ` · ${wahlText(wahl)}` : ""}`
    : liste?.anliegen ?? "Akademie-Newsletter: möchte über neue Kurse & Termine informiert werden.";

  // Botschutz: unsichtbares Feld gefüllt → stilles OK. Dann der Stempel.
  if (data.fax) return NextResponse.json({ ok: true });
  const urteil = await siegelPruefen(ip, json);
  if (urteil !== "ok") return siegelAbsage(urteil);

  // 1) Briefkasten fürs CRM — best effort
  try {
    await insertLead({
      vorname: data.vorname,
      nachname: data.nachname,
      email: data.email,
      unternehmen: "",
      webseite: "",
      anliegen,
      quelle,
      nische: nischeVon(quelle),
      telefon: data.telefon,
    });
  } catch (err) {
    console.error("[akademie-newsletter] Turso-Fehler:", err);
  }

  // 2) Nachweis der Einwilligung + Bestätigungsmail. Ins Newsletter-Werkzeug geht es erst nach dem Klick.
  const bestaetigung = await einwilligungStarten({
    formular: quelle,
    email: data.email,
    vorname: data.vorname,
    nachname: data.nachname,
    version: data.einwilligungVersion,
    ip,
    zusatz: wahl ? wahlQuery(wahl) : "",
  });
  if (bestaetigung === "fehlt") {
    // Datenbank oder Postfach nicht eingerichtet, oder der Versand ist gescheitert → Frontend zeigt den Ausweichtext
    return NextResponse.json({ ok: false, reason: "unconfigured" }, { status: 503 });
  }
  return NextResponse.json({ ok: true, bestaetigung });
}
