import { ScrollReveal } from "@/components/ui/ScrollReveal";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bot, Eye, Layers } from "lucide-react";
import { CountUp } from "@/components/blog/CountUp";
import { BlogSpokes } from "@/components/blog/BlogSpokes";
import { GoldDivider, PullQuote, dropCapClass } from "@/components/blog/BlogProse";
import { BalkenDiagramm } from "@/components/blog/BalkenDiagramm";
import { Kreislauf } from "@/components/blog/Kreislauf";
import bibliothek from "@/components/code-bibliothek/sektionen.json";

/* Artikel „Code-Bibliothek: freie Webseiten-Bausteine“ (16.12.2026, dritter Artikel in Iljas SEO-Reihenfolge, führt zum Webseiten-Kurs).
   Zielt auf „hero section“ (480 Suchen im Monat in Deutschland, Schwierigkeit 9) und „website inspiration“ (720, Schwierigkeit 60),
   dazu „website vorlagen“, „website animation“ und „landingpage vorlage“.
   Entwurf mit allen Quellen: Vault, Blog-Drafts/06_Consideration_Code-Bibliothek-Webseiten-Bausteine.md.
   Jede Zahl wurde am 16.12.2026 an der Quelle nachgelesen, jeder Baustein in der Live-Bibliothek nachgezählt. */

const slug = "webseiten-bausteine-code-bibliothek";
const site = "https://sabala-mentoring.com";
const url = `${site}/blog/${slug}`;
const datePublished = "2026-12-16";

const cover = {
  src: `/blog/${slug}/cover.jpg`,
  alt: "Bleistiftskizze: Zwei Hände stapeln Holzklötze zu einer kleinen Webseite. Auf jedem Klotz ist ein Teil der Seite gezeichnet, vom Kopf mit Knopf bis zu den Karten.",
};

const titel = "Code-Bibliothek: freie Webseiten-Bausteine zum Einbauen";
// Google-Titel mit den beiden Hauptbegriffen, Seitentitel (H1) wie im Entwurf.
const title = "Hero Section und Website-Inspiration: 30 freie Bausteine";
const description =
  "30 freie Webseiten-Bausteine mit Live-Vorschau: Hero Sections, Angebots-Karten, Scroll-Animationen. Code holen, mit KI einbauen, MIT-Lizenz.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title: titel,
    description: "Was Webseiten-Bausteine sind, wie eine gute Hero Section aussieht und wie du 30 freie Bausteine mit KI in deine Seite einbaust.",
    type: "article",
    publishedTime: datePublished,
    url,
    images: [{ url: `${site}${cover.src}`, width: 1280, height: 720, alt: cover.alt }],
  },
};

const autor = {
  "@type": "Person",
  name: "Ilja Krasevskij",
  url: `${site}/ueber-mich`,
  sameAs: ["https://www.linkedin.com/in/sabala-mentoring/"],
  jobTitle: "Founder, Sabala Studios",
  knowsAbout: ["Webdesign", "Webseiten mit KI", "Hero Section", "Vibe Coding", "Next.js", "Tailwind CSS", "Barrierefreiheit"],
};

// Vorschaubilder kommen aus sektionen.json: Die Dateinamen tragen einen Prüfwert, der sich bei jedem Neubau der Bibliothek ändert.
const vorschau = (name: string) => bibliothek.sektionen.find((s) => s.name === name)!.bilder.papier;
const baustein = (name: string) => `/code-bibliothek/${name}`;

// Code-Bibliothek nachgezählt am 16.12.2026 (sektionen.json auf main, PR #162 und #164), Code jedes bewegten Bausteins geprüft.
const zahlen = [
  { wert: 30, label: "freie Bausteine", sub: "zum Ansehen und Mitnehmen" },
  { wert: 14, label: "Rubriken", sub: "vom Kopf bis zum Aufruf" },
  { wert: 3, label: "Stile", sub: "zum Ausprobieren: Papier, Kühl und Sand" },
  { wert: 21, label: "Bausteine mit Bewegung", sub: "die bei „Bewegung reduzieren“ still stehen" },
];

const seitenplan: { teil: string; bausteine: { name: string; t: string }[]; zusatz?: string }[] = [
  { teil: "Kopf (Hero Section)", bausteine: [{ name: "kopf-zwei-takt", t: "Kopf mit Zwei-Takt-Überschrift" }] },
  { teil: "Für wen", bausteine: [{ name: "fuer-wen", t: "Für wen und für wen noch nicht" }] },
  { teil: "Angebot", bausteine: [{ name: "angebots-karten", t: "Angebots-Karten nebeneinander" }] },
  { teil: "Ablauf", bausteine: [{ name: "dreh-karten-treppe", t: "Dreh-Karten als Treppe" }] },
  { teil: "Vergleich", bausteine: [{ name: "heute-und-danach", t: "Heute und Danach" }] },
  { teil: "Fragen", bausteine: [{ name: "fragen-zwei-spalten", t: "Fragen in zwei Spalten" }] },
  {
    teil: "Aufruf",
    bausteine: [
      { name: "aufruf-licht", t: "Aufruf mit Licht" },
      { name: "handy-leiste", t: "Handy-Leiste mit Knopf" },
    ],
    zusatz: ", am Handy dazu die ",
  },
];

// Nielsen Norman Group, „Scrolling and Attention“, 15.4.2018: Eyetracking mit 120 Menschen, 1920 × 1080 Pixel.
const blickzeit = [
  { label: "1. Bildschirm", wert: 57 },
  { label: "2. Bildschirm", wert: 17 },
  { label: "Rest der Seite", wert: 26 },
];

const heroes = [
  {
    name: "kopf-zwei-takt",
    t: "Kopf mit Zwei-Takt-Überschrift",
    d: "Überschrift in zwei Takten, ein Satz, zwei Knöpfe. Passt in ein Fenster und ist der ruhigste der drei.",
    alt: "Vorschau des Bausteins Kopf mit Zwei-Takt-Überschrift im Stil Papier: Überschrift in zwei Farben, ein Satz und zwei Knöpfe auf hellem Grund",
  },
  {
    name: "kopf-gitterkugel",
    t: "Kopf mit Gitterkugel",
    d: "Eine gezeichnete Kugel aus Punkten und Linien weicht der Maus aus. Am Handy atmet sie leise von selbst.",
    alt: "Vorschau des Bausteins Kopf mit Gitterkugel im Stil Papier: eine Kugel aus Punkten und Linien über der Überschrift und zwei Knöpfen",
  },
  {
    name: "kopf-enthuellung",
    t: "Kopf mit Enthüllung",
    d: "Der Kopf zeigt den Bauplan einer Webseite, unter einer Linse erscheint die fertige Seite. Am Laptop folgt die Linse der Maus, am Handy dem Finger.",
    alt: "Vorschau des Bausteins Kopf mit Enthüllung im Stil Papier: links Überschrift und Knöpfe, rechts der gestrichelte Bauplan einer Webseite mit einer runden Linse",
  },
];

