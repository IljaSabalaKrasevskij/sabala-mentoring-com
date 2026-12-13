"use client";

import Image from "next/image";
import { useId, useState } from "react";

const WELTEN = [
  { bild: "bildwelt", name: "Eine eigene Bildsprache.", text: "Du entwickelst passende Motive und setzt sie in deine Seite ein. Farben, Licht und Perspektive stimmen wir auf dein Angebot ab.", alt: "Goldene Bänder verbinden schwebende Glasrahmen mit imaginären Landschaften." },
  { bild: "bewegung", name: "Bewegung mit einer Aufgabe.", text: "Du nutzt Übergänge und Scroll-Effekte, um Inhalte zu verbinden. Besucher können deiner Geschichte folgen.", alt: "Eine kinetische Skulptur mit goldenen Umlaufbahnen und leuchtendem Kern." },
  { bild: "aufbau", name: "Inhalte zum Entdecken.", text: "Du baust Galerien, Karten und aufklappbare Bereiche. Dabei bleiben Texte lesbar und die Bedienung auch am Handy verständlich.", alt: "Sechs gläserne Architekturebenen schweben entlang einer leuchtenden goldenen Achse." },
];

export default function WerkstattGalerie() {
  const [aktiv, setAktiv] = useState(0);
  const id = useId();
  return <div className="ww-akkordeon" data-ww-leben aria-label="Drei Bildwelten entdecken">
    {WELTEN.map((welt, i) => <button key={welt.bild} type="button" className={`ww-akkordeon-bild${aktiv === i ? " ww-akkordeon-aktiv" : ""}`} aria-label={`Bildwelt: ${welt.name}`} aria-expanded={aktiv === i} aria-controls={`${id}-${i}`} onClick={() => setAktiv(i)}>
      <Image src={`/akademie/webkurs/holo/${welt.bild}.png`} alt={welt.alt} fill sizes="(max-width: 700px) 100vw, 75vw" />
      <span className="ww-akkordeon-licht" aria-hidden="true" />
      <span className="ww-akkordeon-nummer">0{i + 1}<i aria-hidden="true">↗</i></span>
      <span className="ww-akkordeon-text"><strong>{welt.name}</strong><span id={`${id}-${i}`} hidden={aktiv !== i}>{welt.text}</span></span>
    </button>)}
  </div>;
}
