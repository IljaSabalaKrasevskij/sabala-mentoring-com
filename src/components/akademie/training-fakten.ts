import { BERATUNG_PREIS, KURS_PREIS, formatShortDate, sessionZeiten, type Cohort } from "./cohorts";
import { WEBKURS_MAX_TEILNEHMER, WEBKURS_PREIS_TEXT } from "../webkurs/daten";
import { PREIS_MONAT, PREIS_DREI } from "../../app/sparringsraum/daten";
import { WORKSHOP_START } from "../../app/weihnachtsvideo/daten";

export type TrainingFakt = { wert: string; detail?: string };
export type TrainingInfo = {
  name: string;
  teilnehmer: TrainingFakt;
  start: TrainingFakt;
  dauer: TrainingFakt;
  preis: TrainingFakt;
  einstieg: TrainingFakt;
  voraussetzung: TrainingFakt;
};

// Teilnehmergrenzen von Ilja am 14.12.2026 bestätigt.
const ohneGrenze = { wert: "Keine feste Grenze", detail: "Teilnehmerzahl aktuell unbegrenzt." };
const netto = "netto zzgl. MwSt.";

export function secondBrainFakten(lauf?: Cohort): TrainingInfo {
  const tage = lauf ? (Date.parse(lauf.sessions.at(-1)!.date) - Date.parse(lauf.start)) / 86_400_000 : undefined;
  const minuten = lauf?.sessions.reduce((summe, s) => {
    const { start, ende } = sessionZeiten(s);
    return summe + (Date.parse(ende) - Date.parse(start)) / 60_000;
  }, 0);
  return {
    name: "Claude Code Kickstarter",
    teilnehmer: { wert: `Maximal ${lauf?.capacity ?? 6}`, detail: "Teilnehmer pro Gruppe" },
    start: { wert: lauf ? formatShortDate(lauf.start) : "Termin folgt", detail: lauf ? "Live per Zoom" : "Über die Warteliste erfahren" },
    dauer: { wert: tage ? (tage % 7 === 0 ? `${tage / 7} Wochen` : `${tage} Tage`) : "3 Live-Termine", detail: minuten ? `${minuten / 60} Stunden live: 2 Workshops + 1 Fragestunde` : "2 Workshops + 1 Fragestunde" },
    preis: { wert: `${KURS_PREIS} €`, detail: netto },
    einstieg: { wert: "Einstieg in Claude Code", detail: "Keine Programmierkenntnisse nötig." },
    voraussetzung: { wert: "Rechner + Claude-Code-Zugang", detail: "Eigene Aufgabe mitbringen und Vorbereitung vor Workshop 1 durchgehen. Softwarekosten kommen hinzu." },
  };
}

export const webkursFakten: TrainingInfo = {
  name: "Webseiten bauen mit Claude Code",
  teilnehmer: { wert: `Maximal ${WEBKURS_MAX_TEILNEHMER}`, detail: "Teilnehmer pro Gruppe" },
  start: { wert: "Termin folgt", detail: "Unverbindliche Warteliste" },
  dauer: { wert: "6 Wochen", detail: "6 × 2 Std. Workshop, 5 Fragestunden, 1 Einzelstunde + Technik-Check" },
  preis: { wert: WEBKURS_PREIS_TEXT, detail: netto },
  einstieg: { wert: "Erste Claude-Code-Erfahrung", detail: "Keine Programmierkenntnisse nötig." },
  voraussetzung: { wert: "Claude Code + eigenes Webprojekt", detail: "Auf deinem Rechner eingerichtet, mit bezahltem Claude-Zugang. Software und Hosting kommen hinzu." },
};

export function sparringsraumFakten(naechsterTermin: string): TrainingInfo {
  return {
    name: "KI-Sparringsraum",
    teilnehmer: ohneGrenze,
    start: { wert: naechsterTermin, detail: naechsterTermin === "Termine folgen" ? "Weitere Termine werden angekündigt." : "Freitags, 15–16:15 Uhr (Deutschland)" },
    dauer: { wert: "2 × 75 Min. pro Monat", detail: "Live per Zoom, mit Aufzeichnung" },
    preis: { wert: `${PREIS_MONAT} €/Monat`, detail: `${netto} · Bei 3 Monaten: ${PREIS_DREI} €/Monat, insgesamt ${PREIS_DREI * 3} € netto.` },
    einstieg: { wert: "Du arbeitest schon mit KI", detail: "Claude Code und Codex willkommen." },
    voraussetzung: { wert: "Deine Frage oder dein Projekt", detail: "Zum Zuhören kein bezahlter KI-Zugang nötig. Zum Mitbauen ein passender Zugang zum jeweiligen Werkzeug." },
  };
}

export function weihnachtsFakten(preis: number, vorbei: boolean): TrainingInfo {
  return {
    name: "Weihnachtsgruß als Video",
    teilnehmer: ohneGrenze,
    start: { wert: vorbei ? "Workshop beendet" : formatShortDate(WORKSHOP_START.slice(0, 10)), detail: vorbei ? "Weitere Termine sind noch offen." : "16–18 Uhr, deutsche Zeit (MEZ)" },
    dauer: { wert: "2 Stunden live", detail: "+ freiwilliger Technik-Check am Vortag (30 Min.)" },
    preis: { wert: `${preis} €`, detail: netto },
    einstieg: { wert: "Einstieg mit Vorbereitung", detail: "Keine Schnitt- oder Programmierkenntnisse nötig." },
    voraussetzung: { wert: "Rechner + Claude Code", detail: "Vorab einrichten. Claude Pro oder höher und Suno Pro; je nach Video weitere Toolkosten." },
  };
}

export const beratungFakten: TrainingInfo = {
  name: "Persönliche KI-Beratung",
  teilnehmer: { wert: "1 Person", detail: "Nur du und dein Anliegen" },
  start: { wert: "Nach Vereinbarung", detail: "Persönlicher Videotermin" },
  dauer: { wert: "60 Minuten", detail: "Gemeinsam an deinem Bildschirm" },
  preis: { wert: `${BERATUNG_PREIS} €`, detail: `Einführungspreis, ${netto}` },
  einstieg: { wert: "Alle Erfahrungsstufen", detail: "Auch für deinen ersten Einstieg." },
  voraussetzung: { wert: "Eine konkrete Frage", detail: "Rechner und Internet. Welche Werkzeuge du brauchst, hängt von deinem Anliegen ab." },
};