// Rubriken und Anzahl aus sektionen.json, Stand 16.12.2026.
const rubriken = [
  { r: "Knöpfe und Links", n: 6, name: "knopf-magnet", t: "Magnetischer Knopf" },
  { r: "Kopf (Hero)", n: 3, name: "kopf-gitterkugel", t: "Kopf mit Gitterkugel" },
  { r: "Animation und Effekte", n: 3, name: "wort-wuerfel", t: "Wort-Würfel" },
  { r: "Aufruf und Leisten", n: 2, name: "handy-leiste", t: "Handy-Leiste mit Knopf" },
  { r: "3D und Tiefe", n: 2, name: "karten-spirale", t: "Karten-Spirale im Raum" },
  { r: "Hintergründe und Fließbewegungen", n: 2, name: "wandernder-verlauf", t: "Wandernder Farbverlauf" },
  { r: "Bänder und Trenner", n: 2, name: "laufband", t: "Laufband mit Begriffen" },
  { r: "Film und Scroll-Film", n: 2, name: "viele-werden-eins", t: "Viele werden eins" },
  { r: "Vergleich und Vorher-Nachher", n: 2, name: "zwei-kreise", t: "Zwei Kreise, eine Schnittmenge" },
  { r: "Fragen und Antworten", n: 2, name: "themen-waehler", t: "Themen-Wähler" },
  { r: "Angebot und Preise", n: 1, name: "angebots-karten", t: "Angebots-Karten nebeneinander" },
  { r: "Ablauf und Stufen", n: 1, name: "dreh-karten-treppe", t: "Dreh-Karten als Treppe" },
  { r: "Für wen es passt", n: 1, name: "fuer-wen", t: "Für wen und für wen noch nicht" },
  { r: "Karten und Kataloge", n: 1, name: "werkzeug-karte", t: "Werkzeug-Karte aus einer Datenzeile" },
];

// Wörtlich der Auftrag von der Baustein-Seite (src/components/code-bibliothek/Einbau.tsx), hier für die Angebots-Karten.
const auftrag =
  "Lade das Paket https://sabala-mentoring.com/code-bibliothek/pakete/angebots-karten.zip herunter und entpacke es in mein Projekt, zum Beispiel nach src/. Bau dann den Baustein „Angebots-Karten nebeneinander“ auf meiner Seite ein und halte dich dabei an die Anleitung in LIESMICH.md. Übernimm meine Farben und Schriften in einer eigenen Datei unter stile/.";

