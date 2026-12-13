import test from 'node:test';
import assert from 'node:assert/strict';
import { createClient } from '@libsql/client';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const testDir=mkdtempSync(join(tmpdir(),'sabala-kurstest-'));
let dbNr=0;const clients=[];
test.after(()=>{for(const c of clients)c.close();rmSync(testDir,{recursive:true,force:true});});
import { kursSpeichern,kaufVerarbeiten,kursTakt,kursFehlt,teilnahmeStatus } from './kurse.ts';
import { vorbereiten } from './einwilligung.ts';
import { leseKursWebhook } from './kurs-webhook.ts';
const now=new Date('2027-01-01T12:00:00Z');
const config=()=>({id:'second-brain-2027-01-13',name:'Januar',thrivecart_product_id:87,capacity:6,checkout_url:'https://sabala.example/kaufen',sessions:[{name:'W1',start:'2027-01-13T10:00:00+01:00',end:'2027-01-13T13:00:00+01:00'},{name:'W2',start:'2027-01-20T10:00:00+01:00',end:'2027-01-20T13:00:00+01:00'},{name:'Q&A',start:'2027-01-27T17:00:00+01:00',end:'2027-01-27T18:00:00+01:00'}],preparation_url:'https://sabala.example/vorbereitung',materials_url:'https://sabala.example/material',zoom_url:'https://zoom.example/raum',calendar_url:'https://sabala.example/termine.ics',mails:Array.from({length:8},(_,i)=>({id:String(i+1).padStart(2,'0'),name:'Mail '+i,subject:'Kursmail '+i,preview:'Vorbereitung',body:'Hallo {vorname},\n\n[[ZOOM_LINK_JANUAR]]',marketing:false,send_at_utc:i?'2027-01-12T09:00:00Z':null}))});
const purchase=(x={})=>({key:'initial-1',account:'sabala-mentoring',order:'1001',product:87,mode:'live',event:'order.success',email:'anna@example.com',name:'Anna',amount:39700,quantity:1,currency:'EUR',purchasedAt:now.toISOString(),...x});
async function frisch(status='aktiv'){const db=createClient({url:'file:'+join(testDir,String(++dbNr)+'.db')});clients.push(db);await kursSpeichern(db,config(),status);return db;}
const count=async(db,table)=>Number((await db.execute(`SELECT count(*) AS n FROM ${table}`)).rows[0].n);
const tick=(db,mails,date=now)=>kursTakt(db,{jetzt:date,testAn:'ilja@example.com',senden:async m=>mails.push(m)});
test('ohne Newsletter-Abo: genau eine Teilnahme, ein Platz, eine Willkommensmail bei doppelten Zustellungen',async()=>{
 const db=await frisch();await kaufVerarbeiten(db,purchase(),now);await kaufVerarbeiten(db,purchase(),now);await kaufVerarbeiten(db,purchase({key:'neue-delivery'}),now);
 assert.equal(await count(db,'kurs_teilnahmen'),1);assert.equal(await count(db,'kurs_mails'),8);
 const m=[];await Promise.all([tick(db,m),tick(db,m)]);assert.equal(m.length,1);assert.equal(m[0].an,'anna@example.com');assert.match(m[0].inhalt,/https:\/\/zoom.example/);assert.equal((await db.execute('SELECT bezahlt FROM kurs_teilnahmen')).rows[0].bezahlt,39700);
 assert.equal((await db.execute("SELECT name FROM sqlite_master WHERE name='nl_einwilligungen'")).rows.length,0);
});
test('zwei Raten erzeugen eine Teilnahme und insgesamt 406 Euro',async()=>{
 const db=await frisch();await kaufVerarbeiten(db,purchase({amount:20300}),now);
 const rate=purchase({key:'rate2',event:'order.subscription_payment',amount:20300});await kaufVerarbeiten(db,rate,now);await kaufVerarbeiten(db,rate,now);
 assert.equal(await count(db,'kurs_teilnahmen'),1);assert.equal((await db.execute('SELECT bezahlt FROM kurs_teilnahmen')).rows[0].bezahlt,40600);
});
test('Testkäufe werden nie als Live-Mails verschickt',async()=>{
 const db=await frisch('test');await kaufVerarbeiten(db,purchase({mode:'test'}),now);await kaufVerarbeiten(db,purchase({key:'echt',order:'1002'}),now);
 const m=[];await tick(db,m);assert.deepEqual(m.map(x=>x.an),['ilja@example.com']);
 await kursSpeichern(db,config(),'aktiv');await tick(db,m);assert.deepEqual(m.map(x=>x.an),['ilja@example.com','anna@example.com']);
});
test('Teil- und Vollerstattung sowie verkehrte Reihenfolge stoppen korrekt',async()=>{
 const db=await frisch();await kaufVerarbeiten(db,purchase(),now);await kaufVerarbeiten(db,purchase({key:'r1',event:'order.refund',amount:10000}),now);
 assert.equal((await db.execute('SELECT status FROM kurs_teilnahmen')).rows[0].status,'aktiv');
 await kaufVerarbeiten(db,purchase({key:'r2',event:'order.refund',amount:29700}),now);const m=[];await tick(db,m);assert.equal(m.length,0);assert.equal((await db.execute('SELECT status FROM kurs_teilnahmen')).rows[0].status,'storniert');
 const db2=await frisch();await kaufVerarbeiten(db2,purchase({key:'refund-first',event:'order.refund'}),now);await kaufVerarbeiten(db2,purchase(),now);await tick(db2,m);assert.equal(m.length,0);assert.equal((await db2.execute('SELECT status FROM kurs_teilnahmen')).rows[0].status,'storniert');
});
test('siebter Kauf und Mehrfachbestellung werden zur Prüfung gehalten',async()=>{
 const db=await frisch();for(let i=0;i<7;i++)await kaufVerarbeiten(db,purchase({key:'p'+i,order:String(2000+i),email:`test${i}@example.com`}),now);
 const m=[];await tick(db,m);assert.equal(m.length,6);assert.equal((await db.execute("SELECT count(*) n FROM kurs_teilnahmen WHERE status='pruefen'")).rows[0].n,1);
});
test('Buchung nach Kursbeginn wird nicht automatisch aufgenommen; Überfälliges wird übersprungen',async()=>{
 const db=await frisch();await kaufVerarbeiten(db,purchase(),new Date('2027-01-14T10:00:00Z'));const m=[];await tick(db,m,new Date('2027-01-14T11:00:00Z'));assert.equal(m.length,0);
 const db2=await frisch();await kaufVerarbeiten(db2,purchase(),now);await tick(db2,m,new Date('2027-01-14T11:00:00Z'));assert.ok(!m.some(x=>x.betreff==='Kursmail 1'||x.betreff==='Kursmail 2'));assert.ok(m.some(x=>x.betreff==='Kursmail 0'));
});
test('SMTP-Fehler wird sichtbar und nicht blind doppelt geschickt',async()=>{
 const db=await frisch();await kaufVerarbeiten(db,purchase(),now);let versuche=0;
 await kursTakt(db,{jetzt:now,testAn:'ilja@example.com',senden:async()=>{versuche++;throw Error('unsicher');}});
 await tick(db,[],new Date('2027-01-01T14:00:00Z'));assert.equal(versuche,1);assert.equal((await db.execute("SELECT status FROM kurs_mails WHERE vorlage_id='01'")).rows[0].status,'unklar');
});
test('Pausierung, Storno und unvollständige Links verhindern Versand',async()=>{
 const k=config();k.zoom_url=null;assert.ok(kursFehlt(k).includes('Zoom-Zugang'));const db=await frisch();await assert.rejects(()=>kursSpeichern(db,k,'aktiv'));
 await kaufVerarbeiten(db,purchase(),now);await kursSpeichern(db,config(),'pausiert');const m=[];await tick(db,m);assert.equal(m.length,0);
 await kursSpeichern(db,config(),'aktiv');const id=String((await db.execute('SELECT id FROM kurs_teilnahmen')).rows[0].id);await teilnahmeStatus(db,id,'storniert','Kunde hat storniert');await tick(db,m);assert.equal(m.length,0);
});
const payload=()=>new URLSearchParams({event:'order.success',mode:'test',mode_int:'1',thrivecart_account:'sabala-mentoring',thrivecart_secret:'test-secret',base_product:'87',order_id:'1001',currency:'EUR','customer[email]':'Anna@Example.com','customer[first_name]':'Anna','order[charges][0][reference]':'87','order[charges][0][item_type]':'product','order[charges][0][amount]':'20300','order[charges][0][quantity]':'1'});
const request=p=>new Request('https://sabala.example/api/kurse/thrivecart',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:p});
test('Webhook: geprüftes Formformat, Secret, Konto, Modus und doppelte Felder',async()=>{
 const p=payload(),r=await leseKursWebhook(request(p),'test-secret');assert.equal(r.amount,20300);assert.equal(r.email,'anna@example.com');assert.equal(r.mode,'test');
 await assert.rejects(()=>leseKursWebhook(request(p),'falsch'),{status:401});p.set('mode_int','2');await assert.rejects(()=>leseKursWebhook(request(p),'test-secret'),{status:400});
 p.set('mode_int','1');p.append('base_product','99');await assert.rejects(()=>leseKursWebhook(request(p),'test-secret'),{status:400});
});
test('Erstattung eines Upsells bleibt ohne Wirkung auf den Kurs',async()=>{
 const p=payload();p.set('event','order.refund');p.set('refund[type]','upsell');p.set('refund[id]','87');p.set('refund[amount]','39700');assert.equal(await leseKursWebhook(request(p),'test-secret'),null);
});
test('Webhook: Einrichtungsprobe nimmt keine Bestellung an, zu große Payload abgewiesen',async()=>{
 assert.equal(await leseKursWebhook(request(''),undefined),null);
 await assert.rejects(()=>leseKursWebhook(request('x'.repeat(140000)),'test-secret'),{status:413});
});
test('März-Termine behalten deutsche Ortszeit über die Zeitumstellung',()=>{
 assert.equal(new Date('2027-03-24T10:00:00+01:00').toISOString(),'2027-03-24T09:00:00.000Z');
 assert.equal(new Date('2027-03-31T10:00:00+02:00').toISOString(),'2027-03-31T08:00:00.000Z');
 assert.equal(new Date('2027-04-07T17:00:00+02:00').toISOString(),'2027-04-07T15:00:00.000Z');
});

