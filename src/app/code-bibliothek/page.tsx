import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Copy, Eye, ShieldCheck } from "lucide-react";
import Einbau from "@/components/code-bibliothek/Einbau";
import Sammlung from "@/components/code-bibliothek/Sammlung";
import { SEITE, SEKTIONEN, karte, rubriken } from "@/components/code-bibliothek/daten";
import "@/components/code-bibliothek/code-bibliothek.css";

/* Titel samt Vorlage „ · Sabala Studios“ höchstens 60 Zeichen, Beschreibung höchstens 160. */
const ANZAHL = SEKTIONEN.length;

/* Zwölf Fächer im Setzkasten: ganze Abschnitte, dazu schräg verteilt drei kleine Elemente wie Knöpfe. */
const ABSCHNITTE = SEKTIONEN.filter((s) => s.format === "sektion");
const ELEMENTE = SEKTIONEN.filter((s) => s.format === "element");
const FAECHER = Array.from({ length: 12 }, (_, i) => ([1, 6, 11].includes(i) ? ELEMENTE.shift() : ABSCHNITTE.shift()) ?? ABSCHNITTE.shift()).flatMap((s) => (s ? [s] : []));
const title = "Code-Bibliothek: freie Webseiten-Bausteine";
const description = `${ANZAHL} Bausteine für deine Webseite: Kopf-Sektionen, Knöpfe, Animationen, ganze Abschnitte. Live ansehen, Code kopieren, frei nutzen (MIT).`;
const BILD = "/code-bibliothek/bilder/og.jpg";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SEITE },
  openGraph: { title, description, url: SEITE, type: "website", locale: "de_DE", siteName: "Sabala Studios", images: [{ url: BILD, width: 1200, height: 630, alt: "Bausteine aus der Code-Bibliothek im Raster" }] },
  twitter: { card: "summary_large_image", title, description, images: [BILD] },
};

const LD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Code-Bibliothek von Sabala Studios",
  description,
  url: `https://sabala-mentoring.com${SEITE}`,
  inLanguage: "de",
  hasPart: SEKTIONEN.map((s) => ({
    "@type": "SoftwareSourceCode",
    name: s.titel,
    description: s.kurz,
    url: `https://sabala-mentoring.com${SEITE}/${s.name}`,
    programmingLanguage: "TypeScript",
    runtimePlatform: "React 19, Tailwind CSS 4",
    license: "https://opensource.org/licenses/MIT",
  })),
};

export default function CodeBibliothek() {
  const karten = SEKTIONEN.map(karte);
  return (
    <div className="cb-seite">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD).replace(/</g, "\\u003c") }} />
      <section className="cb-kopf">
        <div className="cb-innen cb-kopf-raster">
          <div>
            <p className="cb-kicker">Offene Code-Bibliothek · kostenlos · MIT-Lizenz</p>
            <h1>
              Bausteine für deine Webseite. <em>Frei zum Mitnehmen.</em>
            </h1>
            <p className="cb-lead">Kopf-Sektionen, Knöpfe, Bewegung und ganze Abschnitte aus meinen Webseiten, neutral gestaltet. Schau sie dir live an, kopier den Code und bau sie in dein Projekt ein.</p>
            <ul className="cb-nutzen">
              <li>
                <Eye aria-hidden strokeWidth={2} /> Live ansehen, in drei Stilen
              </li>
              <li>
                <Copy aria-hidden strokeWidth={2} /> Code kopieren oder als Paket laden
              </li>
              <li>
                <ShieldCheck aria-hidden strokeWidth={2} /> Frei nutzen, auch in Kundenprojekten
              </li>
            </ul>
            <div className="cb-aktionen">
              <a className="cb-knopf" href="#sammlung">
                Zur Sammlung <ArrowDown aria-hidden size={20} />
              </a>
              <a className="cb-link" href="#einbau">
                So baust du sie ein <ArrowUpRight aria-hidden size={20} />
              </a>
            </div>
          </div>
          <div className="cb-setzkasten" aria-hidden>
            <div className="cb-setzkasten-flaeche">
              {FAECHER.map((s) => (
                <a key={s.name} href={`${SEITE}/${s.name}`} tabIndex={-1} className="cb-fach">
                  {/* Niedrige Dringlichkeit: Sonst lädt React alle Kacheln vorab, und am Handy-Netz kommt die Überschrift erst nach 3 s. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.bilder.papier} alt="" width={1147} height={650} decoding="async" fetchPriority="low" />
                </a>
              ))}
            </div>
            <p className="cb-setzkasten-schild">{ANZAHL} BAUSTEINE · LIVE</p>
          </div>
        </div>
      </section>

      <section id="sammlung" className="cb-sammlung-bereich">
        <div className="cb-innen">
          <div className="cb-sammlung-kopf">
            <div>
              <p className="cb-kicker">Die Sammlung</p>
              <h2>Jeder Baustein läuft live.</h2>
            </div>
            <p>Such nach einem Wort oder wähl eine Rubrik. Oben rechts wechselst du den Stil für alle Vorschauen auf einmal. Ein Klick öffnet Baustein und Code.</p>
          </div>
          <Sammlung karten={karten} rubriken={rubriken()} />
        </div>
      </section>

      <Einbau />

      <section className="cb-schluss">
        <div className="cb-innen cb-schluss-raster">
          <div>
            <p className="cb-kicker">Selbst bauen lernen</p>
            <h2>Solche Bausteine baust du mit KI auch selbst.</h2>
            <p>Im Webseiten-Kurs baust du mit Claude Code eine ganze Webseite, Abschnitt für Abschnitt. Ich zeige dir, wie aus einer Idee ein fertiger Baustein wird, und schaue mit dir auf dein Ergebnis.</p>
          </div>
          <div className="cb-aktionen">
            <a className="cb-knopf" href="/akademie/webseiten-mit-claude-code">
              Zum Webseiten-Kurs <ArrowUpRight aria-hidden size={20} />
            </a>
            <a className="cb-link" href="/blog/webseiten-bausteine-code-bibliothek">
              Anleitung: Bausteine mit KI einbauen <ArrowUpRight aria-hidden size={20} />
            </a>
            <a className="cb-link" href="/akademie-hub">
              Alle Angebote der KI-Akademie <ArrowUpRight aria-hidden size={20} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
