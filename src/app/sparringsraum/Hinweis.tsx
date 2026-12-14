import { Knopf, TEXT_AUF_DUNKEL } from "@/components/akademie/shared";
import LiveFenster from "./LiveFenster";
import { PREIS_DREI, SEITE, START, euro } from "./daten";
import "./sparringsraum.css";

/* Hinweis auf den Sparringsraum für die Akademie-Übersicht, unter dem Workshop-Hinweis. Dunkel, weil darüber und darunter
   helle Abschnitte liegen. Liegt beim Sparringsraum, damit alles an einer Stelle bleibt. */
export default function SparringsraumHinweis() {
  return (
    <section id="sparringsraum" className="sr-nacht relative overflow-hidden px-6 py-[7vh]">
      <div className="relative mx-auto grid max-w-6xl items-center gap-x-12 gap-y-14 min-[56.25rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em] text-gold">Neu ab {START} · live per Zoom</p>
          <h2 className="mt-3 font-serif text-cream" style={{ fontSize: "clamp(2rem, 3.4vw, 3rem)", lineHeight: 1.06 }}>
            Der <span className="whitespace-nowrap">KI-Sparringsraum.</span> <span className="block text-gold-light">Zweimal im Monat live mit mir.</span>
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-[1.04rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
            Echte Fälle aus der Gruppe, neue Werkzeuge, Hilfe mit Claude Code oder Codex und Zeit für deine Fragen. Je 75 Minuten, von der Idee bis zur Vermarktung.
          </p>
          <p className="mt-4 text-[1.02rem] text-cream">
            <b className="font-semibold">Ab {euro(PREIS_DREI)} netto im Monat</b>
            <span className="mt-1 block text-[0.9rem]" style={{ color: TEXT_AUF_DUNKEL }}>
              zzgl. MwSt. · für Unternehmen und Selbständige
            </span>
          </p>
          <div className="mt-6">
            <Knopf href={SEITE}>Zum KI-Sparringsraum</Knopf>
          </div>
        </div>
        <a href={SEITE} aria-label="Zum KI-Sparringsraum" className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
          <LiveFenster />
        </a>
      </div>
    </section>
  );
}
