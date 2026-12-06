import { Knopf, GOLD_AUF_HELL, TEXT_AUF_HELL, TiltCard } from "@/components/akademie/shared";
import Eintrittskarte from "./Eintrittskarte";
import { KOPF_TERMIN, PREIS, SEITE, euro, preisJetzt, workshopVorbei } from "./daten";
import "./weihnachtsvideo.css";

/* Hinweis auf den Live-Training für die Akademie-Übersicht, direkt unter dem Kopf (Ilja, 2.12.2026: „dann darf das Angebot
   auch noch auf die akademie seite und auch mit einer warteliste eintragung, falls man nicht kann“). Liegt beim Workshop,
   damit nach dem Workshop ein Ordner und eine Zeile in akademie-hub/page.tsx zu löschen sind.
   Gerechnet wird beim Bauen der Seite, die Übersicht baut sich stündlich neu (revalidate in akademie-hub/page.tsx):
   Frühbucherpreis und Hinweis verschwinden so von selbst. */
export default function WorkshopHinweis() {
  if (workshopVorbei()) return null;
  const { frueh, preis } = preisJetzt();
  return (
    <section id="workshop" className="wv-tag relative overflow-hidden px-6 py-[6vh]">
      <div className="relative mx-auto grid max-w-6xl items-center gap-x-12 gap-y-10 min-[56.25rem]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em]" style={{ color: GOLD_AUF_HELL }}>
            Live-Training · {KOPF_TERMIN}
          </p>
          <h2 className="mt-3 font-serif text-deep" style={{ fontSize: "clamp(2rem, 3.4vw, 3rem)", lineHeight: 1.06 }}>
            Dein Weihnachtsgruß als Video. <span className="block" style={{ color: GOLD_AUF_HELL }}>In zwei Stunden fertig.</span>
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-[1.04rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
            Du baust deinen Gruß für deine Kunden mit Claude Code, mit deiner Stimme und deinem eigenen Lied. Die Fähigkeiten nutzt du danach für eigene Reels, Erklärvideos und dein Angebot.
          </p>
          <p className="mt-4 text-[1.02rem] text-deep">
            <b className="font-semibold">{euro(preis)} netto</b>
            {frueh && (
              <span style={{ color: TEXT_AUF_HELL }}>
                {" "}
                als Frühbucher bis {frueh.bis}, danach {euro(PREIS)}
              </span>
            )}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Knopf href={SEITE}>Zum Workshop</Knopf>
            <Knopf zweit hell href={`${SEITE}#warteliste`}>
              Termin passt nicht? Warteliste
            </Knopf>
          </div>
        </div>
        <a href={SEITE} aria-label="Zum Live-Training „Dein Weihnachtsgruß als Video“" className="mx-auto block w-full max-w-[460px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
          <div className="wv-karte-pose">
            <TiltCard hervor={1.03} max={8} radius={18}>
              <Eintrittskarte />
            </TiltCard>
          </div>
        </a>
      </div>
    </section>
  );
}
