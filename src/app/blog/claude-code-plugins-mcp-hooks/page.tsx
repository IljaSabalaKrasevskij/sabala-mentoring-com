import { ScrollReveal } from "@/components/ui/ScrollReveal";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileCheck, Package, Plug, Puzzle, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { CountUp } from "@/components/blog/CountUp";
import { BlogSpokes } from "@/components/blog/BlogSpokes";
import { dropCapClass, GoldDivider, PullQuote } from "@/components/blog/BlogProse";
import { StartpaketKasten } from "@/components/blog/StartpaketKasten";
import { BalkenDiagramm } from "@/components/blog/BalkenDiagramm";
import { Kreislauf } from "@/components/blog/Kreislauf";

/* Artikel „Plugins, MCP und Hooks“ (15.12.2026, zweiter Artikel in Iljas SEO-Reihenfolge, führt zum Sparringsraum).
   Zielt auf „mcp server“ (18.100 Suchen im Monat in Deutschland, Schwierigkeit 8), „claude code plugins“ (1.300),
   „was ist ein mcp server“ (1.300, steigend) und „claude code hooks“ (480).
   Entwurf mit allen Quellen: Vault, Blog-Drafts/08_Awareness_Claude-Code-Plugins-MCP-Hooks.md.
   Jede Zahl, jedes Datum und jeder Befehl wurde am 15.12.2026 an der Quelle nachgelesen. Iljas Setup am selben Tag gezählt. */

const slug = "claude-code-plugins-mcp-hooks";
const site = "https://sabala-mentoring.com";
const url = `${site}/blog/${slug}`;
const datePublished = "2026-12-15";

const cover = {
  src: `/blog/${slug}/cover.jpg`,
  alt: "Bleistiftskizze: Eine Frau mit grauen Haaren steckt am Schreibtisch einen Stecker in einen Verteiler mit mehreren Anschlüssen, daneben hält ein kleiner Roboter ein Vorhängeschloss",
};

const title = "Claude Code: MCP-Server, Plugins und Hooks erklärt";
const description =
  "Was sind MCP-Server, Plugins und Hooks in Claude Code? Einfach erklärt, mit Befehlen zum Einrichten und fünf Regeln, mit denen du sicher bleibst.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description: "Was Plugins, MCP-Server und Hooks in Claude Code sind, wie du sie einrichtest und wie du dabei die Kontrolle behältst.",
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
  knowsAbout: ["Claude Code", "Model Context Protocol", "MCP-Server", "Claude Code Plugins", "Claude Code Hooks", "KI im Unternehmen"],
};

const bausteine = [
  { icon: Puzzle, t: "Skill", d: "Wissen und Abläufe, die Claude bei Bedarf liest.", b: "Deine Checkliste für einen neuen Blogartikel." },
  { icon: Plug, t: "MCP-Server", d: "Eine Verbindung zu einem anderen Programm.", b: "Claude liest und schreibt direkt in Notion." },
  { icon: Zap, t: "Hook", d: "Eine feste Regel, die automatisch läuft.", b: "Vor jedem Löschbefehl erst fragen." },
  { icon: Package, t: "Plugin", d: "Ein Paket, das Skills, Hooks und MCP-Server bündelt.", b: "Ein Plugin für Commits mit drei fertigen Befehlen." },
];

// Katalogdatei anthropics/claude-plugins-official und Hooks-Anleitung der Doku am 15.12.2026 gezählt.
const zahlen = [
  { wert: 316, label: "Plugins", sub: "im offiziellen Katalog von Anthropic" },
  { wert: 42, label: "davon von Anthropic", sub: "der Rest kommt von Partnern und anderen Autoren" },
  { wert: 35, label: "Momente für Hooks", sub: "an denen eine feste Regel eingreifen kann" },
];

// Google-Suchen pro Monat in Deutschland nach „was ist ein mcp server“, DataForSEO, abgerufen am 15.12.2026.
const suchen = [
  { label: "Dez", lang: "Dezember 2025", wert: 320 },
  { label: "Jan", lang: "Januar 2026", wert: 480 },
  { label: "Feb", lang: "Februar 2026", wert: 720 },
  { label: "Mär", lang: "März 2026", wert: 1000 },
  { label: "Apr", lang: "April 2026", wert: 1300 },
  { label: "Mai", lang: "Mai 2026", wert: 1300 },
  { label: "Jun", lang: "Juni 2026", wert: 1600 },
  { label: "Jul", lang: "Juli 2026", wert: 1600 },
  { label: "Aug", lang: "August 2026", wert: 1300 },
  { label: "Sep", lang: "September 2026", wert: 1600 },
  { label: "Okt", lang: "Oktober 2026", wert: 2400 },
  { label: "Nov", lang: "November 2026", wert: 2900 },
];

const regeln = [
  { t: "Lies, was drin ist.", d: "Bei Plugins zeigt dir /plugin vor dem Installieren, welche Hooks und MCP-Server mitkommen." },
  { t: "Nimm Server vom Anbieter.", d: "Den Notion-Server zum Beispiel direkt von Notion. Bei unbekannten Servern frag dich: Wer steht dahinter?" },
  {
    t: "Behalte die Freigaben im Blick.",
    d: "Neue Versionen von Claude Code starten im Auto-Modus: Ein zweites KI-Modell prüft die Aktionen für dich. Bei einem neuen Server oder heiklen Daten schaltest du mit Shift und Tab in den manuellen Modus. Dann fragt Claude dich vorher.",
  },
  { t: "Sei vorsichtig mit fremden Inhalten.", d: "Server, die Webseiten oder Mails lesen, sind die häufigste Tür für Prompt Injection." },
  { t: "Räum regelmäßig auf.", d: "/mcp, /plugin und /hooks zeigen dir, was aktiv ist. Was du nicht nutzt, fliegt raus." },
];

