"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Knopf, GOLD_AUF_HELL, TEXT_AUF_HELL } from "@/components/akademie/shared";
import { UMFRAGE } from "@/components/umfrage/fragen";

/* Fenster zur Umfrage auf /akademie-hub. Ilja am 15.12.2026: „nach 5 Sekunden, 6 Sekunden gleich so eine Maske …
   gewinne einen Gutschein, nimm bitte an der Umfrage teil. Also ich will wirklich wissen, was die Menschen bewegt.“
   Geht einmal je Besuch von außen auf, ohne Speicher im Browser (die Datenschutzerklärung verspricht keine Kennung auf
   dem Gerät): nur wenn die Herkunft nicht die eigene Seite ist und die Seite nicht neu geladen wurde. Ansehen zum Testen:
   /akademie-hub?umfrage=zeigen. Laptop: Fenster in der Mitte. Handy: kleine Karte unten ohne Fließtext, die Seite bleibt
   bedienbar (Google wertet Fenster ab, die am Handy den Inhalt verdecken).
   Fester Platz bleibt der Abschnitt #umfrage auf der Seite. page.tsx zeigt das Fenster nur, solange die Umfrage läuft.
   Ebene 58: am Handy unter dem offenen Menü der Navbar (Ebene 60, Knopf 70), über dem Seiteninhalt. */
const WARTEN_MS = 6000;
const ZIEL = "/umfrage?von=fenster";
let gezeigt = false; // ponytail: gilt nur, solange der Tab lebt; reicht gegen ein zweites Fenster beim Weiterklicken

export default function UmfrageFenster() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const vonAussen = !document.referrer.startsWith(location.origin + "/") && nav?.type !== "reload" && nav?.type !== "back_forward";
    const erzwungen = new URLSearchParams(location.search).get("umfrage") === "zeigen";
    if (gezeigt || !(vonAussen || erzwungen)) return;
    const uhr = setTimeout(() => {
      const d = ref.current;
      if (!d || d.open) return;
      gezeigt = true;
      if (matchMedia("(min-width: 768px)").matches) d.showModal();
      else d.show();
      d.focus(); // Fokus aufs Fenster selbst, sonst trägt der erste Knopf einen Fokusring
    }, WARTEN_MS);
    return () => clearTimeout(uhr);
  }, []);

  const zu = () => ref.current?.close();
  const preise = UMFRAGE.gewinnspiel.preise.map((p) => `${p} €`);
  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      aria-labelledby="umfrage-fenster-titel"
      onClick={(e) => e.target === e.currentTarget && zu()}
      className="fixed inset-x-3 bottom-3 top-auto z-[58] m-0 w-auto max-w-none overflow-hidden rounded-[22px] border border-[rgba(184,150,62,0.35)] bg-[#fffdf9] p-0 text-deep shadow-[0_24px_60px_-18px_rgba(46,43,38,0.55)] outline-none backdrop:bg-[rgba(24,19,13,0.6)] md:inset-0 md:m-auto md:h-fit md:w-[min(92vw,880px)]"
    >
      <div className="grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="relative hidden min-h-[440px] md:block">
          <Image src={UMFRAGE.bilder.start} alt="" fill sizes="360px" loading="lazy" className="object-cover" style={{ objectPosition: "50% 22%" }} />
          {/* Goldsiegel wie im Umfrage-Hinweis */}
          <span
            aria-hidden
            className="absolute right-4 top-4 grid h-[104px] w-[104px] rotate-[-8deg] place-content-center justify-items-center gap-0.5 rounded-full text-center text-deep"
            style={{ background: "radial-gradient(circle at 30% 25%, #F3DEA4, #D4AE5A 45%, #B8963E)", boxShadow: "0 10px 24px rgba(46,43,38,0.28), inset 0 0 0 4px rgba(255,255,255,0.3), inset 0 0 0 5px rgba(138,106,31,0.35)" }}
          >
            <small className="text-[12px] font-bold leading-none">Gewinne</small>
            <b className="font-serif text-[30px] leading-none">{preise[0]}</b>
            <small className="text-[12px] font-bold leading-none">{preise.slice(1).join(" · ")}</small>
          </span>
        </div>
        <div className="p-6 pr-14 md:p-10 md:pr-12">
          <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.18em]" style={{ color: GOLD_AUF_HELL }}>
            Umfrage · rund 5 Minuten · bis 17.1.2027
          </p>
          <h2 id="umfrage-fenster-titel" className="mt-3 font-serif text-deep" style={{ fontSize: "clamp(1.7rem, 3.2vw, 2.6rem)", lineHeight: 1.06 }}>
            Gewinne einen Gutschein <span className="block" style={{ color: GOLD_AUF_HELL }}>für die KI-Akademie.</span>
          </h2>
          <p className="mt-4 hidden text-[1.06rem] leading-relaxed md:block" style={{ color: TEXT_AUF_HELL }}>
            Ich will wirklich wissen, was dich bei KI gerade bewegt. Nimm dir rund fünf Minuten für meine Umfrage. Unter allen, die
            mitmachen, verlose ich drei Gutscheine: {preise.slice(0, -1).join(", ")} und {preise.at(-1)}.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-7">
            <Knopf href={ZIEL}>Zur Umfrage</Knopf>
            <button type="button" onClick={zu} className="text-[0.95rem] font-semibold underline underline-offset-4" style={{ color: TEXT_AUF_HELL }}>
              Später
            </button>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={zu}
        aria-label="Fenster schließen"
        className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/85 text-deep shadow focus-visible:outline-2 focus-visible:outline-gold"
      >
        <X size={20} aria-hidden />
      </button>
    </dialog>
  );
}
