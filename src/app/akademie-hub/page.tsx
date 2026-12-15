import type { Metadata } from "next";
import AkademieUebersicht from "@/components/akademie/AkademieUebersicht";
import { aktuellerLauf } from "@/components/akademie/cohorts";
import { FRAGEN, ohneLinks } from "@/components/akademie/hub-fragen";
import { KURS_NAME as WEBKURS_NAME } from "@/components/webkurs/daten";
import UmfrageFenster from "@/app/umfrage/Fenster";
import { umfrageLaeuft } from "@/components/umfrage/fragen";

const title = "KI-Kurse live: KI verstehen und anwenden";
const description = "KI-Kurse und KI-Schulungen live per Zoom: Claude Code Kickstarter, Webseiten-Kurs, KI-Sparringsraum und Beratung. Für Selbständige und Teams im B2B.";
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

const SITE = "https://sabala-mentoring.com";
/* Die vier Angebote für Suchmaschinen und KI-Suchen. Preise stehen nur auf den Angebotsseiten, damit es eine Quelle bleibt. */
const ANGEBOTE: [typ: string, name: string, pfad: string, beschreibung: string][] = [
  ["Course", "Claude Code Kickstarter", "/akademie", "Live-Kurs per Zoom: Claude Code gemeinsam einrichten, dein Wissen als Second Brain ordnen und am eigenen Projekt starten."],
  ["Course", WEBKURS_NAME, "/akademie/webseiten-mit-claude-code", "Live-Kurs über sechs Wochen: deine eigene Webseite mit Claude Code bauen, von der Zielgruppe bis zu Hosting, SEO und KI-Suche."],
  ["Service", "KI-Sparringsraum", "/sparringsraum", "Zweimal im Monat live: Fragen aus laufenden KI-Projekten klären, mit Claude Code oder Codex."],
  ["Service", "Beratungsstunde", "/beratung", "Eine Stunde 1:1 per Video zu deiner konkreten Frage rund um KI und Claude Code."],
];
const DATEN = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "KI-Kurse der Sabala KI-Akademie",
      itemListElement: ANGEBOTE.map(([typ, name, pfad, beschreibung], i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": typ, name, description: beschreibung, url: SITE + pfad, inLanguage: "de", provider: { "@id": `${SITE}/#organization` } },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FRAGEN.map(([name, antwort]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text: ohneLinks(antwort) } })),
    },
  ],
};

export default function AkademieHubPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATEN).replace(/</g, "\\u003c") }} />
    <AkademieUebersicht lauf={aktuellerLauf()} />{umfrageLaeuft() && <UmfrageFenster />}
  </>;
}
