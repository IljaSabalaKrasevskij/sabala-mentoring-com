"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

type Korn = { x: number; y: number; farbe: string; hell: number; sx: number; sy: number };
const weich = (n: number) => { const t = Math.max(0, Math.min(1, n)); return t * t * (3 - 2 * t); };

/** The photograph is always the fallback. Scroll reconstructs the same portrait from its pixels. */
export default function WerkstattMentor() {
  const ref = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const root = ref.current, canvas = canvasRef.current, ctx = canvas?.getContext("2d");
    if (!root || !canvas || !ctx) return;
    const buehne = root.querySelector<HTMLElement>(".ww-mentor-buehne")!;
    const fotowelt = root.querySelector<HTMLElement>(".ww-mentor-fotowelt")!;
    const ruhe = matchMedia("(prefers-reduced-motion: reduce)");
    const bild = new window.Image();
    let punkte: Korn[] = [], breite = 1, hoehe = 1, frame = 0, sichtbar = false, entfernt = false;
    let maus = { x: -1000, y: -1000 };
    const raster = 7;
    function zeichnen() {
      frame = 0;
      if (!ctx || !canvas || !root || !punkte.length || !sichtbar) return;
      const r = root.getBoundingClientRect();
      const roh = innerWidth <= 700 ? -r.top / Math.max(1, r.height - innerHeight * .5) : -r.top / Math.max(1, r.height - innerHeight);
      const p = Math.max(0, Math.min(1, roh));
      const pixel = (ruhe.matches || new URLSearchParams(location.search).get("bewegung") === "aus") ? 0 : weich((p - .08) / .16) * (1 - weich((p - .78) / .2));
      const streuung = Math.sin(Math.PI * Math.max(0, Math.min(1, (p - .18) / .64)));
      root.style.setProperty("--ww-portraet-pixel", String(pixel));
      if (pixel <= .001) return;
      ctx.clearRect(0, 0, breite, hoehe);
      for (let i = 0; i < punkte.length; i++) {
        const k = punkte[i], dx = k.x - maus.x, dy = k.y - maus.y, d = Math.sqrt(dx * dx + dy * dy);
        const kraft = Math.max(0, 1 - d / 125) * 34;
        const gesicht = Math.exp(-Math.pow((k.x - breite * .7) / (breite * .2), 2) - Math.pow((k.y - hoehe * .34) / (hoehe * .2), 2));
        const flug = streuung * (12 + k.hell * k.hell * 110) * (1 - .7 * gesicht);
        const x = k.x + k.sx * flug + (d ? dx / d * kraft : 0), y = k.y + k.sy * flug + (d ? dy / d * kraft : 0);
        const groesse = raster * (.82 - .16 * streuung);
        ctx.fillStyle = k.farbe;
        ctx.fillRect(x, y, groesse, groesse);
      }
    }
    const neu = () => { if (!frame && sichtbar && !document.hidden) frame = requestAnimationFrame(zeichnen); };
    function messen() {
      if (!canvas || !ctx || !bild.naturalWidth || entfernt) return;
      const r = fotowelt.getBoundingClientRect(); breite = Math.round(r.width); hoehe = Math.round(r.height);
      const dpr = Math.min(devicePixelRatio, 1.5); canvas.width = breite * dpr; canvas.height = hoehe * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const probe = document.createElement("canvas"); probe.width = breite; probe.height = hoehe;
      const c = probe.getContext("2d")!;
      const mass = Math.max(breite / bild.naturalWidth, hoehe / bild.naturalHeight);
      c.drawImage(bild, (breite - bild.naturalWidth * mass) * .7, (hoehe - bild.naturalHeight * mass) * .5, bild.naturalWidth * mass, bild.naturalHeight * mass);
      const farben = c.getImageData(0, 0, breite, hoehe).data;
      punkte = [];
      for (let y = 0; y < hoehe; y += raster) for (let x = 0; x < breite; x += raster) {
        const i = (y * breite + x) * 4, hell = (farben[i] * .2126 + farben[i + 1] * .7152 + farben[i + 2] * .0722) / 255;
        punkte.push({ x, y, hell, farbe: `rgb(${farben[i]},${farben[i + 1]},${farben[i + 2]})`, sx: Math.sin(x * 12.9898 + y * 78.233), sy: Math.cos(x * 4.348 + y * 39.346) });
      }
      root!.dataset.portraet = "bereit"; neu();
    }
    const bewegen = (e: PointerEvent) => { const r = fotowelt.getBoundingClientRect(); maus = { x: e.clientX - r.left, y: e.clientY - r.top }; neu(); };
    const verlassen = () => { maus = { x: -1000, y: -1000 }; neu(); };
    const blick = new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; if (sichtbar) neu(); else { cancelAnimationFrame(frame); frame = 0; } }); blick.observe(root);
    const resize = new ResizeObserver(messen); resize.observe(fotowelt);
    bild.onload = messen; bild.src = "/hero/ilja-default.png";
    addEventListener("scroll", neu, { passive: true }); document.addEventListener("visibilitychange", neu); ruhe.addEventListener("change", neu);
    buehne.addEventListener("pointermove", bewegen); buehne.addEventListener("pointerleave", verlassen);
    return () => { entfernt = true; cancelAnimationFrame(frame); blick.disconnect(); resize.disconnect(); removeEventListener("scroll", neu); document.removeEventListener("visibilitychange", neu); ruhe.removeEventListener("change", neu); buehne.removeEventListener("pointermove", bewegen); buehne.removeEventListener("pointerleave", verlassen); };
  }, []);

  return <section ref={ref} className="ww-mentor" id="begleitung" aria-labelledby="ww-mentor-titel">
    <div className="ww-mentor-buehne">
      <div className="ww-mentor-fotowelt"><Image src="/hero/ilja-default.png" alt="Ilja Krasevskij am Laptop" fill sizes="100vw" unoptimized /><canvas ref={canvasRef} aria-hidden="true" /></div>
      <div className="ww-mentor-schatten" aria-hidden="true" />
      <div className="ww-mentor-text"><p className="ww-kicker">Begleitung an deinem eigenen Projekt</p><h2 id="ww-mentor-titel">Du baust.<br /><em>Ich begleite dich.</em></h2><p>Ich zeige dir, wie ich selbst mit Claude Code Webseiten entwickle. Du bringst deinen Entwurf und deine Fragen mit. Gemeinsam prüfen wir deinen Stand und klären den nächsten Schritt.</p><Link className="ww-textlink" href="/case-studies">Einblicke in meine Arbeit <span aria-hidden="true">↗</span></Link></div>
      <div className="ww-mentor-zeiten"><span><b>6</b> Workshops zum Bauen</span><span><b>5</b> Fragestunden zum Weiterkommen</span><span><b>1</b> Einzelstunde für dein Projekt</span></div>
    </div>
  </section>;
}