// Reihenfolge aus der Doku „Claude Code erweitern“, Abschnitt zum schrittweisen Aufbau.
const treppe = [
  { wenn: "Wenn Claude dieselbe Sache zweimal falsch macht", dann: "eine Regel in der CLAUDE.md" },
  { wenn: "Wenn du immer wieder denselben Auftrag tippst", dann: "einen Skill" },
  { wenn: "Wenn du Daten aus einem Programm kopierst, das Claude nicht sieht", dann: "einen MCP-Server" },
  { wenn: "Wenn etwas jedes Mal passieren soll, ohne dass du fragst", dann: "einen Hook" },
  { wenn: "Wenn ein zweites Projekt dasselbe braucht", dann: "ein Plugin" },
];

const quellen = [
  { t: "Claude-Code-Doku: Claude Code erweitern", href: "https://code.claude.com/docs/de/features-overview" },
  { t: "Claude-Code-Doku: MCP", href: "https://code.claude.com/docs/de/mcp" },
  { t: "Claude-Code-Doku: Plugins installieren", href: "https://code.claude.com/docs/de/plugins/install" },
  { t: "Claude-Code-Doku: Plugin-Sicherheit", href: "https://code.claude.com/docs/de/plugins/security" },
  { t: "Claude-Code-Doku: Anthropics Marktplätze", href: "https://code.claude.com/docs/en/plugins/anthropic-marketplaces" },
  { t: "Claude-Code-Doku: Hooks", href: "https://code.claude.com/docs/de/hooks-guide" },
  { t: "Claude-Code-Doku: Sicherheit", href: "https://code.claude.com/docs/de/security" },
  { t: "Claude-Code-Doku: Berechtigungsmodi", href: "https://code.claude.com/docs/de/permission-modes" },
  { t: "Anthropic: Einführung des Model Context Protocol (25. November 2024)", href: "https://www.anthropic.com/news/model-context-protocol" },
  { t: "Anthropic: MCP geht an die Agentic AI Foundation (9. Dezember 2025)", href: "https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation" },
  { t: "Linux Foundation: Gründung der Agentic AI Foundation (9. Dezember 2025)", href: "https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation" },
  { t: "modelcontextprotocol.io: Was ist das Model Context Protocol?", href: "https://modelcontextprotocol.io/docs/getting-started/intro" },
  { t: "GitHub: offizieller Plugin-Katalog von Anthropic", href: "https://github.com/anthropics/claude-plugins-official" },
];

const faq = [
  {
    q: "Was ist der Unterschied zwischen MCP und Skills?",
    a: "MCP verbindet Claude mit anderen Programmen und gibt ihm neue Werkzeuge. Ein Skill bringt Claude Wissen und Abläufe bei, zum Beispiel wie es diese Werkzeuge gut nutzt. Beides ergänzt sich.",
  },
  {
    q: "Was ist der Unterschied zwischen MCP und einer API?",
    a: "Eine API ist die Schnittstelle eines einzelnen Programms, und jede funktioniert anders. MCP ist eine gemeinsame Sprache für KI-Programme. Ein MCP-Server nutzt oft im Hintergrund die API des Programms und übersetzt sie, damit jede KI sie gleich verstehen kann.",
  },
  {
    q: "Können ChatGPT, Gemini und Copilot auch MCP?",
    a: "Ja. Laut Anthropic nutzen ChatGPT, Gemini, Microsoft Copilot, Cursor und Visual Studio Code den Standard (Stand Dezember 2025). OpenAI hat die Stiftung für MCP mitgegründet, Google und Microsoft unterstützen sie.",
  },
  {
    q: "Was kostet ein MCP-Server?",
    a: "Der Standard selbst ist offen und kostenlos. Viele Server sind es auch. Manche gehören zu einem Dienst, für den du ein Konto oder ein Abo brauchst, zum Beispiel Notion. Was Claude Code selbst kostet, steht im Artikel „Was kostet Claude Code?“.",
  },
  {
    q: "Was sind Konnektoren in Claude?",
    a: "So heißen MCP-Server in der Claude-App. Wenn du in claude.ai Konnektoren einrichtest und dich in Claude Code mit demselben Konto anmeldest, kannst du sie dort automatisch nutzen.",
  },
  {
    q: "Brauche ich Programmierkenntnisse für Hooks?",
    a: "Nein. Beschreib Claude in normaler Sprache, was passieren soll, und Claude schreibt den Hook. Mit /hooks siehst du danach alle Hooks auf einen Blick.",
  },
  {
    q: "Wie viele MCP-Server und Plugins sollte ich installieren?",
    a: "So wenige wie nötig. Claude Code lädt die Werkzeuge von MCP-Servern erst, wenn sie gebraucht werden. Das spart Platz im Arbeitsgedächtnis von Claude. Jeder Server und jedes Plugin ist aber eine weitere Tür auf deinen Rechner.",
  },
  {
    q: "Wo finde ich gute MCP-Server?",
    a: "Im Verzeichnis von Anthropic unter claude.ai/directory stehen geprüfte Konnektoren. Viele Anbieter beschreiben ihren Server auch in ihrer eigenen Hilfe.",
  },
];

