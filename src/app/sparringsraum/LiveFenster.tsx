import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Hand, MessageCircleQuestion, User, Users, Wrench } from "lucide-react";

type Stil = React.CSSProperties & Record<`--${string}`, string>;

/* Schildchen um das Fenster: was in einem Termin Platz hat. Sie liegen flach (scharfe Schrift) und schweben leicht. */
const SCHILDER: { Symbol: LucideIcon; text: string; ort: string; sd: string }[] = [
  { Symbol: Users, text: "Dein Fall", ort: "top-0 right-[8%]", sd: "-1s" },
  { Symbol: Wrench, text: "Neues Tool", ort: "hidden sm:block top-[30%] -left-3", sd: "-3s" },
  { Symbol: MessageCircleQuestion, text: "Deine Frage", ort: "hidden sm:block bottom-0 right-[7%]", sd: "-4.5s" },
];

/* Ein Termin als Zoom-Fenster im Raum: geteilter Bildschirm, Kacheln der Gruppe ohne Namen (keine erfundenen Leute),
   Iljas Kamerabild steht davor. Gedreht wird nur das Fenster, die Schildchen liegen flach davor.
   Genutzt im Kopf der Seite und im Hinweis auf der Akademie-Übersicht. */
export default function LiveFenster({ priority = false }: { priority?: boolean }) {
  return (
    <div className="sr-buehne relative">
      <div aria-hidden className="sr-spiegel" />
      <div className="sr-szene">
        <figure className="sr-fenster m-0">
          <div aria-hidden className="sr-fenster-leiste">
            <span className="sr-punkt" />
            <span className="sr-punkt" />
            <span className="sr-punkt" />
            <span className="whitespace-nowrap font-mono text-[12.5px] uppercase tracking-[0.06em] text-cream sm:ml-2 sm:tracking-[0.16em]">KI-Sparringsraum</span>
            <span className="ml-auto flex items-center gap-1.5 font-mono text-[12.5px] uppercase tracking-[0.06em] text-cream sm:tracking-[0.16em]">
              <span className="sr-live-punkt" />
              Live
            </span>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_23%] gap-1.5 p-1.5">
            <div className="relative aspect-[2000/1161] overflow-hidden rounded-[9px]">
              <Image
                src="/akademie/cockpit/analyse.webp"
                alt="Geteilter Bildschirm im Termin: eine Auswertung aus Iljas Cockpit"
                fill
                priority={priority}
                sizes="(max-width: 900px) 70vw, 520px"
                className="object-cover"
              />
            </div>
            <div aria-hidden className="grid grid-rows-3 gap-1.5">
              <div className="sr-kachel sr-kachel-du flex items-center justify-center gap-1.5">
                <span className="text-[13.5px] font-semibold text-cream">Du</span>
                <span className="sr-hand text-gold-light">
                  <Hand size={20} strokeWidth={2} />
                </span>
              </div>
              <div className="sr-kachel flex items-center justify-center">
                <User size={22} className="text-[#9a8f7c]" />
              </div>
              <div className="sr-kachel flex items-center justify-center">
                <User size={22} className="text-[#9a8f7c]" />
              </div>
            </div>
          </div>
        </figure>
        <div className="sr-kamera">
          <div className="sr-kamera-bild">
            <Image src="/akademie/ilja-trainer-2026.jpg" alt="Ilja Krasevskij im Live-Termin" fill sizes="210px" className="object-cover object-[center_16%]" />
            <span className="sr-name">Ilja Krasevskij</span>
          </div>
        </div>
      </div>
      {SCHILDER.map(({ Symbol, text, ort, sd }) => (
        <span key={text} aria-hidden className={`sr-schwebe ${ort}`} style={{ "--sd": sd } as Stil}>
          <span className="sr-chip">
            <span className="sr-muenze h-7 w-7">
              <Symbol aria-hidden size={15} strokeWidth={2.2} />
            </span>
            {text}
          </span>
        </span>
      ))}
    </div>
  );
}
