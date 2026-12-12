import test from "node:test";
import assert from "node:assert/strict";
import { BewertungSchema, schnitt, STERNE } from "./bewertung.ts";

// node --test src/lib/bewertung.test.mjs
const gut = () => ({
  sterne: Object.fromEntries(STERNE.map((s) => [s.id, 5])),
  texte: { learning: "Das Zwei-Ordner-System hat bei mir alles aufgeräumt.", veraendert: "", satz: "Mach es einfach.", besser: "" },
  freigabe: "initial",
  taetigkeit: "Coach",
  vorname: "Cindy",
  nachname: "Janicke",
  email: " Cindy@Example.DE ",
  telefon: "+49 1520 4817263",
});

test("vollständige Bewertung geht durch, Adresse klein und ohne Leerzeichen", () => {
  const r = BewertungSchema.safeParse(gut());
  assert.ok(r.success, JSON.stringify(r.error?.issues));
  assert.equal(r.data.email, "cindy@example.de");
  assert.equal(r.data.fax, "");
});

test("fehlende oder kaputte Angaben fallen durch", () => {
  const faelle = {
    "Stern fehlt": (d) => { delete d.sterne.nutzen; },
    "Stern 6": (d) => { d.sterne.ablauf = 6; },
    "halber Stern": (d) => { d.sterne.ablauf = 2.5; },
    "unbekannte Freigabe": (d) => { d.freigabe = "alles"; },
    "Learning leer": (d) => { d.texte.learning = "   "; },
    "Text zu lang": (d) => { d.texte.satz = "x".repeat(3001); },
    "Ziffern im Namen": (d) => { d.vorname = "C3PO"; },
    "Adresse ohne @": (d) => { d.email = "cindy.example.de"; },
    "nur Vorwahl": (d) => { d.telefon = "+49 "; },
    "Telefon leer": (d) => { d.telefon = ""; },
  };
  for (const [name, kaputt] of Object.entries(faelle)) {
    const d = gut();
    kaputt(d);
    assert.equal(BewertungSchema.safeParse(d).success, false, name);
  }
});

test("selbst getippte Vorwahl ohne Leerzeichen geht durch", () => {
  assert.ok(BewertungSchema.safeParse({ ...gut(), telefon: "+4915204817263" }).success);
});

test("Meldungen stehen auf Deutsch am richtigen Feld", () => {
  const d = gut();
  delete d.sterne.nutzen;
  d.sterne.ablauf = 6;
  delete d.freigabe;
  const issues = BewertungSchema.safeParse(d).error.issues;
  const bei = (feld) => issues.find((i) => i.path.at(-1) === feld)?.message;
  assert.equal(bei("nutzen"), "Bitte vergib hier ein bis fünf Sterne.");
  assert.equal(bei("ablauf"), "Bitte vergib hier ein bis fünf Sterne.");
  assert.equal(bei("freigabe"), "Bitte wähl aus, ob ich deine Bewertung zeigen darf.");
});

test("Schnitt mit einer Nachkommastelle", () => {
  assert.equal(schnitt({ a: 5, b: 4, c: 4 }), 4.3);
});
