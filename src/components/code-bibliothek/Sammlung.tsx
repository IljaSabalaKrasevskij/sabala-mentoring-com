"use client";

import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import { useDeferredValue, useState } from "react";
import { SEITE, STILE, type KartenDaten, type StilId } from "./daten";
import Vorschau from "./Vorschau";

/* Ein Baustein als Karte: oben die Bühne, darunter Nummer, Rubrik, Titel und ein Satz.
   Die ganze Karte ist ein Link (über den Titel gelegt, denn ein iframe darf nicht in einem Link stehen). */
export function Karte({ k, stil }: { k: KartenDaten; stil: StilId }) {
  return (
    <article className="cb-karte">
      <div className={`cb-karte-rahmen ${k.format === "element" ? "cb-karte-rahmen-element" : ""}`}>
        <Vorschau name={k.name} titel={k.titel} stil={stil} bilder={k.bilder} fenster={k.fenster} y={k.y} />
      </div>
      <div className="cb-karte-text">
        <p className="cb-karte-zeile">
          <span className="cb-nr">Nr. {k.nr}</span>
          <span>{k.rubrikName}</span>
          {k.bewegt && (
            <span className="cb-bewegt">
              <Sparkles aria-hidden size={14} strokeWidth={2} /> bewegt
            </span>
          )}
        </p>
        <h3>
          <a href={`${SEITE}/${k.name}`} className="cb-karte-link">
            {k.titel}
          </a>
        </h3>
        <p className="cb-karte-kurz">{k.kurz}.</p>
        <span className="cb-karte-weiter" aria-hidden>
          Ansehen und Code kopieren <ArrowUpRight size={18} strokeWidth={2} />
        </span>
      </div>
    </article>
  );
}

/* Schalter für den Stil aller Vorschauen auf der Seite. */
export function StilSchalter({ stil, setStil }: { stil: StilId; setStil: (s: StilId) => void }) {
  return (
    <div className="cb-stile" role="group" aria-label="Stil der Vorschau">
      <span className="cb-stile-wort">Stil</span>
      {STILE.map((s) => (
        <button key={s.id} type="button" aria-pressed={stil === s.id} onClick={() => setStil(s.id)} className="cb-stil">
          <span aria-hidden className="cb-stil-punkt" style={{ background: `linear-gradient(135deg, ${s.farben[0]} 0 46%, ${s.farben[1]} 46% 72%, ${s.farben[2]} 72%)` }} />
          {s.name}
        </button>
      ))}
    </div>
  );
}

/* Die Sammlung: Suche, Rubriken und Stil für alle Vorschauen, daneben die Karten. */
export default function Sammlung({ karten, rubriken }: { karten: KartenDaten[]; rubriken: { id: string; name: string; anzahl: number }[] }) {
  const [rubrik, setRubrik] = useState("alle");
  const [stil, setStil] = useState<StilId>("papier");
  const [suche, setSuche] = useState("");
  const worte = useDeferredValue(suche).toLowerCase().split(/\s+/).filter(Boolean);
  const sichtbar = karten.filter((k) => (rubrik === "alle" || k.rubrik === rubrik) && worte.every((w) => k.suche.includes(w)));
  const knopf = (id: string, name: string, anzahl: number) => (
    <button key={id} type="button" aria-pressed={rubrik === id} onClick={() => setRubrik(id)} className="cb-rubrik">
      <span>{name}</span> <span className="cb-rubrik-zahl">{anzahl}</span>
    </button>
  );
  return (
    <div className="cb-sammlung">
      <aside className="cb-seitenleiste">
        <label className="cb-suche">
          <Search aria-hidden size={19} strokeWidth={2} />
          <span className="cb-unsichtbar">Bausteine durchsuchen</span>
          <input type="search" value={suche} onChange={(e) => setSuche(e.target.value)} placeholder="Suchen, etwa Knopf oder 3D" autoComplete="off" />
        </label>
        <div className="cb-rubriken" role="group" aria-label="Nach Rubrik filtern">
          {knopf("alle", "Alle", karten.length)}
          {rubriken.map((r) => knopf(r.id, r.name, r.anzahl))}
        </div>
      </aside>
      <div className="cb-sammlung-inhalt">
        <div className="cb-sammlung-leiste">
          <p aria-live="polite" className="cb-treffer">
            {sichtbar.length === karten.length ? `${karten.length} Bausteine` : `${sichtbar.length} von ${karten.length} Bausteinen`}
          </p>
          <StilSchalter stil={stil} setStil={setStil} />
        </div>
        {sichtbar.length ? (
          <div className="cb-raster">
            {sichtbar.map((k) => (
              <Karte key={k.name} k={k} stil={stil} />
            ))}
          </div>
        ) : (
          <p className="cb-leer">
            Dazu gibt es noch keinen Baustein. Versuch ein anderes Wort oder{" "}
            <button type="button" onClick={() => { setSuche(""); setRubrik("alle"); }}>
              zeig wieder alle
            </button>
            .
          </p>
        )}
      </div>
    </div>
  );
}
