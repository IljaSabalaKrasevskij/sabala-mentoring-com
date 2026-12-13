"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** A visual hand-off only. Native document order, focus and scrolling never change. */
export default function WerkstattVerbindungen() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const flug = ref.current;
    const atelier = document.querySelector<HTMLElement>(".ww-atelier");
    const quelle = document.querySelector<HTMLElement>(".ww-atelier-bild");
    const ziel = document.querySelector<HTMLElement>(".ww-akkordeon-bild");
    const zielFoto = ziel?.querySelector("img");
    if (!flug || !atelier || !quelle || !ziel || !zielFoto) return;
    const ruhe = matchMedia("(prefers-reduced-motion: reduce)");
    const fein = matchMedia("(hover: hover) and (pointer: fine)");
    const welten = [...document.querySelectorAll<HTMLElement>("[data-ww-leben]")];
    let frame = 0, vorher = 0, x = 0, y = 0, zx = 0, zy = 0, aktiv: HTMLElement | null = null;
    const zeichnen = (zeit: number) => {
      frame = 0;
      const dt = Math.min(50, vorher ? zeit - vorher : 16); vorher = zeit;
      const f = 1 - Math.exp(-dt / 95);
      x = mix(x, zx, f); y = mix(y, zy, f);
      if (aktiv) { aktiv.style.setProperty("--ww-mx", String(x)); aktiv.style.setProperty("--ww-my", String(y)); }
      const a = atelier.getBoundingClientRect(), s = quelle.getBoundingClientRect(), z = ziel.getBoundingClientRect();
      const start = innerWidth <= 700 ? s.top + scrollY + s.height - innerHeight * .6 : a.top + scrollY + a.height - innerHeight;
      const ende = Math.max(start + innerHeight * .65, z.top + scrollY - innerHeight * .25);
      const roh = (scrollY - start) / (ende - start), t = ease(roh);
      const mitnehmen = !(ruhe.matches || new URLSearchParams(location.search).get("bewegung") === "aus") && roh > 0 && roh < 1 && ziel.classList.contains("ww-akkordeon-aktiv");
      const rein = ease(roh / .06), raus = ease((roh - .9) / .1);
      flug.style.visibility = mitnehmen ? "visible" : "hidden";
      flug.style.opacity = String(rein * (1 - raus));
      quelle.style.opacity = (ruhe.matches || new URLSearchParams(location.search).get("bewegung") === "aus") ? "1" : String(1 - rein);
      zielFoto.style.opacity = mitnehmen ? String(raus) : "1";
      if (mitnehmen) {
        const sx = s.left, sy = s.top + Math.max(0, scrollY - start);
        Object.assign(flug.style, {
          left: mix(sx, z.left, t) + "px", top: mix(sy, z.top, t) + "px",
          width: mix(s.width, z.width, t) + "px", height: mix(s.height, z.height, t) + "px",
          transform: "perspective(1400px) rotateY(" + Math.sin(t * Math.PI) * -9 + "deg) rotateZ(" + Math.sin(t * Math.PI) * 2 + "deg)",
        });
      }
      // Backgrounds use the same slow drift, continuing the scene beyond the hand-off.
      document.querySelectorAll<HTMLElement>(".ww-archiv,.ww-kurspass-welt,.ww-bildwelten").forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) el.style.setProperty("--ww-tiefe", (ruhe.matches || new URLSearchParams(location.search).get("bewegung") === "aus") ? "0px" : (r.top / innerHeight * -35).toFixed(2) + "px");
      });
      if (Math.abs(x - zx) + Math.abs(y - zy) > .002) anfordern(); else vorher = 0;
    };
    function anfordern() { if (!frame && !document.hidden) frame = requestAnimationFrame(zeichnen); }
    const maus = (e: PointerEvent) => {
      if ((ruhe.matches || new URLSearchParams(location.search).get("bewegung") === "aus") || !fein.matches) return;
      const el = (e.target as Element).closest<HTMLElement>("[data-ww-leben]");
      if (el !== aktiv) {
        if (aktiv) { aktiv.style.setProperty("--ww-mx", "0"); aktiv.style.setProperty("--ww-my", "0"); }
        aktiv = el; x = 0; y = 0;
      }
      if (!aktiv) return;
      const r = aktiv.getBoundingClientRect();
      zx = clamp((e.clientX - r.left) / r.width) * 2 - 1;
      zy = clamp((e.clientY - r.top) / r.height) * 2 - 1;
      anfordern();
    };
    const raus = () => { zx = 0; zy = 0; anfordern(); };
    addEventListener("scroll", anfordern, { passive: true }); addEventListener("resize", anfordern, { passive: true });
    addEventListener("pointermove", maus, { passive: true }); document.documentElement.addEventListener("pointerleave", raus);
    ruhe.addEventListener("change", anfordern); anfordern();
    return () => {
      cancelAnimationFrame(frame); removeEventListener("scroll", anfordern); removeEventListener("resize", anfordern);
      removeEventListener("pointermove", maus); document.documentElement.removeEventListener("pointerleave", raus);
      ruhe.removeEventListener("change", anfordern);
      quelle.style.removeProperty("opacity"); zielFoto.style.removeProperty("opacity");
      welten.forEach(el => { el.style.removeProperty("--ww-mx"); el.style.removeProperty("--ww-my"); });
    };
  }, []);
  return <div ref={ref} className="ww-bildreise" aria-hidden="true"><Image src="/akademie/webkurs/holo/bildwelt.png" alt="" fill sizes="(max-width: 700px) 100vw, 75vw" /></div>;
}
