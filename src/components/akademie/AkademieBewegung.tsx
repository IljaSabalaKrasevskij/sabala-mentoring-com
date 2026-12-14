"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Ein Controller für die dekorative Tiefe. Kein Scroll-Hijacking, keine versteckten Inhalte. */
export default function AkademieBewegung({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const ruhe = matchMedia("(prefers-reduced-motion: reduce)");
    const ohneBewegung = () => ruhe.matches || new URLSearchParams(location.search).get("bewegung") === "aus";
    const maus = matchMedia("(hover: hover) and (pointer: fine)");
    const reise = root.querySelector<HTMLElement>(".ak-reise");
    const kopf = root.querySelector<HTMLElement>(".ak-hero");
    const bilder = [...root.querySelectorAll<HTMLElement>("[data-ak-tiefe]")];
    let raf = 0;
    let raumRaf = 0;
    let zielX = 0, zielY = 0, blickX = 0, blickY = 0;
    const raumZeichnen = () => {
      raumRaf = 0;
      if (ohneBewegung() || document.hidden || !reise) return;
      blickX += (zielX - blickX) * .085;
      blickY += (zielY - blickY) * .085;
      reise.style.setProperty("--blick-x", blickX.toFixed(4));
      reise.style.setProperty("--blick-y", blickY.toFixed(4));
      if (Math.abs(zielX - blickX) + Math.abs(zielY - blickY) > .001) raumRaf = requestAnimationFrame(raumZeichnen);
    };
    const raumPlanen = () => { if (!raumRaf) raumRaf = requestAnimationFrame(raumZeichnen); };
    const zeichnen = () => {
      raf = 0;
      if (ohneBewegung()) return;
      if (reise) {
        const r = reise.getBoundingClientRect();
        reise.style.setProperty("--reise", String(Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight)))));
      }
      for (const bild of bilder) {
        const r = bild.getBoundingClientRect();
        if (r.bottom < -100 || r.top > innerHeight + 100) continue;
        bild.style.setProperty("--bild-y", `${Math.max(-32, Math.min(32, (r.top + r.height / 2 - innerHeight / 2) * -.045))}px`);
      }
    };
    const planen = () => { if (!raf && !document.hidden) raf = requestAnimationFrame(zeichnen); };
    const zeiger = (e: PointerEvent) => {
      if (ohneBewegung() || !maus.matches) return;
      if (kopf?.contains(e.target as Node)) {
        const r = kopf.getBoundingClientRect();
        zielX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2));
        zielY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - .5) * 2));
        raumPlanen();
      }
      const target = (e.target as Element).closest<HTMLElement>("[data-ak-neigen]");
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty("--maus-x", `${((e.clientX - r.left) / r.width - .5) * 7}deg`);
      target.style.setProperty("--maus-y", `${((e.clientY - r.top) / r.height - .5) * -5}deg`);
    };
    const zurueck = (e: PointerEvent) => {
      if (kopf?.contains(e.target as Node) && !kopf.contains(e.relatedTarget as Node | null)) {
        zielX = 0; zielY = 0; raumPlanen();
      }
      const target = (e.target as Element).closest<HTMLElement>("[data-ak-neigen]");
      if (target && !target.contains(e.relatedTarget as Node | null)) {
        target.style.setProperty("--maus-x", "0deg"); target.style.setProperty("--maus-y", "0deg");
      }
    };
    const modus = () => {
      root.dataset.bewegung = ohneBewegung() ? "aus" : "an";
      const ansicht = root.querySelector<HTMLAnchorElement>("[data-ak-ruhe]");
      const manuellAus = new URLSearchParams(location.search).get("bewegung") === "aus";
      if (ansicht) {
        ansicht.textContent = manuellAus ? "Mit Bewegung ansehen" : "Ohne Bewegung ansehen";
        ansicht.href = manuellAus ? "?bewegung=an#top" : "?bewegung=aus#top";
      }
      if (ohneBewegung()) {
        cancelAnimationFrame(raumRaf); raumRaf = 0;
        blickX = 0; blickY = 0; zielX = 0; zielY = 0;
        reise?.style.removeProperty("--blick-x"); reise?.style.removeProperty("--blick-y");
        reise?.style.removeProperty("--reise");
        bilder.forEach(b => b.style.removeProperty("--bild-y"));
        root.querySelectorAll<HTMLElement>("[data-ak-neigen]").forEach(b => { b.style.removeProperty("--maus-x"); b.style.removeProperty("--maus-y"); });
      } else planen();
    };
    modus();
    addEventListener("scroll", planen, { passive: true }); addEventListener("resize", planen);
    root.addEventListener("pointermove", zeiger, { passive: true }); root.addEventListener("pointerout", zurueck);
    ruhe.addEventListener("change", modus); document.addEventListener("visibilitychange", planen);
    return () => {
      cancelAnimationFrame(raf); removeEventListener("scroll", planen); removeEventListener("resize", planen);
      cancelAnimationFrame(raumRaf);
      root.removeEventListener("pointermove", zeiger); root.removeEventListener("pointerout", zurueck);
      ruhe.removeEventListener("change", modus); document.removeEventListener("visibilitychange", planen);
    };
  }, []);
  return <div ref={ref} className="ak-page" id="top">{children}</div>;
}
