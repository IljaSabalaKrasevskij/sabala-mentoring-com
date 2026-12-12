import type { Metadata } from "next";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeEuro,
  Cable,
  CalendarDays,
  Check,
  Clock,
  Hammer,
  Lightbulb,
  Mail,
  Megaphone,
  MessageCircleQuestion,
  Repeat,
  Rocket,
  Sparkles,
  Users,
  Video,
  Wrench,
  X,
} from "lucide-react";
import AboutIlja from "@/components/akademie/AboutIlja";
import { GOLD_AUF_HELL, Knopf, Reveal, SektionsKopf, TEXT_AUF_DUNKEL, TEXT_AUF_HELL, TiltCard } from "@/components/akademie/shared";
import Kaufleiste from "./Kaufleiste";
import LiveFenster from "./LiveFenster";
import {
  ABLAUF,
  BAUSTEINE,
  DRIN,
  ERSPARNIS,
  FRAGEN,
  KASSE_DREI,
  KASSE_MONAT,
  PASST,
  PASST_NICHT,
  PREIS_DREI,
  PREIS_MONAT,
  ERSTER,
  KALENDER,
  SEITE,
  START,
  UNABHAENGIG,
  VORHER_NACHHER,
  WEG,
  euro,
} from "./daten";
import "./sparringsraum.css";

/* Sparringsraum ab Januar 2027 (Ilja, 12.12.2026): zwei Live-Termine im Monat per Zoom, je 75 Minuten, für alle, die schon
   mit KI arbeiten und weiter wollen. Bauplan im Vault: Akademie/Sparringsraum-2027_Verkaufsseite_Bauplan.md.
   Alle Werte und Texte stehen in daten.ts, Material und Bewegung in sparringsraum.css.
   Formensprache wie /weihnachtsvideo: Platten mit Körper, Messing, Mulden. Kopf: ein Termin als Zoom-Fenster im Raum. */

type Stil = React.CSSProperties & Record<`--${string}`, string>;

const EIN = (delay: number) => ({ "--cs-d": `${delay}s` }) as React.CSSProperties;

/* Titel samt Vorlage „ · Sabala Studios“ höchstens 60 Zeichen, Beschreibung höchstens 160. */
const title = "KI-Sparringsraum: live in der Gruppe";
const TEILEN = "KI-Sparringsraum: zweimal im Monat live mit Ilja, ab Januar 2027.";
const description = `Zweimal im Monat live per Zoom: echte Fälle, neue KI-Werkzeuge, Hilfe mit Claude und Zeit für deine Fragen. Ab ${START}, ab ${PREIS_DREI} € netto im Monat.`;
const BILD = "/sparringsraum/og.jpg";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SEITE },
  openGraph: {
    title: TEILEN,
    description,
    url: SEITE,
    type: "website",
    locale: "de_DE",
    siteName: "Sabala Studios",
    images: [{ url: BILD, width: 1200, height: 630, alt: "KI-Sparringsraum: zweimal im Monat live mit Ilja" }],
  },
  twitter: { card: "summary_large_image", title: TEILEN, description, images: [BILD] },
};

/* Platte: Kachel mit Körper (Fase, Kante, Schlagschatten, siehe CSS). Mit der Maus neigt sie sich ein paar Grad. */
function Platte({ children, hell = false, flach = false, className = "" }: { children: React.ReactNode; hell?: boolean; flach?: boolean; className?: string }) {
  return (
    <TiltCard
      hervor={flach ? 1.02 : 1.035}
      max={flach ? 3 : 5}
      radius={22}
      glow={hell ? "rgba(212,174,90,0.22)" : "rgba(255,226,160,0.14)"}
      className={`group/karte h-full ${hell ? "sr-platte-hell" : "sr-platte"} ${className}`}
    >
      {children}
    </TiltCard>
  );
}

/* Messing-Münze mit Symbol. In einer Platte hebt sie sich beim Darüberfahren ein Stück ab. */
function Muenze({ Symbol, mass = "h-10 w-10", punkt = 19 }: { Symbol: LucideIcon; mass?: string; punkt?: number }) {
  return (
    <span className={`sr-muenze ${mass} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/karte:-translate-y-1 group-hover/karte:scale-110`}>
      <Symbol aria-hidden size={punkt} strokeWidth={2.1} />
    </span>
  );
}

