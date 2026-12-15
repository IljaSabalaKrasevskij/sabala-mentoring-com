"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* Balkendiagramm für Artikel, waagerecht (Vergleich) oder senkrecht (Verlauf). Regeln aus dem Skill „dataviz“:
   eine Reihe, eine Farbe; Balken höchstens 24 px, nur das Ende gerundet; Werte in Textfarbe; beim Darüberfahren
   oder per Tastatur ein Hinweis; jede Zahl steht zusätzlich in der Tabelle darunter.
   Farbe gemessen mit dem Prüfskript des Skills (15.12.2026): #9C7A2B besteht auf Creme alle Prüfungen,
   das Marken-Gold #B8963E hätte nur 2,65 : 1 Kontrast und dient deshalb nur als Hover-Farbe. */
const BALKEN = "#9C7A2B";
const BALKEN_AKTIV = "#B8963E";
const EASE = [0.16, 1, 0.3, 1] as const;

export type Datenpunkt = {
  label: string;
  wert: number;
  /** Ausgeschriebener Name für Hinweis und Tabelle, etwa „Oktober 2026“ statt „Okt“. */
  lang?: string;
  /** Waagerecht: kurze Erklärung in einfachen Worten unter dem Namen. */
  zusatz?: string;
};

const zahl = (n: number) => n.toLocaleString("de-DE");

