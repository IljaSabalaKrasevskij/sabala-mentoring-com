import type { Metadata } from "next";
import AkademieUebersicht from "@/components/akademie/AkademieUebersicht";
import { aktuellerLauf } from "@/components/akademie/cohorts";
import UmfrageFenster from "@/app/umfrage/Fenster";
import { umfrageLaeuft } from "@/components/umfrage/fragen";

const title = "KI-Akademie: KI verstehen und eigene Ideen umsetzen";
const description = "KI-Kompetenz für Selbständige und Teams: Claude Code Kickstarter, Webseiten-Kurs, KI-Sparringsraum und persönliche Beratung. Live lernen am eigenen Projekt.";
export const metadata: Metadata = {
    title: { absolute: `${title} · Sabala Mentoring` },
    description,
    alternates: { canonical: "/akademie-hub" },
    openGraph: {
      title,
      description,
      url: "/akademie-hub",
      type: "website",
      locale: "de_DE",
      siteName: "Sabala Mentoring",
      images: [{ url: "/akademie/bibliothek-raum-2026.webp", width: 1672, height: 941, alt: "Die Bibliothek der Sabala KI-Akademie" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/akademie/bibliothek-raum-2026.webp"] },
};

/* Stündlich neu: Kurstermine, saisonale Workshops und befristete Preisaktionen. */
export const revalidate = 3600;

export default function AkademieHubPage() {
  return <><AkademieUebersicht lauf={aktuellerLauf()} />{umfrageLaeuft() && <UmfrageFenster />}</>;
}
