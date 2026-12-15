import { ScrollReveal } from "@/components/ui/ScrollReveal";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { CountUp } from "@/components/blog/CountUp";
import { BlogSpokes } from "@/components/blog/BlogSpokes";
import { dropCapClass, GoldDivider, PullQuote } from "@/components/blog/BlogProse";
import { StartpaketKasten } from "@/components/blog/StartpaketKasten";
import { BalkenDiagramm } from "@/components/blog/BalkenDiagramm";
import { Kreislauf } from "@/components/blog/Kreislauf";

/* Artikel „Vibe Coding“ (15.12.2026, Iljas Wahl: erst Vibe Coding, dann Plugins, MCP und Hooks).
   Zielt auf „vibe coding“ (33.100 Suchen im Monat in Deutschland, Schwierigkeit 3) und „was ist vibe coding“ (3.600).
   Entwurf mit allen Quellen: Vault, Blog-Drafts/07_Awareness_Vibe-Coding-Schritt-fuer-Schritt.md.
   Jede Zahl wurde am 15.12.2026 an der Quelle nachgelesen. Iljas Regeln und Learnings stammen aus seinem Kursmaterial. */

const slug = "vibe-coding";
const site = "https://sabala-mentoring.com";
const url = `${site}/blog/${slug}`;
const datePublished = "2026-12-15";

const cover = {
  src: `/blog/${slug}/cover.jpg`,
  alt: "Skizze: eine Frau mit Brille und grauem Haar zeichnet am Schreibtisch einen Plan aus Kästchen und Pfeilen, neben dem Laptop schaut ein kleiner weißer Roboter zu",
};

const title = "Vibe Coding: Bedeutung und Anleitung Schritt für Schritt";
const description =
  "Vibe Coding einfach erklärt: was dahintersteckt, was Studien zu Tempo und Sicherheit sagen und wie du mit Plan, Skills und Tests sicher ans Ziel kommst.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description: "Was Vibe Coding ist, was Studien zu Tempo und Sicherheit sagen und wie du mit Planmodus, Skills und Prüfung ans Ziel kommst.",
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
  knowsAbout: ["Vibe Coding", "Claude Code", "KI im Unternehmen", "Webseiten mit KI", "Claude Skills"],
};

// Quellen: DataForSEO (Google Deutschland, Dez. 2025 bis Nov. 2026), Stack Overflow Survey 2026, Veracode 2026, METR 2025.
const zahlen = [
  { wert: 73, suffix: "\u00a0%", label: "arbeiten täglich damit", sub: "unter allen, die KI-Coding-Werkzeuge nutzen" },
  { wert: 44, suffix: "\u00a0%", label: "mit Sicherheitslücke", sub: "der KI-Codeaufgaben im Test von Veracode" },
  { wert: 19, suffix: "\u00a0%", label: "langsamer", sub: "waren erfahrene Entwickler mit KI, gefühlt 20\u00a0% schneller" },
];

// Google-Suchen pro Monat in Deutschland nach „vibe coding“, DataForSEO, abgerufen am 15.12.2026.
const suchen = [
  { label: "Dez", lang: "Dezember 2025", wert: 33100 },
  { label: "Jan", lang: "Januar 2026", wert: 33100 },
  { label: "Feb", lang: "Februar 2026", wert: 33100 },
  { label: "Mär", lang: "März 2026", wert: 33100 },
  { label: "Apr", lang: "April 2026", wert: 27100 },
  { label: "Mai", lang: "Mai 2026", wert: 33100 },
  { label: "Jun", lang: "Juni 2026", wert: 33100 },
  { label: "Jul", lang: "Juli 2026", wert: 27100 },
  { label: "Aug", lang: "August 2026", wert: 22200 },
  { label: "Sep", lang: "September 2026", wert: 22200 },
  { label: "Okt", lang: "Oktober 2026", wert: 74000 },
  { label: "Nov", lang: "November 2026", wert: 40500 },
];

// Veracode, 2026 GenAI Code Security Report (28.7.2026): Anteil sicher gelöster Aufgaben je Art der Lücke.
const sicherheit = [
  { label: "Verschlüsselung", zusatz: "ein sicheres Verfahren wählen", wert: 87 },
  { label: "SQL-Injection", zusatz: "Angriffe auf die Datenbank über Eingaben", wert: 83 },
  { label: "Cross-Site-Scripting", zusatz: "fremder Code, der über Eingaben auf die Seite gelangt", wert: 15 },
  { label: "Log-Injection", zusatz: "gefälschte Einträge in Protokolldateien", wert: 12 },
];

// Stack Overflow Developer Survey 2026, KI-Kapitel: genutzte Coding-Agenten, n = 12.255, Mehrfachnennung.
const agenten = [
  { label: "Claude Code", wert: 66 },
  { label: "GitHub Copilot", wert: 59 },
  { label: "OpenAI Codex", wert: 30 },
  { label: "Cursor", wert: 26 },
  { label: "Google Antigravity", wert: 16 },
];

// Sterne, Lizenz und letzte Änderung per GitHub-API am 15.12.2026 geprüft. Alle fünf stehen auch im Startpaket.
const plugins = [
  { name: "ponytail", repo: "DietrichGebert/ponytail", d: "Claude baut die einfachste Lösung, die wirklich läuft. Das schont dein Kontingent.", sterne: "214.000", lizenz: "MIT" },
  { name: "planning-with-files", repo: "OthmanAdi/planning-with-files", d: "Legt bei großen Aufgaben Plan und Fortschritt als Dateien ab. Nach einem Neustart macht Claude dort weiter.", sterne: "29.000", lizenz: "MIT" },
  { name: "Matt Pococks Skills", repo: "mattpocock/skills", d: "Mit /grill-me fragt Claude so lange nach, bis jede offene Stelle in deinem Plan geklärt ist.", sterne: "348.000", lizenz: "MIT" },
  { name: "impeccable", repo: "pbakaus/impeccable", d: "Kritisiert und poliert das Design deiner Webseite: Abstände, Schriften und Farben.", sterne: "127.000", lizenz: "Apache 2.0" },
  { name: "claude-hud", repo: "jarrodwatts/claude-hud", d: "Zeigt unten im Terminal, wie voll das Gedächtnis der Unterhaltung ist und woran Claude gerade arbeitet.", sterne: "29.000", lizenz: "MIT" },
];

