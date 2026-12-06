import { ArrowUpRight } from "lucide-react";
import { GOLD_AUF_HELL, SektionsKopf, TEXT_AUF_HELL } from "@/components/akademie/shared";
import { REEL_BEISPIELE } from "./daten";
import ReelPlayer from "./ReelPlayer";

export default function ReelBeispiele() {
  return (
    <section id="beispiele" className="wv-tag wv-reels relative scroll-mt-20 px-6 py-[6vh]">
      <div className="mx-auto max-w-6xl">
        <SektionsKopf
          hell
          zeile="Was du damit noch machen kannst"
          titel={<>Heute dein Weihnachtsgruß. <span style={{ color: GOLD_AUF_HELL }}>Danach deine eigenen Reels.</span></>}
          text="Auch diese Reels habe ich mit Claude Code produziert. Schau dir an, wie aus einer Idee ein kurzes Video wird."
        />
        <div className="wv-reel-grid mt-7">
          {REEL_BEISPIELE.map((reel) => (
            <article key={reel.id} className="wv-reel">
              <div className="wv-reel-bild">
                <ReelPlayer id={reel.id} titel={`${reel.beispiel}: Beispiel-Reel von Ilja`} />
              </div>
              <div className="wv-reel-text">
                <div className="flex items-baseline justify-between gap-3 text-[0.85rem]" style={{ color: TEXT_AUF_HELL }}>
                  <span>{reel.beispiel}</span>
                  <span className="shrink-0 tabular-nums">{reel.dauer} Min.</span>
                </div>
                <h3 className="mt-2 font-serif text-[1.5rem] leading-tight text-deep">{reel.titel}</h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>{reel.text}</p>
                <a
                  href={`/weihnachtsvideo/reels/${reel.id}.mp4`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${reel.beispiel}: Video separat öffnen`}
                  className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-[0.9rem] underline decoration-current/40 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  style={{ color: GOLD_AUF_HELL }}
                >
                  Video öffnen <ArrowUpRight size={15} aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-[0.98rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
          Im Live-Training übst du den Ablauf am Weihnachtsgruß. Mit deinen Vorlagen kannst du danach weitere Videoideen umsetzen.
          Die Stimmen in diesen drei Beispielen sind KI-Klone meiner Stimme.
        </p>
      </div>
    </section>
  );
}
