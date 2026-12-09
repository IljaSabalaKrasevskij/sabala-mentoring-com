import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { anlassVon, bestaetigungHtml, bestaetigungText, downloadHtml, downloadText, downloadVon, skillPaketeDownload, umfrageDanke } from "./mail-html.ts";
import { wahlFuerMail, wahlLesen } from "../components/skill-pakete/daten.ts";
import { UMFRAGE } from "../components/umfrage/fragen.ts";

const LINK = "https://sabala-mentoring.com/api/newsletter/bestaetigen?t=abc_DEF-123";
const WORTLAUT = "Ja, ich will den Sabala Newsletter & mehr.";
const html = bestaetigungHtml(LINK, WORTLAUT);
const text = bestaetigungText(LINK, WORTLAUT);

test("Bestätigungsmail: Link, Wortlaut, Signatur und Impressum stehen drin, als HTML und als Text", () => {
  assert.ok(html.includes(`<a href="${LINK}"`), "Knopf zeigt auf den Link");
  assert.ok(html.includes("Ja, ich will den Sabala Newsletter &amp; mehr."), "Wortlaut steht maskiert in der Mail");
  for (const stueck of ["SABALA MENTORING LLC, 30 N Gould St Ste N, Sheridan, WY 82801, USA", "sabala-mentoring.com/impressum", "sabala-mentoring.com/datenschutz", "Sabala", "Ilja Krasevskij"]) {
    assert.ok(html.includes(stueck), `HTML: ${stueck}`);
    assert.ok(text.includes(stueck), `Text: ${stueck}`);
  }
  assert.ok(text.includes(LINK) && text.includes(WORTLAUT));
  assert.ok(!html.includes("undefined") && !text.includes("undefined"));
});

test("Nichts in der Mail lässt sich über Link oder Wortlaut einschleusen", () => {
  const boese = bestaetigungHtml('https://x.example/?a="><script>alert(1)</script>', '<img src=x onerror=alert(1)> "Zitat"');
  assert.ok(!boese.includes("<script>") && !boese.includes("<img src=x"), "spitze Klammern werden maskiert");
  assert.ok(!boese.includes('?a="><'), "Anführungszeichen schließen kein Attribut");
});

test("Bilder und Verweise zeigen nur auf die eigene Seite, jedes Bild hat Maße und alt", () => {
  const ziele = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(ziele.length >= 6);
  for (const z of ziele) assert.ok(z.startsWith("https://sabala-mentoring.com/") || z === "mailto:sabala@sabala-mentoring.com", z);
  for (const bild of html.match(/<img [^>]+>/g)) assert.ok(/ alt="[^"]*"/.test(bild) && / width="\d+"/.test(bild) && / height="\d+"/.test(bild), bild);
});

test("Keine Schrift unter 12 px (außer der versteckten Vorschauzeile), kein Style-Block, keine Werbung", () => {
  const groessen = [...html.matchAll(/font-size:\s*([\d.]+)px/g)].map((m) => Number(m[1])).filter((g) => g > 1);
  assert.ok(Math.min(...groessen) >= 12, `kleinste Schrift ${Math.min(...groessen)} px`);
  assert.ok(!/<style/i.test(html), "Stile stehen am Element, viele Mailprogramme werfen <style> weg");
  // Die Bestätigungsmail darf keine Werbung enthalten: keine Verweise auf Angebote oder Kanäle
  for (const werbung of ["/akademie", "/shop", "/ressourcen", "/webseiten", "linkedin.com", "instagram.com"]) assert.ok(!html.includes(werbung), werbung);
});

