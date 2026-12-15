import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowDown, Download } from "lucide-react";
import Einbau, { MitCode } from "@/components/code-bibliothek/Einbau";
import { Karte } from "@/components/code-bibliothek/Sammlung";
import Werkbank from "@/components/code-bibliothek/Werkbank";
import { SEITE, SEKTIONEN, STIL_DATEIEN, TEILE, finde, karte, nummer, paket, rubrikKurz } from "@/components/code-bibliothek/daten";
import "@/components/code-bibliothek/code-bibliothek.css";

type Props = { params: Promise<{ sektion: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return SEKTIONEN.map((s) => ({ sektion: s.name }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = finde((await params).sektion);
  if (!s) return {};
  /* Titel samt „ · Sabala Studios“ höchstens 60 Zeichen. */
  const title = `${s.titel}: freier Baustein`.length <= 43 ? `${s.titel}: freier Baustein` : s.titel;
  // Google zeigt höchstens 160 Zeichen, darum nur ganze Sätze: der Lizenz-Hinweis lang oder kurz, die Technik nur, wenn noch Platz ist.
  const lizenz = [" Live ansehen, Code kopieren, frei nutzen unter MIT-Lizenz.", " Frei nutzen unter MIT-Lizenz."].find((z) => s.kurz.length + 1 + z.length <= 160) ?? "";
  const basis = `${s.kurz}.${lizenz}`;
  const description = basis.length + 29 <= 160 ? `${basis} Für React 19 und Tailwind 4.` : basis;
  const url = `${SEITE}/${s.name}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", locale: "de_DE", siteName: "Sabala Studios", images: [{ url: s.bilder.papier, alt: s.titel }] },
    twitter: { card: "summary_large_image", title, description, images: [s.bilder.papier] },
  };
}

export default async function Baustein({ params }: Props) {
  const s = finde((await params).sektion);
  if (!s) notFound();
  /* Drei weitere: erst aus derselben Rubrik, dann die nächsten in der Sammlung. */
  const i = SEKTIONEN.indexOf(s);
  const rest = [...SEKTIONEN.slice(i + 1), ...SEKTIONEN.slice(0, i)];
  const mehr = [...rest.filter((x) => x.rubrik === s.rubrik), ...rest.filter((x) => x.rubrik !== s.rubrik)].slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: s.titel,
    description: s.kurz,
    url: `https://sabala-mentoring.com${SEITE}/${s.name}`,
    programmingLanguage: "TypeScript",
    runtimePlatform: s.technik,
    license: "https://opensource.org/licenses/MIT",
    author: { "@type": "Person", name: "Ilja Krasevskij", url: "https://sabala-mentoring.com/ueber-mich" },
    isPartOf: { "@type": "CollectionPage", name: "Code-Bibliothek", url: `https://sabala-mentoring.com${SEITE}` },
  };
  return (
    <div className="cb-seite">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <section className="cb-detail-kopf">
        <div className="cb-innen">
          <nav aria-label="Brotkrumen" className="cb-krumen">
            <a href={SEITE}>Code-Bibliothek</a>
            <span aria-hidden>/</span>
            <span>{rubrikKurz(s)}</span>
          </nav>
          <div className="cb-detail-raster">
            <div>
              <p className="cb-kicker">
                Nr. {nummer(s.name)} · {rubrikKurz(s)}
              </p>
              <h1>{s.titel}</h1>
              <p className="cb-lead">{s.kurz}.</p>
            </div>
            <div>
              <ul className="cb-merkmale" aria-label="Merkmale">
                <li>{s.technik}</li>
                {s.bewegt && <li>mit Bewegung</li>}
                <li>MIT-Lizenz</li>
                <li>Paket {s.zipKB} KB</li>
              </ul>
              <div className="cb-aktionen">
                <a className="cb-knopf" href={paket(s.name)} download>
                  Paket laden <Download aria-hidden size={20} />
                </a>
                <a className="cb-link" href="#code">
                  Zum Code <ArrowDown aria-hidden size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cb-werkbank-bereich" aria-label="Vorschau und Code">
        <div className="cb-innen">
          <Werkbank s={s} teile={TEILE} stile={STIL_DATEIEN} />
        </div>
      </section>

      <section className="cb-info">
        <div className="cb-innen cb-info-raster">
          <div>
            <h2>Wofür</h2>
            <p>
              <MitCode text={s.wofuer} />
            </p>
          </div>
          <div>
            <h2>Nicht für</h2>
            <ul>
              {s.nichtFuer.map((z) => (
                <li key={z}>
                  <MitCode text={z} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Was du einstellst</h2>
            <ul>
              {s.einbau.map((z) => (
                <li key={z}>
                  <MitCode text={z} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Einbau name={s.name} titel={s.titel} pakete={s.pakete} />

      <section className="cb-mehr">
        <div className="cb-innen">
          <p className="cb-kicker">Weiter stöbern</p>
          <h2>Mehr aus der Sammlung</h2>
          <div className="cb-raster">
            {mehr.map((x) => (
              <Karte key={x.name} k={karte(x)} stil="papier" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