const howto = [
  { name: "Server aussuchen, dem du vertraust", text: "Nimm den Server direkt vom Anbieter oder aus dem Verzeichnis von Anthropic unter claude.ai/directory." },
  { name: "Server hinzufügen", text: "Gib im Terminal den Befehl claude mcp add ein, zum Beispiel: claude mcp add --transport http notion https://mcp.notion.com/mcp" },
  { name: "Anmelden", text: "Starte Claude Code, tipp /mcp, wähl den Server aus und melde dich im Browser beim Anbieter an." },
  { name: "Ausprobieren", text: "Frag Claude etwas, das nur mit dem Programm geht. Für den ersten Test schaltest du mit Shift und Tab in den manuellen Modus, dann fragt Claude vor dem neuen Werkzeug." },
];

const articleSchemaJson = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Plugins, MCP und Hooks: So erweiterst du Claude Code sicher",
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
    { "@type": "ListItem", position: 3, name: "Plugins, MCP und Hooks", item: url },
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
  name: "MCP-Server mit Claude Code verbinden",
  description: "In vier Schritten verbindest du Claude Code mit einem anderen Programm, am Beispiel Notion.",
  inLanguage: "de-DE",
  step: howto.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
});

// Lesbarkeit für Leser ab 50: dunkle Fließtext-Farbe, Links in dunklem Gold, keine halb durchsichtige Schrift.
const proseBlock =
  "prose prose-lg max-w-none font-satoshi leading-[1.8] text-[#57514A] prose-headings:font-instrument prose-headings:font-normal prose-headings:text-deep-charcoal prose-strong:text-deep-charcoal prose-a:text-[#7A5C18] prose-a:underline prose-a:decoration-refined-gold prose-a:underline-offset-4 prose-a:py-3 hover:prose-a:text-deep-charcoal prose-h2:text-3xl md:prose-h2:text-[2.6rem] prose-h2:mt-4 prose-h2:mb-6 prose-h2:leading-[1.15] prose-h3:text-2xl prose-p:mb-6 prose-li:mb-2 prose-code:before:content-none prose-code:after:content-none prose-code:rounded prose-code:bg-warm-light prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:text-deep-charcoal";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const codeHell = "whitespace-nowrap rounded bg-warm-light px-1.5 py-0.5 font-mono text-[15px] text-deep-charcoal";
const codeDunkel = "whitespace-nowrap rounded bg-[#15120d] px-1.5 py-0.5 font-mono text-[15px] text-gold-light";
const codeKasten = "overflow-x-auto overflow-y-hidden whitespace-pre rounded-xl border border-[#4A453D] bg-[#15120d] px-5 py-4 font-mono text-[15px] leading-relaxed text-gold-light";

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