test("Das Startpaket nennt sich in der Mail, alle anderen Formulare behalten den allgemeinen Text", () => {
  const a = anlassVon("startpaket-claude-code");
  assert.match(a.betreff, /Claude-Code-Startpaket/);
  const h = bestaetigungHtml(LINK, WORTLAUT, a);
  const t = bestaetigungText(LINK, WORTLAUT, a);
  for (const s of [h, t]) {
    assert.ok(s.includes("Claude-Code-Startpaket") && s.includes("direkt zum Download"), "nennt Paket und Download");
    assert.ok(!s.includes("Erst danach schreibe ich dir"), "kein allgemeiner Satz daneben");
  }
  assert.ok(h.includes(`<a href="${LINK}"`) && t.includes(LINK), "Link bleibt derselbe");
  assert.ok(h.includes("<title>Dein Claude-Code-Startpaket: ein Schritt fehlt noch</title>"));
  for (const werbung of ["/akademie", "/shop", "/ressourcen", "/webseiten", "linkedin.com", "instagram.com"]) assert.ok(!h.includes(werbung), werbung);
  // Alles, was kein Leadmagnet mit eigenem Text ist, bekommt die Mail wie bisher
  for (const q of ["Akademie-Newsletter", "Warteliste Kurs", "ki-newsletter", "", "__proto__", "toString"]) {
    assert.equal(anlassVon(q).betreff, "Bitte bestätige deine Anmeldung", q);
  }
  assert.ok(html.includes("Erst danach schreibe ich dir.") && text.includes("Erst danach schreibe ich dir:"), "allgemeine Mail unverändert");
});

test("Das Skill-Paket nennt sich in der Bestätigungsmail, ohne Werbung", () => {
  const a = anlassVon("skill-paket");
  assert.match(a.betreff, /Skill-Paket/);
  const h = bestaetigungHtml(LINK, WORTLAUT, a);
  const t = bestaetigungText(LINK, WORTLAUT, a);
  for (const s of [h, t]) assert.ok(s.includes("Skill-Paket") && s.includes("direkt zum Download"), "nennt Paket und Download");
  for (const werbung of ["/akademie", "/shop", "/ressourcen", "/webseiten", "linkedin.com", "instagram.com"]) assert.ok(!h.includes(werbung), werbung);
});

test("Download-Mail: Knopf zum Paket, drei Schritte, nur eigene Adressen, nichts aus dem Formular", () => {
  for (const quelle of ["startpaket-claude-code", "skill-paket"]) {
  const d = downloadVon(quelle);
  assert.ok(d, `${quelle} hat eine Download-Mail`);
  const h = downloadHtml(d);
  const t = downloadText(d);
  assert.ok(h.includes(`<a href="${d.seite}"`) && t.includes(d.seite), "Knopf und Text zeigen auf die Dankeseite");
  // Nie direkt auf eine Datei: Aus Mailprogrammen öffnet das einen leeren Tab (Safari, Apps am Handy)
  assert.ok(!/\.(zip|pdf|dmg)(?:[?#]|$)/i.test(d.seite), `Knopf zeigt auf eine Datei: ${d.seite}`);
  // Die Seite gibt es, und das Paket liegt dort, wohin ihr Download-Knopf zeigt
  const seite = new URL(`../app${new URL(d.seite).pathname}/page.tsx`, import.meta.url);
  assert.ok(fs.existsSync(seite), `fehlt: ${seite.pathname}`);
  const ziel = fs.readFileSync(seite, "utf-8").match(/href="(\/downloads\/[^"]+)"/)?.[1];
  assert.ok(ziel && fs.existsSync(new URL(`../../public${ziel}`, import.meta.url)), `Paket fehlt: ${ziel}`);
  for (const s of d.schritte) assert.ok(t.includes(s), s);
  for (const stueck of ["SABALA MENTORING LLC, 30 N Gould St Ste N, Sheridan, WY 82801, USA", "Ilja Krasevskij"]) {
    assert.ok(h.includes(stueck) && t.includes(stueck), stueck);
  }
  for (const z of [...h.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1])) {
    assert.ok(z.startsWith("https://sabala-mentoring.com/") || z === "mailto:sabala@sabala-mentoring.com", z);
  }
  const groessen = [...h.matchAll(/font-size:\s*([\d.]+)px/g)].map((m) => Number(m[1])).filter((g) => g > 1);
  assert.ok(Math.min(...groessen) >= 12, `kleinste Schrift ${Math.min(...groessen)} px`);
  assert.ok(!/<style/i.test(h) && !h.includes("undefined") && !t.includes("undefined"));
  }
  // Nur Quellen mit Paket bekommen eine Download-Mail
  for (const q of ["Akademie-Newsletter", "Warteliste Kurs", "ki-newsletter", "", "__proto__", "toString"]) assert.equal(downloadVon(q), null, q);
});

test("Skill-Pakete: Jede Wahl bekommt ihre eigene Download-Mail, nur mit festen Texten", () => {
  const eins = skillPaketeDownload(wahlFuerMail(wahlLesen("entwicklung", "")));
  const drei = skillPaketeDownload(wahlFuerMail(wahlLesen("texte,seo,recherche", "texter")));
  const alle = skillPaketeDownload(wahlFuerMail(wahlLesen("", "")));
  assert.equal(eins.betreff, "Dein Skill-Paket Entwicklung");
  assert.equal(drei.betreff, "Deine drei Skill-Pakete");
  assert.equal(alle.betreff, "Deine sechs Skill-Pakete");
  assert.match(drei.vorschau, /Skill-Pakete Texte, SEO und Recherche: neun Skills/, "kurze Namen, kein doppeltes „und“");
  assert.equal(drei.seite, "https://sabala-mentoring.com/claude-code/skill-paket/danke?pakete=texte,seo,recherche&beruf=texter", "Knopf trägt die Wahl");
  assert.equal(alle.seite, "https://sabala-mentoring.com/claude-code/skill-paket/danke");
  assert.ok(drei.schritte[0].includes("Dein Setup als Texter") && drei.tipp.includes("Texte"), "Setup steht in den Schritten und im Tipp");
  for (const d of [eins, drei, alle]) {
    const h = downloadHtml(d);
    const t = downloadText(d);
    for (const p of d.pakete) {
      assert.ok(h.includes(p.claim) && t.includes(p.claim), p.name);
      assert.ok(t.includes(`Probier zuerst: „${p.auftrag}“`), p.name);
    }
    for (const s of d.schritte) assert.ok(t.includes(s), s);
    for (const z of [...h.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1])) {
      assert.ok(z.startsWith("https://sabala-mentoring.com/") || z === "mailto:sabala@sabala-mentoring.com", z);
    }
    const groessen = [...h.matchAll(/font-size:\s*([\d.]+)px/g)].map((m) => Number(m[1])).filter((g) => g > 1);
    assert.ok(Math.min(...groessen) >= 12, `kleinste Schrift ${Math.min(...groessen)} px`);
    assert.ok(!h.includes("undefined") && !t.includes("undefined") && !/<style/i.test(h));
    assert.ok(!/[–—]/.test(h + t), "keine Gedankenstriche");
  }
  assert.ok(downloadText(drei).includes("Hier lädst du sie herunter:") && downloadText(eins).includes("Hier lädst du es herunter:"));
});

