"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BIBLIOTHEK, BIBLIOTHEK_NUTZEN } from "./daten";

export default function WerkstattSpirale() {
  const [aktiv, setAktiv] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const hand = useRef(false);
  const gezogen = useRef(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduziert = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, sichtbar = false;
    const wechseln = () => {
      if (frame || !sichtbar || hand.current || (reduziert.matches || new URLSearchParams(location.search).get("bewegung") === "aus")) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = node.getBoundingClientRect();
        const p = (innerHeight - r.top) / (innerHeight + r.height);
        setAktiv(Math.max(0, Math.min(5, Math.floor((p - .15) / .7 * 6))));
      });
    };
    const beobachter = new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; if (!sichtbar) hand.current = false; else wechseln(); });
    beobachter.observe(node); addEventListener("scroll", wechseln, { passive: true }); reduziert.addEventListener("change", wechseln);
    return () => { cancelAnimationFrame(frame); beobachter.disconnect(); removeEventListener("scroll", wechseln); reduziert.removeEventListener("change", wechseln); };
  }, []);
  const waehlen = (i: number) => { hand.current = true; setAktiv((i + BIBLIOTHEK.length) % BIBLIOTHEK.length); };
  return <div ref={ref} className="ww-spirale" aria-label="Code-Bibliothek als räumliche Galerie">
    <div className="ww-spirale-bahn" tabIndex={0} role="group" aria-label="Galerie drehen, mit Pfeiltasten oder Wischen" onKeyDown={e => { if (e.key === "ArrowRight") { e.preventDefault(); waehlen(aktiv + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); waehlen(aktiv - 1); } }} onPointerDown={e => { gezogen.current = false; start.current = { x: e.clientX, y: e.clientY }; }} onPointerUp={e => { if (!start.current) return; const dx = e.clientX - start.current.x, dy = e.clientY - start.current.y; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { gezogen.current = true; waehlen(aktiv + (dx < 0 ? 1 : -1)); } start.current = null; }} onPointerCancel={() => { start.current = null; }} onClickCapture={e => { if (gezogen.current) { e.preventDefault(); e.stopPropagation(); gezogen.current = false; } }}>
      <div className="ww-spirale-orbit" aria-hidden="true" />
      {BIBLIOTHEK.map(([datei, name], i) => {
        const abstand = ((i - aktiv + 9) % 6) - 3;
        const winkel = abstand * .62;
        const style = { "--ww-x": `${(Math.sin(winkel) * 315).toFixed(3)}px`, "--ww-y": `${abstand * -49}px`, "--ww-z": `${(Math.cos(winkel) * 320 - 320).toFixed(3)}px`, "--ww-dreh": `${(winkel * 180 / Math.PI).toFixed(3)}deg`, "--ww-sichtbar": Math.abs(abstand) === 3 ? .1 : 1 - Math.abs(abstand) * .17, zIndex: 10 - Math.abs(abstand) } as CSSProperties;
        return <button type="button" className="ww-spirale-karte" style={style} key={datei} aria-label={`Bibliothek: ${name}`} aria-pressed={aktiv === i} onClick={() => waehlen(i)} tabIndex={aktiv === i ? 0 : -1}><div className="ww-spirale-chrom"><i /><i /><i /><span>DEINE BAUSTEINE</span></div><Image src={`/akademie/webkurs/bibliothek/${datei}.webp`} alt="" width={720} height={450} sizes="(max-width: 700px) 75vw, 420px" draggable={false} /><span className="ww-spirale-nummer">0{i + 1}</span></button>;
      })}
    </div>
    <div className="ww-spirale-bedienung"><button type="button" onClick={() => waehlen(aktiv - 1)} aria-label="Vorherigen Baustein zeigen">←</button><div><span>0{aktiv + 1} / 06</span><h3>{BIBLIOTHEK[aktiv][1]}</h3></div><button type="button" onClick={() => waehlen(aktiv + 1)} aria-label="Nächsten Baustein zeigen">→</button></div>
    <p className="ww-spirale-nutzen">{BIBLIOTHEK_NUTZEN[aktiv]}</p>
    <div className="ww-spirale-hinweis"><span>Scrollen, wischen oder die Pfeile nutzen.</span></div>
  </div>;
}