export default function ClaudeCodePluginsMcpHooksPage() {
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
            <span className="rounded-full border border-gold-light bg-[#2E2B26] px-3 py-1 text-gold-light">KI-Akademie · Claude Code erweitern</span>
            <span className="text-[#E9E4DA]">Dezember 2026</span>
            <span className="text-[#E9E4DA]">11 Min Lesezeit</span>
          </div>
          <h1 className="mb-6 max-w-[1100px] font-instrument text-[clamp(2.5rem,5vw,5rem)] leading-[1.05] text-white">
            Plugins, MCP und Hooks. <span className="italic text-gold-light">So erweiterst du Claude Code sicher.</span>
          </h1>
          <p className="max-w-[760px] font-satoshi text-lg leading-relaxed text-[#E9E4DA] md:text-xl">
            Was Plugins, MCP-Server und Hooks sind, wofür du sie brauchst und wie du die Kontrolle behältst. Mit Befehlen zum Einrichten und fünf Regeln für deine Sicherheit.
          </p>
        </div>
      </section>

      {/* DIE KURZE ANTWORT */}
      <section className="mx-auto w-full max-w-[860px] px-6 pt-16 sm:px-12 md:px-24">
        <div className="rounded-r-lg border-l-2 border-refined-gold bg-cream p-8 md:p-10">
          <p className="mb-5 font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">Die kurze Antwort vorab</p>
          <p className="font-satoshi text-lg leading-relaxed text-deep-charcoal">
            Claude Code lässt sich auf vier Arten erweitern. Skills bringen Claude Wissen und Abläufe bei. MCP-Server verbinden Claude mit anderen Programmen wie Notion oder deinem Kalender. Hooks sind feste Regeln, die in bestimmten Momenten automatisch laufen. Plugins bündeln all das zum Installieren. Weil Erweiterungen Programme starten und auf deine Daten zugreifen können, <strong>installierst du nur, was du geprüft hast</strong>.
          </p>
        </div>
      </section>

      {/* WAS IST EINE ERWEITERUNG */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Was ist eine Erweiterung in Claude Code?</h2>
            <p className={dropCapClass}>
              Für diesen Artikel habe ich nachgezählt, was an meinem Claude Code alles dranhängt: 16 MCP-Server, 37 Plugins und 14 Hooks. Einen der Hooks habe ich bewusst eingerichtet. Die anderen 13 hatte ein Programm mitgebracht, das ich einmal ausprobiert habe. Gemerkt habe ich das erst beim Nachzählen.
            </p>
            <p>
              Genau darum geht es hier. Erweiterungen machen Claude Code viel stärker. Sie können aber auch Dinge auf deinem Rechner tun, von denen du nichts mitbekommst. Von Haus aus kann Claude Code Dateien lesen und schreiben, Befehle ausführen und im Netz suchen. Mit Erweiterungen bringst du ihm mehr bei. Die{" "}
              <a href="https://code.claude.com/docs/de/features-overview" {...ext}>offizielle Doku</a> nennt vier Bausteine, die du kennen solltest:
            </p>
          </div>
        </ScrollReveal>
        <ul className="mx-auto mt-4 grid max-w-[820px] gap-3 sm:grid-cols-2">
          {bausteine.map((b, i) => (
            <li key={b.t}>
              <ScrollReveal delay={(i % 2) * 0.05} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-refined-gold/40 bg-cream p-6">
                  <b.icon className="mb-3 h-7 w-7 text-[#7A5C18]" aria-hidden />
                  <h3 className="font-instrument text-2xl leading-snug text-deep-charcoal">{b.t}</h3>
                  <p className="mt-2 font-satoshi text-[17px] leading-relaxed text-[#57514A]">{b.d}</p>
                  <p className="mt-3 font-satoshi text-[15px] leading-relaxed text-[#57514A]">
                    <span className="font-semibold text-deep-charcoal">Beispiel:</span> {b.b}
                  </p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto mt-10 max-w-[820px]`}>
            <p>
              Der wichtigste Unterschied: Einen Skill liest Claude und entscheidet selbst, wie es ihn anwendet. Ein Hook läuft immer, ohne dass Claude gefragt wird. Ein MCP-Server gibt Claude neue Werkzeuge in die Hand. Ein Plugin ist nur die Verpackung. Skills habe ich in einem eigenen Artikel erklärt: <Link href="/blog/claude-code-skills">Claude Code Skills</Link>.
            </p>
          </div>
        </ScrollReveal>
        <FuerDich>Du musst nicht alles auf einmal lernen. Fang mit dem an, was dir im Alltag fehlt.</FuerDich>
      </section>

      {/* ZAHLEN */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-16 sm:px-12 md:px-24">
        <ScrollReveal>
          <p className="mb-6 text-center font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">Erweiterungen in vier Zahlen</p>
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
          <ScrollReveal delay={0.18}>
            <div className="flex h-full flex-col rounded-2xl border border-refined-gold/40 bg-[#2E2B26] p-6 md:p-7">
              <span className="mb-2 font-instrument text-4xl leading-none text-gold-light md:text-5xl">10.000+</span>
              <span className="mb-1 font-satoshi text-[15px] font-semibold text-white">MCP-Server</span>
              <span className="font-satoshi text-[15px] leading-snug text-[#E9E4DA]">aktiv und öffentlich, laut Anthropic im Dezember 2025</span>
            </div>
          </ScrollReveal>
        </div>
        <p className="mx-auto mt-5 max-w-[820px] font-satoshi text-[15px] leading-relaxed text-[#57514A] [&_a]:py-3.5 [&_a]:text-[#7A5C18] [&_a]:underline [&_a]:decoration-refined-gold [&_a]:underline-offset-4">
          Quellen: <a href="https://github.com/anthropics/claude-plugins-official" {...ext}>Katalogdatei von Anthropic auf GitHub</a> und{" "}
          <a href="https://code.claude.com/docs/de/hooks-guide" {...ext}>Hooks-Anleitung</a>, beide gezählt am 15. Dezember 2026, und{" "}
          <a href="https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation" {...ext}>Anthropic, 9. Dezember 2025</a>.
        </p>
      </section>

      {/* WAS IST MCP */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Was ist MCP, einfach erklärt?</h2>
            <p>
              MCP steht für Model Context Protocol. Das ist eine gemeinsame Sprache, über die KI-Programme mit anderen Programmen reden. Die{" "}
              <a href="https://modelcontextprotocol.io/docs/getting-started/intro" {...ext}>Macher</a> vergleichen MCP mit einem USB-C-Anschluss: ein Stecker, der überall passt. Früher brauchte jede Verbindung zwischen einer KI und einem Programm eine eigene Lösung. Mit MCP baut ein Anbieter einmal einen Anschluss, und jede KI, die MCP spricht, kann ihn nutzen.
            </p>
            <p>
              Anthropic, die Firma hinter Claude, hat MCP am{" "}
              <a href="https://www.anthropic.com/news/model-context-protocol" {...ext}>25. November 2024</a> als offenen Standard vorgestellt. Am{" "}
              <a href="https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation" {...ext}>9. Dezember 2025</a> hat Anthropic MCP an die Agentic AI Foundation abgegeben, eine neue Stiftung unter dem Dach der{" "}
              <a href="https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation" {...ext}>Linux Foundation</a>. Gegründet haben sie Anthropic, Block und OpenAI, unterstützt von Google, Microsoft, AWS, Cloudflare und Bloomberg. MCP gehört damit keiner einzelnen Firma mehr.
            </p>
            <h3>Was ist ein MCP-Server?</h3>
            <p>
              Ein MCP-Server ist ein kleines Programm, das Claude neue Werkzeuge gibt. Der Notion-Server gibt Claude zum Beispiel Werkzeuge wie „Seite suchen“ oder „Seite anlegen“. Claude ruft diese Werkzeuge auf, wenn dein Auftrag sie braucht. Es gibt zwei Arten:
            </p>
            <ul>
              <li>
                <strong>Server im Netz:</strong> Der Anbieter betreibt ihn, du verbindest dich über eine Adresse und meldest dich an. So arbeitet zum Beispiel der Notion-Server.
              </li>
              <li>
                <strong>Server auf deinem Rechner:</strong> Er läuft als Programm bei dir. Das ist praktisch für Dateien und eigene Werkzeuge, braucht aber mehr Vertrauen, weil er direkt auf deinem Rechner arbeitet.
              </li>
            </ul>
            <p>
              Bei mir liest Claude über einen MCP-Server direkt in meinem Obsidian-Vault, meinem <Link href="/blog/second-brain-obsidian-claude">zweiten Gehirn</Link>. Für ein Musikprojekt habe ich mir einen eigenen kleinen Server bauen lassen. Er darf Songtexte lesen und Mix-Ideen vorschlagen, aber nichts löschen und nichts veröffentlichen.
            </p>
            <p>Diese Frage stellen sich gerade viele. In Deutschland wird sie immer öfter bei Google eingetippt:</p>
          </div>
        </ScrollReveal>
        <ScrollReveal className="mx-auto mt-4 max-w-[900px]">
          <BalkenDiagramm
            richtung="senkrecht"
            titel="So oft wird in Deutschland gefragt: „Was ist ein MCP-Server?“"
            untertitel="Google-Suchen im Monat, Dezember 2025 bis November 2026. Im November neunmal so viele wie vor einem Jahr."
            daten={suchen}
            max={3000}
            achse={[0, 1000, 2000, 3000]}
            beschriftet={[0, 11]}
            spalten={["Monat", "Suchen"]}
            quelle={<>Quelle: DataForSEO, Daten von Google Ads für Deutschland, abgerufen am 15. Dezember 2026.</>}
          />
        </ScrollReveal>
        <div className="mt-10">
          <FuerDich>Wenn du Daten immer wieder aus einem Programm in den Chat kopierst, ist das dein Zeichen für einen MCP-Server.</FuerDich>
        </div>
      </section>

      <GoldDivider />

      {/* MCP-SERVER VERBINDEN */}
      <section className="mx-auto w-full max-w-[1100px] px-6 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Wie verbindest du einen MCP-Server mit Claude Code?</h2>
            <p>
              Vier Schritte, am Beispiel Notion. Die Befehle stehen so in der <a href="https://code.claude.com/docs/de/mcp" {...ext}>offiziellen Doku</a>. Falls Claude Code noch nicht auf deinem Rechner ist: Hier steht, wie du es <Link href="/blog/claude-code-installieren">installierst</Link>.
            </p>
          </div>
        </ScrollReveal>
        <ol className="mx-auto mt-6 flex max-w-[820px] flex-col gap-4">
          <Schritt n={1} titel="Such dir einen Server aus, dem du vertraust" dunkel>
            <p>
              Nimm den Server direkt vom Anbieter oder aus dem <a href="https://claude.ai/directory" {...ext}>Verzeichnis von Anthropic</a>. Dort stehen geprüfte Konnektoren. Ein Server bekommt Zugriff auf deine Daten, darum ist diese Wahl wichtiger als jeder Befehl danach.
            </p>
          </Schritt>
          <Schritt n={2} titel="Füge den Server hinzu">
            <p>Gib im Terminal ein:</p>
            <div className={codeKasten}>
              <p>claude mcp add --transport http notion https://mcp.notion.com/mcp</p>
            </div>
            <p>
              Der Server gilt dann nur für dein aktuelles Projekt. Soll er in allen Projekten da sein, häng <code className={codeHell}>--scope user</code> an.
            </p>
          </Schritt>
          <Schritt n={3} titel="Melde dich an">
            <p>
              Starte Claude Code und tipp <code className={codeHell}>/mcp</code>. Dort siehst du alle Server und ihren Stand. Wähl Notion aus und meld dich im Browser an. Dein Passwort gibst du nur bei Notion ein, nie im Chat.
            </p>
          </Schritt>
          <Schritt n={4} titel="Probier ihn aus">
            <p>
              Frag Claude etwas, das nur mit Notion geht: „Welche Seiten in meinem Notion haben ‚Angebot‘ im Titel?“ Für den ersten Test lohnt sich der manuelle Modus: Drück Shift und Tab, bis unten <code className={codeHell}>⏸ manual mode on</code> steht. Dann fragt Claude dich, bevor es das neue Werkzeug nutzt.
            </p>
            <p>
              Aufräumen geht genauso leicht: <code className={codeHell}>claude mcp list</code> zeigt alle Server, <code className={codeHell}>claude mcp remove notion</code> entfernt einen.
            </p>
          </Schritt>
        </ol>
        <ScrollReveal>
          <div className="mx-auto mt-8 max-w-[820px] rounded-[28px] border border-refined-gold/40 bg-deep-charcoal p-8 md:p-10">
            <p className="mb-3 font-mono text-[13px] font-bold uppercase tracking-[0.22em] text-gold-light">Gut zu wissen</p>
            <p className="font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">
              In der Claude-App heißen MCP-Server <strong className="font-semibold text-white">Konnektoren</strong>. Wenn du dort Konnektoren einrichtest, unter <span className={codeDunkel}>claude.ai/customize/connectors</span>, und dich in Claude Code mit demselben Konto anmeldest, sind sie in Claude Code automatisch da.
            </p>
          </div>
        </ScrollReveal>
        <div className="mt-10">
          <FuerDich>Ein MCP-Server ist in wenigen Minuten verbunden. Nimm dir die Zeit für Schritt 1, nicht für die Technik.</FuerDich>
        </div>
      </section>

      {/* HOOKS */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Was sind Hooks in Claude Code?</h2>
            <p>
              Ein Hook ist eine feste Regel, die Claude Code in einem bestimmten Moment automatisch ausführt. Das kann ein kleines Skript sein, eine Mitteilung oder eine Prüfung. Der Unterschied zu einer Anweisung in der CLAUDE.md: Claude kann eine Anweisung übersehen. Ein Hook läuft immer.
            </p>
            <p>
              Die <a href="https://code.claude.com/docs/de/features-overview" {...ext}>Doku</a> sagt es deutlich: Eine Regel in der CLAUDE.md ist eine Bitte. Ein Hook, der eine Änderung stoppt, ist eine Sperre. Wenn eine Regel jedes Mal gelten muss, gehört sie in einen Hook. Bei jedem Auftrag gibt es vier wichtige Momente, in denen ein Hook eingreifen kann:
            </p>
          </div>
        </ScrollReveal>
        <div className="mx-auto mt-6 max-w-[820px] rounded-2xl border border-refined-gold/30 bg-pure-surface px-5 py-10 md:px-6 md:py-8">
          <Kreislauf
            mitte="Hier greifen Hooks ein."
            schluss="Mit deinem nächsten Auftrag beginnt die nächste Runde."
            schritte={[
              { titel: "Auftrag", text: "Prüfen oder Wissen dazulegen." },
              { titel: "Vor dem Werkzeug", text: "Einen Befehl stoppen." },
              { titel: "Nach dem Werkzeug", text: "Das Ergebnis prüfen." },
              { titel: "Fertig", text: "Bescheid geben oder berichten." },
            ]}
          />
        </div>
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto mt-10 max-w-[820px]`}>
            <p>
              In der <a href="https://code.claude.com/docs/de/hooks-guide" {...ext}>Hooks-Anleitung</a> heißen diese vier Momente <code>UserPromptSubmit</code>, <code>PreToolUse</code>, <code>PostToolUse</code> und <code>Stop</code>. Dazu kommen weitere wie Sitzungsstart, Mitteilungen und Zusammenfassen, insgesamt 35 (Stand Dezember 2026). Zwei Beispiele aus meinem Alltag:
            </p>
          </div>
        </ScrollReveal>
        <ul className="mx-auto mt-2 grid max-w-[820px] gap-3 md:grid-cols-2">
          <li>
            <ScrollReveal className="h-full">
              <div className="flex h-full gap-4 rounded-xl border border-refined-gold/40 bg-cream p-5">
                <FileCheck className="mt-1 h-6 w-6 flex-shrink-0 text-[#7A5C18]" aria-hidden />
                <p className="font-satoshi text-[16px] leading-relaxed text-[#57514A]">
                  <strong className="block text-deep-charcoal">PDF-Prüfung</strong>
                  Nach jedem Befehl prüft ein Hook, ob eine neue PDF in der Vorschau auf dem Mac richtig aussieht. Erst dann gebe ich sie weiter.
                </p>
              </div>
            </ScrollReveal>
          </li>
          <li>
            <ScrollReveal delay={0.05} className="h-full">
              <div className="flex h-full gap-4 rounded-xl border border-refined-gold/40 bg-cream p-5">
                <ShieldCheck className="mt-1 h-6 w-6 flex-shrink-0 text-[#7A5C18]" aria-hidden />
                <p className="font-satoshi text-[16px] leading-relaxed text-[#57514A]">
                  <strong className="block text-deep-charcoal">Löschschutz</strong>
                  Ein Schutz-Plugin hält riskante Befehle wie <code className={codeHell}>rm -rf</code> an. Es zeigt mir vorher, was sie ändern würden, und ich klicke auf Weiter oder Abbrechen.
                </p>
              </div>
            </ScrollReveal>
          </li>
        </ul>
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto mt-10 max-w-[820px]`}>
            <p>
              <strong>Du musst keinen Hook selbst schreiben.</strong> Beschreib Claude, was passieren soll, zum Beispiel: „Richte einen Hook ein, der mir eine Mitteilung schickt, wenn du auf mich wartest.“ Claude schreibt ihn für dich. Mit <code>/hooks</code> siehst du danach alle Hooks auf einen Blick.
            </p>
          </div>
        </ScrollReveal>
        <FuerDich>Alles, was du Claude zum dritten Mal sagst, ist ein Kandidat für einen Hook.</FuerDich>
      </section>

      <PullQuote>Eine Regel in der CLAUDE.md ist eine Bitte. Ein Hook ist eine Sperre.</PullQuote>

      {/* PLUGINS */}
      <section className="mx-auto w-full max-w-[1100px] px-6 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Was sind Plugins in Claude Code?</h2>
            <p>
              Ein Plugin ist ein Paket zum Installieren. Es kann Skills, Hooks, MCP-Server und kleine Helfer bündeln. Du installierst es mit einem Befehl und hast alles auf einmal.
            </p>
            <p>
              Den offiziellen Katalog von Anthropic fügt Claude Code beim ersten Start im Terminal von selbst hinzu. Tipp <code>/plugin</code>, dann siehst du unter „Discover“ alle Plugins und kannst suchen. Wie das Installieren Schritt für Schritt geht, steht im Artikel über <Link href="/blog/claude-code-skills">Claude Code Skills</Link>. Fünf spannende Plugins von GitHub stelle ich im Artikel über <Link href="/blog/vibe-coding">Vibe Coding</Link> vor. Hier das, was dort noch fehlt:
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className="mx-auto mt-2 max-w-[820px] rounded-[28px] border border-refined-gold/40 bg-deep-charcoal p-8 md:p-10">
            <ul className="flex flex-col gap-6">
              <li className="font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">
                <strong className="block font-semibold text-white">Schau ins Fenster „Will install“.</strong>
                Bevor du ein Plugin installierst, zeigt dir Claude Code, was drin ist: Befehle, Skills, Hooks und MCP-Server. Hooks und MCP-Server sind die Teile, die etwas auf deinem Rechner tun.
              </li>
              <li className="border-t border-[#4A453D] pt-6 font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">
                <strong className="block font-semibold text-white">Wähl, wo es gilt.</strong>
                Für dich in allen Projekten, für alle in diesem Projekt oder nur für dich in diesem Projekt. Für den Anfang: nur für dich.
              </li>
              <li className="border-t border-[#4A453D] pt-6 font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">
                <strong className="block font-semibold text-white">Offiziell heißt nicht: von Anthropic gebaut.</strong>
                Im offiziellen Katalog stehen 316 Plugins (Stand 15. Dezember 2026). Nur 42 davon nennen Anthropic als Autor. Die meisten kommen von Partnern wie Google, SAP oder AWS und von anderen Autoren. Die Doku rät, jedes Plugin vor dem Installieren zu prüfen, egal aus welchem Katalog.
              </li>
            </ul>
          </div>
        </ScrollReveal>
        <div className="mt-10">
          <FuerDich>Plugins sparen dir Arbeit. Lies vor dem Installieren eine Minute lang, was drin ist.</FuerDich>
        </div>
      </section>

      <StartpaketKasten artikel={slug} titel="Dein Werkzeugkasten für die erste Woche." text="Im kostenlosen Startpaket: Installation für Mac und Windows, Spickzettel, zwei CLAUDE.md-Vorlagen und zehn Skills mit Befehl zum Installieren." />

      {/* SICHERHEIT */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Wie sicher sind MCP-Server, Plugins und Hooks?</h2>
            <p>
              So sicher wie ihre Quelle. Die <a href="https://code.claude.com/docs/de/plugins/security" {...ext}>offizielle Doku</a> sagt es ohne Umschweife: Ein Plugin kann beliebigen Code auf deinem Rechner ausführen, mit denselben Rechten wie du. Deine Freigaben in Claude Code schützen dich nur bei dem, was Claude selbst tut. Was ein Hook oder ein MCP-Server von sich aus startet, läuft ohne diese Freigaben. Anthropic prüft Konnektoren, bevor sie ins eigene Verzeichnis kommen, macht laut{" "}
              <a href="https://code.claude.com/docs/de/security" {...ext}>Sicherheits-Doku</a> aber keine Sicherheitsprüfung der MCP-Server.
            </p>
            <p>
              Dazu kommt Prompt Injection: Ein Server, der fremde Inhalte liest, etwa Webseiten oder Mails, kann versteckten Text an Claude weitergeben. Dieser Text versucht, Claude Anweisungen zu geben. Fünf Regeln, mit denen du sicher bleibst:
            </p>
          </div>
        </ScrollReveal>
        <ol className="mx-auto mt-6 grid max-w-[820px] gap-3 md:grid-cols-2">
          {regeln.map((r, i) => (
            <li key={r.t} className={i === regeln.length - 1 ? "md:col-span-2" : undefined}>
              <ScrollReveal delay={(i % 2) * 0.05} className="h-full">
                <div className="flex h-full gap-4 rounded-xl border border-refined-gold/40 bg-cream p-5">
                  <span className="w-6 flex-shrink-0 font-instrument text-3xl leading-none text-[#7A5C18]">{i + 1}</span>
                  <div>
                    <h3 className="font-instrument text-xl leading-snug text-deep-charcoal">{r.t}</h3>
                    <p className="mt-1 font-satoshi text-[16px] leading-relaxed text-[#57514A]">{r.d}</p>
                  </div>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ol>
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto mt-8 max-w-[820px]`}>
            <p>
              Regel 5 habe ich selbst gelernt: Von meinen 14 Hooks kamen 13 von einem einzigen Programm. Seitdem schaue ich jeden Monat einmal in <code>/hooks</code>. Fünf Fragen, mit denen du fremde Skills prüfst, stehen im Artikel über <Link href="/blog/claude-code-skills">Claude Code Skills</Link>.
            </p>
          </div>
        </ScrollReveal>
        <FuerDich>Du brauchst kein Technik-Wissen für Sicherheit. Du brauchst die Gewohnheit, vor dem Installieren hinzuschauen.</FuerDich>
      </section>

      {/* TREPPE */}
      <section className="mx-auto w-full max-w-[1100px] px-6 pt-20 sm:px-12 md:px-24">
        <ScrollReveal>
          <div className={`${proseBlock} mx-auto max-w-[820px]`}>
            <h2>Womit fängst du an?</h2>
            <p>
              Die <a href="https://code.claude.com/docs/de/features-overview" {...ext}>Doku von Claude Code</a> beschreibt eine einfache Reihenfolge. Jede Stufe hat ein klares Zeichen, wann du sie brauchst:
            </p>
          </div>
        </ScrollReveal>
        <ol className="mx-auto mt-6 flex max-w-[820px] flex-col gap-3">
          {treppe.map((s, i) => (
            <li key={s.dann} style={{ "--stufe": i } as React.CSSProperties} className="md:pl-[calc(var(--stufe)*2.75rem)]">
              <ScrollReveal delay={i * 0.08}>
                <div className="flex items-start gap-4 rounded-xl border border-refined-gold/40 bg-cream p-5">
                  <span className="w-6 flex-shrink-0 font-instrument text-3xl leading-none text-[#7A5C18]">{i + 1}</span>
                  <p className="font-satoshi text-[16px] leading-relaxed text-[#57514A]">
                    <span className="block">{s.wenn}</span>
                    <strong className="mt-1 flex items-center gap-2 text-deep-charcoal">
                      <ArrowRight className="h-4 w-4 flex-shrink-0 text-[#7A5C18]" aria-hidden /> dann {s.dann}
                    </strong>
                  </p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <FuerDich>Fang oben an und geh Stufe für Stufe weiter. Die meisten brauchen am Anfang nur die ersten zwei Stufen.</FuerDich>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto w-full max-w-[900px] px-6 pt-24 sm:px-12 md:px-24">
        <ScrollReveal>
          <p className="mb-4 text-center font-mono text-[13px] uppercase tracking-widest text-[#7A5C18]">Häufige Fragen</p>
          <h2 className="mb-12 text-center font-instrument text-3xl leading-[1.1] text-deep-charcoal md:text-5xl">Was Leser zu Plugins, MCP und Hooks fragen.</h2>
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
        <p className="mt-6 text-center font-satoshi text-[15px] leading-relaxed text-[#57514A] [&_a]:py-3.5 [&_a]:text-[#7A5C18] [&_a]:underline [&_a]:decoration-refined-gold [&_a]:underline-offset-4">
          Was die Pläne kosten, steht im Artikel <Link href="/blog/claude-code-kosten">Was kostet Claude Code?</Link>
        </p>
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

      {/* WIE GEHT ES WEITER: Sparringsraum als Hauptweg (Iljas Wunsch vom 15.12.2026), Startpaket als zweiter Weg */}
      <section className="mt-24 w-full bg-[#080604] px-6 py-16 sm:px-12 md:py-24">
        <div className="mx-auto w-full max-w-[1100px]">
          <p className="mb-4 text-center font-mono text-[13px] uppercase tracking-[0.22em] text-gold-light">Wie geht es für dich weiter?</p>
          <h2 className="mx-auto mb-12 max-w-[760px] text-center font-instrument text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.1] text-white">
            Erweiterungen einrichten, <span className="italic text-gold-light">mit Hilfe, wenn du sie brauchst.</span>
          </h2>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <Link
              href="/sparringsraum"
              data-umami-event="plugins-mcp-hooks-weiter"
              data-umami-event-ziel="sparringsraum"
              className="group flex flex-col rounded-[5px] border border-refined-gold/50 bg-gradient-to-br from-[#2a2217] via-[#14100b] to-[#100c07] p-7 transition-colors hover:border-gold-light sm:p-10"
            >
              <span className="mb-3 font-mono text-[13px] uppercase tracking-[0.22em] text-gold-light">Der KI-Sparringsraum</span>
              <span className="font-instrument text-3xl leading-tight text-white md:text-4xl">Bring deinen MCP-Server oder dein Plugin mit.</span>
              <span className="mt-4 font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">
                Zweimal im Monat live per Zoom, ab 15. Januar 2027, freitags um 15 Uhr: echte Fälle aus der Gruppe, neue Werkzeuge, Hilfe mit Claude Code und Zeit für deine Fragen.
              </span>
              <span className="mt-8 inline-flex items-center gap-2 font-satoshi text-[16px] font-semibold text-gold-light group-hover:text-white">
                Zum Sparringsraum <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
            <Link
              href="/claude-code/startpaket"
              data-umami-event="plugins-mcp-hooks-weiter"
              data-umami-event-ziel="startpaket"
              className="group flex flex-col rounded-[5px] border border-[#4A453D] bg-[#14100b] p-7 transition-colors hover:border-gold-light sm:p-10"
            >
              <span className="mb-3 font-mono text-[13px] uppercase tracking-[0.22em] text-gold-light">Lieber erst allein?</span>
              <span className="font-instrument text-3xl leading-tight text-white">Das kostenlose Startpaket.</span>
              <span className="mt-4 font-satoshi text-[17px] leading-relaxed text-[#E9E4DA]">
                Installation, Spickzettel, zwei CLAUDE.md-Vorlagen und zehn Skills in einem Ordner. Kommt per Mail.
              </span>
              <span className="mt-8 inline-flex items-center gap-2 font-satoshi text-[16px] font-semibold text-gold-light group-hover:text-white">
                Zum Startpaket <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <BlogSpokes slugs={["claude-code-skills", "vibe-coding", "second-brain-obsidian-claude"]} />
    </main>
  );
}