const gewohnheiten = [
  { t: "Eine Aufgabe, eine Unterhaltung.", d: "Ist sie erledigt, tippst du /clear und fängst frisch an." },
  { t: "Lange Unterhaltungen verdichten.", d: "/compact fasst den bisherigen Verlauf zusammen." },
  { t: "Dateien beim Namen nennen.", d: "Mit @ und dem Dateinamen muss Claude nicht erst suchen." },
  { t: "Die CLAUDE.md kurz halten.", d: "Lange Anleitungen wandern in Skills." },
  { t: "Erst der Plan.", d: "Ein guter Plan spart viele Runden mit Korrekturen." },
  { t: "Kleines Modell für Kleines.", d: "Mit /model wechselst du für einfache Aufgaben." },
];

const learnings = [
  { t: "Der Plan ist die Arbeit.", d: "Die meiste Zeit spare ich, bevor die erste Zeile Code entsteht." },
  { t: "Kleiner ist besser.", d: "Die einfachste Lösung, die läuft, ist fast immer die richtige." },
  { t: "Nie ohne Vorschau live.", d: "Jede Änderung sehe ich mir vorher an, auf dem Laptop und auf dem Handy." },
  { t: "Gefühl ist kein Test.", d: "Was fertig aussieht, muss noch nicht fertig sein." },
  { t: "Was gut läuft, wird ein Skill.", d: "So muss ich nichts zweimal erklären." },
];

const quellen = [
  { t: "Wikipedia: Vibe-Coding", href: "https://de.wikipedia.org/wiki/Vibe-Coding" },
  { t: "Collins Dictionary: Wort des Jahres 2025", href: "https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/" },
  { t: "Linus Torvalds: AudioNoise auf GitHub", href: "https://github.com/torvalds/AudioNoise" },
  { t: "Fraunhofer IESE: Vibe Coding verstehen (27. November 2025)", href: "https://www.iese.fraunhofer.de/blog/vibe-coding-definition-potenziale-risiken/" },
  { t: "Veracode: 2026 GenAI Code Security Report (28. Juli 2026)", href: "https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk/" },
  { t: "METR: Studie mit erfahrenen Entwicklern (10. Juli 2025)", href: "https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/" },
  { t: "METR: Nachtrag zur Studie (24. Februar 2026)", href: "https://metr.org/blog/2026-02-24-uplift-update/" },
  { t: "Stack Overflow Developer Survey 2026, Kapitel KI", href: "https://survey.stackoverflow.co/2026/ai" },
  { t: "Claude-Code-Doku: Planmodus", href: "https://code.claude.com/docs/de/permission-modes" },
  { t: "Claude-Code-Doku: Kosten und Token sparen", href: "https://code.claude.com/docs/de/costs" },
];

const faq = [
  {
    q: "Was ist Vibe Coding?",
    a: "Vibe Coding ist Programmieren nach Gefühl: Du beschreibst in normaler Sprache, was eine Software tun soll, und eine KI schreibt den Code. Den Begriff hat Andrej Karpathy im Februar 2025 geprägt. Das Collins-Wörterbuch hat ihn zum Wort des Jahres 2025 gekürt.",
  },
  {
    q: "Wie geht Vibe Coding?",
    a: "In sieben Schritten: Ziel in einem Satz aufschreiben, ein Werkzeug wie Claude Code einrichten, Claude im Planmodus planen lassen, Regeln in der CLAUDE.md festhalten, Skills nutzen, in kleinen Schritten bauen und prüfen und vor dem Livegang auf Sicherheit prüfen.",
  },
  {
    q: "Ist Vibe Coding gut?",
    a: "Für Ideen, Prototypen, Webseiten und kleine Werkzeuge ja. Das Fraunhofer IESE sieht die Stärke in frühen Phasen. Sobald Kundendaten, Geld oder Anmeldungen im Spiel sind, brauchst du zusätzlich Tests und eine Prüfung.",
  },
  {
    q: "Ist Vibe Coding gefährlich?",
    a: "Ungeprüft schon: Laut Veracode steckte 2026 in rund 44 Prozent der KI-Codeaufgaben eine Sicherheitslücke. Am schwächsten war KI dort, wo Besucher etwas eingeben, etwa in Formularen. Darum gehören Tests und eine Sicherheitsprüfung vor jeden Livegang.",
  },
  {
    q: "Welche KI ist die beste für Vibe Coding?",
    a: "Unter Entwicklern ist Claude Code das meistgenutzte Werkzeug: 66 Prozent derer, die Coding-Agenten nutzen, arbeiten laut Stack Overflow 2026 damit. Für Projekte ganz ohne Code sind Lovable, Replit und v0 verbreitet.",
  },
  {
    q: "Kann man mit ChatGPT Vibe Coding?",
    a: "Ja, mit Codex von OpenAI, das direkt mit deinen Dateien arbeitet. Im normalen Chat geht es auch, dann kopierst du den Code aber selbst in deine Dateien.",
  },
  {
    q: "Was ist der Planmodus in Claude Code?",
    a: "Im Planmodus liest Claude deine Dateien und schlägt einen Plan vor, ändert aber nichts. Du schaltest ihn mit Shift und Tab ein, schreibst /plan vor deinen Auftrag oder startest mit claude --permission-mode plan. Erst wenn du den Plan freigibst, beginnt Claude zu bauen.",
  },
];