const brauchst: { icon: typeof Layers; t: string; d: React.ReactNode }[] = [
  {
    icon: Layers,
    t: "Eine Seite mit React 19 und Tailwind 4",
    d: (
      <>
        Zum Beispiel mit{" "}
        <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer" className="text-[#7A5C18] underline decoration-refined-gold underline-offset-4 hover:text-deep-charcoal">
          Next.js
        </a>
        . Kein Baustein braucht weitere Pakete. Die Bausteine nutzen die Schriften, die schon auf jedem Gerät sind, du musst also keine Schriftdatei laden.
      </>
    ),
  },
  { icon: Bot, t: "Claude Code oder Codex", d: "Wenn die KI den Einbau übernehmen soll." },
  {
    icon: Eye,
    t: "Etwas Zeit zum Hinschauen",
    d: "Programmierkenntnisse brauchst du nicht. Du solltest aber bereit sein, das Ergebnis selbst anzusehen und der KI zu sagen, was anders sein soll.",
  },
];

// Schwächstes Farbpaar je Stil, mit der Formel der WCAG 2.2 aus papier.css, kuehl.css und sand.css nachgerechnet (6,29, 5,17 und 5,19 zu 1).
const kontrast = [
  { label: "Papier", wert: 6.3 },
  { label: "Kühl", wert: 5.2 },
  { label: "Sand", wert: 5.2 },
  // Kurzer Langtext: Der Hinweis beim Antippen bricht nicht um und muss bei 375 px ins Bild passen.
  { label: "Mindestwert", zusatz: "der WCAG 2.2 für normalen Text", lang: "Mindestwert der WCAG 2.2", wert: 4.5 },
];

const quellen = [
  { t: "W3C: WCAG 2.2, Erfolgskriterium 1.4.3 Kontrast (Minimum)", href: "https://www.w3.org/TR/WCAG22/#contrast-minimum" },
  { t: "W3C: Understanding 2.3.3 Animation from Interactions", href: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" },
  { t: "Lindgaard und andere (2006): Attention web designers: You have 50 milliseconds to make a good first impression!", href: "https://doi.org/10.1080/01449290500330448" },
  { t: "Nielsen Norman Group (15. April 2018): Scrolling and Attention", href: "https://www.nngroup.com/articles/scrolling-and-attention/" },
  { t: "Open Source Initiative: The MIT License", href: "https://opensource.org/license/mit" },
];

const faq: { q: string; a: string; link?: { href: string; t: string } }[] = [
  {
    q: "Kostet die Code-Bibliothek etwas?",
    a: "Nein. Alle 30 Bausteine sind kostenlos. Du brauchst nur dein eigenes Werkzeug, zum Beispiel ein Abo für Claude Code.",
  },
  {
    q: "Brauche ich Programmierkenntnisse?",
    a: "Nein. Die KI baut den Baustein ein. Du beschreibst, was du willst, und prüfst das Ergebnis.",
  },
  {
    q: "Funktionieren die Bausteine mit WordPress, Wix oder Jimdo?",
    a: "Nicht direkt. Sie sind für Seiten mit React 19 und Tailwind 4 gemacht, etwa mit Next.js. Was eine eigene Seite im Vergleich zum Baukasten über drei Jahre kostet, rechnet ein eigener Artikel vor.",
    link: { href: "/blog/baukasten-vs-eigene-webseite-kosten-2026", t: "Baukasten vs. eigene Webseite: die Kosten" },
  },
  {
    q: "Was ist der Unterschied zwischen Hero Section und Landingpage?",
    a: "Die Hero Section ist ein Teil einer Seite, nämlich der oberste Bereich. Eine Landingpage ist eine ganze Seite mit einem einzigen Ziel. Jede gute Landingpage beginnt mit einer Hero Section.",
  },
  {
    q: "Was ist der Unterschied zwischen Homepage und Landingpage?",
    a: "Die Homepage ist die Startseite deiner Webseite und führt zu allen Bereichen. Eine Landingpage hat ein einziges Ziel, zum Beispiel eine Anmeldung oder eine Anfrage. Die Bausteine passen für beide.",
  },
  {
    q: "Gibt es kostenlose Vorlagen für eine Landingpage?",
    a: "In der Code-Bibliothek findest du die Teile einer Landingpage als freie Bausteine: Kopf, Angebot, Ablauf, Fragen und Aufruf. Die ganze Seite setzt du selbst aus den Bausteinen zusammen.",
  },
  {
    q: "Laufen die Animationen auch am Handy?",
    a: "Ja. Wo eine Bewegung am Laptop der Maus folgt, läuft sie am Handy von selbst oder folgt dem Finger. Nur der Magnetische Knopf und die Ebenen im Raum reagieren allein auf eine Maus, am Handy stehen sie ruhig da. Hast du „Bewegung reduzieren“ eingeschaltet, steht alles still, was sich von selbst bewegt. Das hilft Menschen, denen Bewegung auf dem Bildschirm Schwindel, Übelkeit oder Kopfschmerzen macht.",
  },
  {
    q: "Was mache ich, wenn ein Baustein nicht zu meiner Seite passt?",
    a: "Beschreib der KI, was anders sein soll, etwa „zwei Karten statt drei“ oder „ohne Bewegung“. Du darfst jeden Baustein verändern, so viel du willst. Wenn du dabei feststeckst, bring die Frage in den KI-Sparringsraum mit.",
    link: { href: "/sparringsraum", t: "Zum KI-Sparringsraum" },
  },
];

const howto = [
  { name: "Ansehen", text: "Öffne den Baustein in der Code-Bibliothek und schalte die Vorschau zwischen Laptop und Handy um." },
  { name: "Holen", text: "Klick auf der Baustein-Seite auf „Auftrag kopieren“. Der Auftrag nennt das Paket und die Anleitung LIESMICH.md." },
  { name: "Einbauen lassen", text: "Füg den Auftrag in Claude Code oder Codex ein und sag dazu, wo der Baustein auf deiner Seite stehen soll." },
  { name: "Prüfen", text: "Sieh dir das Ergebnis am Laptop und am Handy an und schalte einmal „Bewegung reduzieren“ ein, bevor du veröffentlichst." },
];

const articleSchemaJson = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: titel,
  description,
  author: autor,
  publisher: { "@type": "Organization", name: "Sabala Mentoring", url: site },
  datePublished,
  dateModified: datePublished,
  inLanguage: "de-DE",
  mainEntityOfPage: { "@type": "WebPage", "@id": url },
  image: `${site}${cover.src}`,
});

const breadcrumbSchemaJson = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Start", item: site },
    { "@type": "ListItem", position: 2, name: "Journal", item: `${site}/blog` },
    { "@type": "ListItem", position: 3, name: "Code-Bibliothek: freie Webseiten-Bausteine", item: url },
  ],
});

const faqSchemaJson = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const howtoSchemaJson = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Webseiten-Baustein mit KI einbauen",
  description: "In vier Schritten baust du einen Baustein aus der Code-Bibliothek mit Claude Code oder Codex in deine Webseite ein.",
  inLanguage: "de-DE",
  step: howto.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
});

// Lesbarkeit für Leser ab 50: dunkle Fließtext-Farbe, Links in dunklem Gold, keine halb durchsichtige Schrift.
const proseBlock =
  "prose prose-lg max-w-none font-satoshi leading-[1.8] text-[#57514A] prose-headings:font-instrument prose-headings:font-normal prose-headings:text-deep-charcoal prose-strong:text-deep-charcoal prose-a:text-[#7A5C18] prose-a:underline prose-a:decoration-refined-gold prose-a:underline-offset-4 prose-a:py-3 hover:prose-a:text-deep-charcoal prose-h2:text-3xl md:prose-h2:text-[2.6rem] prose-h2:mt-4 prose-h2:mb-6 prose-h2:leading-[1.15] prose-h3:text-2xl prose-p:mb-6 prose-li:mb-2 prose-code:before:content-none prose-code:after:content-none prose-code:rounded prose-code:bg-warm-light prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:text-deep-charcoal";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const goldLink = "text-[#7A5C18] underline decoration-refined-gold underline-offset-4 hover:text-deep-charcoal";
const codeKasten = "overflow-x-auto overflow-y-hidden whitespace-pre rounded-xl border border-[#4A453D] bg-[#15120d] px-5 py-4 font-mono text-[15px] leading-relaxed text-gold-light";
// Der Auftrag ist ein Satz, kein Code: Er bricht um, damit niemand am Handy seitlich wischen muss.
const auftragKasten = "whitespace-pre-wrap break-words rounded-xl border border-[#4A453D] bg-[#15120d] px-5 py-4 font-mono text-[15px] leading-relaxed text-gold-light";

function FuerDich({ children }: { children: React.ReactNode }) {
  return (
    <ScrollReveal>
      <div className="mx-auto mt-2 max-w-[820px] rounded-r-lg border-l-2 border-refined-gold bg-cream p-6 md:p-8">
        <p className="mb-3 font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">Was bedeutet das für dich?</p>
        <p className="font-satoshi text-[17px] leading-relaxed text-deep-charcoal">{children}</p>
      </div>
    </ScrollReveal>
  );
}

