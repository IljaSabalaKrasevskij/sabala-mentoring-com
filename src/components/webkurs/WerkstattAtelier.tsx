"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { HoloBild } from "./WerkstattModell";

export default function WerkstattAtelier() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const ruhe = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, sichtbar = false;
    const zeichnen = () => {
      frame = 0;
      const r = root.getBoundingClientRect();
      const roh = innerWidth <= 700 ? (innerHeight * .6 - r.top) / r.height : -r.top / Math.max(1, r.height - innerHeight);
      const p = (ruhe.matches || new URLSearchParams(location.search).get("bewegung") === "aus") ? 1 : Math.max(0, Math.min(1, roh));
      root.style.setProperty("--ww-atelier", String(p));
      const ausbilden = Math.max(0, Math.min(1, (p - .1) / .5));
      root.style.setProperty("--ww-entwurf", String(ausbilden * ausbilden * (3 - 2 * ausbilden)));
    };
    const neu = () => { if (!frame && sichtbar) frame = requestAnimationFrame(zeichnen); };
    const blick = new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; if (sichtbar) neu(); }); blick.observe(root);
    addEventListener("scroll", neu, { passive: true }); addEventListener("resize", neu, { passive: true }); ruhe.addEventListener("change", zeichnen); zeichnen();
    return () => { cancelAnimationFrame(frame); blick.disconnect(); removeEventListener("scroll", neu); removeEventListener("resize", neu); ruhe.removeEventListener("change", zeichnen); };
  }, []);
  return <section ref={ref} className="ww-atelier" data-ww-leben id="kurs" aria-labelledby="ww-kurs-titel">
    <div className="ww-atelier-buehne">
      <div className="ww-atelier-hintergrund" aria-hidden="true"><Image src="/akademie/webkurs/holo/bildwelt.png" alt="" fill sizes="100vw" /><div /></div>
      <div className="ww-atelier-gitter" aria-hidden="true" />
      <div className="ww-atelier-worte"><p className="ww-kicker">Das Ziel nach sechs Wochen</p><h2 id="ww-kurs-titel">Deine Webseite.<br /><em>In deiner Hand.</em></h2><p className="ww-atelier-einladung">Deine eigene Seite auf deiner Domain. Sie erklärt dein Angebot und ermöglicht Anfragen. Du verstehst die Technik dahinter und kannst sie selbst weiterentwickeln.</p></div>
      <div className="ww-atelier-papier" aria-hidden="true">
        <div className="ww-atelier-ankunft"><HoloBild index={5} /></div>
        <div className="ww-atelier-entwurf">
          <div className="ww-atelier-bild"><Image src="/akademie/webkurs/holo/bildwelt.png" alt="" fill sizes="(max-width: 700px) 100vw, 60vw" /></div>
          <div className="ww-entwurf-glas" />
          <span className="ww-entwurf-url"><i />deine-domain.de</span>
          <span className="ww-entwurf-wort">Deine Webseite.<br /><em>Online.</em></span>
          <svg className="ww-entwurf-linie" viewBox="0 0 540 320" fill="none"><path pathLength="100" d="M0 250C100 250 60 50 210 80S470 400 540 140" stroke="#e6bd77" strokeWidth="1" /></svg>
        </div>
      </div>
      <div className="ww-atelier-voraussetzung"><p>Du baust an deiner eigenen Unternehmenswebseite oder Landingpage. Code, Domain und Hosting liegen in deinen Konten.</p><Link href="#rahmen">Passt der Kurs zu mir? <span aria-hidden="true">↓</span></Link></div>
    </div>
  </section>;
}