const howto = [
  { name: "Ziel in einem Satz aufschreiben", text: "Beantworte vor dem Start eine Frage: Was soll am Ende funktionieren?" },
  { name: "Werkzeug einrichten", text: "Installiere Claude Code und melde dich mit einem bezahlten Claude-Plan an. Zum Lernen reicht der Pro-Plan." },
  { name: "Claude zuerst planen lassen", text: "Schalte den Planmodus mit Shift und Tab ein. Claude liest deine Dateien und schlägt einen Plan vor, ändert aber nichts, bis du ihn freigibst." },
  { name: "Regeln in der CLAUDE.md festhalten", text: "Lege mit /init eine CLAUDE.md an: wer du bist, worum es geht, welche Regeln gelten. Halte sie kurz." },
  { name: "Skills nutzen", text: "Schreib wiederkehrende Anleitungen einmal in einen Skill, statt sie in jeder Unterhaltung neu zu erklären." },
  { name: "In kleinen Schritten bauen und ein Prüfziel geben", text: "Lass eine Sache bauen, prüf sie, dann kommt die nächste. Gib Claude ein erwartetes Ergebnis, einen Screenshot oder einen Test." },
  { name: "Vor dem Livegang auf Sicherheit prüfen", text: "Passwörter gehören in eine eigene Datei, jede Änderung erst in die Vorschau, Formulare und Anmeldungen bekommen eine Sicherheitsprüfung." },
];

const articleSchemaJson = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Vibe Coding: Was es ist und wie es Schritt für Schritt gelingt",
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
    { "@type": "ListItem", position: 3, name: "Vibe Coding", item: url },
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
  name: "Vibe Coding mit Plan: Schritt für Schritt",
  description: "In sieben Schritten von der Idee zur fertigen Software mit Claude Code, mit Planmodus, Skills und Prüfung.",
  inLanguage: "de-DE",
  step: howto.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
});

// Lesbarkeit für Leser ab 50: dunkle Fließtext-Farbe, Links in dunklem Gold, keine halb durchsichtige Schrift.
const proseBlock =
  "prose prose-lg max-w-none font-satoshi leading-[1.8] text-[#57514A] prose-headings:font-instrument prose-headings:font-normal prose-headings:text-deep-charcoal prose-strong:text-deep-charcoal prose-a:text-[#7A5C18] prose-a:underline prose-a:decoration-refined-gold prose-a:underline-offset-4 prose-a:py-3 hover:prose-a:text-deep-charcoal prose-h2:text-3xl md:prose-h2:text-[2.6rem] prose-h2:mt-4 prose-h2:mb-6 prose-h2:leading-[1.15] prose-h3:text-2xl prose-p:mb-6 prose-li:mb-2 prose-code:before:content-none prose-code:after:content-none prose-code:rounded prose-code:bg-warm-light prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:text-deep-charcoal";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const codeHell = "whitespace-nowrap rounded bg-warm-light px-1.5 py-0.5 font-mono text-[15px] text-deep-charcoal";
const codeDunkel = "whitespace-nowrap rounded bg-[#15120d] px-1.5 py-0.5 font-mono text-[15px] text-gold-light";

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

function Schritt({ n, titel, dunkel = false, children }: { n: number; titel: string; dunkel?: boolean; children: React.ReactNode }) {
  return (
    <li>
      <ScrollReveal>
        <div
          className={
            dunkel
              ? "rounded-2xl border border-refined-gold/40 bg-deep-charcoal p-6 shadow-[0_30px_70px_rgba(184,150,62,0.12)] md:p-10"
              : "rounded-r-2xl border-l-4 border-refined-gold bg-cream p-6 md:p-8"
          }
        >
          <div className="flex gap-4 md:gap-6">
            <span className={`w-8 flex-shrink-0 font-instrument text-4xl leading-none ${dunkel ? "text-gold-light" : "text-[#7A5C18]"}`}>{n}</span>
            <div className="min-w-0 flex-1">
              {dunkel && (
                <p className="mb-3 flex items-center gap-2 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-gold-light">
                  <Sparkles className="h-4 w-4" aria-hidden /> Der wichtigste Schritt
                </p>
              )}
              <h3 className={`font-instrument text-2xl leading-snug md:text-[1.75rem] ${dunkel ? "text-white" : "text-deep-charcoal"}`}>{titel}</h3>
              <div
                className={`mt-3 flex flex-col gap-4 font-satoshi text-[17px] leading-relaxed [&_a]:underline [&_a]:decoration-refined-gold [&_a]:underline-offset-4 ${
                  dunkel ? "text-[#E9E4DA] [&_a]:text-gold-light" : "text-[#57514A] [&_a]:text-[#7A5C18]"
                }`}
              >
                {children}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </li>
  );
}

