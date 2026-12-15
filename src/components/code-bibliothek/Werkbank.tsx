"use client";

import { ExternalLink, Laptop, RotateCcw, Smartphone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BUEHNE, type CodeDatei, type Sektion, type StilId } from "./daten";
import KopierKnopf from "./KopierKnopf";
import { StilSchalter } from "./Sammlung";
import Vorschau from "./Vorschau";

/* Einzelseite: oben die große Bühne mit Stil, Laptop oder Handy und Neustart, darunter der Code.
   Der Code wird erst geladen, wenn sein Reiter offen ist. Der Reiter „Stil“ zeigt den Stil, der gerade läuft. */
export default function Werkbank({ s, teile, stile }: { s: Pick<Sektion, "name" | "titel" | "format" | "fenster" | "y" | "bilder" | "dateien">; teile: CodeDatei[]; stile: CodeDatei[] }) {
  const [stil, setStil] = useState<StilId>("papier");
  const [handy, setHandy] = useState(false);
  const [runde, setRunde] = useState(0);
  const laptop: [number, number] = s.format === "element" ? s.fenster : [1470, 770];
  const fenster: [number, number] = handy ? [390, 760] : laptop;

  const reiter = [...s.dateien, ...teile, stile.find((d) => d.pfad.endsWith(`/${stil}.css`)) ?? stile[0]];
  const [offen, setOffen] = useState(0);
  const datei = reiter[offen];
  const [code, setCode] = useState<Record<string, string>>({});
  const feld = useRef<HTMLElement>(null);
  useEffect(() => {
    if (code[datei.url] !== undefined) return;
    let aus = false;
    fetch(datei.url)
      .then((a) => (a.ok ? a.text() : Promise.reject()))
      .then((html) => !aus && setCode((c) => ({ ...c, [datei.url]: html })))
      .catch(() => !aus && setCode((c) => ({ ...c, [datei.url]: "" })));
    return () => {
      aus = true;
    };
  }, [datei.url, code]);
  const html = code[datei.url];
  const name = (d: CodeDatei) => d.pfad.split("/").pop();

  return (
    <div className="cb-werkbank">
      <div className="cb-werkbank-leiste">
        <StilSchalter stil={stil} setStil={setStil} />
        <div className="cb-werkzeuge">
          <button type="button" className="cb-werkzeug" aria-pressed={!handy} onClick={() => setHandy(false)}>
            <Laptop aria-hidden size={17} /> Laptop
          </button>
          <button type="button" className="cb-werkzeug" aria-pressed={handy} onClick={() => setHandy(true)}>
            <Smartphone aria-hidden size={17} /> Handy
          </button>
          <button type="button" className="cb-werkzeug" onClick={() => setRunde((r) => r + 1)}>
            <RotateCcw aria-hidden size={17} /> Neu abspielen
          </button>
          <a className="cb-werkzeug" href={`${BUEHNE}/${s.name}.html?stil=${stil}`} target="_blank" rel="noopener">
            <ExternalLink aria-hidden size={17} /> Eigenes Fenster
          </a>
        </div>
      </div>
      <div className={`cb-werkbank-tisch ${handy ? "ist-handy" : ""}`}>
        <Vorschau key={`${handy}-${runde}`} name={s.name} titel={s.titel} stil={stil} fenster={fenster} y={handy ? 0 : s.y} bedienbar eilig />
      </div>
      <p className="cb-hinweis">Die Vorschau ist echt: Fahr mit der Maus darüber, klick und scroll darin. So verhält sich der Baustein auch auf deiner Seite.</p>

      <div id="code" className="cb-code">
        <div className="cb-code-kopf">
          <div className="cb-tabs" role="tablist" aria-label="Dateien">
            {reiter.map((d, i) => (
              <button key={d.pfad} type="button" role="tab" aria-selected={offen === i} onClick={() => setOffen(i)} className="cb-tab">
                {name(d)}
              </button>
            ))}
          </div>
          <KopierKnopf holen={() => feld.current?.textContent ?? ""} wort="Code kopieren" />
        </div>
        <pre tabIndex={0} aria-label={`Code von ${name(datei)}`}>
          {html === undefined ? (
            <code>Der Code lädt …</code>
          ) : html ? (
            // Eigene Dateien von derselben Adresse, beim Export mit Pygments eingefärbt (Code darin ist maskiert).
            <code ref={feld} dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <code>Der Code ließ sich nicht laden. Im Paket ist er vollständig drin.</code>
          )}
        </pre>
        <div className="cb-code-fuss">
          <span>{datei.pfad}</span>
          <span>{datei.zeilen} Zeilen</span>
        </div>
      </div>
    </div>
  );
}
