import type { Metadata } from "next";
import WerkstattReise from "@/components/webkurs/WerkstattReise";
import WerkstattVerbindungen from "@/components/webkurs/WerkstattVerbindungen";
import { WerkstattKurs, WerkstattFragen } from "@/components/webkurs/WerkstattInhalte";
import Warteliste from "@/components/webkurs/Warteliste";
import { ANTWORT, FRAGEN, KURS_NAME, KURS_PFAD, SCHICHTEN, SEITEN_BESCHREIBUNG, SEITEN_TITEL, WEBKURS_LIVE_ZEIT, WEBKURS_PREIS, WEBKURS_MAX_TEILNEHMER } from "@/components/webkurs/daten";
import "@/components/webkurs/werkstatt.css";
import "@/components/webkurs/werkstatt-zukunft.css";

/* Drei zusammenhängende Szenen führen in die ruhige Kursseite.
   Der Kurs ist angekündigt; Termin und Buchung sind noch nicht geöffnet. */

const SEITE = `https://sabala-mentoring.com${KURS_PFAD}`;

export const metadata: Metadata = {
  title: { absolute: `${SEITEN_TITEL} · Sabala Mentoring` },
  description: SEITEN_BESCHREIBUNG,
  alternates: { canonical: KURS_PFAD },
  openGraph: {
    title: SEITEN_TITEL,
    description: SEITEN_BESCHREIBUNG,
    url: KURS_PFAD,
    type: "website",
    locale: "de_DE",
    siteName: "Sabala Mentoring",
    images: [{ url: "/akademie/webkurs/werkstatt/closed.png", width: 1672, height: 941, alt: `Die schwebende Werkstatt · ${KURS_NAME}` }],
  },
  twitter: { card: "summary_large_image", title: SEITEN_TITEL, description: SEITEN_BESCHREIBUNG, images: ["/akademie/webkurs/werkstatt/closed.png"] },
};

/* Maschinenlesbare Angaben: der Kurs mit Preis und Gruppengröße und die Fragen.
   Einen Termin gibt es noch nicht, darum steht keiner drin. Organisation und Person stehen schon im Layout. */
function angaben() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${SEITE}#kurs`,
        name: KURS_NAME,
        description: ANTWORT,
        url: SEITE,
        inLanguage: "de-DE",
        teaches: SCHICHTEN.map((s) => s.name),
        provider: { "@id": "https://sabala-mentoring.com/#organization" },
        offers: {
          "@type": "Offer",
          price: WEBKURS_PREIS,
          priceCurrency: "EUR",
          priceSpecification: { "@type": "PriceSpecification", price: WEBKURS_PREIS, priceCurrency: "EUR", valueAddedTaxIncluded: false },
          category: "Paid",
          url: SEITE,
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Online",
          courseWorkload: WEBKURS_LIVE_ZEIT,
          maximumAttendeeCapacity: WEBKURS_MAX_TEILNEHMER,
          instructor: { "@id": "https://sabala-mentoring.com/#ilja" },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SEITE}#fragen`,
        mainEntity: FRAGEN.map(([frage, antwort]) => ({ "@type": "Question", name: frage, acceptedAnswer: { "@type": "Answer", text: antwort } })),
      },
    ],
  };
}

export default function WebkursPage() {
  return (
    <div className="ww-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(angaben()).replace(/</g, "\\u003c") }} />
      <WerkstattReise />
      <WerkstattKurs />
      <WerkstattVerbindungen />
      <div className="wk ww-anmeldung"><Warteliste kompakt /></div>
      <WerkstattFragen />
    </div>
  );
}
