import { UsersRound, CalendarDays, Clock3, Euro, Signal, ListChecks } from "lucide-react";
import type { TrainingInfo } from "./training-fakten";
import styles from "./training-fakten.module.css";

const FELDER = [
  { feld: "teilnehmer", titel: "Teilnehmer maximal", Icon: UsersRound },
  { feld: "start", titel: "Nächster Start", Icon: CalendarDays },
  { feld: "dauer", titel: "Dauer & Live-Zeit", Icon: Clock3 },
  { feld: "preis", titel: "Preis", Icon: Euro },
  { feld: "einstieg", titel: "Dein Einstieg", Icon: Signal },
  { feld: "voraussetzung", titel: "Das brauchst du", Icon: ListChecks },
] as const;

/** Icons ergänzen die Beschriftung. Alle Angaben sind ohne Hover und auch ohne JS lesbar. */
export default function TrainingFakten({ angebot, dunkel = false, kompakt = false }: { angebot: TrainingInfo; dunkel?: boolean; kompakt?: boolean }) {
  return <div className={`${styles.fakten} ${dunkel ? styles.dunkel : ""} ${kompakt ? styles.kompakt : ""}`}>
    <dl className={styles.raster} aria-label={`Kursinfos: ${angebot.name}`}>
      {FELDER.map(({ feld, titel, Icon }) => <div className={styles.fakt} key={feld} data-fakt={feld}>
        <dt><Icon aria-hidden="true" size={22} strokeWidth={1.6} /><span>{titel}</span></dt>
        <dd><strong>{angebot[feld].wert}</strong>{angebot[feld].detail && <span>{angebot[feld].detail}</span>}</dd>
      </div>)}
    </dl>
  </div>;
}