export default function VibeCodingPage() {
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
            <Link href="/claude-code" className="-my-3.5 py-3.5 font-mono text-[13px] uppercase tracking-widest text-gold-light underline decoration-gold-light underline-offset-4 transition-colors hover:text-white">
              Alles zu Claude Code
            </Link>
          </div>
          <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-[13px] uppercase tracking-widest">
            <span className="rounded-full border border-gold-light bg-[#2E2B26] px-3 py-1 text-gold-light">KI-Akademie · Vibe Coding</span>
            <span className="text-[#E9E4DA]">Dezember 2026</span>
            <span className="text-[#E9E4DA]">12 Min Lesezeit</span>
          </div>
          <h1 className="mb-6 max-w-[1100px] font-instrument text-[clamp(2.5rem,5vw,5rem)] leading-[1.05] text-white">
            Vibe Coding. <span className="italic text-gold-light">Schritt für Schritt, mit Plan.</span>
          </h1>
          <p className="max-w-[760px] font-satoshi text-lg leading-relaxed text-[#E9E4DA] md:text-xl">
            Was Vibe Coding ist, was Studien zu Tempo und Sicherheit sagen und wie du mit Planmodus, Skills und Prüfung sicher ans Ziel kommst.
          </p>
        </div>
      </section>

      {/* DIE KURZE ANTWORT */}
      <section className="mx-auto w-full max-w-[860px] px-6 pt-16 sm:px-12 md:px-24">
        <div className="rounded-r-lg border-l-2 border-refined-gold bg-cream p-8 md:p-10">
          <p className="mb-5 font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">Die kurze Antwort vorab</p>
          <p className="font-satoshi text-lg leading-relaxed text-deep-charcoal">
            Vibe Coding heißt: Du beschreibst in normaler Sprache, was eine Software tun soll, und eine KI schreibt den Code. Den Begriff hat Andrej Karpathy Anfang 2025 geprägt. Für Ideen und Prototypen ist das großartig. Sobald Kunden, Geld oder Daten im Spiel sind, brauchst du einen <strong>Plan, Tests und eine Prüfung</strong>. Wie das geht, zeige ich dir Schritt für Schritt.
          </p>
        </div>
      </section>

      {/* WAS IST VIBE CODING */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Was ist Vibe Coding?</h2>
            <p className={dropCapClass}>
              Über 15 Jahre habe ich Webauftritte begleitet, mit Agenturen, Baukästen und Entwicklern. Heute baue ich von meinem Schreibtisch in Tiflis aus vieles selbst: diese Webseite, mein Mailprogramm, mein Cockpit für den Alltag und eine offene <Link href="/code-bibliothek">Bibliothek mit Webseiten-Bausteinen</Link>. Ich schreibe dafür kaum eine Zeile Code. Ich beschreibe, was ich brauche, und Claude Code baut es. Das hat einen Namen: Vibe Coding. Und es hat einen Haken, über den wenige sprechen. Ohne Plan wird aus Tempo schnell Chaos.
            </p>
            <p>
              Vibe Coding bedeutet Programmieren nach Gefühl. Du sagst einer KI, was du willst, schaust dir das Ergebnis an und sagst, was sich ändern soll. Den Code selbst liest du kaum. Der{" "}
              <a href="https://de.wikipedia.org/wiki/Vibe-Coding" {...ext}>Begriff</a> stammt von Andrej Karpathy, Mitgründer von OpenAI und früher KI-Chef bei Tesla. Anfang Februar 2025 beschrieb er so seine Wochenend-Projekte: Er nimmt einfach an, was die KI vorschlägt.
            </p>
            <p>
              Danach ging der Begriff um die Welt. Im März 2025 nahm ihn Merriam-Webster als Slang auf, im November 2025 kürte ihn das{" "}
              <a href="https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/" {...ext}>Collins-Wörterbuch</a> zum Wort des Jahres. Selbst Linus Torvalds, der Erfinder von Linux, schreibt in einem{" "}
              <a href="https://github.com/torvalds/AudioNoise" {...ext}>seiner Projekte</a>, ein kleines Python-Werkzeug sei „basically written by vibe-coding“. Auch in Deutschland wird viel danach gesucht:
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal className="mx-auto mt-4 max-w-[900px]">
          <BalkenDiagramm
            richtung="senkrecht"
            titel="So oft wird in Deutschland nach „Vibe Coding“ gesucht"
            untertitel="Google-Suchen im Monat, Dezember 2025 bis November 2026. Spitze im Oktober mit 74.000."
            daten={suchen}
            max={80000}
            achse={[0, 20000, 40000, 60000, 80000]}
            beschriftet={[10]}
            spalten={["Monat", "Suchen"]}
            quelle={<>Quelle: DataForSEO, Daten von Google Ads für Deutschland, abgerufen am 15. Dezember 2026.</>}
          />
        </ScrollReveal>
        <div className="mt-10">
          <FuerDich>
            Für eigene Software reicht es heute, gut zu beschreiben, was du willst. Dazu kommt ein Gespür dafür, wann du genauer hinschauen solltest. Beides lernst du in diesem Artikel.
          </FuerDich>
        </div>
      </section>

      {/* ZAHLEN */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-16 sm:px-12 md:px-24">
        <ScrollReveal>
          <p className="mb-6 text-center font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">Vibe Coding in vier Zahlen</p>
        </ScrollReveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ScrollReveal>
            <div className="flex h-full flex-col rounded-2xl border border-refined-gold/40 bg-[#2E2B26] p-6 md:p-7">
              <span className="mb-2 font-instrument text-4xl leading-none text-gold-light md:text-5xl">33.100</span>
              <span className="mb-1 font-satoshi text-[15px] font-semibold text-white">Suchen im Monat</span>
              <span className="font-satoshi text-[15px] leading-snug text-[#E9E4DA]">nach „vibe coding“ in Deutschland</span>
            </div>
          </ScrollReveal>
          {zahlen.map((z, i) => (
            <ScrollReveal key={z.label} delay={(i + 1) * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-refined-gold/40 bg-[#2E2B26] p-6 md:p-7">
                <span className="mb-2 font-instrument text-4xl leading-none text-gold-light md:text-5xl">
                  <CountUp to={z.wert} suffix={z.suffix} />
                </span>
                <span className="mb-1 font-satoshi text-[15px] font-semibold text-white">{z.label}</span>
                <span className="font-satoshi text-[15px] leading-snug text-[#E9E4DA]">{z.sub}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <p className="mx-auto mt-5 max-w-[820px] font-satoshi text-[15px] leading-relaxed text-[#57514A] [&_a]:py-3.5 [&_a]:text-[#7A5C18] [&_a]:underline [&_a]:decoration-refined-gold [&_a]:underline-offset-4">
          Quellen: Suchdaten von DataForSEO (Google Deutschland, Monatsschnitt der letzten zwölf Monate, von Google gerundet),{" "}
          <a href="https://survey.stackoverflow.co/2026/ai" {...ext}>Stack Overflow Developer Survey 2026</a>,{" "}
          <a href="https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk/" {...ext}>Veracode 2026</a> und{" "}
          <a href="https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/" {...ext}>METR 2025</a>.
        </p>
      </section>

      {/* IST VIBE CODING GUT */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Ist Vibe Coding gut?</h2>
            <p>
              Für die richtigen Aufgaben ja. Das{" "}
              <a href="https://www.iese.fraunhofer.de/blog/vibe-coding-definition-potenziale-risiken/" {...ext}>Fraunhofer-Institut IESE</a> sieht die Stärke in frühen Phasen: Ideen ausprobieren, Prototypen bauen, schnell sehen, ob etwas trägt. Für Tests, Sicherheit und Architektur empfehlen die Forschenden weiter klassische Methoden. Ihr Vorschlag ist ein Mittelweg: Vibe Coding fürs Tempo, sorgfältige Prüfung für die Qualität.
            </p>
            <p>
              Genau so arbeite ich. Was dabei entsteht, zeigen meine <Link href="/case-studies">Case Studies</Link>: vom Mailprogramm mit allen Postfächern bis zum Cockpit, in dem ich Beiträge für Social Media plane und freigebe.
            </p>
            <p>
              Für deine Webseite gibt es dabei eine Abkürzung: In der Code-Bibliothek liegen 30 freie Bausteine, die du per Vibe Coding einbaust. Wie das in vier Schritten geht, steht im Artikel über <Link href="/blog/webseiten-bausteine-code-bibliothek">freie Webseiten-Bausteine</Link>.
            </p>
          </div>
        </ScrollReveal>
        <FuerDich>Nutz Vibe Coding für deine Webseite, kleine Werkzeuge und neue Ideen. Bei allem, was live geht, planst du eine Prüfung ein.</FuerDich>
      </section>

      <GoldDivider />

      {/* WIE GEHT VIBE CODING */}
      <section className="mx-auto w-full max-w-[1100px] px-6 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Wie geht Vibe Coding? Sieben Schritte mit Plan</h2>
            <p>
              Gutes Vibe Coding läuft im Kreis: planen, bauen, prüfen, festhalten. Dann beginnt die nächste Runde. Du entscheidest, was gebaut wird, und Claude macht die Arbeit.
            </p>
          </div>
        </ScrollReveal>
        <div className="mx-auto mt-6 max-w-[820px] rounded-2xl border border-refined-gold/30 bg-pure-surface px-5 py-10 md:px-6 md:py-8">
          <Kreislauf
            mitte="Du entscheidest. Claude arbeitet."
            schluss="Danach beginnt die nächste Runde mit dem Planen."
            schritte={[
              { titel: "Planen", text: "Claude plant und ändert noch nichts." },
              { titel: "Bauen", text: "Ein kleiner Schritt nach dem anderen." },
              { titel: "Prüfen", text: "Vorschau, Test und Sicherheit." },
              { titel: "Festhalten", text: "Was klappt, wird Regel oder Skill." },
            ]}
          />
        </div>

        <ol className="mx-auto mt-12 flex max-w-[820px] flex-col gap-4">
          <Schritt n={1} titel="Schreib dein Ziel in einem Satz auf">
            <p>
              Bevor du startest, beantworte eine Frage: Was soll am Ende funktionieren? Zum Beispiel: „Eine Seite, auf der Kunden einen Termin anfragen und ich eine Mail bekomme.“ Ein klares Ziel spart mehr Zeit als jeder Trick danach.
            </p>
          </Schritt>
          <Schritt n={2} titel="Richte dein Werkzeug ein">
            <p>
              Ich arbeite mit Claude Code. Es liest, schreibt und startet Befehle direkt in deinem Projektordner. Wie die Installation geht, steht in der <Link href="/blog/claude-code-installieren">Anleitung für Mac, Windows und Linux</Link>, was es kostet, im Artikel <Link href="/blog/claude-code-kosten">Was kostet Claude Code?</Link> Zum Lernen reicht der Pro-Plan.
            </p>
          </Schritt>
          <Schritt n={3} titel="Lass Claude zuerst planen" dunkel>
            <p>Im Planmodus liest Claude deine Dateien und schlägt einen Plan vor, ändert aber noch nichts. Du schaltest ihn auf drei Wegen ein:</p>
            <ul className="flex flex-col gap-2 list-disc pl-5 marker:text-gold-light">
              <li>
                Drück während der Arbeit Shift und Tab, bis unten <code className={codeDunkel}>⏸ plan mode on</code> steht.
              </li>
              <li>
                Schreib <code className={codeDunkel}>/plan</code> vor deinen Auftrag.
              </li>
              <li>Oder starte Claude Code gleich im Planmodus:</li>
            </ul>
            <div className="overflow-x-auto overflow-y-hidden whitespace-pre rounded-xl border border-[#4A453D] bg-[#15120d] px-5 py-4 font-mono text-[15px] leading-relaxed text-gold-light">
              <p>claude --permission-mode plan</p>
            </div>
            <p>
              Ist der Plan fertig, fragt Claude, wie es weitergeht: freigeben und loslegen, jede Änderung einzeln prüfen oder weiter am Plan arbeiten. Lies den Plan wie ein Angebot. Fehlt etwas? Ist etwas zu groß gedacht? Jetzt kostet eine Korrektur einen Satz, später eine Stunde. So steht es auch in der{" "}
              <a href="https://code.claude.com/docs/de/permission-modes" {...ext}>Doku zum Planmodus</a>.
            </p>
          </Schritt>
          <Schritt n={4} titel="Halte deine Regeln in der CLAUDE.md fest">
            <p>
              Die CLAUDE.md ist deine Anleitung an Claude: wer du bist, worum es im Projekt geht, welche Regeln gelten. Mit <code className={codeHell}>/init</code> legt Claude sie für dich an. Halt sie kurz, denn Claude liest sie zu Beginn jeder Unterhaltung mit.
            </p>
          </Schritt>
          <Schritt n={5} titel="Nutz Skills, statt alles jedes Mal neu zu erklären">
            <p>
              Ein Skill ist eine kurze Anleitung, die Claude liest, sobald sie zur Aufgabe passt. Deinen Schreibstil oder deine Prüfschritte schreibst du einmal in einen Skill und erklärst sie nie wieder. Anthropic empfiehlt selbst, lange Anweisungen aus der CLAUDE.md in Skills zu verlagern, weil das{" "}
              <a href="https://code.claude.com/docs/de/costs" {...ext}>Tokens spart</a>. Welche sich für den Anfang lohnen, steht im Artikel über <Link href="/blog/claude-code-skills">Claude Code Skills</Link>.
            </p>
          </Schritt>
          <Schritt n={6} titel="Bau in kleinen Schritten und gib Claude ein Prüfziel">
            <p>
              Bitte nie um alles auf einmal. Lass eine Sache bauen, prüf sie, dann kommt die nächste. Gib Claude dabei ein Ziel, an dem es sich selbst prüfen kann: ein erwartetes Ergebnis, einen Screenshot oder einen Test. Das empfiehlt auch Anthropic: Wenn Claude seine Arbeit selbst prüfen kann, erkennt es Probleme, bevor du Korrekturen anfordern musst.
            </p>
            <p>
              Läuft Claude in die falsche Richtung, drück <code className={codeHell}>Esc</code>. Mit <code className={codeHell}>/rewind</code> springst du zu einem früheren Stand zurück.
            </p>
          </Schritt>
          <Schritt n={7} titel="Prüf vor dem Livegang auf Sicherheit">
            <p>Dieser Schritt entscheidet, ob dein Projekt sicher ist. Drei Regeln, die ich nie breche:</p>
            <ul className="flex flex-col gap-3">
              {[
                "Passwörter und Schlüssel gehören in eine eigene Datei, nie in den Code.",
                "Erst eine Vorschau, dann live. Ich sehe mir jede Änderung vorher an.",
                "Bei Formularen, Anmeldung und Datenbanken bitte ich Claude um eine Sicherheitsprüfung und lese das Ergebnis.",
              ].map((r) => (
                <li key={r} className="flex gap-3">
                  <ShieldCheck className="mt-1 h-5 w-5 flex-shrink-0 text-[#7A5C18]" aria-hidden />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </Schritt>
        </ol>
      </section>

      <PullQuote>Lies den Plan wie ein Angebot. Jetzt kostet eine Korrektur einen Satz, später eine Stunde.</PullQuote>

      <StartpaketKasten artikel={slug} titel="Der Spickzettel für deine erste Woche." text="Im kostenlosen Startpaket: Installation für Mac und Windows, Spickzettel, zwei CLAUDE.md-Vorlagen und zehn Skills mit Befehl zum Installieren." />

      {/* IST VIBE CODING GEFÄHRLICH */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Ist Vibe Coding gefährlich?</h2>
            <p>
              Es kann gefährlich werden, wenn du ungeprüft veröffentlichst. Die Sicherheitsfirma{" "}
              <a href="https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk/" {...ext}>Veracode</a> hat über 100 KI-Modelle Code schreiben lassen und auf bekannte Lücken getestet. Ergebnis 2026: In rund 44 Prozent der Aufgaben steckte eine Sicherheitslücke. Formal war der Code fast immer korrekt, sicher war er oft nicht. Seit dem ersten Bericht hat sich daran kaum etwas verändert.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal className="mx-auto mt-4 max-w-[900px]">
          <BalkenDiagramm
            titel="Wo KI-Code die Sicherheitstests besteht"
            untertitel="Anteil der Aufgaben, die über 100 KI-Modelle sicher gelöst haben, je Art der Lücke."
            daten={sicherheit}
            max={100}
            einheit={"\u00a0%"}
            spalten={["Art der Lücke", "sicher gelöst"]}
            quelle={
              <>
                Quelle:{" "}
                <a href="https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk/" {...ext} className="py-3.5 text-[#7A5C18] underline decoration-refined-gold underline-offset-4">
                  Veracode, 2026 GenAI Code Security Report
                </a>
                , 28. Juli 2026.
              </>
            }
          />
        </ScrollReveal>
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto mt-10 max-w-[820px]`}>
            <p>
              In einfachen Worten: Bei bekannten Mustern ist KI gut. Wo Besucher etwas auf deiner Seite eingeben, scheitert sie oft. Genau dort sitzen Kontaktformulare.
            </p>
            <p>
              Ein zweites Risiko sitzt im Kopf. Die Forschungsgruppe METR hat Anfang 2025 gemessen, wie schnell{" "}
              <a href="https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/" {...ext}>erfahrene Entwickler mit KI</a> arbeiten. Sie waren 19 Prozent langsamer, hielten sich aber für 20 Prozent schneller. Im Februar 2026 schreibt METR in einem{" "}
              <a href="https://metr.org/blog/2026-02-24-uplift-update/" {...ext}>Nachtrag</a>, dass sich das inzwischen wahrscheinlich gedreht hat, die Daten dafür aber nur ein schwacher Beleg sind. Die Lehre bleibt: Gefühl ist kein Messwert.
            </p>
            <p>
              Das Fraunhofer IESE nennt ein drittes Risiko: Wer nur Ergebnisse anschaut, versteht sein eigenes System irgendwann nicht mehr. Lass dir von Claude deshalb erklären, was es gebaut hat. Das kostet dich eine Frage.
            </p>
          </div>
        </ScrollReveal>
        <FuerDich>Für Prototypen ist Vibe Coding sicher genug. Vor dem Livegang brauchst du Schritt 6 und 7.</FuerDich>
      </section>

      {/* WELCHE KI */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Welche KI ist die beste für Vibe Coding?</h2>
            <p>
              Unter Entwicklern liegt ein Werkzeug klar vorn. In der{" "}
              <a href="https://survey.stackoverflow.co/2026/ai" {...ext}>Umfrage von Stack Overflow 2026</a> mit über 30.000 Teilnehmenden nutzen 66 Prozent derer, die mit Coding-Agenten arbeiten, Claude Code. Dahinter folgen GitHub Copilot mit 59 und OpenAI Codex mit 30 Prozent.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal className="mx-auto mt-4 max-w-[900px]">
          <BalkenDiagramm
            titel="Welche Coding-Agenten Entwickler nutzen"
            untertitel="Anteil unter 12.255 Befragten, die Coding-Agenten nutzen. Mehrfachnennung möglich."
            daten={agenten}
            max={100}
            einheit={"\u00a0%"}
            spalten={["Coding-Agent", "genutzt von"]}
            quelle={
              <>
                Quelle:{" "}
                <a href="https://survey.stackoverflow.co/2026/ai" {...ext} className="py-3.5 text-[#7A5C18] underline decoration-refined-gold underline-offset-4">
                  Stack Overflow Developer Survey 2026
                </a>
                , Kapitel KI, veröffentlicht am 6. Oktober 2026.
              </>
            }
          />
        </ScrollReveal>
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto mt-10 max-w-[820px]`}>
            <p>
              Bei KI-Werkzeugen ganz ohne Code liegt Lovable mit 38 Prozent vorn, vor Replit und v0 mit je 28 Prozent. Ich nutze Claude Code, weil es direkt in meinen Ordnern arbeitet und sich mit Skills und Plugins erweitern lässt.
            </p>
            <h3>Kann man mit ChatGPT Vibe Coding?</h3>
            <p>
              Ja. OpenAI bietet dafür Codex an, das wie Claude Code direkt mit deinen Dateien arbeitet. Im normalen Chat kannst du dir auch Code schreiben lassen, musst ihn dann aber selbst in deine Dateien kopieren.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <GoldDivider />

      {/* GITHUB */}
      <section className="mx-auto w-full max-w-[1100px] px-6 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Was gibt es auf GitHub Spannendes?</h2>
            <p>
              Auf GitHub teilen Entwickler Skills und Plugins für Claude Code. Diese fünf nutze ich selbst. Alle sind kostenlos, werden gepflegt und stehen unter einer offenen Lizenz, Stand 15. Dezember 2026.
            </p>
          </div>
        </ScrollReveal>
        <ol className="mx-auto mt-8 flex max-w-[820px] flex-col gap-3">
          {plugins.map((p, i) => (
            <li key={p.repo}>
              <ScrollReveal delay={i * 0.04}>
                <div className="flex gap-5 rounded-r-2xl border-l-4 border-refined-gold bg-cream py-6 pl-6 pr-6">
                  <span className="w-8 flex-shrink-0 font-instrument text-4xl leading-none text-[#7A5C18]">{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="font-instrument text-2xl leading-snug text-deep-charcoal">{p.name}</h3>
                    <a
                      href={`https://github.com/${p.repo}`}
                      {...ext}
                      className="-my-2 inline-block py-2 font-mono text-[15px] text-[#7A5C18] underline decoration-refined-gold underline-offset-4 [overflow-wrap:break-word]"
                    >
                      github.com/<wbr />{p.repo.split("/")[0]}/<wbr />{p.repo.split("/")[1]}
                    </a>
                    <p className="mt-2 font-satoshi text-[16px] leading-relaxed text-[#57514A]">{p.d}</p>
                    <p className="mt-2 font-satoshi text-[15px] text-[#57514A]">
                      Rund {p.sterne} Sterne · Lizenz {p.lizenz}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ol>
        <ScrollReveal>
          <div className="mx-auto mt-8 max-w-[820px] rounded-[28px] border border-refined-gold/40 bg-deep-charcoal p-8 md:p-10">
            <p className="font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">So installierst du ein Plugin, am Beispiel ponytail. Die Befehle tippst du in Claude Code ein:</p>
            <div className="mt-4 overflow-x-auto overflow-y-hidden whitespace-pre rounded-xl border border-[#4A453D] bg-[#15120d] px-5 py-4 font-mono text-[15px] leading-relaxed text-gold-light">
              <p>/plugin marketplace add DietrichGebert/ponytail</p>
              <p>/plugin install ponytail@ponytail</p>
            </div>
            <p className="mt-4 font-satoshi text-[17px] leading-relaxed text-[#E9E4DA] [&_a]:text-gold-light [&_a]:underline [&_a]:decoration-gold-light [&_a]:underline-offset-4">
              Die Befehle für alle fünf stehen im <Link href="/claude-code/startpaket">kostenlosen Startpaket</Link>. Was ponytail genau tut, liest du im <Link href="/blog/claude-code-weniger-code-ponytail">Artikel über ponytail</Link>.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto mt-10 max-w-[820px]`}>
            <p>
              <strong>Bevor du etwas Fremdes installierst:</strong> Plugins können Befehle auf deinem Rechner ausführen. Frag dich, wer dahintersteht, welche Lizenz gilt und ob es gepflegt wird. Und frag Claude: „Prüf dieses Repository, bevor ich es installiere. Was tut es auf meinem Rechner?“ Die fünf Prüffragen im Detail stehen im Artikel über <Link href="/blog/claude-code-skills">Claude Code Skills</Link>.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* TOKENS */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-16 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Wie sparst du beim Vibe Coding Tokens?</h2>
            <p>
              Claude liest bei jeder Antwort den bisherigen Verlauf mit. Je länger die Unterhaltung, desto mehr kostet jede Nachricht. Diese sechs Gewohnheiten nutze ich jeden Tag. Sie decken sich mit den{" "}
              <a href="https://code.claude.com/docs/de/costs" {...ext}>Tipps von Anthropic</a>:
            </p>
          </div>
        </ScrollReveal>
        <ol className="mx-auto mt-6 grid max-w-[820px] gap-3 md:grid-cols-2">
          {gewohnheiten.map((g, i) => (
            <li key={g.t}>
              <ScrollReveal delay={(i % 2) * 0.05} className="h-full">
                <div className="flex h-full gap-4 rounded-xl border border-refined-gold/40 bg-cream p-5">
                  <span className="w-6 flex-shrink-0 font-instrument text-3xl leading-none text-[#7A5C18]">{i + 1}</span>
                  <p className="font-satoshi text-[16px] leading-relaxed text-[#57514A]">
                    <strong className="block text-deep-charcoal">{g.t}</strong>
                    {g.d}
                  </p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ol>
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto mt-8 max-w-[820px]`}>
            <p>
              Für lange Projekte: Lass Claude vor einem Neustart den Zwischenstand in eine Datei schreiben, etwa <code>stand.md</code>. In der neuen Unterhaltung sagst du: „Lies stand.md und mach weiter.“ Wie viel von deinem Kontingent schon verbraucht ist, zeigt <code>/usage</code>. Was die Pläne kosten, steht im Artikel <Link href="/blog/claude-code-kosten">Was kostet Claude Code?</Link>
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* LEARNINGS */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-16 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className="mx-auto max-w-[920px] rounded-[28px] border border-refined-gold/40 bg-deep-charcoal p-8 shadow-[0_30px_70px_rgba(184,150,62,0.12)] md:p-14">
            <p className="mb-4 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-gold-light">Aus meinen Projekten</p>
            <h2 className="mb-8 font-instrument text-3xl leading-tight text-white md:text-5xl">
              Was habe ich beim Vibe Coding <span className="italic text-gold-light">gelernt?</span>
            </h2>
            <ol className="flex flex-col gap-6">
              {learnings.map((l, i) => (
                <li key={l.t} className="flex gap-5 border-t border-[#4A453D] pt-6">
                  <span className="w-8 flex-shrink-0 font-instrument text-3xl leading-none text-gold-light">{i + 1}</span>
                  <p className="font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">
                    <strong className="font-semibold text-white">{l.t}</strong> {l.d}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>
      </section>

      {/* FAQ */}
      <section className="mx-auto w-full max-w-[900px] px-6 pt-24 sm:px-12 md:px-24">
        <ScrollReveal>
          <p className="mb-4 text-center font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">Häufige Fragen</p>
          <h2 className="mb-12 text-center font-instrument text-3xl leading-[1.1] text-deep-charcoal md:text-5xl">Was Leser zu Vibe Coding fragen.</h2>
        </ScrollReveal>
        <div className="flex flex-col gap-3">
          {faq.map((f, i) => (
            <ScrollReveal key={f.q} delay={i * 0.04}>
              <details className="group rounded-xl border border-refined-gold/40 bg-cream px-6 py-5 transition-colors hover:border-refined-gold [&_summary::-webkit-details-marker]:hidden">
                <summary className="-my-1.5 flex cursor-pointer list-none items-center justify-between gap-6 py-1.5">
                  <h3 className="font-instrument text-xl text-deep-charcoal">{f.q}</h3>
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-refined-gold text-xl text-[#7A5C18] transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 font-satoshi text-[17px] leading-relaxed text-[#57514A]">{f.a}</p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* QUELLEN */}
      <section className="mx-auto w-full max-w-[900px] px-6 pt-16 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className="rounded-2xl border border-[#E4DDD1] p-6 md:p-8">
            <p className="mb-4 font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">Quellen, nachgelesen am 15. Dezember 2026</p>
            <ul className="flex flex-col gap-1 font-satoshi text-[15px] leading-relaxed text-[#57514A]">
              {quellen.map((q) => (
                <li key={q.href}>
                  <a href={q.href} {...ext} className="inline-block py-1.5 text-[#7A5C18] underline decoration-refined-gold underline-offset-4 hover:text-deep-charcoal">
                    {q.t}
                  </a>
                </li>
              ))}
              <li className="py-1.5">Suchzahlen: DataForSEO, Daten von Google Ads für Deutschland</li>
            </ul>
          </div>
        </ScrollReveal>
      </section>

      {/* WIE GEHT ES WEITER: Kurs zuerst, Sparringsraum als zweiter Weg (Iljas Wunsch vom 15.12.2026) */}
      <section className="mt-24 w-full bg-[#080604] px-6 py-16 sm:px-12 md:py-24">
        <div className="mx-auto w-full max-w-[1100px]">
          <p className="mb-4 text-center font-mono text-[13px] uppercase tracking-[0.22em] text-gold-light">Wie geht es für dich weiter?</p>
          <h2 className="mx-auto mb-12 max-w-[760px] text-center font-instrument text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.1] text-white">
            Vibe Coding lernen, <span className="italic text-gold-light">mit deiner eigenen Webseite.</span>
          </h2>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <Link
              href="/akademie/webseiten-mit-claude-code"
              data-umami-event="vibe-coding-weiter"
              data-umami-event-ziel="webkurs"
              className="group flex flex-col rounded-[5px] border border-refined-gold/50 bg-gradient-to-br from-[#2a2217] via-[#14100b] to-[#100c07] p-7 transition-colors hover:border-gold-light sm:p-10"
            >
              <span className="mb-3 font-mono text-[13px] uppercase tracking-[0.22em] text-gold-light">Webseiten-Kurs mit Claude Code</span>
              <span className="font-instrument text-3xl leading-tight text-white md:text-4xl">Sechs Wochen live, von der Idee bis zum Launch.</span>
              <span className="mt-4 font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">
                Du baust deine eigene Webseite mit Claude Code: Planung, Gestaltung, Formulare, Sicherheit, Domain und Hosting. Auf der Warteliste erfährst du zuerst, wann es losgeht.
              </span>
              <span className="mt-8 inline-flex items-center gap-2 font-satoshi text-[16px] font-semibold text-gold-light group-hover:text-white">
                Zur Warteliste <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
            <Link
              href="/sparringsraum"
              data-umami-event="vibe-coding-weiter"
              data-umami-event-ziel="sparringsraum"
              className="group flex flex-col rounded-[5px] border border-[#4A453D] bg-[#14100b] p-7 transition-colors hover:border-gold-light sm:p-10"
            >
              <span className="mb-3 font-mono text-[13px] uppercase tracking-[0.22em] text-gold-light">Hängst du fest?</span>
              <span className="font-instrument text-3xl leading-tight text-white">Der KI-Sparringsraum.</span>
              <span className="mt-4 font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">
                Zweimal im Monat live per Zoom, ab 15. Januar: Hilfe mit Claude Code und Zeit für deine Fragen.
              </span>
              <span className="mt-8 inline-flex items-center gap-2 font-satoshi text-[16px] font-semibold text-gold-light group-hover:text-white">
                Zum Sparringsraum <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </div>
          <p className="mx-auto mt-10 max-w-[760px] text-center font-satoshi text-[16px] leading-relaxed text-[#E9E4DA] [&_a]:text-gold-light [&_a]:underline [&_a]:decoration-gold-light [&_a]:underline-offset-4">
            Lieber erst allein loslegen? Hol dir das <Link href="/claude-code/startpaket">kostenlose Startpaket</Link> oder nimm dir freie Bausteine aus der <Link href="/code-bibliothek" className="whitespace-nowrap">Code-Bibliothek</Link>.
          </p>
        </div>
      </section>

      <BlogSpokes slugs={["claude-code-plugins-mcp-hooks", "claude-code-skills", "webseiten-bau-mit-claude-anfaenger"]} />
    </main>
  );
}