function Funken({ punkte }: { punkte: [string, string, number, string][] }) {
  return (
    <>
      {punkte.map(([left, top, groesse, sd]) => (
        <span key={left + top} className="sr-funke" style={{ left, top, width: groesse, height: groesse, "--sd": sd } as Stil} />
      ))}
    </>
  );
}

const FUNKEN_KOPF: [string, string, number, string][] = [
  ["46%", "12%", 4, "0s"],
  ["53%", "86%", 5, "-3s"],
  ["96%", "14%", 5, "-1.2s"],
  ["93%", "64%", 6, "-2.4s"],
  ["72%", "5%", 4, "-2s"],
  ["86%", "90%", 4, "-3.5s"],
];

/* Die Leiste mit den fünf Fakten schwebt halb über dem Kopf und halb über dem nächsten Abschnitt. */
function Fakten() {
  const fakten: [LucideIcon, string][] = [
    [Video, "Live per Zoom"],
    [CalendarDays, "2 Termine im Monat, freitags"],
    [Clock, "Je 75 Minuten, ab 15 Uhr"],
    [BadgeEuro, `Ab ${euro(PREIS_DREI)} netto im Monat`],
    [Rocket, `Start am ${ERSTER}`],
  ];
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 translate-y-1/2 px-4 sm:px-6">
      <ul className="sr-leiste mx-auto grid max-w-[1320px] list-none grid-cols-2 gap-x-5 gap-y-3.5 px-5 py-4 md:grid-cols-5 md:px-7">
        {fakten.map(([Symbol, text], i) => (
          <li key={text} className={`flex items-center gap-3 text-[0.95rem] leading-snug text-cream ${i === fakten.length - 1 ? "col-span-2 md:col-span-1" : ""}`}>
            <Muenze Symbol={Symbol} mass="h-8 w-8" punkt={16} />
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Kopf() {
  return (
    <section className="relative" style={{ background: "var(--tech-bg)" }}>
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="sr-licht absolute -right-[10%] top-[5%] h-[90%] w-[60%]" style={{ background: "radial-gradient(closest-side, rgba(184,150,62,0.24), transparent)" }} />
        <Funken punkte={FUNKEN_KOPF} />
      </div>
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-6 pb-32 pt-24 sm:px-[6vw] md:pb-24 min-[56.25rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[56.25rem]:gap-12 min-[56.25rem]:pb-[calc(7vh+3.5rem)] min-[56.25rem]:pt-[max(8vh,5.4rem)]">
        <div>
          <p className="cs-rise pr-14 font-mono text-[12.5px] uppercase leading-relaxed tracking-[0.2em] text-gold sm:pr-0 sm:tracking-[0.24em]" style={EIN(0)}>
            <span className="whitespace-nowrap">KI-Sparringsraum ·</span> <span className="whitespace-nowrap">ab {START}</span>
          </p>
          <h1 className="cs-rise mt-4 text-balance font-serif text-cream" style={{ fontSize: "clamp(2.2rem, 3.8vw, 3.45rem)", lineHeight: 1.04, ...EIN(0.05) }}>
            <span className="block">Bring mit, was du baust.</span> <span className="block text-gold-light">Zweimal im Monat live mit mir.</span>
          </h1>
          <p className="cs-rise mt-5 max-w-xl text-pretty text-[1.08rem] leading-relaxed" style={{ color: "rgba(250,248,245,0.86)", ...EIN(0.12) }}>
            Echte Fälle aus der Gruppe, neue Werkzeuge, Hilfe mit Claude und Zeit für deine Fragen. Von der ersten Idee bis zur Vermarktung.
          </p>
          <div className="cs-rise mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={EIN(0.18)}>
            <Knopf href="#preis">Platz sichern</Knopf>
            <Knopf zweit href="#ablauf">
              So läuft ein Termin
            </Knopf>
          </div>
        </div>
        <LiveFenster priority />
      </div>
      <Fakten />
    </section>
  );
}

/* Links drei Monatsblätter mit je zwei Terminen, rechts Stufen: „Heute“ liegt in einer Mulde, „Danach“ steht als Platte davor. */
function VorherNachher() {
  return (
    <section className="sr-tag sr-abschnitt sr-abschnitt-erster relative overflow-hidden px-6 pb-[7vh] pt-[calc(7vh+6rem)] md:pt-[calc(7vh+3.5rem)]">
      <div className="mx-auto max-w-6xl">
        <SektionsKopf
          hell
          zeile="Was sich für dich ändert"
          titel={
            <>
              Heute hängst du allein fest. <span style={{ color: GOLD_AUF_HELL }}>Danach löst du es live in der Gruppe.</span>
            </>
          }
        />
        <div className="sr-nach-kopf mt-10 grid items-center gap-12 min-[56.25rem]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <Reveal tief className="mx-auto w-full max-w-[470px]">
            <ul aria-label="Zwei Termine in jedem Monat" className="m-0 grid list-none grid-cols-3 gap-4 p-0 sm:gap-6">
              {KALENDER.map(([monat, tage], i) => (
                <li key={monat} className={`sr-kalender ${["-rotate-3", "-translate-y-3", "rotate-3"][i]}`}>
                  <span className="sr-kalender-kopf font-mono">{monat}</span>
                  <span aria-hidden className="flex justify-center gap-3 pb-3 pt-6 sm:pt-8">
                    <span className="sr-termin" />
                    <span className="sr-termin" />
                  </span>
                  <span className="block pb-4 font-mono text-[12.5px] uppercase tracking-[0.14em] sm:pb-6" style={{ color: GOLD_AUF_HELL }}>
                    {tage}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <ul className="m-0 list-none space-y-5 p-0">
            {VORHER_NACHHER.map(([heute, danach], i) => (
              <li key={heute}>
                <Reveal tief delay={i * 0.1}>
                  <p className="sr-mulde-hell m-0 w-[88%] px-4 pb-6 pt-3 text-[0.98rem] leading-snug" style={{ color: TEXT_AUF_HELL }}>
                    <span className="mr-2 font-mono text-[12.5px] uppercase tracking-[0.16em]">Heute</span>
                    {heute}
                  </p>
                  <div className="relative -mt-3.5 ml-[9%]">
                    <Platte hell flach>
                      <p className="m-0 flex items-center gap-3.5 px-4 py-3.5 text-[1.06rem] font-semibold leading-snug text-deep">
                        <Muenze Symbol={ArrowRight} mass="h-8 w-8" punkt={16} />
                        <span>
                          <span className="mr-2 font-mono text-[12.5px] uppercase tracking-[0.16em]" style={{ color: GOLD_AUF_HELL }}>
                            Danach
                          </span>
                          {danach}
                        </span>
                      </p>
                    </Platte>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const BAUSTEIN_SYMBOL: LucideIcon[] = [Users, Wrench, Sparkles, MessageCircleQuestion];

/* Vier dunkle Platten: was in jedem Termin Platz hat, je mit einem Beispiel in der Mulde. */
function Bausteine() {
  return (
    <section className="sr-nacht sr-abschnitt relative overflow-hidden px-6 py-[7vh]">
      <div aria-hidden className="sr-licht pointer-events-none absolute -right-[12%] top-[8%] h-[80%] w-[55%]" style={{ background: "radial-gradient(closest-side, rgba(184,150,62,0.16), transparent)" }} />
      <div className="relative mx-auto max-w-6xl">
        <SektionsKopf
          zeile="Was im Raum passiert"
          titel={
            <>
              Echte Fälle, neue Werkzeuge. <span className="text-gold-light">Und Zeit für deine Fragen.</span>
            </>
          }
        />
        <ul className="sr-nach-kopf mt-10 grid list-none gap-5 p-0 md:grid-cols-2 min-[70rem]:grid-cols-4">
          {BAUSTEINE.map((b, i) => (
            <li key={b.name}>
              <Reveal tief delay={i * 0.08} className="h-full">
                <Platte>
                  <div className="flex h-full flex-col gap-3.5 p-6">
                    <Muenze Symbol={BAUSTEIN_SYMBOL[i]} mass="h-12 w-12" punkt={23} />
                    <h3 className="m-0 font-serif text-[1.5rem] leading-tight text-cream">{b.name}</h3>
                    <p className="m-0 text-[1rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
                      {b.satz}
                    </p>
                    <p className="sr-mulde m-0 mt-auto px-4 py-3 text-[0.95rem] leading-snug text-cream">
                      <span className="mb-1 block font-mono text-[12.5px] uppercase tracking-[0.16em] text-gold">Beispiel</span>
                      {b.beispiel}
                    </p>
                  </div>
                </Platte>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const WEG_SYMBOL: LucideIcon[] = [Lightbulb, Hammer, Cable, Megaphone];

/* Vier Stationen im Messingrahmen, mit echten Beispielen aus Iljas eigener Arbeit. */
function Weg() {
  return (
    <section className="sr-tag sr-abschnitt relative overflow-hidden px-6 py-[7vh]">
      <div className="mx-auto max-w-6xl">
        <SektionsKopf
          hell
          zeile="Dein Weg"
          titel={
            <>
              Von der Idee bis zu den ersten Kunden. <span style={{ color: GOLD_AUF_HELL }}>Jeder Schritt hat Platz.</span>
            </>
          }
        />
        <ol className="sr-nach-kopf mt-10 grid list-none gap-x-7 gap-y-10 p-0 sm:grid-cols-2 min-[70rem]:grid-cols-4">
          {WEG.map((s, i) => (
            <li key={s.name} className="relative">
              <Reveal tief delay={i * 0.1}>
                <div className="sr-rahmen">
                  <div className="relative aspect-[16/10]">
                    <Image src={s.bild} alt={s.alt} fill sizes="(max-width: 640px) 90vw, (max-width: 1120px) 45vw, 270px" className="object-cover" />
                  </div>
                  <span className="sr-marke">{s.marke}</span>
                </div>
                <div className="mt-5 flex items-center gap-3">
                  <Muenze Symbol={WEG_SYMBOL[i]} />
                  <h3 className="m-0 font-serif text-[1.45rem] leading-tight text-deep">
                    <span className="mr-2 font-mono text-[13.5px] tracking-[0.16em]" style={{ color: GOLD_AUF_HELL }}>
                      {i + 1}
                    </span>
                    {s.name}
                  </h3>
                </div>
                <p className="mt-2.5 text-[1rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
                  {s.satz}
                </p>
              </Reveal>
              {i < WEG.length - 1 && <ArrowRight aria-hidden size={22} className="absolute -right-6 top-[18%] hidden min-[70rem]:block" style={{ color: GOLD_AUF_HELL }} />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Links der Ablauf eines Termins als Schiene in der Mulde, rechts was vorher und nachher passiert. */
function Ablauf() {
  const rahmen: [LucideIcon, string, string][] = [
    [Mail, "Vorher", "Schick mir deine Frage per Mail. Dann ist sie im Termin gleich dran."],
    [Repeat, "Danach", "Die Aufzeichnung kommt zu dir. So verpasst du nichts, auch wenn du mal nicht kannst."],
  ];
  return (
    <section id="ablauf" className="sr-tag sr-abschnitt relative scroll-mt-20 overflow-hidden px-6 py-[7vh]">
      <div className="mx-auto max-w-5xl">
        <SektionsKopf
          hell
          zeile="So läuft ein Termin"
          titel={
            <>
              75 Minuten. <span style={{ color: GOLD_AUF_HELL }}>Du gehst mit deinem nächsten Schritt raus.</span>
            </>
          }
        />
        <div className="sr-nach-kopf mt-10 grid items-center gap-8 min-[56.25rem]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <Reveal tief className="sr-mulde-hell px-5 py-5 md:px-7">
            <div className="relative">
              <span aria-hidden className="sr-schiene" />
              <ol className="m-0 list-none space-y-3.5 p-0">
                {ABLAUF.map(([zeit, was]) => (
                  <li key={zeit} className="flex items-center gap-4 text-[1.02rem] leading-snug text-deep">
                    <span className="sr-zeit font-mono">{zeit}</span>
                    {was}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
          <ul className="m-0 list-none space-y-5 p-0">
            {rahmen.map(([Symbol, wann, text], i) => (
              <li key={wann}>
                <Reveal tief delay={0.1 + i * 0.1}>
                  <Platte hell flach>
                    <div className="flex items-start gap-4 p-5">
                      <Muenze Symbol={Symbol} />
                      <p className="m-0 text-[1.02rem] leading-snug text-deep">
                        <span className="mb-1 block font-mono text-[12.5px] uppercase tracking-[0.16em]" style={{ color: GOLD_AUF_HELL }}>
                          {wann}
                        </span>
                        {text}
                      </p>
                    </div>
                  </Platte>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const PASST_SYMBOL: LucideIcon[] = [Sparkles, Rocket, Users];

/* Drei Platten für „Passt, wenn“, darunter eine Mulde für „Passt nicht“ mit dem Weg zu Kurs und Beratung. */
function FuerWen() {
  const link = "text-gold-light underline decoration-[rgba(212,174,90,0.6)] underline-offset-4 hover:decoration-gold-light";
  return (
    <section className="sr-nacht-b sr-abschnitt relative overflow-hidden px-6 py-[7vh]">
      <div className="relative mx-auto max-w-5xl">
        <SektionsKopf
          zeile="Für wen"
          titel={
            <>
              Für dich, wenn du schon mit KI arbeitest. <span className="text-gold-light">Und weiter willst.</span>
            </>
          }
        />
        <p className="sr-nach-kopf m-0 mt-10 font-mono text-[12.5px] uppercase tracking-[0.2em] text-gold">Passt, wenn</p>
        <ul className="mt-4 grid list-none gap-5 p-0 md:grid-cols-3">
          {PASST.map((p, i) => (
            <li key={p}>
              <Reveal tief delay={i * 0.08} className="h-full">
                <Platte>
                  <div className="flex h-full items-start gap-4 p-5 md:flex-col md:gap-4 md:p-6">
                    <Muenze Symbol={PASST_SYMBOL[i]} mass="h-12 w-12" punkt={23} />
                    <p className="m-0 text-[1.04rem] leading-snug text-cream">{p}</p>
                  </div>
                </Platte>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal tief delay={0.2} className="sr-mulde mt-7 grid gap-x-10 gap-y-3 px-6 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-center">
          <p className="m-0 flex items-start gap-3 text-[1.02rem] leading-snug text-cream">
            <X aria-hidden size={18} className="mt-[3px] shrink-0" style={{ color: TEXT_AUF_DUNKEL }} />
            <span>
              <span className="mr-2 font-mono text-[12.5px] uppercase tracking-[0.16em]" style={{ color: TEXT_AUF_DUNKEL }}>
                Passt nicht, wenn
              </span>
              {PASST_NICHT}
            </span>
          </p>
          <p className="m-0 text-[1rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
            Ganz neu mit KI? Dann starte mit einem{" "}
            <a href="/akademie-hub" className={link}>
              Kurs der Akademie
            </a>
            . Lieber allein mit mir? Dafür gibt es die{" "}
            <a href="/beratung" className={link}>
              Beratungsstunde
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const FUNKEN_PREIS: [string, string, number, string][] = [
  ["5%", "18%", 5, "-1s"],
  ["11%", "74%", 6, "-3.4s"],
  ["90%", "12%", 4, "-2.5s"],
  ["95%", "60%", 5, "-0.4s"],
  ["50%", "93%", 3, "-3.2s"],
];

/* Zwei Platten nebeneinander: monatlich oder drei Monate am Stück. Darunter, was in beiden drin ist. */
function Preis() {
  const optionen = [
    { name: "Monatlich", preis: PREIS_MONAT, zeile: "Monatlich kündbar", knopf: "Monatlich buchen", kasse: KASSE_MONAT, haupt: false },
    { name: "Drei Monate am Stück", preis: PREIS_DREI, zeile: `3 × ${euro(PREIS_DREI)}, du sparst ${euro(ERSPARNIS)}`, knopf: "Drei Monate buchen", kasse: KASSE_DREI, haupt: true },
  ];
  return (
    <section id="preis" className="sr-nacht sr-abschnitt relative scroll-mt-20 overflow-hidden px-6 py-[6vh]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="sr-licht absolute left-[10%] top-[10%] h-[80%] w-[80%]" style={{ background: "radial-gradient(closest-side, rgba(212,174,90,0.18), transparent)" }} />
        <Funken punkte={FUNKEN_PREIS} />
      </div>
      <div className="relative mx-auto max-w-5xl">
        <SektionsKopf
          zeile="Dein Platz"
          titel={
            <>
              Dein Platz ab Januar. <span className="text-gold-light">Monatlich oder drei Monate am Stück.</span>
            </>
          }
        />
        <div className="sr-nach-kopf mt-10 grid gap-6 md:grid-cols-2">
          {optionen.map((o, i) => (
            <Reveal key={o.name} tief delay={i * 0.1} className="h-full">
              <Platte>
                <div className="flex h-full flex-col p-7 md:p-8">
                  <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em] text-gold">{o.name}</p>
                  <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-1">
                    <span className="font-serif leading-none text-gold-light" style={{ fontSize: "clamp(3rem, 6vw, 4rem)" }}>
                      {euro(o.preis)}
                    </span>
                    <span className="pb-2 text-[1rem] text-cream">netto im Monat</span>
                  </div>
                  <p className="mt-3 text-[1.04rem] font-semibold text-cream">{o.zeile}</p>
                  <p className="mt-1 text-[0.9rem]" style={{ color: TEXT_AUF_DUNKEL }}>
                    zzgl. MwSt. · für Unternehmen und Selbständige
                  </p>
                  <div className="mt-auto pt-6">
                    <Knopf href={o.kasse} neuerTab breit zweit={!o.haupt}>
                      {o.knopf}
                    </Knopf>
                  </div>
                </div>
              </Platte>
            </Reveal>
          ))}
        </div>
        <ul className="mx-auto mt-9 grid max-w-3xl list-none gap-x-8 gap-y-2.5 p-0 sm:grid-cols-2">
          {DRIN.map((d) => (
            <li key={d} className="flex items-start gap-3 text-[1rem] leading-snug text-cream">
              <span className="sr-muenze mt-px h-[1.35rem] w-[1.35rem]">
                <Check aria-hidden size={13} strokeWidth={3} />
              </span>
              {d}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-[0.95rem]" style={{ color: TEXT_AUF_DUNKEL }}>
          Sichere Kasse, die Rechnung kommt sofort. Los geht es am Freitag, {ERSTER}.
        </p>
      </div>
    </section>
  );
}

/* Fragen als Tasten in zwei Spalten. Eine offene Taste ist eingedrückt. Zwei getrennte Spalten, damit eine offene
   Antwort die Nachbarin nicht streckt. */
function Fragen() {
  const halb = Math.ceil(FRAGEN.length / 2);
  return (
    <section className="sr-tag relative overflow-hidden px-6 pb-[14vh] pt-[7vh]">
      <div className="mx-auto max-w-5xl">
        <SektionsKopf hell zeile="Fragen" titel="Was du vorher wissen willst" />
        <div className="mt-8 grid items-start gap-x-5 gap-y-3.5 min-[56.25rem]:grid-cols-2">
          {[FRAGEN.slice(0, halb), FRAGEN.slice(halb)].map((spalte, s) => (
            <div key={s} className="space-y-3.5">
              {spalte.map(([frage, antwort]) => (
                <details key={frage} className="sr-frage group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[1.04rem] font-semibold leading-snug text-deep marker:hidden">
                    {frage}
                    <span aria-hidden className="text-[1.4rem] leading-none transition-transform duration-300 group-open:rotate-45" style={{ color: GOLD_AUF_HELL }}>
                      +
                    </span>
                  </summary>
                  <p className="mt-2 text-[1.02rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
                    {antwort}
                  </p>
                </details>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <p className="m-0 font-serif text-deep" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", lineHeight: 1.15 }}>
            Am 15. Januar geht es los. <span style={{ color: GOLD_AUF_HELL }}>Bring mit, was du gerade baust.</span>
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Knopf href={KASSE_DREI} neuerTab>
              Drei Monate · je {euro(PREIS_DREI)}
            </Knopf>
            <Knopf zweit hell href={KASSE_MONAT} neuerTab>
              Monatlich · {euro(PREIS_MONAT)}
            </Knopf>
          </div>
          <p className="mt-3 text-[0.9rem]" style={{ color: TEXT_AUF_HELL }}>
            netto zzgl. MwSt. · für Unternehmen und Selbständige
          </p>
          <p className="mx-auto mt-10 max-w-xl text-[0.88rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
            {UNABHAENGIG}
          </p>
        </div>
      </div>
    </section>
  );
}

/* Strukturdaten: eine Dienstleistung mit zwei Preisen, beide netto (valueAddedTaxIncluded: false). */
const ADRESSE = `https://sabala-mentoring.com${SEITE}`;
const angebot = (name: string, preis: number, dauer: string) => ({
  "@type": "Offer",
  name,
  url: ADRESSE,
  price: String(preis),
  priceCurrency: "EUR",
  availability: "https://schema.org/InStock",
  priceSpecification: { "@type": "UnitPriceSpecification", price: String(preis), priceCurrency: "EUR", unitText: "Monat", billingDuration: dauer, valueAddedTaxIncluded: false },
});
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "KI-Sparringsraum: live in der Gruppe",
  description,
  url: ADRESSE,
  image: `https://sabala-mentoring.com${BILD}`,
  provider: { "@type": "Person", name: "Ilja Krasevskij", url: "https://sabala-mentoring.com" },
  offers: [angebot("Monatlich", PREIS_MONAT, "P1M"), angebot("Drei Monate am Stück", PREIS_DREI, "P3M")],
};

export default function SparringsraumPage() {
  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Kopf />
      <VorherNachher />
      <Bausteine />
      <Weg />
      <Ablauf />
      <FuerWen />
      <AboutIlja />
      <Preis />
      <Fragen />
      <Kaufleiste />
    </main>
  );
}
