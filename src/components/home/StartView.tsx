import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Brackets, GOLD_AUF_HELL, Knopf, Reveal, SektionsKopf, TEXT_AUF_DUNKEL, TEXT_AUF_HELL, TiltCard, Weiter } from "@/components/akademie/shared";
import { ERSTER, SPARRING_TERMINE } from "@/app/sparringsraum/daten";
import { SEITE as BIBLIOTHEK, SEKTIONEN } from "@/components/code-bibliothek/daten";
import { UMFRAGE, umfrageLaeuft } from "@/components/umfrage/fragen";
import { CASE_STUDIES } from "@/lib/case-studies";
import IljaHeroJourney from "./IljaHeroJourney";
import Kontakt from "./Kontakt";

/* Startseite nach dem Seitenplan vom 13.12.2026 (mit Ilja abgestimmt, die Texte stehen wörtlich im Plan):
   Kopf-Reise · Drei Eingänge · Sparringsraum mit Umfrage · Referenzen · Akademie · Der Mensch · Zum Mitnehmen · Kontakt.
   Ganz oben bleibt Iljas Kopf-Reise. Hell und dunkel wechseln sich ab: Zwei Nachbarn haben nie denselben Grund.

   Die Seite erfindet keine Zahlen: Termine aus sparringsraum/daten.ts, Gewinne und Ende der Umfrage aus umfrage/fragen.ts,
   Referenzen aus case-studies.ts, die Zahl der Bausteine aus der Code-Bibliothek. Die Seite baut sich stündlich neu
   (page.tsx), so verschwindet der Umfrage-Hinweis nach dem 17.1.2027 von selbst. Der Kopf blendet per CSS ein (`.cs-rise`). */

const EIN = (delay: number) => ({ "--cs-d": `${delay}s` }) as React.CSSProperties;
const fall = (id: string) => CASE_STUDIES.find((c) => c.id === id)!;
const nr = (i: number) => String(i + 1).padStart(2, "0");

const WEGE = [
  { titel: "KI lernen", text: "Lerne an konkreten Aufgaben und bring deine Fragen mit.", link: "KI-Akademie entdecken", href: "/akademie-hub" },
  { titel: "Dein Projekt gemeinsam bauen", text: "Wir schauen auf deine Idee oder deinen bisherigen Stand und arbeiten am nächsten Schritt.", link: "Zusammenarbeit ansehen", href: "/mitentwickelt" },
  { titel: "Eine Webseite bauen lassen", text: "Ich entwickle deinen Auftritt, vom ersten Seitenplan bis zur fertigen Webseite.", link: "Webseiten-Angebot ansehen", href: "/webseiten" },
];

/* Plan: Gesund mit Petra, Sabala Mail, Social Media Cockpit. Petras Seite hat noch keinen Eintrag unter den Referenzen,
   darum steht hier vorerst YUNA, mit dem Satz aus ihrem Eintrag. */
const REFERENZEN = [
  { fall: fall("yuna-sports-nutrition"), art: "Webseite", titel: "YUNA Sports & Nutrition", text: "Eine Webseite, die das Niveau des Studios zeigt: eine Botschaft statt vier und Messung von Anfang an." },
  { fall: fall("sabala-mail"), art: "Eigene Anwendung", titel: "Sabala Mail", text: "Meine Postfächer in einer Anwendung. KI hilft beim Einordnen und bereitet Antworten vor. Ich entscheide, was gesendet wird." },
  { fall: fall("social-media-cockpit"), art: "Eigene Anwendung", titel: "Social Media Cockpit", text: "Beiträge vorbereiten, prüfen und einplanen. Der Weg vom Entwurf zur Veröffentlichung bleibt in einer Übersicht." },
];

