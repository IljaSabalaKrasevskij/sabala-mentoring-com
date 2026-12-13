import { createHash, randomUUID } from "node:crypto";
import type { Client } from "@libsql/client";

// Identischer Vertrag in Website und Sabala Mail. Kein Versand beim Speichern oder beim Webhook.
export type KursMail = { id: string; name: string; subject: string; preview: string; body: string; marketing: boolean; send_at_utc: string | null };
export type Kurs = {
  id: string; name: string; thrivecart_product_id: number | null; capacity: number; checkout_url: string | null;
  sessions: { name: string; start: string; end: string }[];
  preparation_url: string | null; materials_url: string | null; zoom_url: string | null; calendar_url?: string | null;
  mails: KursMail[]; marketing_enabled?: boolean;
};
export type KursStatus = "entwurf" | "test" | "aktiv" | "pausiert";
export type Kauf = { key: string; account: string; order: string; product: number; mode: "live" | "test"; event: string; email: string; name: string; amount: number; quantity: number; currency: string; purchasedAt: string | null };
export type KursSendung = { id: string; an: string; vorname: string; betreff: string; vorschau: string; inhalt: string; test: boolean; marketing: boolean; abmelden: string | null };
export class KursRegel extends Error {}
const zeit = (d: Date) => d.toISOString();
const emailOk = (s: string) => /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(s) && s.length <= 254;
const sichererName = (s: string) => /^[\p{L}\p{M} .’'-]{1,80}$/u.test(s) ? s : "du";
export const KURS_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS kurs_durchgaenge (id TEXT PRIMARY KEY, name TEXT NOT NULL, produkt_id INTEGER UNIQUE, status TEXT NOT NULL DEFAULT 'entwurf', daten TEXT NOT NULL, geaendert_am TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS kurs_teilnahmen (id TEXT PRIMARY KEY, durchgang_id TEXT NOT NULL REFERENCES kurs_durchgaenge(id), konto TEXT NOT NULL, bestellung TEXT NOT NULL, produkt_id INTEGER NOT NULL, modus TEXT NOT NULL, email TEXT NOT NULL, vorname TEXT NOT NULL, status TEXT NOT NULL, grund TEXT NOT NULL DEFAULT '', bezahlt INTEGER NOT NULL DEFAULT 0, erstattet INTEGER NOT NULL DEFAULT 0, gestartet_am TEXT NOT NULL, UNIQUE(konto,bestellung,produkt_id,modus))`,
  `CREATE TABLE IF NOT EXISTS kurs_ereignisse (id TEXT PRIMARY KEY, teilnahme_id TEXT NOT NULL REFERENCES kurs_teilnahmen(id), art TEXT NOT NULL, betrag INTEGER NOT NULL, am TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS kurs_mails (id TEXT PRIMARY KEY, teilnahme_id TEXT NOT NULL REFERENCES kurs_teilnahmen(id), vorlage_id TEXT NOT NULL, faellig_am TEXT NOT NULL, ablauf_am TEXT, status TEXT NOT NULL DEFAULT 'geplant', versuche INTEGER NOT NULL DEFAULT 0, gesperrt_am TEXT, gesendet_am TEXT, grund TEXT NOT NULL DEFAULT '', UNIQUE(teilnahme_id,vorlage_id))`,
  `CREATE TABLE IF NOT EXISTS nl_abmelden (token TEXT PRIMARY KEY, einwilligung_id INTEGER NOT NULL UNIQUE REFERENCES nl_einwilligungen(id) ON DELETE CASCADE, erstellt_am TEXT NOT NULL DEFAULT (datetime('now')))`,
  `CREATE INDEX IF NOT EXISTS kurs_mails_faellig ON kurs_mails(status,faellig_am)`,
  `CREATE INDEX IF NOT EXISTS kurs_teilnahmen_email ON kurs_teilnahmen(email,modus)`,
];
export async function kurseVorbereiten(db: Client) { await db.batch(KURS_SCHEMA, "write"); }
const https = (s: string | null | undefined) => { try { const u = new URL(s || ""); return u.protocol === "https:" && !u.username && !u.password; } catch { return false; } };
export function kursFehlt(k: Kurs): string[] {
  const fehlt: string[] = [];
  if (!Number.isInteger(k.thrivecart_product_id) || Number(k.thrivecart_product_id) < 1) fehlt.push("ThriveCart-Produkt-ID");
  if (k.sessions.length !== 3 || k.sessions.some(s => !Number.isFinite(Date.parse(s.start)) || Date.parse(s.end) <= Date.parse(s.start))) fehlt.push("drei gültige Termine");
  for (const [feld, name] of [["preparation_url","Vorbereitung"],["materials_url","Materialien"],["zoom_url","Zoom-Zugang"],["calendar_url","Kalenderdatei"],["checkout_url","Checkout"]] as const) if (!https(k[feld])) fehlt.push(name);
  if (k.mails.filter(m=>!m.marketing).length !== 8 || new Set(k.mails.map(m=>m.id)).size !== k.mails.length) fehlt.push("acht eindeutige Kursmails");
  for (const m of k.mails.filter(m=>!m.marketing || k.marketing_enabled)) {
    if (!m.subject.trim() || /[\r\n]/.test(m.subject) || !m.body.trim() || (m.send_at_utc && !Number.isFinite(Date.parse(m.send_at_utc)))) fehlt.push(`Mail ${m.id}`);
    if (/\[\[/.test(kursText(k,m.body))) fehlt.push(`Links in Mail ${m.id}`);
  }
  return [...new Set(fehlt)];
}
export function kursText(k: Kurs, text: string) {
  const links: Record<string,string|null|undefined> = { VORBEREITUNGSLINK:k.preparation_url, MATERIALLINK:k.materials_url, ZOOM_LINK:k.zoom_url, KALENDERLINK:k.calendar_url };
  return text.replace(/\[\[([A-Z_]+)_(JANUAR|FEBRUAR|MAERZ)\]\]/g,(roh,key:string)=>links[key] ? `[${({VORBEREITUNGSLINK:"Deine Vorbereitung",MATERIALLINK:"Deine Kursmaterialien",ZOOM_LINK:"Zum Zoom-Raum",KALENDERLINK:"Termine in deinen Kalender"} as Record<string,string>)[key]}](${links[key]})` : roh);
}
export async function kursSpeichern(db: Client, k: Kurs, status: KursStatus = "entwurf") {
  await kurseVorbereiten(db);
  if (!/^[a-z0-9-]{4,100}$/.test(k.id) || !k.name.trim() || !Number.isInteger(k.capacity) || k.capacity < 1 || k.capacity > 100) throw new KursRegel("Durchgang ungültig.");
  if ((status === "aktiv" || status === "test") && kursFehlt(k).length) throw new KursRegel("Es fehlt: " + kursFehlt(k).join(", "));
  const alt = (await db.execute({sql:"SELECT daten FROM kurs_durchgaenge WHERE id=?",args:[k.id]})).rows[0];
  if (alt) {
    const vorher: Kurs=JSON.parse(String(alt.daten));
    const n=(await db.execute({sql:"SELECT COUNT(*) AS n FROM kurs_teilnahmen WHERE durchgang_id=?",args:[k.id]})).rows[0];
    if (Number(n.n)>0 && (vorher.thrivecart_product_id!==k.thrivecart_product_id || JSON.stringify(vorher.sessions)!==JSON.stringify(k.sessions))) throw new KursRegel("Dieser Durchgang hat Buchungen. Produkt und Termine bitte nicht nachträglich verschieben; stimme eine Umbuchung separat ab.");
  }
  await db.execute({sql:`INSERT INTO kurs_durchgaenge(id,name,produkt_id,status,daten,geaendert_am) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,produkt_id=excluded.produkt_id,status=excluded.status,daten=excluded.daten,geaendert_am=excluded.geaendert_am`,args:[k.id,k.name,k.thrivecart_product_id,status,JSON.stringify(k),zeit(new Date())]});
}
export async function kursUebersicht(db: Client) {
  await kurseVorbereiten(db);
  const [k,t,m]=await Promise.all([
    db.execute("SELECT * FROM kurs_durchgaenge ORDER BY id"),
    db.execute("SELECT * FROM kurs_teilnahmen ORDER BY gestartet_am DESC LIMIT 300"),
    db.execute("SELECT m.*,t.email,t.durchgang_id,t.modus FROM kurs_mails m JOIN kurs_teilnahmen t ON t.id=m.teilnahme_id ORDER BY faellig_am LIMIT 3000"),
  ]);
  return {kurse:k.rows.map(r=>({id:String(r.id),status:String(r.status),daten:JSON.parse(String(r.daten)) as Kurs,fehlt:kursFehlt(JSON.parse(String(r.daten)))})),teilnahmen:t.rows,mails:m.rows};
}
function ablauf(k: Kurs,m: KursMail) {
  const [a,b,c]=k.sessions;
  if (m.id==="02") return a.start;
  if (m.id==="03") return a.start;
  if (m.id==="04" || m.id==="05") return b.start;
  if (m.id==="06" || m.id==="07") return c.start;
  if (m.marketing && m.send_at_utc) return zeit(new Date(Date.parse(m.send_at_utc)+7*86400000));
  return null; // Willkommen und Material gehen bei einem kurzen Ausfall nicht verloren.
}
async function planen(db: Pick<Client,"execute">,k:Kurs,id:string,jetzt:Date) {
  for(const m of k.mails) {
    const due=m.send_at_utc ? new Date(m.send_at_utc) : jetzt;
    const bis=ablauf(k,m);
    // Keine alte Vorbereitungsserie bei kurzfristigem Einstieg: alles Nötige steht in Willkommen.
    const verpasst=(m.id==="02" && due<jetzt) || (!!bis && Date.parse(bis)<=jetzt.getTime());
    await db.execute({sql:`INSERT OR IGNORE INTO kurs_mails(id,teilnahme_id,vorlage_id,faellig_am,ablauf_am,status,grund) VALUES(?,?,?,?,?,?,?)`,args:[randomUUID(),id,m.id,zeit(due),bis,verpasst?"uebersprungen":"geplant",verpasst?"Termin bereits vorbei":""]});
  }
}
/** Authentifizierung und Payloadprüfung passieren vor diesem Aufruf. Transaktion verhindert Doppelplätze. */
export async function kaufVerarbeiten(db:Client,e:Kauf,jetzt=new Date()) {
  await kurseVorbereiten(db);
  const kurs=(await db.execute({sql:"SELECT * FROM kurs_durchgaenge WHERE produkt_id=?",args:[e.product]})).rows[0];
  if(!kurs) return {ignoriert:true};
  const k:Kurs=JSON.parse(String(kurs.daten));
  const tx=await db.transaction("write");
  try {
    if((await tx.execute({sql:"SELECT id FROM kurs_ereignisse WHERE id=?",args:[e.key]})).rows.length) {await tx.rollback();return {doppelt:true};}
    let t=(await tx.execute({sql:"SELECT * FROM kurs_teilnahmen WHERE konto=? AND bestellung=? AND produkt_id=? AND modus=?",args:[e.account,e.order,e.product,e.mode]})).rows[0];
    if(!t && e.event!=="order.success" && e.event!=="order.refund") {await tx.rollback();return {ignoriert:true};}
    if(!t) {
      if(!emailOk(e.email)) throw new KursRegel("Kauf ohne gültige Mailadresse.");
      const n=(await tx.execute({sql:"SELECT COUNT(*) AS n FROM kurs_teilnahmen WHERE durchgang_id=? AND modus=? AND status IN ('aktiv','pruefen')",args:[k.id,e.mode]})).rows[0];
      const doppelt=(await tx.execute({sql:"SELECT id FROM kurs_teilnahmen WHERE durchgang_id=? AND modus=? AND email=? AND status IN ('aktiv','pruefen')",args:[k.id,e.mode,e.email]})).rows.length>0;
      const grund=e.event==="order.refund"?"Erstattung vor Kaufmeldung":e.quantity!==1?"Mehrere Plätze in einer Bestellung":Number(n.n)>=k.capacity?"Platzgrenze erreicht":doppelt?"Zweite Bestellung derselben Adresse":jetzt.getTime()>=Date.parse(k.sessions[0].start)?"Kaufmeldung nach Kursbeginn":e.currency!=="EUR"?"Abweichende Währung":"";
      const id=randomUUID();
      await tx.execute({sql:"INSERT INTO kurs_teilnahmen(id,durchgang_id,konto,bestellung,produkt_id,modus,email,vorname,status,grund,gestartet_am) VALUES(?,?,?,?,?,?,?,?,?,?,?)",args:[id,k.id,e.account,e.order,e.product,e.mode,e.email,sichererName(e.name),grund?"pruefen":"aktiv",grund,zeit(jetzt)]});
      t=(await tx.execute({sql:"SELECT * FROM kurs_teilnahmen WHERE id=?",args:[id]})).rows[0];
      await planen(tx,k,id,jetzt);
    }
    await tx.execute({sql:"INSERT INTO kurs_ereignisse(id,teilnahme_id,art,betrag,am) VALUES(?,?,?,?,?)",args:[e.key,t.id,e.event,e.amount,zeit(jetzt)]});
    if(e.event==="order.success" || e.event==="order.subscription_payment") {
      // order.success mehrfach mit neuer Delivery-ID darf den Betrag nicht verdoppeln.
      const erste=(await tx.execute({sql:"SELECT COUNT(*) AS n FROM kurs_ereignisse WHERE teilnahme_id=? AND art='order.success'",args:[t.id]})).rows[0];
      if(e.event!=="order.success" || Number(erste.n)===1) await tx.execute({sql:"UPDATE kurs_teilnahmen SET bezahlt=bezahlt+? WHERE id=?",args:[e.amount,t.id]});
    }
    if(e.event==="order.refund") {
      await tx.execute({sql:"UPDATE kurs_teilnahmen SET erstattet=erstattet+? WHERE id=?",args:[e.amount,t.id]});
      await tx.execute({sql:"UPDATE kurs_teilnahmen SET status=CASE WHEN bezahlt>0 AND erstattet>=bezahlt THEN 'storniert' ELSE status END,grund=CASE WHEN bezahlt>0 AND erstattet>=bezahlt THEN 'Vollständig erstattet' ELSE 'Teilweise erstattet – Teilnahme bleibt bestehen' END WHERE id=?",args:[t.id]});
    }
    await tx.execute({sql:"UPDATE kurs_teilnahmen SET status='storniert',grund='Vollständig erstattet' WHERE id=? AND bezahlt>0 AND erstattet>=bezahlt",args:[t.id]});
    if(["order.rebill_failed","order.subscription_cancelled","order.subscription_paused"].includes(e.event)) await tx.execute({sql:"UPDATE kurs_teilnahmen SET grund=? WHERE id=? AND status='aktiv'",args:[`Zahlungsstatus prüfen: ${e.event}`,t.id]});
    await tx.execute({sql:"UPDATE kurs_mails SET status='storniert',grund='Teilnahme storniert' WHERE teilnahme_id=? AND status='geplant' AND EXISTS(SELECT 1 FROM kurs_teilnahmen WHERE id=? AND status='storniert')",args:[t.id,t.id]});
    await tx.commit();
    // Verkaufsstrecke beenden, ohne Newsletter-Einwilligung anzulegen oder zu ändern.
    if(e.event==="order.success" && e.mode==="live") await db.batch([
      {sql:"INSERT OR IGNORE INTO nl_merkmale(kontakt_id,merkmal) SELECT id,? FROM nl_kontakte WHERE email=?",args:["Kauf: KI-Kurs Claude Memorysystem",e.email]},
      {sql:"INSERT OR IGNORE INTO nl_merkmale(kontakt_id,merkmal) SELECT id,? FROM nl_kontakte WHERE email=?",args:[`Kauf: ${k.id}`,e.email]},
    ],"write").catch(()=>{}); // Kurszustellung hängt nicht von Newslettertabellen ab.
    return {angenommen:true};
  } catch(err) {await tx.rollback().catch(()=>{});throw err;} finally {tx.close();}
}
/** Bei unklarem SMTP-Ausgang keine automatische Wiederholung: könnte bereits angenommen worden sein. */
export async function kursTakt(db:Client,o:{senden:(m:KursSendung)=>Promise<void>;testAn:string;jetzt?:Date;budgetMs?:number}) {
  await kurseVorbereiten(db);
  const jetzt=o.jetzt??new Date(),start=Date.now();
  const z={gesendet:0,uebersprungen:0,fehler:0};
  await db.execute({sql:"UPDATE kurs_mails SET status='unklar',grund='Versand unterbrochen; Postausgang vor Wiederholung prüfen' WHERE status='sendet' AND gesperrt_am<?",args:[zeit(new Date(jetzt.getTime()-15*60000))]});
  const rows=(await db.execute({sql:`SELECT m.*,t.email,t.vorname,t.modus,t.status AS teilnahme_status,k.status AS kurs_status,k.daten FROM kurs_mails m JOIN kurs_teilnahmen t ON t.id=m.teilnahme_id JOIN kurs_durchgaenge k ON k.id=t.durchgang_id WHERE m.status='geplant' AND m.faellig_am<=? AND t.status='aktiv' AND ((t.modus='live' AND k.status='aktiv') OR (t.modus='test' AND k.status='test')) ORDER BY m.faellig_am,m.vorlage_id LIMIT 10`,args:[zeit(jetzt)]})).rows;
  for(const r of rows) {
    if(Date.now()-start>(o.budgetMs??35000))break;
    const k:Kurs=JSON.parse(String(r.daten)), m=k.mails.find(m=>m.id===r.vorlage_id);
    if(!m || kursFehlt(k).length)continue;
    let abmelden:string|null=null;
    const test=r.modus==="test";
    if(test && !emailOk(o.testAn))continue;
    if(r.ablauf_am && String(r.ablauf_am)<=zeit(jetzt)) {await db.execute({sql:"UPDATE kurs_mails SET status='uebersprungen',grund='Termin vorbei' WHERE id=? AND status='geplant'",args:[r.id]});z.uebersprungen++;continue;}
    if(m.marketing) {
      if(!k.marketing_enabled)continue;
      const ein=(await db.execute({sql:`SELECT e.id FROM nl_einwilligungen e JOIN nl_listen l ON l.id=e.liste_id JOIN nl_kontakte c ON c.id=e.kontakt_id WHERE c.email=? AND e.status='aktiv' AND l.schluessel='sabala-newsletter' AND NOT EXISTS(SELECT 1 FROM nl_merkmale mk WHERE mk.kontakt_id=c.id AND (mk.merkmal LIKE 'Kauf: KI-Sparringsraum%' OR mk.merkmal LIKE 'Kauf: Sparringsraum%'))`,args:[r.email]})).rows[0];
      if(!ein){await db.execute({sql:"UPDATE kurs_mails SET status='uebersprungen',grund='Keine passende Newsletter-Einwilligung oder Sparringsraum schon gekauft' WHERE id=? AND status='geplant'",args:[r.id]});z.uebersprungen++;continue;}
      if(!test){await db.execute({sql:"INSERT OR IGNORE INTO nl_abmelden(einwilligung_id,token) VALUES(?,?)",args:[ein.id,randomUUID().replaceAll('-','')]});abmelden=String((await db.execute({sql:"SELECT token FROM nl_abmelden WHERE einwilligung_id=?",args:[ein.id]})).rows[0].token);}
    }
    const claim=await db.execute({sql:`UPDATE kurs_mails SET status='sendet',gesperrt_am=?,versuche=versuche+1 WHERE id=? AND status='geplant' AND EXISTS(SELECT 1 FROM kurs_teilnahmen t JOIN kurs_durchgaenge k ON k.id=t.durchgang_id WHERE t.id=kurs_mails.teilnahme_id AND t.status='aktiv' AND ((t.modus='live' AND k.status='aktiv') OR (t.modus='test' AND k.status='test')))`,args:[zeit(jetzt),r.id]});
    if(!claim.rowsAffected)continue;
    try {
      await o.senden({id:String(r.id),an:test?o.testAn:String(r.email),vorname:String(r.vorname),betreff:test?`[Kurstest] ${m.subject}`:m.subject,vorschau:m.preview,inhalt:kursText(k,m.body),test,marketing:m.marketing,abmelden});
    } catch {
      await db.execute({sql:"UPDATE kurs_mails SET status='unklar',grund='SMTP-Fehler: Postausgang prüfen, dann ausdrücklich erneut freigeben' WHERE id=? AND status='sendet'",args:[r.id]});z.fehler++;continue;
    }
    z.gesendet++;
    // Falls diese Quittung fehlschlägt, bleibt der Versand unklar und wird nicht doppelt ausgelöst.
    await db.execute({sql:"UPDATE kurs_mails SET status='gesendet',gesendet_am=?,grund='' WHERE id=? AND status='sendet'",args:[zeit(jetzt),r.id]});
  }
  return z;
}
export async function teilnahmeStatus(db:Client,id:string,status:"aktiv"|"storniert",grund:string) {
  if(!grund.trim())throw new KursRegel("Bitte einen Grund festhalten.");
  const tx=await db.transaction("write");
  try {
    const t=(await tx.execute({sql:"SELECT t.*,k.daten FROM kurs_teilnahmen t JOIN kurs_durchgaenge k ON k.id=t.durchgang_id WHERE t.id=?",args:[id]})).rows[0];
    if(!t)throw new KursRegel("Teilnahme nicht gefunden.");
    if(status==="aktiv" && t.status!=="aktiv") {
      if(Number(t.bezahlt)<=Number(t.erstattet))throw new KursRegel("Für diese Teilnahme liegt keine offene Zahlung vor. Bitte zuerst die Zahlung in ThriveCart prüfen.");
      const k:Kurs=JSON.parse(String(t.daten));
      const n=(await tx.execute({sql:"SELECT COUNT(*) AS n FROM kurs_teilnahmen WHERE durchgang_id=? AND modus=? AND status='aktiv' AND id<>?",args:[t.durchgang_id,t.modus,id]})).rows[0];
      if(Number(n.n)>=k.capacity)throw new KursRegel("Alle Plätze sind bereits belegt.");
      const doppelt=(await tx.execute({sql:"SELECT id FROM kurs_teilnahmen WHERE durchgang_id=? AND modus=? AND email=? AND status='aktiv' AND id<>?",args:[t.durchgang_id,t.modus,t.email,id]})).rows.length;
      if(doppelt)throw new KursRegel("Für diese Adresse ist schon eine Teilnahme aktiv.");
      await tx.execute({sql:"UPDATE kurs_mails SET status='geplant',grund='Teilnahme manuell wieder freigegeben' WHERE teilnahme_id=? AND status='storniert'",args:[id]});
    }
    await tx.execute({sql:"UPDATE kurs_teilnahmen SET status=?,grund=? WHERE id=?",args:[status,grund.slice(0,500),id]});
    if(status==="storniert")await tx.execute({sql:"UPDATE kurs_mails SET status='storniert',grund='Teilnahme storniert' WHERE teilnahme_id=? AND status='geplant'",args:[id]});
    await tx.commit();
  }catch(e){await tx.rollback().catch(()=>{});throw e;}finally{tx.close();}
}
export async function kursMailErneut(db:Client,id:string) {await db.execute({sql:"UPDATE kurs_mails SET status='geplant',grund='Nach Prüfung manuell erneut freigegeben',faellig_am=? WHERE id=? AND status='unklar'",args:[zeit(new Date()),id]});}
export const ereignisSchluessel = (teile:unknown[]) => createHash("sha256").update(JSON.stringify(teile)).digest("hex");
