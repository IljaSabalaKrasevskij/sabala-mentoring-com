import test from "node:test";
import assert from "node:assert/strict";
import { FRAGEN, THEMEN, UMFRAGE, sichtbar, umfrageLaeuft } from "../components/umfrage/fragen.ts";
import { UMFRAGE_EN } from "../components/umfrage/fragen.en.ts";
import { createClient } from "@libsql/client";
import { antwortenSchema, DANKE_TABELLEN, DANKE_VORMERKEN, postfach } from "./umfrage-pruefen.ts";

const schema = antwortenSchema(FRAGEN, THEMEN);
const wert = (o) => (typeof o === "string" ? o : o[0]);
const frage = (id) => FRAGEN.find((f) => f.id === id);

test("Englisch hat zu jeder Frage dieselbe Form wie Deutsch", () => {
  assert.deepEqual(Object.keys(UMFRAGE_EN.fragen).sort(), FRAGEN.map((f) => f.id).sort());
  assert.equal(UMFRAGE_EN.teile.length, UMFRAGE.teile.length);
  for (const f of FRAGEN) {
    const en = UMFRAGE_EN.fragen[f.id];
    assert.ok(en.frage, `${f.id}: Frage`);
    assert.equal(en.optionen?.length, f.optionen?.length, `${f.id}: Antworten`);
    assert.equal(Boolean(en.hinweis), Boolean(f.hinweis), `${f.id}: Hinweis`);
    assert.equal(en.enden?.length, f.enden?.length, `${f.id}: Skala`);
    assert.deepEqual(en.gruppen?.map((g) => g[1].length), f.gruppen?.map((g) => g[1].length), `${f.id}: Gruppen`);
  }
  const platzhalter = (b) => b.flatMap(([, t]) => t.match(/\{\d\}/g) ?? []).sort();
  assert.deepEqual(platzhalter(UMFRAGE_EN.gewinnspiel.bedingungen), platzhalter(UMFRAGE.gewinnspiel.bedingungen));
  const imNutzen = (n) => n.map((z) => z.join(" ").match(/\{\d\}/g));
  assert.deepEqual(imNutzen(UMFRAGE_EN.nutzen), imNutzen(UMFRAGE.nutzen), "erste Folie: gleiche Vorteile mit gleichen Preisen");
});

test("Der Server nimmt eine volle Teilnahme an", () => {
  const a = {};
  for (const f of FRAGEN) {
    if (f.art === "eins") a[f.id] = wert(f.optionen[0]);
    else if (f.art === "mehrere") a[f.id] = [wert(f.optionen[0])];
    else if (f.art === "themen") a[f.id] = THEMEN.slice(0, 2);
    else if (f.art === "zuerst") a[f.id] = THEMEN[1];
    else if (f.art === "skala") a[f.id] = 7;
    else if (f.art === "offen") a[f.id] = { text: "Mehr Zeit für Kunden", ...(f.stimme && { sekunden: 42 }) };
  }
  assert.equal(schema.safeParse(a).success, true);
});

test("Der Server lehnt fremde Werte ab", () => {
  const vier = frage("zeitfresser").optionen.slice(0, 4).map(wert);
  for (const a of [
    { arbeit: "Erfunden" },
    { zeitfresser: vier }, // höchstens drei
    { unbekannt: "x" },
    { ueberforderung: 11 },
    { beschaeftigt: { text: "x", extra: 1 } },
    { kuendigen: { text: "x".repeat(121) } },
    { themen: [THEMEN[0], THEMEN[0]] },
    { zuerst: "Etwas anderes" },
  ])
    assert.equal(schema.safeParse(a).success, false, JSON.stringify(a).slice(0, 60));
});

test("Folgefragen erscheinen nur, wenn sie passen", () => {
  const benutzt = frage("ki_seit").optionen.map(wert).find((w) => w !== "Noch gar nicht");
  assert.equal(sichtbar(frage("ki_oft"), { ki_seit: "Noch gar nicht" }), false);
  assert.equal(sichtbar(frage("ki_oft"), { ki_seit: benutzt }), true);
  assert.equal(sichtbar(frage("kuendigen_warum"), { kuendigen: { text: "  " } }), false);
  assert.equal(sichtbar(frage("kuendigen_warum"), { kuendigen: { text: "Canva" } }), true);
  assert.equal(sichtbar(frage("zuerst"), { themen: [] }), false);
});

test("Danke-Mail: eine je Postfach, auch über name+zusatz@ und Gmail-Punkte", () => {
  assert.equal(postfach("anna+umfrage@firma.de"), "anna@firma.de");
  assert.equal(postfach("a.n.na+2@googlemail.com"), postfach("anna@gmail.com"));
  assert.notEqual(postfach("a.nna@firma.de"), postfach("anna@firma.de"), "Punkte zählen außerhalb von Gmail");
  assert.notEqual(postfach("anna@gmail.com"), postfach("bert@gmail.com"));
});

test("Danke-Mail: vorgemerkt wird ein neues Postfach, höchstens so viele je Stunde (SQLite im Speicher)", async () => {
  const db = createClient({ url: ":memory:" });
  const vormerken = async (email, jeStunde = 120) =>
    (await db.batch([...DANKE_TABELLEN, { sql: DANKE_VORMERKEN, args: [postfach(email), jeStunde] }], "write")).at(-1).rowsAffected === 1;
  assert.equal(await vormerken("anna@gmail.com"), true);
  assert.equal(await vormerken("a.n.na+2@googlemail.com"), false, "dasselbe Postfach");
  assert.equal(await vormerken("bert@firma.de", 3), true);
  assert.equal(await vormerken("carla@firma.de", 3), true);
  assert.equal(await vormerken("dora@firma.de", 3), false, "Stunde voll");
  await db.execute("UPDATE umfrage_2027_danke SET am = datetime('now', '-2 hours')");
  assert.equal(await vormerken("dora@firma.de", 3), true, "neue Stunde, und dora war noch nicht vorgemerkt");
  assert.equal(await vormerken("anna@gmail.com", 3), false, "einmal bleibt einmal");
});

test("Am 18.1.2027 ist die Umfrage zu", () => {
  assert.equal(umfrageLaeuft(Date.parse("2027-01-17T23:00:00+01:00")), true);
  assert.equal(umfrageLaeuft(Date.parse("2027-01-18T00:00:00+01:00")), false);
});
