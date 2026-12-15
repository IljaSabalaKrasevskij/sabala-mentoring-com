"use client";

import { motion, useReducedMotion } from "framer-motion";

/* Kreislauf mit vier Stationen für Artikel. Ab md stehen die Stationen bei 12, 3, 6 und 9 Uhr, Pfeile zeichnen
   sich nacheinander ein. Auf dem Handy wird daraus eine Liste. Im HTML gibt es nur eine Liste für beide Ansichten,
   die Pfeile sind Schmuck (aria-hidden). Linienfarbe wie im BalkenDiagramm, dort gemessen. */
const LINIE = "#9C7A2B";
const EASE = [0.16, 1, 0.3, 1] as const;

const ORT = ["md:left-1/2 md:top-[12.5%]", "md:left-[87.5%] md:top-1/2", "md:left-1/2 md:top-[87.5%]", "md:left-[12.5%] md:top-1/2"];
// Bögen in Grad (0 = 3 Uhr, im Uhrzeigersinn). Oben und unten bleibt mehr Luft, weil die Karten breiter als hoch sind.
const BOEGEN: [number, number][] = [[-62, -24], [24, 62], [118, 156], [204, 242]];

const punkt = (grad: number) => {
  const w = (grad * Math.PI) / 180;
  return [200 + 150 * Math.cos(w), 200 + 150 * Math.sin(w)];
};
const f = (n: number) => n.toFixed(1);

function bogen([von, bis]: [number, number]) {
  const [x1, y1] = punkt(von);
  const [x2, y2] = punkt(bis);
  return `M ${f(x1)} ${f(y1)} A 150 150 0 0 1 ${f(x2)} ${f(y2)}`;
}

// Pfeilspitze am Bogenende: Spitze auf dem Kreis, Grundlinie 11 Einheiten zurück in Laufrichtung.
function spitze(grad: number) {
  const w = (grad * Math.PI) / 180;
  const [x, y] = punkt(grad);
  const [tx, ty] = [-Math.sin(w), Math.cos(w)];
  const [nx, ny] = [Math.cos(w), Math.sin(w)];
  const ecke = (s: number) => `${f(x - 11 * tx + s * 6 * nx)},${f(y - 11 * ty + s * 6 * ny)}`;
  return `${f(x)},${f(y)} ${ecke(1)} ${ecke(-1)}`;
}

export function Kreislauf({ mitte, schritte, schluss }: { mitte: string; schritte: { titel: string; text: string }[]; schluss: string }) {
  const ruhig = useReducedMotion();
  const zeit = (i: number) => 0.2 + i * 0.35;
  const bewegung = ruhig
    ? { initial: false as const, animate: "an" }
    : { initial: "aus", whileInView: "an", viewport: { once: true, margin: "-120px" } };

  return (
    <motion.div {...bewegung} className="relative mx-auto w-full max-w-[560px] md:aspect-square">
      <svg viewBox="0 0 400 400" className="absolute inset-0 hidden h-full w-full md:block" aria-hidden>
        {BOEGEN.map((b, i) => (
          <g key={i}>
            <motion.path
              d={bogen(b)}
              fill="none"
              stroke={LINIE}
              strokeWidth={2.5}
              strokeLinecap="round"
              variants={{ aus: { pathLength: 0, opacity: 0 }, an: { pathLength: 1, opacity: 1, transition: { duration: 0.55, delay: zeit(i) + 0.25, ease: EASE } } }}
            />
            <motion.polygon
              points={spitze(b[1])}
              fill={LINIE}
              variants={{ aus: { opacity: 0 }, an: { opacity: 1, transition: { duration: 0.2, delay: zeit(i) + 0.75 } } }}
            />
          </g>
        ))}
      </svg>

      <div className="mb-8 md:absolute md:left-1/2 md:top-1/2 md:mb-0 md:w-[210px] md:-translate-x-1/2 md:-translate-y-1/2">
        <motion.p
          variants={{ aus: { opacity: 0, y: 12 }, an: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }}
          className="text-center font-instrument text-2xl italic leading-snug text-deep-charcoal md:text-[1.7rem]"
        >
          {mitte}
        </motion.p>
      </div>

      <div className="relative md:static">
        <span className="absolute bottom-10 left-[19.5px] top-5 w-px bg-refined-gold/60 md:hidden" aria-hidden />
        <ol className="flex flex-col gap-7">
          {schritte.map((s, i) => (
            <li key={s.titel} className={`relative md:absolute md:w-[136px] md:-translate-x-1/2 md:-translate-y-1/2 ${ORT[i]}`}>
              <motion.div variants={{ aus: { opacity: 0, y: 14 }, an: { opacity: 1, y: 0, transition: { duration: 0.7, delay: zeit(i), ease: EASE } } }}>
                <div className="flex items-center gap-3 md:justify-center md:gap-2">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-refined-gold bg-pure-surface font-instrument text-xl text-[#7A5C18] md:h-8 md:w-8 md:text-lg">
                    {i + 1}
                  </span>
                  <span className="font-instrument text-2xl leading-tight text-deep-charcoal">{s.titel}</span>
                </div>
                <p className="mt-1 pl-[52px] font-satoshi text-[15px] leading-snug text-[#57514A] md:pl-0 md:text-center">{s.text}</p>
              </motion.div>
            </li>
          ))}
        </ol>
        <p className="mt-6 pl-[52px] font-satoshi text-[15px] italic text-[#57514A] md:hidden">{schluss}</p>
      </div>
    </motion.div>
  );
}
