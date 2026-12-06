import Image from "next/image";
import { TERMINE } from "./daten";

/* Die Eintrittskarte zum Workshop: Papier mit Goldrand, rechts der Abschnitt mit dem Tag. Reines Schaubild,
   der Termin steht als Text im Abschnitt „So läuft es ab“. */
export default function Eintrittskarte() {
  const w = TERMINE[1];
  return (
    <div role="img" aria-label={`Eintrittskarte: Live-Training am ${w.wann}`} className="wv-karte grid aspect-[1.9] w-full grid-cols-[minmax(0,1fr)_29%] text-left">
      <span aria-hidden className="wv-karte-glanz" />
      <div className="relative flex flex-col justify-between p-[6.5%] pr-[4%]">
        <div className="flex items-center gap-2">
          <Image src="/images/logo-sabala-mentoring.png" alt="" width={22} height={22} />
          <span className="whitespace-nowrap font-mono text-[12.5px] uppercase tracking-[0.14em] text-gold-light">Live-Training · online</span>
        </div>
        <p className="m-0 font-serif leading-[0.98] text-cream" style={{ fontSize: "clamp(1.45rem, 2.4vw, 2rem)" }}>
          Dein Weihnachtsgruß <span className="block text-gold-light">als Video</span>
        </p>
        <p className="m-0 text-[0.95rem] leading-snug text-cream">Mit Ilja Krasevskij, live per Zoom</p>
      </div>
      <div className="relative flex flex-col items-center justify-center text-center">
        <span aria-hidden className="wv-perforation" />
        <span aria-hidden className="wv-loch -left-[11px] -top-[11px]" />
        <span aria-hidden className="wv-loch -bottom-[11px] -left-[11px]" />
        <span className="whitespace-nowrap font-mono text-[12.5px] uppercase tracking-[0.12em] text-gold-light">{w.wt} · Dez</span>
        <span className="font-serif leading-none text-gold-light" style={{ fontSize: "clamp(2.5rem, 4.4vw, 3.5rem)" }}>
          {w.tag}
        </span>
        <span className="mt-1 whitespace-nowrap font-mono text-[12.5px] uppercase tracking-[0.12em] text-cream">16 Uhr</span>
      </div>
    </div>
  );
}