const NAECHSTES = [
  { titel: "Dein Wissen mit KI nutzen", text: "Im Second-Brain-Kurs richtest du eine Wissensablage ein, mit der Claude arbeiten kann.", link: "Second-Brain-Kurs ansehen", href: "/akademie" },
  { titel: "Deine eigene Webseite bauen", text: "Entwickle mit Claude Code deinen Auftritt und bring ihn auf deine eigene Domain.", link: "Webdesign-Kurs entdecken", href: "/akademie/webseiten-mit-claude-code" },
  { titel: "Eine konkrete Frage klären", text: "Eine Stunde, in der wir uns deine Situation gemeinsam anschauen.", link: "Einzelberatung ansehen", href: "/beratung" },
];

const MITNEHMEN = [
  { titel: "Artikel", text: "In meinen Artikeln zeige ich dir einzelne Arbeitsschritte, erkläre Werkzeuge und teile Erfahrungen aus meinen Projekten.", link: "Artikel lesen", href: "/blog" },
  { titel: "Kostenlose Werkzeuge", text: "Bei den kostenlosen Ressourcen findest du unter anderem das Claude-Code-Startpaket und Mooni Voice zum Diktieren.", link: "Kostenlose Werkzeuge entdecken", href: "/ressourcen" },
];

const TERMIN = new Intl.DateTimeFormat("de-DE", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Berlin" });
const KARTE_HELL = "rounded-2xl border border-[rgba(184,150,62,0.35)] bg-[#fffdf9] shadow-[0_18px_44px_rgba(46,43,38,0.08)]";

function Kopf() {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--tech-bg)" }}>
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 70% at 78% 45%, rgba(184,150,62,0.2), transparent 70%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 45% 50% at 8% 100%, rgba(184,150,62,0.1), transparent 70%)" }} />
      </div>

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-10 px-6 pb-14 pt-24 sm:px-[6vw] min-[56.25rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[56.25rem]:gap-14 min-[56.25rem]:pb-[8vh] min-[56.25rem]:pt-[max(11vh,5.4rem)]">
        <div>
          <p className="cs-rise font-mono text-[12.5px] uppercase tracking-[0.18em] text-gold" style={EIN(0)}>
            Sabala Studios · Ilja Krasevskij
          </p>
          <h1 className="cs-rise mt-4 text-balance font-serif text-cream" style={{ fontSize: "clamp(2.6rem, 5vw, 4.4rem)", lineHeight: 1.04, ...EIN(0.05) }}>
            Ich baue mit KI. <span className="text-gold-light">Du baust mit.</span>
          </h1>
          <p className="cs-rise mt-6 max-w-xl text-pretty text-[1.08rem] leading-relaxed min-[56.25rem]:text-[1.14rem]" style={{ color: TEXT_AUF_DUNKEL, ...EIN(0.12) }}>
            Eine eigene Webseite. Ein Werkzeug, das dir Arbeit abnimmt. Eine Idee, die du endlich umsetzen möchtest.
          </p>
          <p className="cs-rise mt-3 max-w-xl text-pretty text-[1.08rem] leading-relaxed min-[56.25rem]:text-[1.14rem]" style={{ color: TEXT_AUF_DUNKEL, ...EIN(0.16) }}>
            Ich zeige dir, wie du mit KI daran arbeitest. Und wenn du Unterstützung beim Bauen brauchst, entwickeln wir gemeinsam weiter.
          </p>
          <p className="cs-rise mt-6" style={EIN(0.2)}>
            <Weiter href="#showcases">Erst ansehen: Referenzen und Anwendungen</Weiter>
          </p>
        </div>

        <nav aria-label="Drei Wege zu Sabala Studios" className="grid gap-3">
          {WEGE.map((w, i) => (
            <a
              key={w.href}
              href={w.href}
              className="cs-rise group grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 rounded-2xl border border-[rgba(212,174,90,0.35)] bg-white/[0.03] p-5 transition-[border-color,background-color,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-gold hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light maus:hover:-translate-y-1 min-[56.25rem]:p-6"
              style={EIN(0.22 + i * 0.07)}
            >
              <span className="pt-2 font-mono text-[13.5px] tracking-[0.2em] text-gold">{nr(i)}</span>
              <span>
                <span className="block font-serif text-[1.5rem] leading-tight text-cream min-[56.25rem]:text-[1.65rem]">{w.titel}</span>
                <span className="mt-1.5 block text-[1rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
                  {w.text}
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.98rem] font-semibold text-gold-light">
                  {w.link}
                  <ArrowUpRight aria-hidden size={17} strokeWidth={2.2} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

/* Sparringsraum und, bis zum 17.1.2027, die Umfrage. Beide auf demselben hellen Grund: Gold auf Sand wäre zu blass. */
function Aktuell() {
  const preise = UMFRAGE.gewinnspiel.preise;
  return (
    <section id="sparringsraum" className="relative scroll-mt-4 overflow-hidden px-6 py-[7vh]" style={{ background: "var(--cream)" }}>
      <div aria-hidden className="pointer-events-none absolute -right-[12%] top-[8%] h-[60vh] w-[50vw]" style={{ background: "radial-gradient(ellipse, rgba(184,150,62,0.14), transparent 70%)" }} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 min-[56.25rem]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <SektionsKopf
            links
            hell
            zeile="KI-Sparringsraum"
            titel={
              <>
                Bring mit, <span style={{ color: GOLD_AUF_HELL }}>woran du gerade hängst.</span>
              </>
            }
            text="Deine KI macht etwas anderes als erwartet? Dein Projekt steht seit Tagen an derselben Stelle?"
          />
          <Reveal>
            <p className="mt-4 max-w-2xl text-pretty text-[1.06rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
              Im KI-Sparringsraum schauen wir gemeinsam drauf. Du bringst deine Fragen mit, lernst an den Fällen der anderen und bekommst neue Werkzeuge gezeigt. Claude Code oder Codex sind willkommen.
            </p>
            <p className="mt-4 max-w-2xl text-[1.06rem] font-semibold leading-relaxed text-deep">Zweimal im Monat, jeweils 75 Minuten live per Zoom. Mit Aufzeichnung. Start am {ERSTER}.</p>
            <div className="mt-6">
              <Knopf href="/sparringsraum">Sparringsraum kennenlernen</Knopf>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div className={`relative p-7 ${KARTE_HELL}`}>
            <Brackets color="rgba(184,150,62,0.7)" inset={12} size={14} />
            <p className="font-mono text-[12.5px] uppercase tracking-[0.2em]" style={{ color: GOLD_AUF_HELL }}>
              Die ersten Termine
            </p>
            <ol className="mt-3 divide-y divide-[rgba(184,150,62,0.25)]">
              {SPARRING_TERMINE.slice(0, 4).map((t, i) => (
                <li key={t} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="font-serif text-[1.35rem] text-deep">{TERMIN.format(new Date(`${t}T12:00:00+01:00`))}</span>
                  {i === 0 && (
                    <span className="font-mono text-[12.5px] uppercase tracking-[0.16em]" style={{ color: GOLD_AUF_HELL }}>
                      Start
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-2 text-[0.98rem]" style={{ color: TEXT_AUF_HELL }}>
              Live per Zoom, mit Aufzeichnung.
            </p>
          </div>
        </Reveal>
      </div>

      {umfrageLaeuft() && (
        <Reveal className="relative mx-auto mt-[5vh] max-w-6xl">
          <div id="umfrage" className={`grid scroll-mt-4 items-center gap-x-10 gap-y-6 p-7 min-[56.25rem]:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] ${KARTE_HELL}`}>
            <div>
              <p className="font-mono text-[12.5px] uppercase tracking-[0.2em]" style={{ color: GOLD_AUF_HELL }}>
                Umfrage · Teilnahme bis 17. Januar 2027
              </p>
              <h2 className="mt-3 text-balance font-serif text-deep" style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", lineHeight: 1.08 }}>
                Was möchtest du 2027 mit KI lernen?
              </h2>
              <p className="mt-3 max-w-2xl text-pretty text-[1.04rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
                Welche Aufgaben kosten dich Zeit? Was würdest du gern selbst bauen? Erzähl es mir in unserer Umfrage. Sie dauert rund fünf Minuten. Unter den Teilnehmern verlose ich drei Gutscheine für die KI-Akademie: {preise.slice(0, -1).join(", ")} und {preise.at(-1)} Euro.
              </p>
            </div>
            <div className="grid gap-5 min-[56.25rem]:justify-items-end">
              <ol className="flex items-end gap-6">
                {preise.map((wert, i) => (
                  <li key={wert} className="grid gap-1">
                    <b className="font-serif leading-none text-deep" style={{ fontSize: i ? "1.6rem" : "2.2rem" }}>
                      {wert} €
                    </b>
                    <span className="text-[0.88rem]" style={{ color: TEXT_AUF_HELL }}>
                      {i + 1}. Preis
                    </span>
                  </li>
                ))}
              </ol>
              <Knopf href="/umfrage">Meine Lernwünsche mitteilen</Knopf>
            </div>
          </div>
        </Reveal>
      )}
    </section>
  );
}

function Referenzen() {
  return (
    <section id="showcases" className="relative scroll-mt-4 overflow-hidden px-6 py-[7vh]" style={{ background: "var(--deep)" }}>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60%]" style={{ background: "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(184,150,62,0.16), transparent 70%)" }} />
      <div className="relative mx-auto max-w-6xl">
        <SektionsKopf
          zeile="Referenzen und Anwendungen"
          titel={
            <>
              So sieht es aus, <span className="text-gold-light">wenn aus einer Idee etwas wird.</span>
            </>
          }
        />
        <ul className="mt-10 grid gap-6 min-[45rem]:grid-cols-3">
          {REFERENZEN.map((r, i) => (
            <li key={r.fall.id}>
              <Reveal delay={i * 0.06} className="h-full">
                <a href="/case-studies" className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[rgba(212,174,90,0.3)] bg-white/[0.03] transition-[border-color,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light maus:hover:-translate-y-1">
                  <span className="relative block aspect-[16/10] overflow-hidden">
                    <Image src={r.fall.image!} alt="" fill sizes="(max-width: 720px) 92vw, 370px" className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
                    <span className="absolute bottom-3 left-3 rounded-full border border-[rgba(212,174,90,0.45)] bg-[rgba(10,8,6,0.82)] px-2.5 py-1 font-mono text-[12.5px] uppercase tracking-[0.12em] text-cream">{r.art}</span>
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <span className="font-serif text-[1.5rem] leading-tight text-cream">{r.titel}</span>
                    <span className="mt-2 text-[1rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
                      {r.text}
                    </span>
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center">
          <Weiter href="/case-studies">Referenzen und Anwendungen ansehen</Weiter>
        </p>
      </div>
    </section>
  );
}

function Naechstes() {
  return (
    <section id="kurse" className="relative scroll-mt-4 overflow-hidden px-6 py-[7vh]" style={{ background: "linear-gradient(180deg, var(--cream) 0%, #faf2dd 55%, var(--cream) 100%)" }}>
      <div className="relative mx-auto max-w-6xl">
        <SektionsKopf
          hell
          zeile="KI-Akademie"
          titel={
            <>
              Was möchtest du <span style={{ color: GOLD_AUF_HELL }}>als Nächstes können?</span>
            </>
          }
        />
        <ul className="mt-10 grid gap-5 min-[45rem]:grid-cols-3">
          {NAECHSTES.map((n, i) => (
            <li key={n.href}>
              <Reveal delay={i * 0.06} className="h-full">
                <TiltCard hervor={1.02} max={4} radius={16}>
                  <div className={`relative flex h-full flex-col p-7 ${KARTE_HELL}`}>
                    <span className="font-mono text-[13.5px] tracking-[0.2em]" style={{ color: GOLD_AUF_HELL }}>
                      {nr(i)}
                    </span>
                    <h3 className="mt-3 font-serif text-[1.55rem] leading-tight text-deep">{n.titel}</h3>
                    <p className="mt-2 flex-1 text-[1rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
                      {n.text}
                    </p>
                    <p className="mt-4">
                      <Weiter hell href={n.href}>
                        {n.link}
                      </Weiter>
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-10 text-center">
          <p className="mx-auto max-w-2xl text-pretty text-[1.06rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
            Du suchst ein Training für dein Team? Wir arbeiten an den Aufgaben, die bei euch tatsächlich anfallen.
          </p>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            <Weiter hell href="/#anfrage-team">
              Teamtraining anfragen
            </Weiter>
            <Weiter hell href="/akademie-hub">
              Alle Akademie-Angebote
            </Weiter>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Mensch() {
  return (
    <section className="relative overflow-hidden px-6 py-[7vh]" style={{ background: "var(--tech-bg)" }}>
      <div aria-hidden className="pointer-events-none absolute -left-[10%] top-[10%] h-[60vh] w-[55vw]" style={{ background: "radial-gradient(ellipse, rgba(184,150,62,0.16), transparent 70%)" }} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] md:gap-14">
        {/* Die Breite hängt auch an der Fensterhöhe, damit der Abschnitt ins Laptop-Fenster passt. */}
        <Reveal className="relative mx-auto w-full" style={{ maxWidth: "min(330px, 52vh, 62vw)" }}>
          <TiltCard hervor={1.03} max={6} radius={16}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl" style={{ border: "1.5px solid rgba(212,174,90,0.5)", boxShadow: "0 30px 70px rgba(0,0,0,0.55), 0 0 40px rgba(184,150,62,0.14)" }}>
              <Brackets color="rgba(229,193,125,0.8)" inset={14} size={16} />
              <Image src="/akademie/ilja-trainer-2026.jpg" alt="Ilja Krasevskij" fill sizes="(max-width: 768px) 62vw, 330px" className="object-cover object-center" />
            </div>
          </TiltCard>
        </Reveal>

        <div>
          <SektionsKopf
            links
            zeile="Der Mensch dahinter"
            titel={
              <>
                Ich bin Ilja. <span className="text-gold-light">Ich möchte wissen, wie weit eine Idee tragen kann.</span>
              </>
            }
            text="Ich entwickle Webseiten und eigene Anwendungen. Vieles davon benutze ich täglich in meinem Geschäft."
          />
          <Reveal>
            <p className="mt-4 max-w-2xl text-pretty text-[1.06rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
              Dieses Wissen bringe ich in unsere Zusammenarbeit mit. Ich frage nach, probiere aus und erkläre dir die Schritte so, dass du sie nachvollziehen kannst.
            </p>
            <p className="mt-5">
              <Weiter href="/ueber-mich">Mehr über mich</Weiter>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* Zum Mitnehmen: Artikel, kostenlose Werkzeuge und die offene Code-Bibliothek. Die Karte der Bibliothek zeigt drei echte Bühnenbilder. */
function Mitnehmen() {
  const bilder = SEKTIONEN.filter((s) => s.format === "sektion")
    .slice(0, 3)
    .map((s) => s.bilder.papier);
  return (
    <section id="mitnehmen" className="relative scroll-mt-4 overflow-hidden px-6 py-[7vh]" style={{ background: "var(--cream)" }}>
      <div aria-hidden className="pointer-events-none absolute -right-[8%] bottom-[-10%] h-[70vh] w-[60vw]" style={{ background: "radial-gradient(ellipse, rgba(184,150,62,0.16), transparent 70%)" }} />
      <div className="relative mx-auto max-w-6xl">
        {/* Kopf links, Newsletter rechts daneben: So passt der Abschnitt auch in ein flaches Laptop-Fenster (1147 × 650). */}
        <div className="flex flex-col gap-5 min-[56.25rem]:flex-row min-[56.25rem]:items-end min-[56.25rem]:justify-between min-[56.25rem]:gap-10">
          <SektionsKopf
            hell
            links
            zeile="Kostenlos"
            titel={
              <>
                Nimm dir etwas <span style={{ color: GOLD_AUF_HELL }}>zum Ausprobieren mit.</span>
              </>
            }
          />
          <Reveal className="min-[56.25rem]:max-w-[19rem] min-[56.25rem]:pb-1 min-[56.25rem]:text-right">
            <p className="text-[1.02rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
              Neue Kurse und KI-Tipps kannst du auch per Mail bekommen.
            </p>
            <p className="mt-1.5">
              <Weiter hell href="/akademie-hub#newsletter">
                KI-Updates erhalten
              </Weiter>
            </p>
          </Reveal>
        </div>
        <div className="mt-[5vh] grid gap-5 min-[56.25rem]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <ul className="grid gap-5">
            {MITNEHMEN.map((m, i) => (
              <li key={m.href}>
                <Reveal delay={i * 0.06} className={`h-full p-6 ${KARTE_HELL}`}>
                  <h3 className="font-serif text-[1.5rem] leading-tight text-deep">{m.titel}</h3>
                  <p className="mt-2 text-[1rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
                    {m.text}
                  </p>
                  <p className="mt-4">
                    <Weiter hell href={m.href}>
                      {m.link}
                    </Weiter>
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.1} className="h-full">
            <a
              href={BIBLIOTHEK}
              className="group relative grid h-full overflow-hidden rounded-2xl border border-[rgba(212,174,90,0.4)] p-7 transition-[border-color,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold maus:hover:-translate-y-1 min-[56.25rem]:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] min-[56.25rem]:gap-7 min-[56.25rem]:p-8"
              style={{ background: "#211b13" }}
            >
              <span className="relative z-[1] flex flex-col">
                <span className="font-mono text-[12.5px] uppercase tracking-[0.2em] text-gold-light">Neu · Offene Code-Bibliothek</span>
                <span className="mt-3 font-serif text-[1.9rem] leading-[1.08] text-cream">{SEKTIONEN.length} freie Bausteine für deine Webseite.</span>
                <span className="mt-3 text-[1rem] leading-relaxed" style={{ color: "#d6ccbd" }}>
                  Kopf-Sektionen, Knöpfe, Bewegung und ganze Abschnitte aus meinen Webseiten. Jeder Baustein läuft live, der Code ist frei unter MIT-Lizenz.
                </span>
                <span className="mt-6 inline-flex min-h-[52px] items-center gap-3 self-start bg-gold px-6 py-3 text-[1rem] font-semibold tracking-[0.05em] text-tech-bg transition-colors group-hover:bg-gold-light">
                  Zur Code-Bibliothek
                  <ArrowUpRight aria-hidden size={18} strokeWidth={2.2} />
                </span>
              </span>
              <span aria-hidden className="relative mt-8 block h-[200px] min-[56.25rem]:mt-0 min-[56.25rem]:h-auto">
                {bilder.map((src, i) => (
                  <span
                    key={src}
                    className="absolute block w-[78%] overflow-hidden rounded-lg border border-[rgba(212,174,90,0.45)] shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
                    style={{ left: `${i * 11}%`, top: `${8 + i * 24}%`, rotate: `${(i - 1) * 4}deg`, zIndex: 3 - i }}
                  >
                    <span className="relative block aspect-[1147/650]">
                      <Image src={src} alt="" fill sizes="(max-width: 900px) 70vw, 300px" className="object-cover" />
                    </span>
                  </span>
                ))}
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* Ein div statt <main>: Das Layout legt schon ein <main> um jede Seite. */
export default function StartView() {
  return (
    <div className="flex-1">
      <IljaHeroJourney />
      <Kopf />
      <Aktuell />
      <Referenzen />
      <Naechstes />
      <Mensch />
      <Mitnehmen />
      <Kontakt />
    </div>
  );
}
