import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import Umfrage from "@/components/umfrage/Umfrage";
import { UMFRAGE, umfrageLaeuft } from "@/components/umfrage/fragen";
import { UMFRAGE_EN } from "@/components/umfrage/fragen.en";
import "@/components/umfrage/umfrage.css";

/* Umfrage „KI im Business-Alltag 2027“ mit Gewinnspiel. Deutsch, mit ?lang=en Englisch.
   ?von=newsletter|linkedin|instagram|akademie sagt, woher jemand kommt. ?k=1 aus alten Kunden-Mails heißt „kunde“.
   Nach dem 17.1.2027 steht hier nur noch der Dank. Kein Eintrag bei Google: Die Seite lebt sechs Wochen. */

/* Sprachnachrichten gehen an die Annahme-Stelle vorschau-feedback (Projekt umfrage-2027, nur Herkunft sabala-mentoring.com).
   Der Einsende-Schlüssel steht in Vercel (UMFRAGE_ANNAHME_SCHLUESSEL), nicht im öffentlichen Repo. Ohne ihn kein Mikrofon. */
const SCHLUESSEL = process.env.UMFRAGE_ANNAHME_SCHLUESSEL ?? "";
const ANNAHME = /^[a-z0-9]{24,40}$/.test(SCHLUESSEL) ? `https://vorschau-feedback.vercel.app/api/fb?p=${SCHLUESSEL}` : "";

const serif = Source_Serif_4({ subsets: ["latin"], axes: ["opsz"], variable: "--font-source-serif", display: "swap" });

type Suche = Promise<{ lang?: string; von?: string; k?: string }>;

const TEXTE = {
  de: {
    title: `Umfrage: ${UMFRAGE.titel}`,
    teilen: `Umfrage mit Gewinnspiel: ${UMFRAGE.titel}`,
    description: "Rund fünf Minuten: Wie nutzt du KI im Business, und was willst du 2027 lernen? Unter allen Teilnehmenden verlose ich Akademie-Gutscheine über 150, 50 und 25 €.",
    vorbei: "Die Umfrage ist beendet.",
    dank: "Danke an alle, die mitgemacht haben! Wer einen Gutschein gewonnen hat, bekommt eine Mail von mir.",
    weiter: "Zur KI-Akademie",
  },
  en: {
    title: `Survey: ${UMFRAGE_EN.titel}`,
    teilen: `Survey with prize draw: ${UMFRAGE_EN.titel}`,
    description: "About five minutes: how do you use AI in your business, and what do you want to learn in 2027? Win academy vouchers worth €150, €50 and €25.",
    vorbei: "The survey has ended.",
    dank: "Thank you to everyone who took part! If you won a voucher, you’ll get an email from me.",
    weiter: "To the AI Academy",
  },
};

export async function generateMetadata({ searchParams }: { searchParams: Suche }): Promise<Metadata> {
  const t = TEXTE[(await searchParams).lang === "en" ? "en" : "de"];
  const bild = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Ilja Krasevskij am Laptop. Sabala Studios." };
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: "/umfrage" },
    robots: { index: false, follow: true },
    openGraph: { title: t.teilen, description: t.description, url: "/umfrage", type: "website", siteName: "Sabala Studios", images: [bild] },
    twitter: { card: "summary_large_image", title: t.teilen, description: t.description, images: [bild.url] },
  };
}

export default async function UmfragePage({ searchParams }: { searchParams: Suche }) {
  const { lang, von, k } = await searchParams;
  const sprache = lang === "en" ? "en" : "de";
  const t = TEXTE[sprache];
  return (
    <div className={`u-seite ${serif.variable}`}>
      {umfrageLaeuft() ? (
        <Umfrage start={sprache} von={k ? "kunde" : (von ?? "direkt")} annahme={ANNAHME} />
      ) : (
        <div className="u-vorbei" lang={sprache}>
          <h1 className="u-titel">{t.vorbei}</h1>
          <p className="u-lead">{t.dank}</p>
          <Link className="u-knopf u-knopf-voll" href="/akademie-hub">{t.weiter}</Link>
        </div>
      )}
    </div>
  );
}