test("Danke-Mail nach der Umfrage: Deutsch und Englisch, Preise und Datum wie im Gewinnspiel, keine Werbung", () => {
  for (const en of [false, true]) {
    const { betreff, html: h, text: t } = umfrageDanke(en);
    for (const s of [h, t]) {
      for (const p of UMFRAGE.gewinnspiel.preise) assert.ok(s.includes(en ? `€${p}` : `${p} €`), `Preis ${p}`);
      assert.ok(s.includes(en ? "18 January 2027" : "18. Januar 2027"), "Tag der Auslosung");
      assert.ok(s.includes("SABALA MENTORING LLC, 30 N Gould St Ste N, Sheridan, WY 82801, USA") && s.includes(en ? "All the best," : "Alles Liebe,"));
      assert.ok(!/[–—]/.test(s) && !s.includes("undefined"), "keine Gedankenstriche, nichts fehlt");
      for (const werbung of ["Akademie", "akademie", "Sparring", "Newsletter", "Training", "linkedin.com", "instagram.com"]) assert.ok(!s.includes(werbung), werbung);
    }
    assert.ok(h.includes(`<title>${betreff}</title>`) && h.includes(`<html lang="${en ? "en" : "de"}">`));
    for (const z of [...h.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1])) {
      assert.ok(z.startsWith("https://sabala-mentoring.com/") || z === "mailto:sabala@sabala-mentoring.com", z);
    }
    const groessen = [...h.matchAll(/font-size:\s*([\d.]+)px/g)].map((m) => Number(m[1])).filter((g) => g > 1);
    assert.ok(Math.min(...groessen) >= 12, `kleinste Schrift ${Math.min(...groessen)} px`);
  }
  assert.ok(html.includes('<html lang="de">') && html.includes("Alles Liebe,") && html.includes(">Impressum</a>"), "alle anderen Mails bleiben deutsch");
});
