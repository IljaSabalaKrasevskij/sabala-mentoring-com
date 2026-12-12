import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import Bewertung from "@/components/bewertung/Bewertung";
// ponytail: gleiche Gestaltung wie die Umfrage (u-Klassen). Fliegt die Umfrage einmal raus, umfrage.css hierher mitnehmen.
import "@/components/umfrage/umfrage.css";

/* Bewertung des Second-Brain-Kurses. Der Link kommt nur per Mail an die Teilnehmenden, darum kein Eintrag bei Google. */

const serif = Source_Serif_4({ subsets: ["latin"], axes: ["opsz"], variable: "--font-source-serif", display: "swap" });

export const metadata: Metadata = {
  title: "Deine Bewertung: Second-Brain-Kurs",
  description: "Rund drei Minuten: Wie war der Second-Brain-Kurs für dich?",
  alternates: { canonical: "/bewertung" },
  robots: { index: false, follow: false },
};

export default function BewertungPage() {
  return (
    <div className={`u-seite ${serif.variable}`}>
      <Bewertung />
    </div>
  );
}
