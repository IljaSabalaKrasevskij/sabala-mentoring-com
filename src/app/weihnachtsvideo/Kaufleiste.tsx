"use client";

import { useEffect, useState } from "react";
import { KASSE, euro } from "./daten";

/* Mitlaufende Kaufleiste: erscheint nach dem Kopf, verschwindet am Seitenende, wo der Schluss den Knopf zeigt.
   Gleiches Muster wie die Kaufleiste des Special Offer 2026. */
export default function Kaufleiste({ preis }: { preis: number }) {
  const [zeigen, setZeigen] = useState(false);
  useEffect(() => {
    let rahmen = 0;
    const pruefen = () => {
      cancelAnimationFrame(rahmen);
      rahmen = requestAnimationFrame(() => {
        const y = scrollY;
        setZeigen(y > innerHeight * 0.85 && y + innerHeight < document.documentElement.scrollHeight - innerHeight * 1.4);
      });
    };
    pruefen();
    addEventListener("scroll", pruefen, { passive: true });
    addEventListener("resize", pruefen);
    return () => {
      cancelAnimationFrame(rahmen);
      removeEventListener("scroll", pruefen);
      removeEventListener("resize", pruefen);
    };
  }, []);
  return (
    <div
      aria-hidden={!zeigen}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[rgba(212,174,90,0.45)] bg-[rgba(10,8,6,0.88)] backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${zeigen ? "translate-y-0" : "translate-y-full"}`}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <p className="mr-auto hidden font-mono text-[12.5px] uppercase tracking-[0.2em] text-gold-light md:block">Live-Workshop · Dein Weihnachtsgruß als Video</p>
        <a
          href={KASSE}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={zeigen ? 0 : -1}
          className="flex min-h-[48px] flex-1 items-center justify-center bg-gold px-5 text-center text-[0.95rem] font-semibold text-tech-bg transition-colors hover:bg-gold-light md:flex-none"
        >
          Platz sichern · {euro(preis)}
        </a>
      </div>
    </div>
  );
}