export function BalkenDiagramm({
  titel,
  untertitel,
  daten,
  max,
  einheit = "",
  richtung = "waagerecht",
  beschriftet = [],
  achse = [],
  quelle,
  spalten,
}: {
  titel: string;
  untertitel: string;
  daten: Datenpunkt[];
  max: number;
  einheit?: string;
  richtung?: "waagerecht" | "senkrecht";
  /** Senkrecht: nur diese Säulen tragen ihren Wert, den Rest zeigen Achse, Hinweis und Tabelle. */
  beschriftet?: number[];
  /** Senkrecht: Werte der Hilfslinien. */
  achse?: number[];
  quelle: React.ReactNode;
  spalten: [string, string];
}) {
  const [aktiv, setAktiv] = useState<number | null>(null);
  const ruhig = useReducedMotion();
  const text = (d: Datenpunkt) => `${zahl(d.wert)}${einheit}`;
  const bedienung = (i: number, d: Datenpunkt) => ({
    tabIndex: 0,
    "aria-label": `${d.lang ?? d.label}: ${text(d)}`,
    onPointerEnter: () => setAktiv(i),
    onPointerLeave: () => setAktiv(null),
    onFocus: () => setAktiv(i),
    onBlur: () => setAktiv(null),
  });
  // Das ganze Diagramm löst einmal aus, die Balken folgen gestaffelt. Ein Balken mit scale 0 ist für den
  // Beobachter ein Strich ohne Fläche: am Handyrand galt er nie als sichtbar und blieb flach (15.12.2026).
  const bewegung = ruhig
    ? { initial: false as const, animate: "an" }
    : { initial: "aus", whileInView: "an", viewport: { once: true, margin: "0px 0px -60px 0px" } };
  const wachsen = (i: number, achse: "scaleX" | "scaleY") => ({
    variants: {
      aus: achse === "scaleX" ? { scaleX: 0 } : { scaleY: 0 },
      an: { ...(achse === "scaleX" ? { scaleX: 1 } : { scaleY: 1 }), transition: { duration: 0.9, delay: 0.1 + i * 0.06, ease: EASE } },
    },
  });
  const hinweis = (d: Datenpunkt, lage: string) => (
    <span
      role="tooltip"
      className={`pointer-events-none absolute z-10 whitespace-nowrap rounded-lg bg-deep-charcoal px-3 py-2 font-satoshi text-[15px] text-[#E9E4DA] shadow-[0_10px_30px_rgba(46,43,38,0.25)] ${lage}`}
    >
      <strong className="font-semibold text-white">{text(d)}</strong> {d.lang ?? d.label}
    </span>
  );

  return (
    <motion.figure {...bewegung} className="rounded-2xl border border-refined-gold/40 bg-cream p-5 sm:p-7 md:p-9">
      <figcaption>
        <h3 className="font-instrument text-2xl leading-snug text-deep-charcoal md:text-3xl">{titel}</h3>
        <p className="mt-2 font-satoshi text-[16px] leading-relaxed text-[#57514A]">{untertitel}</p>
      </figcaption>

      {richtung === "waagerecht" ? (
        <ul className="mt-8 flex flex-col gap-5">
          {daten.map((d, i) => (
            <li key={d.label} {...bedienung(i, d)} className="cursor-default rounded-md outline-none focus-visible:ring-2 focus-visible:ring-refined-gold focus-visible:ring-offset-4 focus-visible:ring-offset-cream">
              <p className="font-satoshi text-[16px] font-semibold text-deep-charcoal">{d.label}</p>
              {d.zusatz && <p className="font-satoshi text-[15px] text-[#57514A]">{d.zusatz}</p>}
              <div className="mt-2 flex items-center">
                {/* ponytail: 4,5rem bleiben für den Wert an der Spitze frei, darum misst der Balken nur den Rest. */}
                <div className="relative h-5" style={{ width: `calc((100% - 4.5rem) * ${d.wert / max})` }}>
                  <motion.div
                    {...wachsen(i, "scaleX")}
                    className="h-full origin-left rounded-r-[4px] transition-colors duration-200"
                    style={{ backgroundColor: aktiv === i ? BALKEN_AKTIV : BALKEN }}
                  />
                  {aktiv === i && hinweis(d, "bottom-[calc(100%+8px)] left-0")}
                </div>
                <span className="ml-3 whitespace-nowrap font-satoshi text-[16px] font-semibold text-deep-charcoal">{text(d)}</span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 flex gap-3">
          <div className="relative h-52 w-14 flex-shrink-0 md:h-60" aria-hidden>
            {achse.map((a) => (
              <span key={a} className="absolute right-0 translate-y-1/2 font-satoshi text-[15px] tabular-nums text-[#57514A]" style={{ bottom: `${(a / max) * 100}%` }}>
                {zahl(a)}
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <div className="relative h-52 md:h-60">
              {achse.map((a) => (
                <div key={a} className="absolute inset-x-0 h-px bg-[#E4DDD1]" style={{ bottom: `${(a / max) * 100}%` }} aria-hidden />
              ))}
              <ul className="absolute inset-0 flex">
                {daten.map((d, i) => (
                  <li key={d.label} {...bedienung(i, d)} className="relative flex h-full flex-1 cursor-default items-end justify-center outline-none focus-visible:ring-2 focus-visible:ring-refined-gold">
                    <div className="relative w-[min(24px,62%)]" style={{ height: `${(d.wert / max) * 100}%` }}>
                      <motion.div
                        {...wachsen(i, "scaleY")}
                        className="h-full origin-bottom rounded-t-[4px] transition-colors duration-200"
                        style={{ backgroundColor: aktiv === i ? BALKEN_AKTIV : BALKEN }}
                      />
                      {beschriftet.includes(i) && aktiv !== i && (
                        <span className="absolute bottom-[calc(100%+6px)] left-1/2 -translate-x-1/2 whitespace-nowrap font-satoshi text-[15px] font-semibold text-deep-charcoal">
                          {text(d)}
                        </span>
                      )}
                      {/* Hinweis am Rand nach innen ausrichten, sonst ragt er auf dem Handy aus der Seite. */}
                      {aktiv === i &&
                        hinweis(d, `bottom-[calc(100%+8px)] ${i < 2 ? "left-0" : i > daten.length - 3 ? "right-0" : "left-1/2 -translate-x-1/2"}`)}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            {/* Jede Beschriftung hängt mittig über ihrer Spalte. Als normaler Text würde die Zeile auf dem Handy
                breiter als die Säulen und die Monate verrutschen. */}
            <ul className="mt-2 flex h-6" aria-hidden>
              {daten.map((d, i) => (
                <li key={d.label} className={`relative flex-1 ${i % 2 ? "max-sm:invisible" : ""}`}>
                  <span className="absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap font-satoshi text-[15px] text-[#57514A]">{d.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="mt-8 font-satoshi text-[15px] leading-relaxed text-[#57514A]">{quelle}</div>
      <details className="mt-3 font-satoshi text-[15px] text-[#57514A]">
        <summary className="-my-2 inline-block cursor-pointer py-2 text-[#7A5C18] underline decoration-refined-gold underline-offset-4">Zahlen als Tabelle</summary>
        <table className="mt-3 w-full max-w-[480px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E4DDD1]">
              <th className="py-2 pr-4 font-semibold text-deep-charcoal">{spalten[0]}</th>
              <th className="py-2 text-right font-semibold text-deep-charcoal">{spalten[1]}</th>
            </tr>
          </thead>
          <tbody>
            {daten.map((d) => (
              <tr key={d.label} className="border-b border-[#EDE8E0]">
                <td className="py-2 pr-4">{d.lang ?? d.label}</td>
                <td className="py-2 text-right tabular-nums">{text(d)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </motion.figure>
  );
}