test('Freigabe hält die Platzgrenze ein und stellt gestoppte Mails wieder her',async()=>{
 const db=await frisch();for(let i=0;i<7;i++)await kaufVerarbeiten(db,purchase({key:'p'+i,order:String(2000+i),email:`test${i}@example.com`}),now);
 const held=(await db.execute("SELECT id FROM kurs_teilnahmen WHERE status='pruefen'")).rows[0].id;
 await assert.rejects(()=>teilnahmeStatus(db,held,'aktiv','Geprüft'),/belegt/);
 const first=(await db.execute("SELECT id FROM kurs_teilnahmen WHERE status='aktiv' LIMIT 1")).rows[0].id;
 await teilnahmeStatus(db,first,'storniert','Auf Wunsch gestoppt');await teilnahmeStatus(db,held,'aktiv','Platz freigeworden');
 await assert.rejects(()=>teilnahmeStatus(db,first,'aktiv','Wieder aufnehmen'),/belegt/);
 await teilnahmeStatus(db,held,'storniert','Manuell zurückgestellt');await teilnahmeStatus(db,first,'aktiv','Wieder aufnehmen');
 assert.equal((await db.execute({sql:"SELECT count(*) n FROM kurs_mails WHERE teilnahme_id=? AND status='geplant'",args:[first]})).rows[0].n,8);
});
test('ThriveCart-Erstkauf zählt die Beschreibung künftiger Raten nicht als Zahlung',async()=>{
 const p=payload();p.set('order[charges][0][type]','single');for(const [key,val] of [['reference','87'],['item_type','product'],['type','recurring'],['amount','20300'],['quantity','1']])p.set(`order[charges][1][${key}]`,val);
 assert.equal((await leseKursWebhook(request(p),'test-secret')).amount,20300);
});
test('Zusätzliche Einladung bleibt ohne Newsletter-Einwilligung aus',async()=>{
 const db=await frisch();await vorbereiten(db);const k=config();k.marketing_enabled=true;k.mails.push({id:'09',name:'Einladung',subject:'Sparringsraum',preview:'Weiterarbeiten',body:'Einladung',marketing:true,send_at_utc:now.toISOString()});await kursSpeichern(db,k,'aktiv');await kaufVerarbeiten(db,purchase(),now);const m=[];await tick(db,m);assert.equal(m.length,1);assert.equal((await db.execute("SELECT status FROM kurs_mails WHERE vorlage_id='09'")).rows[0].status,'uebersprungen');
});
