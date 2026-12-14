"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Compass, Globe2, MousePointer2, Workflow, X } from "lucide-react";
import "./fliegende-bibliothek.css";

const BUECHER = [
  { id: "verstehen", zeile1: "KI", zeile2: "verstehen", Icon: Compass, bild: "plan", titel: "Du lernst, die Richtung vorzugeben.", text: "Aufgaben klar formulieren, Kontext geben und Ergebnisse prüfen. Diese Fähigkeiten übst du an deiner eigenen Arbeit.", href: "#kompetenz", cta: "So lernst du hier", farbe: "hell" },
  { id: "wissen", zeile1: "Wissen", zeile2: "verbinden", Icon: BookOpen, bild: "aufbau", titel: "Dein Einstieg in Claude Code.", text: "Im Claude Code Kickstarter richtest du dein Second Brain ein und nutzt dein Wissen für eigene Projekte.", href: "#second-brain", cta: "Den Kickstarter entdecken", farbe: "dunkel" },
  { id: "webseiten", zeile1: "Webseiten", zeile2: "bauen", Icon: Globe2, bild: "bildwelt", titel: "Deine eigene Webseite. Bis zum Launch.", text: "Gestaltung, Inhalte, Animationen und Technik: Im Live-Kurs baust du deine Seite und bringst sie online.", href: "#webseiten-kurs", cta: "Zum Webseiten-Kurs", farbe: "dunkel" },
  { id: "projekte", zeile1: "Projekte", zeile2: "umsetzen", Icon: Workflow, bild: "technik", titel: "An deiner Idee weiterarbeiten.", text: "Im Sparringsraum klärst du Fragen und nächste Schritte an deinem Projekt. Mit Claude Code oder Codex.", href: "#sparringsraum", cta: "Zum KI-Sparringsraum", farbe: "hell" },
];

/** Inhalt bleibt HTML: echte Schaltflächen, native Links, keine Canvas-Navigation. */
export default function FliegendeBibliothek() {
  const [auswahl, setAuswahl] = useState(0);
  const seite = useRef<HTMLDialogElement>(null);
  const buch = BUECHER[auswahl];
  return <div className="ak-bibliothek" data-ak-neigen>
    <p className="ak-bibliothek-hinweis"><MousePointer2 size={18} aria-hidden />Öffne ein Buch. Finde deinen Einstieg.</p>
    <div className="ak-buecher-buehne" role="group" aria-label="Vier Lernwege in der KI-Akademie">
      <div className="ak-bibliothek-orbit" aria-hidden /><div className="ak-bibliothek-licht" aria-hidden />
      {BUECHER.map(({ id, zeile1, zeile2, Icon, bild, farbe }, i) => <div key={id} className={`ak-buch-platz ak-buch-platz-${i + 1}`}>
        <button type="button" className={`ak-buch ak-buch-${farbe}`} aria-label={`${zeile1} ${zeile2}: Lernweg öffnen`} aria-pressed={auswahl === i} aria-haspopup="dialog" aria-controls="ak-buch-seite" onClick={() => { setAuswahl(i); seite.current?.showModal(); }}>
          <span className="ak-buch-koerper" aria-hidden="true">
            <span className="ak-buch-ruecken"><Icon size={24} /><span>Sabala</span></span>
            <span className="ak-buch-seiten" /><span className="ak-buch-boden" />
            <span className="ak-buch-innenseite"><Icon size={64} strokeWidth={.7} /></span>
            <span className="ak-buch-deckel">
              <span className="ak-buch-illustration"><Image src={`/akademie/webkurs/holo/${bild}.png`} alt="" fill sizes="(max-width: 600px) 160px, 240px" /></span>
              <span className="ak-buch-nummer">0{i + 1}<Icon size={23} strokeWidth={1.2} /></span>
              <span className="ak-buch-titel">{zeile1}<em>{zeile2}</em></span>
              <span className="ak-buch-linie" /><span className="ak-buch-glanz" />
            </span>
          </span>
        </button>
      </div>)}
    </div>
    <div className="ak-buch-einblick" id="ak-buch-einblick">
      <div><p className="ak-buch-auswahl">0{auswahl + 1} / {buch.zeile1} {buch.zeile2}</p><h2>{buch.titel}</h2><p>{buch.text}</p></div>
      <a href={buch.href} className="ak-buch-weiter">{buch.cta}<ArrowUpRight size={21} aria-hidden /></a>
    </div>
    <dialog ref={seite} id="ak-buch-seite" className="ak-buch-dialog" aria-labelledby="ak-buch-dialog-titel" aria-describedby="ak-buch-dialog-text" onClick={e => { if (e.target === e.currentTarget) seite.current?.close(); }}>
      <div className="ak-buch-aufgeschlagen">
        <button type="button" className="ak-buch-schliessen" onClick={() => seite.current?.close()} aria-label="Buch schließen"><X size={25} aria-hidden /></button>
        <div className="ak-buch-vorsatz" aria-hidden><Image src={`/akademie/webkurs/holo/${buch.bild}.png`} alt="" fill sizes="(max-width: 650px) 1px, 320px" /><span>0{auswahl + 1}</span></div>
        <div className="ak-buch-leseseite"><p className="ak-kicker">{buch.zeile1} {buch.zeile2}</p><h2 id="ak-buch-dialog-titel">{buch.titel}</h2><p id="ak-buch-dialog-text">{buch.text}</p><a href={buch.href} className="ak-knopf" onClick={() => seite.current?.close()}>{buch.cta}<ArrowUpRight size={22} aria-hidden /></a></div>
      </div>
    </dialog>
    <noscript><p className="ak-bibliothek-ohne-js">Alle Lernwege findest du unten unter <a href="#einstieg">Deinen Einstieg finden</a>.</p></noscript>
  </div>;
}
