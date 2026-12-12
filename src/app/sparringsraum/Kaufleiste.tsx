"use client";

import { useEffect, useState } from "react";
import { PREIS_DREI, START, euro } from "./daten";

/* Mitlaufende Kaufleiste wie auf /weihnachtsvideo: erscheint nach dem Kopf, verschwindet am Seitenende, wo der Schluss
   die Knöpfe zeigt. Zwei Preise, darum führt sie zum Preis-Abschnitt statt direkt in eine Kasse. */
export default function Kaufleiste() {
  const [zeigen, setZeigen] = useState(false);
  useEffect(() => {
    let rahmen = 0;
    const pruefen = () => {
      cancelAnimationFrame(rahmen);
      rahmen = requestAnimationFrame(() => {
        const y = scrollY;
        /* Über dem Preis-Abschnitt stehen die Knöpfe schon da, die Leiste wäre doppelt. */
        const preis = document.getElementById("preis")?.getBoundingClientRect();
        const amPreis = !!preis && preis.top < innerHeight && preis.bottom > 0;
        setZeigen(!amPreis && y > innerHeight * 0.85 && y + innerHeight < document.documentElement.scrollHeight - innerHeight * 1.4);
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
        <p className="mr-auto hidden font-mono text-[12.5px] uppercase tracking-[0.2em] text-gold-light md:block">KI-Sparringsraum · ab {START}</p>
        <a
          href="#preis"
          tabIndex={zeigen ? 0 : -1}
          className="flex min-h-[48px] flex-1 items-center justify-center bg-gold px-5 text-center text-[0.95rem] font-semibold text-tech-bg transition-colors hover:bg-gold-light md:flex-none"
        >
          Platz sichern · ab {euro(PREIS_DREI)} netto im Monat
        </a>
      </div>
    </div>
  );
}
