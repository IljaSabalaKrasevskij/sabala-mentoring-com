import Image from "next/image";
import { SCHICHTEN } from "./daten";

const BILDER = ["plan", "aufbau", "bildwelt", "bewegung", "technik", "sichtbarkeit"] as const;
export const HOLO_WELTEN = SCHICHTEN.map((schicht, i) => ({ ...schicht, bild: BILDER[i], titel: schicht.ergebnis }));

/** Separate visual depths; essential curriculum copy stays outside this decoration. */
export function HoloBild({ index }: { index: number }) {
  const welt = HOLO_WELTEN[index];
  return <div className={"ww-holo-parallaxe ww-holo-" + welt.bild}>
    <div className="ww-holo-glas">
      <Image className="ww-holo-ferne" src={"/akademie/webkurs/holo/" + welt.bild + ".png"} alt="" fill sizes="(max-width: 700px) 100vw, 65vw" />
      <div className="ww-holo-vordergrund"><Image src={"/akademie/webkurs/holo/" + welt.bild + ".png"} alt="" fill sizes="(max-width: 700px) 100vw, 65vw" /></div>
      <div className="ww-holo-schatten" /><div className="ww-holo-reflex" />
    </div>
    <div className="ww-holo-rahmen"><i /><i /><i /><i /></div>
    <svg className="ww-holo-orbit" viewBox="0 0 540 320" fill="none" aria-hidden="true">
      <ellipse cx="361" cy="158" rx="135" ry="104" stroke="currentColor" strokeOpacity=".22" strokeDasharray="2 9" />
      <ellipse cx="361" cy="158" rx="148" ry="112" stroke="currentColor" strokeOpacity=".35" strokeDasharray="48 260 70 500" />
      <path d="M26 74V30H120M420 290H514V246" stroke="currentColor" strokeOpacity=".5" />
      <circle cx="361" cy="46" r="3" fill="currentColor" />
    </svg>
    <span className="ww-holo-nummer">0{index + 1}</span>
    <div className="ww-holo-caption"><h3>{welt.titel}</h3></div>
  </div>;
}

export default function WerkstattModell() {
  return <div className="ww-modell-position" aria-hidden="true"><div className="ww-modell-mass"><div className="ww-modell">
    {HOLO_WELTEN.map((welt, i) => <div className="ww-blatt ww-holo-karte" key={welt.bild}><HoloBild index={i} /></div>)}
  </div></div></div>;
}
