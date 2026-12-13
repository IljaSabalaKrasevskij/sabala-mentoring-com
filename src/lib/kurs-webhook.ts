import { createHash, timingSafeEqual } from "node:crypto";
import type { Kauf } from "./kurse";
const ereignisSchluessel = (teile:unknown[]) => createHash("sha256").update(JSON.stringify(teile)).digest("hex");
export class WebhookFehler extends Error { status: number; constructor(status:number,message:string){super(message);this.status=status;} }
const gleich=(a:string,b:string)=>{const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);};
export async function leseKursWebhook(req:Request,secret:string|undefined,account="sabala-mentoring"):Promise<Kauf|null> {
  const limit=128*1024;
  if(Number(req.headers.get("content-length")||0)>limit)throw new WebhookFehler(413,"Zu groß");
  const reader=req.body?.getReader(),parts:Uint8Array[]=[];let n=0;
  if(reader)for(;;){const r=await reader.read();if(r.done)break;n+=r.value.length;if(n>limit){await reader.cancel();throw new WebhookFehler(413,"Zu groß");}parts.push(r.value);}
  const body=Buffer.concat(parts).toString("utf8");
  if(!body.trim())return null; // ThriveCart prüft bei der Einrichtung mit leerem POST; verarbeitet keine Bestellung.
  const ct=req.headers.get("content-type")||"";
  let feld:(key:string)=>string;
  if(ct.includes("application/json")) {
    let obj:unknown;try{obj=JSON.parse(body);}catch{throw new WebhookFehler(400,"Unlesbar");}
    feld=(key)=>{let v:unknown=obj;for(const part of key.replaceAll("]","").split("[")){if(!v||typeof v!=="object"||!Object.hasOwn(v,part))return "";v=(v as Record<string,unknown>)[part];}return typeof v==="string"||typeof v==="number"?String(v):"";};
  } else if(ct.includes("multipart/form-data")) {
    let data:FormData;try{data=await new Request(req.url,{method:"POST",headers:{"content-type":ct},body}).formData();}catch{throw new WebhookFehler(400,"Unlesbar");}
    feld=(key)=>{const all=data.getAll(key);if(all.length>1)throw new WebhookFehler(400,"Doppeltes Feld");const v=all[0];return typeof v==="string"?v:"";};
  } else if(ct.includes("application/x-www-form-urlencoded")) {
    const p=new URLSearchParams(body);feld=(key)=>{const all=p.getAll(key);if(all.length>1)throw new WebhookFehler(400,"Doppeltes Feld");return all[0]||"";};
  } else throw new WebhookFehler(415,"Unbekanntes Format");
  if(!secret)throw new WebhookFehler(503,"Nicht eingerichtet");
  if(!gleich(feld("thrivecart_secret"),secret)||feld("thrivecart_account")!==account)throw new WebhookFehler(401,"Nicht erlaubt");
  const event=feld("event"),mode=feld("mode"),modeInt=feld("mode_int");
  if(!["order.success","order.refund","order.subscription_payment","order.subscription_cancelled","order.subscription_paused","order.rebill_failed"].includes(event))return null;
  if((mode!=="live"&&mode!=="test")||(modeInt && modeInt!==(mode==="live"?"2":"1")))throw new WebhookFehler(400,"Modus ungültig");
  const integer=(s:string)=>/^\d+$/.test(s)&&Number.isSafeInteger(Number(s))?Number(s):null;
  const product=integer(feld("base_product")),order=feld("order_id");
  if(!product||!/^\d+$/.test(order))throw new WebhookFehler(400,"Bestellung ungültig");
  let amount=0,quantity=1;
  if(event==="order.success") {
    let gefunden=false;
    const hatSofort=Array.from({length:40},(_,i)=>`order[charges][${i}]`).some(base=>feld(`${base}[reference]`)===String(product)&&feld(`${base}[item_type]`)==="product"&&feld(`${base}[type]`)!=="recurring");
    for(let i=0;i<40;i++) {
      const base=`order[charges][${i}]`;
      if(feld(`${base}[reference]`)!==String(product)||feld(`${base}[item_type]`)!=="product"||(hatSofort&&feld(`${base}[type]`)==="recurring"))continue;
      const a=integer(feld(`${base}[amount]`)),q=integer(feld(`${base}[quantity]`)||"1");
      if(a===null||q===null)throw new WebhookFehler(400,"Betrag ungültig");
      amount+=a;quantity=q;gefunden=true;
    }
    if(!gefunden)throw new WebhookFehler(400,"Kursposition fehlt");
  } else if(event==="order.refund") {
    // Die Erstattung eines Bumps oder Upsells darf den Hauptkurs nicht beenden.
    if(feld("refund[type]")!=="product"||feld("refund[id]")!==String(product))return null;
    const a=integer(feld("refund[amount]"));if(a===null||a===0)throw new WebhookFehler(400,"Erstattung ungültig");amount=a;
  } else {
    if(feld("subscription[type]")!=="product"||feld("subscription[id]")!==String(product))return null;
    if(event==="order.subscription_payment") {const a=integer(feld("subscription[amount]"));if(a===null)throw new WebhookFehler(400,"Rate ungültig");amount=a;}
  }
  // Wiederholte Zustellung bleibt dieselbe Sendung; Zahlungen bleiben je Rechnungs-/Ratenkennung einmalig.
  const referenz=event==="order.success"?order:event==="order.subscription_payment"?(feld("invoice_id")||feld("recurring_payment_idx")||feld("event_id")||feld("webhook_id")):(feld("event_id")||feld("webhook_id"));
  if(!referenz)throw new WebhookFehler(422,"Eindeutige Ereigniskennung fehlt");
  const stamp=Number(feld("order_timestamp"));
  return {key:ereignisSchluessel([account,mode,event,order,product,referenz]),account,order,product,mode,event,amount,quantity,currency:feld("currency"),email:feld("customer[email]").trim().toLowerCase(),name:(feld("customer[first_name]")||feld("customer[firstname]")).trim(),purchasedAt:Number.isFinite(stamp)&&stamp>0?new Date(stamp*1000).toISOString():null};
}
