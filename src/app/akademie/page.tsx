import type { Metadata } from "next";
import WorkshopHeader from "@/components/akademie/WorkshopHeader";
import MemoryDemo from "@/components/akademie/MemoryDemo";
import BeforeAfter from "@/components/akademie/BeforeAfter";
import Sessions from "@/components/akademie/Sessions";
import Werkzeuge from "@/components/akademie/Werkzeuge";
import BonusMaterial from "@/components/akademie/BonusMaterial";
import Qualify from "@/components/akademie/Qualify";
import AboutIlja from "@/components/akademie/AboutIlja";
import BonusWahl from "@/components/akademie/BonusWahl";
import Termine from "@/components/akademie/Termine";
import Faq from "@/components/akademie/Faq";
import PlatzLeiste from "@/components/akademie/PlatzLeiste";
import { type Cohort, KURS_PREIS, aktuellerLauf, formatShortDate, offeneLaeufe, sessionZeiten } from "@/components/akademie/cohorts";
import { fragen } from "@/components/akademie/fragen";
import { WERKZEUGE } from "@/components/akademie/ablauf";

const SEITE = "https://sabala-mentoring.com/akademie";
const KURS = "Second Brain mit Claude Code: Setup, Skills und eigene Projekte";
const KURZ = "Zwei Live-Workshops mit je drei Stunden plus eine Stunde Q&A: Claude Code einrichten, dein Second Brain aufbauen und Skills auf eigene Projekte anwenden.";

/* Für die Suchergebnisse: unter 160 Zeichen, damit Start, Plätze und Preis nicht abgeschnitten werden.
   Der lange Satz `KURZ` bleibt für die maschinenlesbaren Angaben unten. */
const KURZ_SUCHE = "Claude Code einrichten, Second Brain aufbauen und Skills nutzen.";

/* Titel und Beschreibung hängen am buchbaren Lauf, deshalb eine Funktion: Sie läuft bei jedem Neubau mit. */
export function generateMetadata(): Metadata {
  const lauf = aktuellerLauf();
  /* Mit dem Zusatz „ · Sabala Studios“ aus dem Layout höchstens 60 Zeichen, sonst schneidet Google den Titel ab. */
  const title = lauf ? `Second Brain für Claude: Kurs ab ${formatShortDate(lauf.start)}` : "Dein Second Brain · Sabala KI Academy";
  const description = lauf
    ? `${KURZ_SUCHE} Start ${formatShortDate(lauf.start)}, ${lauf.capacity} Plätze, ${KURS_PREIS} € netto.`
    : `${KURZ_SUCHE} Live per Zoom, ${KURS_PREIS} € netto.`;
  return {
    title,
    description,
    alternates: { canonical: "/akademie" },
    openGraph: {
      title,
      description,
      url: "/akademie",
      type: "website",
      locale: "de_DE",
      siteName: "Sabala Studios",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Sabala Academy · Dein Second Brain" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  };
}

/* Stündlich neu bauen: Nach dem Beginn von Workshop 1 fällt der Lauf heraus, die Seite zeigt dann die Warteliste. */
export const revalidate = 3600;

/* Maschinenlesbare Angaben: der Kurs, sein nächster Lauf als Termin und die Fragen.
   Damit finden Google und KI-Suchen Datum, Preis und Antworten, ohne die Seite zu deuten.
   Organisation und Person stehen schon im Layout, hier wird nur auf ihre Kennung verwiesen. */
function angaben(cohort?: Cohort) {
  const zeiten = cohort?.sessions.map(sessionZeiten);
  const lauf = cohort &&
    zeiten && {
      start: zeiten[0].start,
      ende: zeiten[zeiten.length - 1].ende,
      angebot: {
        "@type": "Offer",
        price: KURS_PREIS,
        priceCurrency: "EUR",
        priceSpecification: { "@type": "PriceSpecification", price: KURS_PREIS, priceCurrency: "EUR", valueAddedTaxIncluded: false },
        availability: `https://schema.org/${cohort.status === "ausgebucht" ? "SoldOut" : cohort.status === "fast voll" ? "LimitedAvailability" : "InStock"}`,
        category: "Paid",
        url: SEITE,
      },
    };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${SEITE}#kurs`,
        name: KURS,
        description: KURZ,
        url: SEITE,
        inLanguage: "de-DE",
        teaches: WERKZEUGE.map((w) => `${w.name} (${w.zusatz})`),
        provider: { "@id": "https://sabala-mentoring.com/#organization" },
        ...(lauf && {
          offers: lauf.angebot,
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Online",
            courseWorkload: "PT7H",
            startDate: lauf.start,
            endDate: lauf.ende,
            instructor: { "@id": "https://sabala-mentoring.com/#ilja" },
          },
        }),
      },
      ...(lauf && cohort
        ? [
            {
              "@type": "Event",
              "@id": `${SEITE}#termin`,
              name: `Dein Second Brain: Live-Kurs ab ${formatShortDate(cohort.start)}`,
              description: KURZ,
              startDate: lauf.start,
              endDate: lauf.ende,
              eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
              eventStatus: "https://schema.org/EventScheduled",
              location: { "@type": "VirtualLocation", url: SEITE },
              image: "https://sabala-mentoring.com/og-image.jpg",
              maximumAttendeeCapacity: cohort.capacity,
              organizer: { "@id": "https://sabala-mentoring.com/#organization" },
              performer: { "@id": "https://sabala-mentoring.com/#ilja" },
              offers: lauf.angebot,
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        "@id": `${SEITE}#fragen`,
        mainEntity: fragen(cohort).map(([frage, antwort]) => ({ "@type": "Question", name: frage, acceptedAnswer: { "@type": "Answer", text: antwort } })),
      },
    ],
  };
}

export default function AkademiePage() {
  const laeufe = offeneLaeufe();
  const lauf = laeufe[0];
  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(angaben(lauf)).replace(/</g, "\\u003c") }} />
      <WorkshopHeader lauf={lauf} />
      <MemoryDemo hell />
      <BeforeAfter />
      <Sessions lauf={lauf} />
      <Werkzeuge />
      <BonusMaterial />
      <Qualify lauf={lauf} />
      <AboutIlja />
      <BonusWahl />
      <Termine laeufe={laeufe} />
      <section className="bg-cream px-6 py-16 text-deep"><div className="mx-auto max-w-3xl"><p className="font-mono text-sm uppercase tracking-widest">Nach dem Kurs</p><h2 className="mt-4 font-serif text-3xl">Dein Projekt geht weiter.</h2><p className="mt-4 text-lg leading-relaxed">Im Sparringsraum für Claude-Code-Projekte bringst du deine nächsten Schritte, Fragen und Ergebnisse mit. Wir schauen gemeinsam darauf und arbeiten weiter. Das ist ein separates Folgeangebot; du entscheidest nach dem Kurs, ob es für dich passt.</p><a className="mt-6 inline-block font-semibold underline underline-offset-4" href="/sparringsraum">Den Sparringsraum kennenlernen</a></div></section>
      <Faq lauf={lauf} />
      <PlatzLeiste lauf={lauf} />
    </main>
  );
}