function Schritt({ n, titel, children }: { n: number; titel: string; children: React.ReactNode }) {
  return (
    <li>
      <ScrollReveal>
        <div className="rounded-r-2xl border-l-4 border-refined-gold bg-cream p-6 md:p-8">
          <div className="flex gap-4 md:gap-6">
            <span className="w-8 flex-shrink-0 font-instrument text-4xl leading-none text-[#7A5C18]">{n}</span>
            <div className="min-w-0 flex-1">
              <h3 className="font-instrument text-2xl leading-snug text-deep-charcoal md:text-[1.75rem]">{titel}</h3>
              <div className="mt-3 flex flex-col gap-4 font-satoshi text-[17px] leading-relaxed text-[#57514A] [&_a]:text-[#7A5C18] [&_a]:underline [&_a]:decoration-refined-gold [&_a]:underline-offset-4">
                {children}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </li>
  );
}

export default function WebseitenBausteineCodeBibliothekPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-pure-surface pb-32 selection:bg-refined-gold selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleSchemaJson.replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbSchemaJson.replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchemaJson.replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: howtoSchemaJson.replace(/</g, "\\u003c") }} />

      <div className="w-full bg-[#2E2B26] pt-24 md:pt-32" />

      {/* HERO: ohne Einblenden, damit der größte Inhalt sofort steht */}
      <section className="relative flex min-h-[min(100vw,760px)] w-full flex-col justify-end overflow-hidden bg-[#1a1612] md:min-h-[min(calc(100vw*9/21),760px)]">
        <Image src={cover.src} alt={cover.alt} fill priority sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a] via-[#1a1612]/85 to-[#1a1612]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e0c0a]/90 via-[#1a1612]/50 to-transparent" />
        <div className="relative z-10 w-full max-w-[1400px] px-6 pb-16 pt-8 sm:px-12 md:px-24 md:pb-24">
          <div className="mb-10 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link href="/blog" className="-my-3.5 inline-flex items-center gap-2 py-3.5 font-mono text-[13px] uppercase tracking-widest text-[#E9E4DA] transition-colors hover:text-gold-light">
              <ArrowLeft className="h-4 w-4" /> Zurück zum Journal
            </Link>
            <Link href="/code-bibliothek" className="-my-3.5 py-3.5 font-mono text-[13px] uppercase tracking-widest text-gold-light underline decoration-gold-light underline-offset-4 transition-colors hover:text-white">
              Zur Code-Bibliothek
            </Link>
          </div>
          <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-[13px] uppercase tracking-widest">
            <span className="rounded-full border border-gold-light bg-[#2E2B26] px-3 py-1 text-gold-light">KI-Akademie · Webseiten bauen</span>
            <span className="text-[#E9E4DA]">Dezember 2026</span>
            <span className="text-[#E9E4DA]">11 Min Lesezeit</span>
          </div>
          <h1 className="mb-6 max-w-[1100px] font-instrument text-[clamp(2.5rem,5vw,5rem)] leading-[1.05] text-white">
            Code-Bibliothek: freie Webseiten-Bausteine <span className="italic text-gold-light">zum Einbauen.</span>
          </h1>
          <p className="max-w-[760px] font-satoshi text-lg leading-relaxed text-[#E9E4DA] md:text-xl">
            Was Webseiten-Bausteine sind, wie eine gute Hero Section aufgebaut ist und wie du 30 freie Bausteine mit KI in deine Seite einbaust. Mit zwei Studien zum ersten Eindruck und dem Auftrag zum Kopieren.
          </p>
        </div>
      </section>

      {/* DIE KURZE ANTWORT */}
      <section className="mx-auto w-full max-w-[860px] px-6 pt-16 sm:px-12 md:px-24">
        <div className="rounded-r-lg border-l-2 border-refined-gold bg-cream p-8 md:p-10">
          <p className="mb-5 font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">Die kurze Antwort vorab</p>
          <p className="font-satoshi text-lg leading-relaxed text-deep-charcoal">
            Die{" "}
            <Link href="/code-bibliothek" className={goldLink}>
              Code-Bibliothek
            </Link>{" "}
            ist eine kostenlose Sammlung von 30 Webseiten-Bausteinen: Kopf-Bereiche (Hero Sections), Angebots-Karten, Fragen, Scroll-Animationen und mehr. Jeder Baustein läuft live in der Vorschau, am Laptop und am Handy, in drei Stilen. Du holst dir den Code und lässt Claude Code oder Codex ihn in deine Seite einbauen. Alles steht unter <strong>MIT-Lizenz, auch für Kundenprojekte</strong>.
          </p>
        </div>
      </section>

      {/* EINSTIEG */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <p className={dropCapClass}>
              Am 11. November habe ich angefangen, Abschnitte von Webseiten zu sammeln. Über 600 Abschnitte aus 15 Projekten habe ich fotografiert und nach Rubriken sortiert: Kopf-Bereiche, Angebots-Karten, Fragen und Antworten, Scroll-Geschichten.
            </p>
            <p>
              Eigentlich sollte die Bibliothek hinter einer Bezahlschranke liegen. Am 15. Dezember habe ich mich anders entschieden. Die besten Muster gibt es jetzt frei: 30 Bausteine, neutral nachgebaut, live zum Ansehen und mit Code zum Mitnehmen.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* ZAHLEN */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-10 sm:px-12 md:px-24">
        <ScrollReveal>
          <p className="mb-6 text-center font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">Die Code-Bibliothek in vier Zahlen</p>
        </ScrollReveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {zahlen.map((z, i) => (
            <ScrollReveal key={z.label} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-refined-gold/40 bg-[#2E2B26] p-6 md:p-7">
                <span className="mb-2 font-instrument text-4xl leading-none text-gold-light md:text-5xl">
                  <CountUp to={z.wert} />
                </span>
                <span className="mb-1 font-satoshi text-[15px] font-semibold text-white">{z.label}</span>
                <span className="font-satoshi text-[15px] leading-snug text-[#E9E4DA]">{z.sub}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <p className="mx-auto mt-5 max-w-[820px] font-satoshi text-[15px] leading-relaxed text-[#57514A] [&_a]:py-3.5 [&_a]:text-[#7A5C18] [&_a]:underline [&_a]:decoration-refined-gold [&_a]:underline-offset-4">
          Quelle: <Link href="/code-bibliothek">Code-Bibliothek</Link>, nachgezählt am 16. Dezember 2026. Für die 21 bewegten Bausteine habe ich den Code jedes einzelnen geprüft.
        </p>
      </section>

      {/* WAS IST EIN BAUSTEIN */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Was ist ein Webseiten-Baustein?</h2>
            <p>
              Ein Webseiten-Baustein ist ein fertiger Abschnitt einer Seite. Zum Beispiel der Kopf ganz oben, eine Reihe Angebots-Karten oder ein Bereich mit Fragen und Antworten. In der Code-Bibliothek bringt jeder Baustein alles mit, was er braucht: den Code, ein Beispiel mit allen Angaben, drei Stile und eine Anleitung. Du setzt ihn in deine Seite und tauschst Texte, Farben und Bilder gegen deine aus.
            </p>
            <p>Neben ganzen Abschnitten gibt es kleinere Elemente wie Knöpfe, Links oder ein rundes Siegel. Von den 30 Bausteinen sind 23 Abschnitte und 7 Elemente.</p>
          </div>
        </ScrollReveal>
        <FuerDich>Abstände, Schriftgrößen und das Verhalten am Handy sind schon gelöst. Du kümmerst dich um deinen Inhalt.</FuerDich>
      </section>

      {/* TEILE EINER WEBSEITE */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Wie heißen die Teile einer Webseite?</h2>
            <p>
              Eine Webseite liest man von oben nach unten. Viele Seiten, die ein Angebot vorstellen, folgen diesem Weg: Ganz oben steht der Kopf mit dem wichtigsten Satz, die Hero Section. Darunter folgt, für wen das Angebot gedacht ist, dann das Angebot selbst, der Ablauf, ein Vergleich, die häufigen Fragen und am Ende ein Aufruf, sich zu melden. Dazu kommen das Menü oben und die Fußzeile unten mit Impressum und Datenschutz.
            </p>
            <p>Für jeden dieser Teile gibt es in der Code-Bibliothek einen Baustein, außer für Menü und Fußzeile. So kann eine Seite aus Bausteinen aussehen:</p>
          </div>
        </ScrollReveal>
        <figure className="mx-auto mt-2 max-w-[820px] rounded-2xl border border-refined-gold/40 bg-pure-surface p-4 sm:p-6">
          <div className="mb-4 flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-[#E4DDD1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E4DDD1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E4DDD1]" />
          </div>
          <ol className="flex flex-col gap-2">
            {seitenplan.map((s, i) => (
              <li key={s.teil}>
                <ScrollReveal delay={i * 0.06}>
                  <div className={`flex flex-col gap-1 rounded-xl border border-refined-gold/40 bg-cream px-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${i === 0 ? "py-7" : "py-4"}`}>
                    <span className="font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">{s.teil}</span>
                    <span className="font-satoshi text-[16px] leading-relaxed text-deep-charcoal sm:text-right [&_a]:py-1.5">
                      <Link href={baustein(s.bausteine[0].name)} className={goldLink}>
                        {s.bausteine[0].t}
                      </Link>
                      {s.bausteine[1] && (
                        <>
                          {s.zusatz}
                          <Link href={baustein(s.bausteine[1].name)} className={goldLink}>
                            {s.bausteine[1].t}
                          </Link>
                        </>
                      )}
                    </span>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ol>
          <figcaption className="mt-4 font-satoshi text-[15px] leading-relaxed text-[#57514A]">Jeder Name führt zum Baustein mit Live-Vorschau.</figcaption>
        </figure>
        <div className="mt-10">
          <FuerDich>Plane deine Seite zuerst als Liste ihrer Teile. Dann suchst du für jeden Teil den passenden Baustein.</FuerDich>
        </div>
      </section>

      {/* HERO SECTION */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Was ist eine Hero Section?</h2>
            <p>
              Die Hero Section ist der erste Bereich deiner Webseite, den Besucher sehen, ohne zu scrollen. Auf Deutsch sagt man auch Kopfbereich oder Hero-Bereich. Das englische Wort Hero heißt Held: Dieser Bereich spielt auf deiner Seite die Hauptrolle.
            </p>
            <p>Eine gute Hero Section beantwortet drei Fragen: Was ist das? Ist das für mich? Was mache ich als Nächstes? Dafür reichen meist vier Teile:</p>
            <ul>
              <li>eine Überschrift, die sagt, was du anbietest,</li>
              <li>ein Satz darunter, für wen es ist und was es bringt,</li>
              <li>ein Knopf zum nächsten Schritt,</li>
              <li>ein Bild, eine Grafik oder eine leise Bewegung.</li>
            </ul>
            <p>Wer mag, ergänzt einen kurzen Beweis für Vertrauen, etwa eine Bewertung.</p>
            <h3>Warum der erste Bildschirm so viel zählt</h3>
            <p>
              Zwei Studien zeigen, wie schnell Besucher urteilen. Ein Team der Carleton University in Kanada hat Menschen Startseiten für 50 Millisekunden gezeigt. Schon in dieser Zeit entstand ein Urteil, wie ansprechend eine Seite aussieht, und es passte gut zum Urteil nach einer halben Sekunde (
              <a href="https://doi.org/10.1080/01449290500330448" {...ext}>
                Lindgaard und andere, 2006
              </a>
              ).
            </p>
            <p>
              Die{" "}
              <a href="https://www.nngroup.com/articles/scrolling-and-attention/" {...ext}>
                Nielsen Norman Group
              </a>{" "}
              hat 2018 mit Eyetracking gemessen, wohin 120 Menschen auf Webseiten schauen. 57 Prozent ihrer Zeit ging an den ersten Bildschirm, 17 Prozent an den zweiten und 26 Prozent an den ganzen Rest der Seite.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal className="mx-auto mt-2 max-w-[900px]">
          <BalkenDiagramm
            titel="Wohin Besucher auf einer Webseite schauen"
            untertitel="Anteil der Blickzeit, gemessen mit Eyetracking bei 120 Menschen."
            daten={blickzeit}
            max={60}
            einheit=" %"
            spalten={["Bereich", "Anteil der Blickzeit"]}
            quelle={
              <>
                Quelle:{" "}
                <a href="https://www.nngroup.com/articles/scrolling-and-attention/" {...ext}>
                  Nielsen Norman Group, „Scrolling and Attention“
                </a>
                , 15. April 2018. Eyetracking mit 120 Menschen auf einem Bildschirm mit 1920 × 1080 Pixeln.
              </>
            }
          />
        </ScrollReveal>
        <div className="mt-10">
          <FuerDich>In deinen Kopf gehört das Wichtigste: was du anbietest, für wen, und der Knopf zum nächsten Schritt. Alles andere darf weiter unten stehen.</FuerDich>
        </div>
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto mt-12 max-w-[820px]`}>
            <h3>Drei Hero Sections aus der Code-Bibliothek</h3>
          </div>
        </ScrollReveal>
        {/* Drei Spalten erst ab 1024 px: Bei 768 px blieben nur 180 px je Karte. */}
        <ul className="mx-auto mt-2 grid max-w-[1000px] gap-4 lg:grid-cols-3">
          {heroes.map((h, i) => (
            <li key={h.name}>
              <ScrollReveal delay={i * 0.06} className="h-full">
                <Link href={baustein(h.name)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-refined-gold/40 bg-cream transition-colors hover:border-refined-gold">
                  <Image src={vorschau(h.name)} alt={h.alt} width={1147} height={650} sizes="(min-width: 1024px) 320px, (min-width: 768px) 576px, 100vw" className="h-auto w-full border-b border-refined-gold/30" />
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-instrument text-xl leading-snug text-deep-charcoal">{h.t}</span>
                    <span className="mt-2 font-satoshi text-[16px] leading-relaxed text-[#57514A]">{h.d}</span>
                    <span className="mt-4 inline-flex items-center gap-2 font-satoshi text-[16px] font-semibold text-[#7A5C18] group-hover:text-deep-charcoal">
                      Baustein ansehen <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </span>
                </Link>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </section>

      {/* WELCHE BAUSTEINE */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Welche Bausteine gibt es in der Code-Bibliothek?</h2>
            <p>30 Bausteine in 14 Rubriken, Stand 16. Dezember 2026:</p>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className="mx-auto max-w-[820px] overflow-hidden rounded-2xl border border-refined-gold/40">
            {/* Am Handy steht die Anzahl unter der Rubrik, sonst passen drei Spalten nicht in 327 px. */}
            <table className="w-full border-collapse text-left font-satoshi text-[16px] leading-snug hyphens-auto">
              <thead className="bg-[#2E2B26] text-white">
                <tr>
                  <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Rubrik</th>
                  <th scope="col" className="hidden px-2 py-3 text-right font-semibold sm:table-cell">Anzahl</th>
                  <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Ein Beispiel</th>
                </tr>
              </thead>
              <tbody className="bg-cream text-[#57514A]">
                {rubriken.map((r) => (
                  <tr key={r.r} className="border-t border-refined-gold/25">
                    <th scope="row" className="px-3 py-3 font-normal text-deep-charcoal sm:px-4">
                      {r.r}
                      <span className="mt-0.5 block text-[15px] text-[#57514A] sm:hidden">
                        {r.n} {r.n === 1 ? "Baustein" : "Bausteine"}
                      </span>
                    </th>
                    <td className="hidden px-2 py-3 text-right tabular-nums sm:table-cell">{r.n}</td>
                    <td className="px-3 py-3 sm:px-4">
                      <Link href={baustein(r.name)} className={`${goldLink} inline-block py-1`}>
                        {r.t}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto mt-8 max-w-[820px]`}>
            <p>
              Jeder Baustein hat eine eigene Seite mit Live-Vorschau, Code und Paket. Mit „Laptop“ und „Handy“ schaltest du die Vorschau um, mit „Neu abspielen“ startet die Bewegung von vorn. Manche Bausteine helfen auch bei der Suche:{" "}
              <Link href={baustein("fragen-zwei-spalten")}>„Fragen in zwei Spalten“</Link> kommt ohne JavaScript aus und bringt die Angaben für Google und KI-Systeme gleich mit.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <GoldDivider />

      {/* MIT KI EINBAUEN */}
      <section className="mx-auto w-full max-w-[1100px] px-6 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Wie baust du einen Baustein mit KI ein?</h2>
            <p>
              Am schnellsten geht es mit einer KI, die direkt in deinem Projekt arbeitet, zum Beispiel Claude Code oder Codex. Du beschreibst, was du willst, und die KI baut. Das nennt man <Link href="/blog/vibe-coding">Vibe Coding</Link>.
            </p>
          </div>
        </ScrollReveal>
        <div className="mx-auto mt-4 max-w-[820px] rounded-2xl border border-refined-gold/30 bg-pure-surface px-5 py-10 md:px-6 md:py-8">
          <Kreislauf
            mitte="Ein Baustein"
            schluss="Dann kommt der nächste Abschnitt dran."
            schritte={[
              { titel: "Ansehen", text: "Vorschau am Laptop und am Handy." },
              { titel: "Holen", text: "Auftrag kopieren." },
              { titel: "Einbauen lassen", text: "Auftrag an die KI geben." },
              { titel: "Prüfen", text: "Laptop, Handy, „Bewegung reduzieren“." },
            ]}
          />
        </div>
        <ol className="mx-auto mt-10 flex max-w-[820px] flex-col gap-4">
          <Schritt n={1} titel="Ansehen">
            <p>
              Öffne den Baustein in der <Link href="/code-bibliothek">Code-Bibliothek</Link> und schalte die Vorschau zwischen Laptop und Handy um. Mit „Neu abspielen“ siehst du die Bewegung noch einmal.
            </p>
          </Schritt>
          <Schritt n={2} titel="Holen">
            <p>Auf jeder Baustein-Seite gibt es den Knopf „Auftrag kopieren“. Der Auftrag sieht so aus, hier für die Angebots-Karten:</p>
            <p className={auftragKasten}>{auftrag}</p>
          </Schritt>
          <Schritt n={3} titel="Einbauen lassen">
            <p>
              Füg den Auftrag in Claude Code oder Codex ein und häng an, wo der Baustein hin soll. Zum Beispiel: „Setz ihn auf meiner Startseite unter den Kopf und zeig mir danach, welche Dateien du geändert hast.“
            </p>
            <p>
              Wenn du Claude Code noch nicht eingerichtet hast, hilft dir zuerst die <Link href="/blog/claude-code-installieren">Anleitung zum Installieren</Link>.
            </p>
          </Schritt>
          <Schritt n={4} titel="Prüfen">
            <p>
              Sieh dir das Ergebnis am Laptop und am Handy an, bevor du es veröffentlichst. Schalte einmal „Bewegung reduzieren“ in den Einstellungen deines Geräts ein. Dann steht alles still, was sich von selbst bewegt.
            </p>
          </Schritt>
        </ol>
        <ScrollReveal>
          <div className="mx-auto mt-8 max-w-[820px] rounded-[28px] border border-refined-gold/40 bg-deep-charcoal p-8 md:p-10">
            <p className="mb-3 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-gold-light">Lieber ohne KI?</p>
            <p className="font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">
              Dann lädst du das Paket selbst, trägst drei Zeilen in deine Haupt-CSS-Datei ein, genau in dieser Reihenfolge, und setzt den Baustein in deine Seite:
            </p>
            <div className={`${codeKasten} mt-5`}>
              <p>@import &quot;tailwindcss&quot;;</p>
              <p>@import &quot;./sektionen/_teile/sektionen.css&quot;;</p>
              <p>@import &quot;./stile/papier.css&quot;;</p>
            </div>
            <p className="mt-5 font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">Im Beispiel aus dem Paket stehen alle Angaben mit Mustertexten. Die tauschst du gegen deine.</p>
          </div>
        </ScrollReveal>
      </section>

      {/* WAS BRAUCHST DU */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Was brauchst du dafür?</h2>
          </div>
        </ScrollReveal>
        <ul className="mx-auto grid max-w-[820px] gap-3 lg:grid-cols-3">
          {brauchst.map((b, i) => (
            <li key={b.t}>
              <ScrollReveal delay={i * 0.05} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-refined-gold/40 bg-cream p-6">
                  <b.icon className="mb-3 h-7 w-7 text-[#7A5C18]" aria-hidden />
                  <h3 className="font-instrument text-xl leading-snug text-deep-charcoal">{b.t}</h3>
                  <p className="mt-2 font-satoshi text-[16px] leading-relaxed text-[#57514A]">{b.d}</p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto mt-10 max-w-[820px]`}>
            <p>
              Für Baukästen wie Wix, Jimdo oder Squarespace und für WordPress sind die Bausteine nicht gemacht. Wenn du gerade überlegst, ob du vom Baukasten wegwillst, lies zuerst den ehrlichen{" "}
              <Link href="/blog/webseiten-bau-mit-claude-anfaenger">Anfänger-Guide zum Webseiten-Bau mit Claude Code</Link>.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* MARKE UND KONTRAST */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Wie passt du einen Baustein an deine Marke an?</h2>
            <p>
              Jeder Baustein kommt mit drei Stilen: Papier, Kühl und Sand. Ein Stil ist eine kleine Datei, die nur Farben und Schriften setzt, der Aufbau bleibt gleich. Für deine Marke legt die KI eine vierte Datei an, mit deiner Hauptfarbe, deiner Akzentfarbe und deinen Schriften. Genau darum bittet der Auftrag aus Schritt 2.
            </p>
            <p>
              Ein Punkt ist mir dabei wichtig: Schrift muss sich gut vom Hintergrund abheben. Die Richtlinie{" "}
              <a href="https://www.w3.org/TR/WCAG22/#contrast-minimum" {...ext}>
                WCAG 2.2
              </a>{" "}
              verlangt für normalen Text ein Kontrastverhältnis von mindestens 4,5 zu 1, für große Schrift 3 zu 1. Alle drei Stile der Bibliothek erreichen bei jedem Farbpaar aus Schrift und Hintergrund mindestens 4,5 zu 1, auch bei großen Überschriften.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal className="mx-auto mt-2 max-w-[900px]">
          <BalkenDiagramm
            titel="Wie gut sich Schrift abhebt"
            untertitel="Kontrast des schwächsten Farbpaars aus Schrift und Hintergrund je Stil, daneben der Mindestwert."
            daten={kontrast}
            max={7}
            einheit=" : 1"
            spalten={["Stil", "Kontrast"]}
            quelle={
              <>
                Quelle: eigene Messung der drei Stil-Dateien mit der Formel der WCAG 2.2 am 16. Dezember 2026. Mindestwert aus{" "}
                <a href="https://www.w3.org/TR/WCAG22/#contrast-minimum" {...ext}>
                  WCAG 2.2, Erfolgskriterium 1.4.3
                </a>
                .
              </>
            }
          />
        </ScrollReveal>
        <div className="mt-10">
          <FuerDich>
            Wenn du eigene Farben einsetzt, frag die KI: „Erreicht jede Schrift mindestens 4,5 zu 1 Kontrast?“ Ein helles Grau wie #999999 auf Weiß kommt nur auf 2,8 zu 1. Das hellste Grau, das auf Weiß noch reicht, liegt bei etwa #767676.
          </FuerDich>
        </div>
      </section>

      {/* INSPIRATION */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Wo findest du Inspiration für deine Webseite?</h2>
            <p>
              Für Ideen lohnt sich ein Blick in Galerien wie{" "}
              <a href="https://www.awwwards.com/" {...ext}>
                Awwwards
              </a>
              ,{" "}
              <a href="https://onepagelove.com/" {...ext}>
                One Page Love
              </a>{" "}
              oder{" "}
              <a href="https://www.siteinspire.com/" {...ext}>
                Siteinspire
              </a>
              . Dort schaust du dir fertige Webseiten an und siehst, was möglich ist. In der Code-Bibliothek kannst du jeden Baustein auch mitnehmen.
            </p>
            <p>
              Wenn dir in einer Galerie etwas gefällt, beschreib der KI die Idee mit deinen Worten, zum Beispiel: „Ein Kopf, in dem sich beim Scrollen ein Bild öffnet.“ Fremde Texte, Fotos und Logos übernimmst du nie. So halte ich es auch mit den Bausteinen.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* LIZENZ */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-16 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Darfst du die Bausteine für Kunden nutzen?</h2>
            <p>
              Ja. Die Bausteine stehen unter der{" "}
              <a href="https://opensource.org/license/mit" {...ext}>
                MIT-Lizenz
              </a>
              , einer kurzen freien Lizenz. Du darfst den Code nutzen, verändern und weitergeben, auch in bezahlten Projekten für Kunden. Die einzige Bedingung: Der Lizenzhinweis aus dem Paket (Datei LIZENZ.md) bleibt beim Code. Wie bei jeder freien Lizenz kommt der Code ohne Gewähr.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* HERKUNFT */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-16 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Woher kommen die Bausteine?</h2>
            <p>Aus meiner eigenen Arbeit. 20 der 30 Bausteine stammen von meinen eigenen Webseiten und sind neutral nachgebaut, 10 sind neu für die Bibliothek entstanden. Aus Kundenprojekten stammt keiner.</p>
            <p>
              Dafür gilt eine feste Regel: Aus Kundenprojekten nehme ich keine Gestaltung, keine Texte, keine Bilder und keine Marke mit. Vor jedem neuen Baustein steht eine Probe: Würde ein Kunde seine Seite darin wiedererkennen? Dann bleibt der Baustein draußen.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <PullQuote>Eine Galerie zeigt dir, was möglich ist. Ein Baustein bringt es auf deine Seite.</PullQuote>

      {/* FAQ */}
      <section className="mx-auto w-full max-w-[900px] px-6 pt-8 sm:px-12 md:px-24">
        <ScrollReveal>
          <p className="mb-4 text-center font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">Häufige Fragen</p>
          <h2 className="mb-12 text-center font-instrument text-3xl leading-[1.1] text-deep-charcoal md:text-5xl">Was Leser zu Webseiten-Bausteinen fragen.</h2>
        </ScrollReveal>
        <div className="flex flex-col gap-3">
          {faq.map((f, i) => (
            <ScrollReveal key={f.q} delay={i * 0.04}>
              <details className="group rounded-xl border border-refined-gold/40 bg-cream px-6 py-5 transition-colors hover:border-refined-gold [&_summary::-webkit-details-marker]:hidden">
                <summary className="-my-1.5 flex cursor-pointer list-none items-center justify-between gap-6 py-1.5">
                  <h3 className="font-instrument text-xl text-deep-charcoal">{f.q}</h3>
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-refined-gold text-xl text-[#7A5C18] transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 font-satoshi text-[17px] leading-relaxed text-[#57514A]">
                  {f.a}
                  {f.link && (
                    <>
                      {" "}
                      <Link href={f.link.href} className={`${goldLink} inline-block py-1`}>
                        {f.link.t}
                      </Link>
                    </>
                  )}
                </p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* QUELLEN */}
      <section className="mx-auto w-full max-w-[900px] px-6 pt-16 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className="rounded-2xl border border-[#E4DDD1] p-6 md:p-8">
            <p className="mb-4 font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">Quellen, nachgelesen am 16. Dezember 2026</p>
            <ul className="flex flex-col gap-1 font-satoshi text-[15px] leading-relaxed text-[#57514A]">
              {quellen.map((q) => (
                <li key={q.href}>
                  <a href={q.href} {...ext} className="inline-block py-1.5 text-[#7A5C18] underline decoration-refined-gold underline-offset-4 hover:text-deep-charcoal">
                    {q.t}
                  </a>
                </li>
              ))}
              <li className="py-1.5">Code-Bibliothek: Bausteine, Rubriken und Stile nachgezählt, Kontrast der Stil-Dateien nachgerechnet</li>
            </ul>
          </div>
        </ScrollReveal>
      </section>

      {/* WIE GEHT ES WEITER: Webseiten-Kurs als Hauptweg (Warteliste, ohne Preis und ohne Teilnehmerzahl), Code-Bibliothek als zweiter Weg */}
      <section className="mt-24 w-full bg-[#080604] px-6 py-16 sm:px-12 md:py-24">
        <div className="mx-auto w-full max-w-[1100px]">
          <p className="mb-4 text-center font-mono text-[13px] uppercase tracking-[0.22em] text-gold-light">Wie geht es für dich weiter?</p>
          <h2 className="mx-auto mb-12 max-w-[760px] text-center font-instrument text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.1] text-white">
            Von einem Baustein <span className="italic text-gold-light">zur ganzen Webseite.</span>
          </h2>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <Link
              href="/akademie/webseiten-mit-claude-code"
              data-umami-event="code-bibliothek-artikel-weiter"
              data-umami-event-ziel="webseiten-kurs"
              className="group flex flex-col rounded-[5px] border border-refined-gold/50 bg-gradient-to-br from-[#2a2217] via-[#14100b] to-[#100c07] p-7 transition-colors hover:border-gold-light sm:p-10"
            >
              <span className="mb-3 font-mono text-[13px] uppercase tracking-[0.22em] text-gold-light">Webseiten-Kurs mit Claude Code</span>
              <span className="font-instrument text-3xl leading-tight text-white md:text-4xl">Bau deine ganze Webseite selbst.</span>
              <span className="mt-4 font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">
                Von der Zielgruppe über SEO und KI-Suche bis zu Domain und Hosting: In sechs Wochen baust du deine eigene Unternehmenswebseite oder Landingpage, mit sechs Live-Workshops per Zoom und persönlicher Begleitung. Die Code-Bibliothek ist dabei, und du lernst, Texte, Bilder, Farben und Bewegung an dein Angebot anzupassen. Die Warteliste ist offen, der nächste Termin folgt.
              </span>
              <span className="mt-8 inline-flex items-center gap-2 font-satoshi text-[16px] font-semibold text-gold-light group-hover:text-white">
                Auf die Warteliste <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
            <Link
              href="/code-bibliothek"
              data-umami-event="code-bibliothek-artikel-weiter"
              data-umami-event-ziel="code-bibliothek"
              className="group flex flex-col rounded-[5px] border border-[#4A453D] bg-[#14100b] p-7 transition-colors hover:border-gold-light sm:p-10"
            >
              <span className="mb-3 font-mono text-[13px] uppercase tracking-[0.22em] text-gold-light">Lieber gleich ausprobieren?</span>
              <span className="font-instrument text-3xl leading-tight text-white">Die freie Code-Bibliothek.</span>
              <span className="mt-4 font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">30 Bausteine mit Live-Vorschau, Code und Anleitung. Kostenlos und unter MIT-Lizenz, auch für Kundenprojekte.</span>
              <span className="mt-8 inline-flex items-center gap-2 font-satoshi text-[16px] font-semibold text-gold-light group-hover:text-white">
                Zur Code-Bibliothek <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <BlogSpokes slugs={["vibe-coding", "webseiten-bau-mit-claude-anfaenger", "baukasten-vs-eigene-webseite-kosten-2026"]} />
    </main>
  );
}
