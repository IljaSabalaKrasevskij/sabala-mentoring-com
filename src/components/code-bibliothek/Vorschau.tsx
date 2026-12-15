"use client";

import { useEffect, useRef, useState } from "react";
import { BUEHNE, type StilId } from "./daten";

/* Ein Baustein live in einem iframe. Er läuft in einem echten Fenster von `fenster` Pixeln (wie am Laptop)
   und wird auf die Breite des Rahmens verkleinert, nie vergrößert. Bis die Bühne geladen ist, steht das
   Vorschaubild im gewählten Stil da. Den Stil wechselt die Seite per Nachricht, ohne Neuladen.
   In der Sammlung läuft eine Bühne nur, solange sie nahe am Bildschirm ist: So arbeiten nie mehr als eine
   Handvoll gleichzeitig, auch wenn die Bibliothek wächst. */
export default function Vorschau({
  name,
  titel,
  stil,
  bilder,
  fenster,
  y = 0,
  bedienbar = false,
  eilig = false,
}: {
  name: string;
  titel: string;
  stil: StilId;
  bilder?: Record<StilId, string>;
  fenster: [number, number];
  /* Scroll-Filme: so weit ist die Bühne beim Start gescrollt. */
  y?: number;
  /* In Karten ist die ganze Karte der Link, dort nimmt die Bühne keine Maus an. */
  bedienbar?: boolean;
  /* Sofort laden und immer laufen lassen (Hauptbühne einer Einzelseite). */
  eilig?: boolean;
}) {
  const [breite, hoehe] = fenster;
  const rahmen = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const aktuell = useRef(stil);
  const [mass, setMass] = useState(0);
  const [nah, setNah] = useState(eilig);
  const [bereit, setBereit] = useState(false);
  /* Der Stil beim Laden steht in der Adresse, jeder spätere kommt als Nachricht. */
  const [quelle, setQuelle] = useState(stil);

  useEffect(() => {
    const r = rahmen.current;
    if (!r) return;
    const beobachter = new ResizeObserver(([e]) => setMass(Math.min(1, e.contentRect.width / breite)));
    beobachter.observe(r);
    if (eilig) return () => beobachter.disconnect();
    const naehe = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setQuelle(aktuell.current);
        else setBereit(false);
        setNah(e.isIntersecting);
      },
      { rootMargin: "320px 0px" },
    );
    naehe.observe(r);
    return () => {
      beobachter.disconnect();
      naehe.disconnect();
    };
  }, [breite, eilig]);

  useEffect(() => {
    aktuell.current = stil;
    frame.current?.contentWindow?.postMessage({ stil }, window.location.origin);
  }, [stil]);

  return (
    <div ref={rahmen} className="cb-buehne" style={{ aspectRatio: `${breite} / ${hoehe}`, maxWidth: breite }}>
      {bilder && !bereit && (
        // ponytail: schlichtes img, es liegt nur kurz unter der Bühne, bis sie steht
        // eslint-disable-next-line @next/next/no-img-element
        <img src={bilder[stil]} alt="" className="cb-buehne-bild" loading={eilig ? "eager" : "lazy"} decoding="async" />
      )}
      {nah && (
        <iframe
          ref={frame}
          src={`${BUEHNE}/${name}.html?stil=${quelle}${y ? `&y=${y}` : ""}`}
          title={`Live-Vorschau: ${titel}`}
          tabIndex={bedienbar ? 0 : -1}
          aria-hidden={bedienbar ? undefined : true}
          onLoad={() => {
            setBereit(true);
            if (aktuell.current !== quelle) frame.current?.contentWindow?.postMessage({ stil: aktuell.current }, window.location.origin);
          }}
          className="cb-buehne-fenster"
          style={{
            width: breite,
            height: hoehe,
            transform: `scale(${mass})`,
            opacity: mass && bereit ? 1 : 0,
            pointerEvents: bedienbar ? "auto" : "none",
          }}
        />
      )}
    </div>
  );
}
