"use client";

import { useRef } from "react";

/* Schreibt die Mausposition über der Fläche als --mx und --my (−1 bis 1) an das Element. Die Bewegung selbst
   steht im CSS (weihnachtsvideo.css): Die Bühne im Kopf dreht sich leicht mit, die Schildchen wandern.
   Nur mit echter Maus. Bei „Bewegung reduzieren“ bleibt die Ruhepose stehen. */
export default function Zeiger({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const bild = useRef(0);

  function bewegt(e: React.PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(bild.current);
    bild.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (((clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      el.style.setProperty("--my", (((clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    });
  }
  function weg() {
    cancelAnimationFrame(bild.current);
    ref.current?.style.removeProperty("--mx");
    ref.current?.style.removeProperty("--my");
  }

  return (
    <div ref={ref} onPointerMove={bewegt} onPointerLeave={weg} className={className}>
      {children}
    </div>
  );
}
