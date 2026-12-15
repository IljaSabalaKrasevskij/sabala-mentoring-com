import roh from "./sektionen.json";

/* Die offene Code-Bibliothek (seit Dezember 2026). sektionen.json, die Bühnen, Vorschaubilder, der eingefärbte
   Code und die Pakete unter public/code-bibliothek entstehen in der privaten Sektionen-Bibliothek mit
   `python3 webseite.py --nach <ordner>`. Hier nichts von Hand ändern: Der nächste Lauf schreibt alles neu. */

export type StilId = "papier" | "kuehl" | "sand";
export type CodeDatei = { pfad: string; zeilen: number; url: string };
export type Sektion = {
  name: string;
  titel: string;
  kurz: string;
  rubrik: string;
  rubrikName: string;
  schlagworte: string[];
  bewegt: boolean;
  technik: string;
  /* sektion: ein ganzer Abschnitt im Laptop-Fenster. element: ein Knopf oder Effekt in einem kleineren Fenster. */
  format: "sektion" | "element";
  fenster: [number, number];
  y: number;
  wofuer: string;
  nichtFuer: string[];
  einbau: string[];
  bilder: Record<StilId, string>;
  zipKB: number;
  /* npm-Pakete, die der Baustein zusätzlich braucht. */
  pakete: string[];
  dateien: CodeDatei[];
};

const DATEN = roh as unknown as { einbau: string; teile: CodeDatei[]; stile: CodeDatei[]; sektionen: Sektion[] };

export const SEKTIONEN = DATEN.sektionen;
export const TEILE = DATEN.teile;
export const STIL_DATEIEN = DATEN.stile;
/* Die drei CSS-Zeilen aus der Anleitung im Paket, mit dem Stil Papier. */
export const EINBAU_CSS = DATEN.einbau;

export const SEITE = "/code-bibliothek";
export const BUEHNE = "/code-bibliothek/buehne";
export const paket = (name: string) => `/code-bibliothek/pakete/${name}.zip`;

/* Die drei neutralen Stile, je mit Grund, Akzent und Gegenfarbe für den Farbpunkt im Schalter. */
export const STILE: { id: StilId; name: string; farben: [string, string, string] }[] = [
  { id: "papier", name: "Papier", farben: ["#f6f3ec", "#2f6b4f", "#14201b"] },
  { id: "kuehl", name: "Kühl", farben: ["#0b1220", "#2563eb", "#f4f7fb"] },
  { id: "sand", name: "Sand", farben: ["#fbf5ec", "#b84a26", "#2b1d16"] },
];

export const finde = (name: string) => SEKTIONEN.find((s) => s.name === name);
export const nummer = (name: string) => String(SEKTIONEN.findIndex((s) => s.name === name) + 1).padStart(2, "0");
export const rubrikKurz = (s: Pick<Sektion, "rubrikName">) => s.rubrikName.replace(/ \(.*\)$/, "");

/* Rubriken in der Reihenfolge der Sammlung, je mit Anzahl. */
export function rubriken() {
  const zaehler = new Map<string, { name: string; anzahl: number }>();
  for (const s of SEKTIONEN) {
    const r = zaehler.get(s.rubrik) ?? { name: rubrikKurz(s), anzahl: 0 };
    r.anzahl++;
    zaehler.set(s.rubrik, r);
  }
  return [...zaehler].map(([id, r]) => ({ id, ...r })).sort((a, b) => b.anzahl - a.anzahl || a.name.localeCompare(b.name, "de"));
}

export type KartenDaten = Pick<Sektion, "name" | "titel" | "kurz" | "rubrik" | "bewegt" | "fenster" | "y" | "bilder" | "format"> & {
  nr: string;
  rubrikName: string;
  /* Kleingeschrieben: Titel, Satz, Rubrik und Schlagworte, für die Suche. */
  suche: string;
};

export const karte = (s: Sektion): KartenDaten => ({
  name: s.name,
  titel: s.titel,
  kurz: s.kurz,
  rubrik: s.rubrik,
  rubrikName: rubrikKurz(s),
  bewegt: s.bewegt,
  fenster: s.fenster,
  y: s.y,
  bilder: s.bilder,
  format: s.format,
  nr: nummer(s.name),
  suche: [s.titel, s.kurz, s.rubrikName, ...s.schlagworte].join(" ").toLowerCase(),
});
