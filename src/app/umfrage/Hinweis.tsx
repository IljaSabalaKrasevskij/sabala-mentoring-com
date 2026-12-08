import Image from "next/image";
import { Knopf, GOLD_AUF_HELL, TEXT_AUF_HELL } from "@/components/akademie/shared";
import { UMFRAGE, umfrageLaeuft } from "@/components/umfrage/fragen";

/* Hinweis auf die Umfrage mit Gewinnspiel für die Akademie-Übersicht (Ilja, 8.12.2026: „mit einer sektion gewinne einen
   Gutschein für die Akademie“). Liegt bei der Umfrage. Nach dem 17.1.2027 verschwindet er von selbst, die Übersicht baut
   sich stündlich neu. Danach sind dieser Abschnitt und seine Zeile in akademie-hub/page.tsx zu löschen. */
const ZIEL = "/umfrage?von=akademie";

export default function UmfrageHinweis() {
  if (!umfrageLaeuft()) return null;
  const [erster, ...weitere] = UMFRAGE.gewinnspiel.preise;
  return (
    <section id="umfrage" className="relative overflow-hidden border-y px-6 py-[6vh]" style={{ background: "#fffdf9", borderColor: "rgba(184,150,62,0.3)" }}>
      <div className="relative mx-auto grid max-w-6xl items-center gap-x-12 gap-y-10 min-[56.25rem]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em]" style={{ color: GOLD_AUF_HELL }}>
            Umfrage mit Gewinnspiel · bis 17.1.2027
          </p>
          <h2 className="mt-3 font-serif text-deep" style={{ fontSize: "clamp(2rem, 3.4vw, 3rem)", lineHeight: 1.06 }}>
            Gewinne einen Gutschein <span className="block" style={{ color: GOLD_AUF_HELL }}>für die KI-Akademie.</span>
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-[1.04rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
            Erzähl mir in rund fünf Minuten, wie du KI im Business nutzt und was du 2027 lernen willst. Unter allen, die mitmachen, verlose ich drei Gutscheine, einlösbar in allen meinen KI-Trainings.
          </p>
          <ol className="mt-5 flex flex-wrap items-end gap-x-7 gap-y-3">
            {UMFRAGE.gewinnspiel.preise.map((wert, i) => (
              <li key={wert} className="grid gap-1">
                <b className="font-serif leading-none text-deep" style={{ fontSize: i ? "1.7rem" : "2.3rem" }}>{wert} €</b>
                <span className="text-[0.86rem]" style={{ color: TEXT_AUF_HELL }}>{i + 1}. Preis</span>
              </li>
            ))}
          </ol>
          <div className="mt-7">
            <Knopf href={ZIEL}>Zur Umfrage</Knopf>
          </div>
        </div>
        <a href={ZIEL} aria-label="Zur Umfrage mit Gewinnspiel" className="relative mx-auto block w-full max-w-[380px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]" style={{ boxShadow: "0 24px 60px -24px rgba(46,43,38,0.45)" }}>
            <Image src={UMFRAGE.bilder.start} alt="" fill sizes="(min-width: 900px) 380px, 90vw" className="object-cover" style={{ objectPosition: "50% 22%" }} />
          </div>
          {/* Goldsiegel wie auf der Startseite der Umfrage */}
          <span
            aria-hidden
            className="absolute -right-3 -top-4 grid h-[112px] w-[112px] rotate-[-8deg] place-content-center justify-items-center gap-0.5 rounded-full text-center text-deep"
            style={{ background: "radial-gradient(circle at 30% 25%, #F3DEA4, #D4AE5A 45%, #B8963E)", boxShadow: "0 10px 24px rgba(46,43,38,0.28), inset 0 0 0 4px rgba(255,255,255,0.3), inset 0 0 0 5px rgba(138,106,31,0.35)" }}
          >
            <small className="text-[13px] font-bold leading-none">Gewinne</small>
            <b className="font-serif text-[32px] leading-none">{erster} €</b>
            <small className="text-[13px] font-bold leading-none">{weitere.map((w) => `${w} €`).join(" · ")}</small>
          </span>
        </a>
      </div>
    </section>
  );
}
