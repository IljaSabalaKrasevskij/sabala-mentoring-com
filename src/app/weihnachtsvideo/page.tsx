import type { Metadata } from "next";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Film,
  Gift,
  Images,
  Laptop,
  Mic,
  Music,
  Package,
  PartyPopper,
  PenLine,
  Play,
  Presentation,
  RotateCw,
  Scissors,
  ShoppingBag,
  Sparkles,
  Terminal,
  Users,
  Video,
  X,
} from "lucide-react";
import AboutIlja from "@/components/akademie/AboutIlja";
import { GOLD_AUF_HELL, Knopf, Reveal, SektionsKopf, TEXT_AUF_DUNKEL, TEXT_AUF_HELL, TiltCard } from "@/components/akademie/shared";
import Kaufleiste from "./Kaufleiste";
import Zeiger from "./Zeiger";
import {
  ABLAUF,
  FRAGEN,
  KASSE,
  KOPF_TERMIN,
  MITGABEN,
  NAECHSTE,
  PASST,
  PASST_NICHT,
  PREIS,
  preisJetzt,
  SEITE,
  TERMINE,
  UNABHAENGIG,
  VORHER_NACHHER,
  WEGE,
  WERKZEUGE,
  WORKSHOP_ENDE,
  WORKSHOP_START,
  euro,
} from "./daten";
import "./weihnachtsvideo.css";

/* Live-Workshop „Dein Weihnachtsgruß als Video“ (Ilja, 1.12.2026): „weihnachtsgruß video für deine kunden … sinnvollen
   output, der gleich für die eigenen Kunden genutzt werden kann und gleichzeitig ist es auch das ganze setup für ein
   erklärvideo“. Zwei Wege (Iljas Wunsch): mit eigener Aufnahme oder ganz ohne Kamera. Workshop 2,5 Stunden.
   Alle Werte und Texte stehen in daten.ts. Event-Daten (JSON-LD) für Google aus den Terminen dort.
   Gestaltung (Ilja, 2.12.2026): „richtig moderne Kacheln und viel mehr Tiefe … Contentboxen können gerne in 3D
   hervorkommen“. Jeder Abschnitt hat darum eine eigene Form: Bühne im Raum, Stapel und Stufen, Messingrahmen,
   Handys, die aus der Platte stehen, Kalenderblätter, Regiepult, Karten zum Umdrehen, Eintrittskarte, Tasten.
   Material und Bewegung stehen in weihnachtsvideo.css, die Maus-Neigung kommt von TiltCard (Kursseite).
   Nach dem Workshop: Seite auf die Aufzeichnung umstellen oder per 301 auf /akademie-hub schicken, Zeile in llms.txt entfernen. */

type Stil = React.CSSProperties & Record<`--${string}`, string>;

const EIN = (delay: number) => ({ "--cs-d": `${delay}s` }) as React.CSSProperties;

/* Titel samt Vorlage „· Sabala Studios“ höchstens 60 Zeichen, Beschreibung höchstens 160. TEILEN ist die längere Zeile für Vorschauen. */
const title = "Weihnachtsgruß-Video für Kunden: Workshop";
const TEILEN = "Weihnachtsgruß-Video für Kunden: Live-Workshop mit Claude Code";
const description =
  "Live-Workshop am 17. Dezember: Du baust dein Weihnachtsgruß-Video für deine Kunden, mit deiner Stimme und eigenem Lied. Das Setup bleibt dir fürs Erklärvideo.";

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
    images: [{ url: "/weihnachtsvideo/og.jpg", width: 1200, height: 630, alt: "Dein Weihnachtsgruß als Video: Live-Workshop" }],
  },
  twitter: { card: "summary_large_image", title: TEILEN, description, images: ["/weihnachtsvideo/og.jpg"] },
};

/* Platte: Kachel mit Körper (Fase, Kante, Schlagschatten, siehe CSS). Mit der Maus neigt sie sich ein paar Grad und
   kommt ein paar Prozent nach vorn. Bleibt die Maus stehen, legt sie sich zum Lesen gerade hin, die Schrift bleibt scharf. */
function Platte({ children, hell = false, flach = false, className = "" }: { children: React.ReactNode; hell?: boolean; flach?: boolean; className?: string }) {
  return (
    <TiltCard
      hervor={flach ? 1.02 : 1.035}
      max={flach ? 3 : 5}
      radius={22}
      glow={hell ? "rgba(212,174,90,0.22)" : "rgba(255,226,160,0.14)"}
      className={`group/karte h-full ${hell ? "wv-platte-hell" : "wv-platte"} ${className}`}
    >
      {children}
    </TiltCard>
  );
}

/* Messing-Münze mit Symbol. In einer Platte hebt sie sich beim Darüberfahren ein Stück ab. */
function Muenze({ Symbol, mass = "h-10 w-10", punkt = 19, className = "" }: { Symbol: LucideIcon; mass?: string; punkt?: number; className?: string }) {
  return (
    <span className={`wv-muenze ${mass} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/karte:-translate-y-1 group-hover/karte:scale-110 ${className}`}>
      <Symbol aria-hidden size={punkt} strokeWidth={2.1} />
    </span>
  );
}

/* Lichtpunkte wie unscharfe Lichter im Winterabend. Klein und wenige, damit keine großen Flächen wandern. */
function Funken({ punkte }: { punkte: [string, string, number, string][] }) {
  return (
    <>
      {punkte.map(([left, top, groesse, sd]) => (
        <span key={left + top} className="wv-funke" style={{ left, top, width: groesse, height: groesse, "--sd": sd } as Stil} />
      ))}
    </>
  );
}

/* Videofenster: Standbild mit Spielleiste und echtem Untertitel als Text (keine Schrift im Bild). */
/* platzLinks: Untertitel und Spielleiste rücken nach rechts, wenn links ein Handy über dem Fenster liegt. */
function Videofenster({ bild, alt, untertitel, zeit, marke, priority = false, platzLinks = "1rem" }: { bild: string; alt: string; untertitel?: string; zeit: string; marke?: string; priority?: boolean; platzLinks?: string }) {
  return (
    <figure className="relative m-0 overflow-hidden rounded-[18px]" style={{ border: "1px solid rgba(212,174,90,0.6)", boxShadow: "0 3px 0 #1a1409, 0 6px 0 #0d0a06, 0 40px 56px -16px rgba(0,0,0,0.8)" }}>
      <div className="relative aspect-video">
        <Image src={bild} alt={alt} fill priority={priority} sizes="(max-width: 900px) 92vw, 640px" className="object-cover" />
        <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(10,8,6,0.78) 100%)" }} />
        {marke && (
          <span className="absolute left-3 top-3 rounded-full bg-[rgba(10,8,6,0.72)] px-3 py-1 font-mono text-[12.5px] uppercase tracking-[0.16em] text-gold-light">{marke}</span>
        )}
        {untertitel && (
          <p className="absolute bottom-10 right-4 m-0 text-center font-serif text-cream" style={{ left: platzLinks, fontSize: "clamp(0.98rem, 2vw, 1.5rem)", lineHeight: 1.2, textShadow: "0 2px 14px rgba(0,0,0,0.75)" }}>
            {untertitel}
          </p>
        )}
        <div aria-hidden className="absolute bottom-3.5 right-4 flex items-center gap-2.5" style={{ left: platzLinks }}>
          <Play size={13} className="shrink-0 text-cream" fill="currentColor" />
          <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[rgba(250,248,245,0.3)]">
            <span className="wv-spiel absolute inset-y-0 left-0 rounded-full bg-gold" />
          </span>
          <span className="font-mono text-[12.5px] text-cream">{zeit}</span>
        </div>
      </div>
    </figure>
  );
}

/* Handy im Hochformat: zeigt den persönlichen Weg (Aufnahme) oder ein Hochformat-Standbild. */
function Handy({ bild, alt, rec = false, className = "" }: { bild: string; alt: string; rec?: boolean; className?: string }) {
  return (
    <figure className={`m-0 overflow-hidden rounded-[26px] ${className}`} style={{ border: "6px solid #14110d", outline: "1px solid rgba(212,174,90,0.55)", boxShadow: "0 3px 0 #0a0806, 0 30px 44px -12px rgba(0,0,0,0.75)" }}>
      <div className="relative aspect-[9/16]">
        <Image src={bild} alt={alt} fill sizes="(max-width: 768px) 40vw, 200px" className="object-cover" style={{ objectPosition: "center 22%" }} />
        {rec && (
          <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-[rgba(10,8,6,0.62)] px-2 py-0.5 font-mono text-[12.5px] text-cream">
            <span aria-hidden className="wv-rec h-2 w-2 rounded-full bg-[#e0453a]" />
            REC
          </span>
        )}
      </div>
    </figure>
  );
}

const FUNKEN_KOPF: [string, string, number, string][] = [
  ["46%", "12%", 4, "0s"],
  ["53%", "86%", 5, "-3s"],
  ["96%", "14%", 5, "-1.2s"],
  ["93%", "64%", 6, "-2.4s"],
  ["41%", "60%", 3, "-4.1s"],
  ["72%", "5%", 4, "-2s"],
  ["63%", "93%", 3, "-0.6s"],
  ["86%", "90%", 4, "-3.5s"],
  ["49%", "36%", 3, "-1.7s"],
];

/* Schildchen vor der Bühne: was im Gruß steckt. Sie liegen flach (scharfe Schrift) und wandern mit der Maus. */
const KOPF_SCHILDER: { Symbol: LucideIcon; text: string; ort: string; stil: Stil }[] = [
  { Symbol: PenLine, text: "Drehbuch", ort: "-top-5 left-[26%]", stil: { "--tx": "-14px", "--ty": "-10px", "--sd": "-1s" } },
  { Symbol: Music, text: "Eigenes Lied", ort: "hidden sm:block -right-3 top-[22%]", stil: { "--tx": "24px", "--ty": "12px", "--sd": "-3s" } },
  { Symbol: Mic, text: "Deine Stimme", ort: "hidden sm:block bottom-1 right-[7%]", stil: { "--tx": "34px", "--ty": "20px", "--sd": "-4.5s" } },
];

/* Die Leiste mit den fünf Fakten schwebt halb über dem Kopf und halb über dem nächsten Abschnitt. */
function Fakten() {
  const { frueh } = preisJetzt();
  const fakten: [LucideIcon, string][] = [
    [Video, "Live per Zoom"],
    [CalendarDays, TERMINE[1].wann],
    [Clock, "2,5 Stunden live plus Technik-Check"],
    [Gift, frueh ? `${euro(frueh.preis)} netto bis ${frueh.bis}` : `${euro(PREIS)} netto`],
    [Package, "Aufzeichnung und Skill-Paket"],
  ];
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 translate-y-1/2 px-4 sm:px-6">
      <ul className="wv-leiste mx-auto grid max-w-[1320px] list-none grid-cols-2 gap-x-5 gap-y-3.5 px-5 py-4 md:grid-cols-5 md:px-7">
        {fakten.map(([Symbol, text], i) => (
          <li key={i} className={`flex items-center gap-3 text-[0.95rem] leading-snug text-cream ${i === fakten.length - 1 ? "col-span-2 md:col-span-1" : ""}`}>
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
        <div className="wv-kulisse" />
        <div className="wv-licht absolute -right-[10%] top-[5%] h-[90%] w-[60%]" style={{ background: "radial-gradient(closest-side, rgba(184,150,62,0.22), transparent)" }} />
        <Funken punkte={FUNKEN_KOPF} />
      </div>
      <Zeiger className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-6 pb-32 pt-24 sm:px-[6vw] md:pb-24 min-[56.25rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[56.25rem]:gap-12 min-[56.25rem]:pb-[calc(7vh+3.5rem)] min-[56.25rem]:pt-[max(8vh,5.4rem)]">
        <div>
          <p className="cs-rise pr-14 font-mono text-[12.5px] uppercase leading-relaxed tracking-[0.2em] text-gold sm:pr-0 sm:tracking-[0.24em]" style={EIN(0)}>
            Live-Workshop · {KOPF_TERMIN} · online
          </p>
          <h1 className="cs-rise mt-4 font-serif text-cream" style={{ fontSize: "clamp(2.2rem, 3.8vw, 3.45rem)", lineHeight: 1.04, ...EIN(0.05) }}>
            <span className="block">Dein Weihnachtsgruß als Video.</span>{" "}
            <span className="block text-gold-light">Mit Claude Code in zweieinhalb Stunden.</span>
          </h1>
          <p className="cs-rise mt-5 max-w-xl text-pretty text-[1.08rem] leading-relaxed" style={{ color: "rgba(250,248,245,0.86)", ...EIN(0.12) }}>
            Für deine Kunden. Und danach dein Setup für jedes Erklärvideo.
          </p>
          <div className="cs-rise mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={EIN(0.18)}>
            <Knopf href={KASSE} neuerTab>
              Platz sichern
            </Knopf>
            <Knopf zweit href="#ablauf">
              So läuft es ab
            </Knopf>
          </div>
          <div className="cs-rise mt-7 flex items-center gap-3" style={EIN(0.26)}>
            <span className="relative h-11 w-11 overflow-hidden rounded-full" style={{ border: "1.5px solid rgba(212,174,90,0.7)" }}>
              <Image src="/akademie/ilja-trainer-2026.jpg" alt="Ilja Krasevskij" fill sizes="44px" className="object-cover object-top" />
            </span>
            <p className="m-0 text-[0.95rem] leading-snug" style={{ color: TEXT_AUF_DUNKEL }}>
              Mit <span className="text-cream">Ilja Krasevskij</span>
              <br />
              Trainer seit 19, live per Zoom
            </p>
          </div>
        </div>
        {/* Die Bühne: Bildschirm und Handy stehen im Raum und drehen sich leicht mit der Maus. Schrift liegt flach davor. */}
        <div className="wv-buehne relative">
          <div aria-hidden className="wv-spiegel" />
          <div className="wv-szene">
            <a href="#muster" aria-label="Muster-Video ansehen" className="wv-schirm">
              <Videofenster
                bild="/weihnachtsvideo/gruss-quer.jpg"
                alt="Erstes Bild aus Iljas Weihnachtsgruß-Video: ein goldenes „Danke.“ über einem verschneiten Dorf am Abend"
                zeit="0:00 / 0:47"
                priority
                platzLinks="22%"
              />
            </a>
            <div className="wv-handy">
              <Handy bild="/akademie/ilja-trainer-2026.jpg" alt="Ilja Krasevskij nimmt seinen Gruß mit dem Handy auf" rec />
            </div>
          </div>
          {KOPF_SCHILDER.map(({ Symbol, text, ort, stil }) => (
            <span key={text} aria-hidden className={`wv-schwebe ${ort}`} style={stil}>
              <span className="wv-chip">
                <span className="wv-muenze h-7 w-7">
                  <Symbol aria-hidden size={15} strokeWidth={2.2} />
                </span>
                {text}
              </span>
            </span>
          ))}
        </div>
      </Zeiger>
      <Fakten />
    </section>
  );
}

function VorherNachher() {
  return (
    <section className="wv-tag wv-abschnitt wv-abschnitt-erster relative overflow-hidden px-6 pb-[7vh] pt-[calc(7vh+6rem)] md:pt-[calc(7vh+3.5rem)]">
      <div className="mx-auto max-w-6xl">
        <SektionsKopf
          hell
          zeile="Was sich für dich ändert"
          titel={
            <>
              Heute eine Karte im Stapel. <span style={{ color: GOLD_AUF_HELL }}>Danach ein Video, das man anschaut.</span>
            </>
          }
        />
        <div className="wv-nach-kopf mt-10 grid items-center gap-12 min-[56.25rem]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <Reveal tief className="relative mx-auto w-full max-w-[540px]">
            {/* Der Stapel: zwei Karten liegen schon da, die oberste trägt den Gruß von heute. Das Video steht davor. */}
            <div className="relative w-[64%]">
              <div aria-hidden className="wv-papier absolute inset-0 rotate-[6deg]" />
              <div aria-hidden className="wv-papier absolute inset-0 -rotate-[9deg]" />
              <div className="wv-papier relative -rotate-3 p-5">
                <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.18em]" style={{ color: TEXT_AUF_HELL }}>
                  Heute
                </p>
                <p className="mt-3 font-serif text-[1.3rem] leading-tight text-deep">Frohe Weihnachten und ein gutes neues Jahr</p>
                <p className="mt-3 text-[0.95rem]" style={{ color: TEXT_AUF_HELL }}>
                  Dein Team
                </p>
              </div>
            </div>
            <div className="wv-vorn relative -mt-12 ml-auto w-[82%]">
              <Videofenster
                bild="/weihnachtsvideo/festtafel.jpg"
                alt="Festtafel mit Kerzen und Tannengrün: Standbild aus Iljas Weihnachtsgruß-Video"
                marke="Danach"
                zeit="0:24 / 0:47"
              />
            </div>
          </Reveal>
          {/* Stufen: „Heute“ liegt in einer Mulde, „Danach“ steht als Platte davor. */}
          <ul className="m-0 list-none space-y-5 p-0">
            {VORHER_NACHHER.map(([heute, danach], i) => (
              <li key={heute}>
                <Reveal tief delay={i * 0.1}>
                  <p className="wv-mulde-hell m-0 w-[88%] px-4 pb-6 pt-3 text-[0.98rem] leading-snug" style={{ color: TEXT_AUF_HELL }}>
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

const ETIKETTEN: [LucideIcon, string][] = [
  [PenLine, "Drehbuch: Claude"],
  [Mic, "Stimme: mein KI-Stimmklon"],
  [Music, "Lied: Suno"],
  [Film, "Bilder: echte Clips von Pexels"],
  [Scissors, "Schnitt: Claude Code"],
];

/* Iljas Muster-Gruß (Fassung 2, von Ilja freigegeben am 1.12.2026). Quer ab md, hoch am Handy;
   preload="none", darum lädt das jeweils verborgene Video nichts. Untertitel sind ins Bild gerendert.
   Die Breite quer hängt an der Fensterhöhe, damit Überschrift, Video und Schildchen in ein Laptop-Fenster passen. */
function MusterVideo() {
  return (
    <section id="muster" className="wv-nacht wv-abschnitt relative scroll-mt-20 overflow-hidden px-6 py-[7vh]">
      <div aria-hidden className="wv-licht pointer-events-none absolute -right-[12%] top-[8%] h-[80%] w-[55%]" style={{ background: "radial-gradient(closest-side, rgba(184,150,62,0.16), transparent)" }} />
      <div className="relative mx-auto max-w-6xl">
        <SektionsKopf
          zeile="So sieht es aus"
          titel={
            <>
              Das ist mein Gruß an meine Kunden. <span className="text-gold-light">Deinen baust du im Workshop.</span>
            </>
          }
        />
        <div className="wv-nach-kopf mt-10 grid items-center gap-x-10 gap-y-14 min-[56.25rem]:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)]">
          <div>
            <Reveal tief className="mx-auto hidden md:block" style={{ maxWidth: "max(26rem, calc((100svh - 19.5rem) * 1.7778))" }}>
              <div className="wv-rahmen">
                <div>
                  <video className="block aspect-video w-full bg-black" controls playsInline preload="none" poster="/weihnachtsvideo/gruss-quer.jpg" aria-label="Iljas Weihnachtsgruß-Video an seine Kunden, quer">
                    <source src="/weihnachtsvideo/gruss-quer.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </Reveal>
            <Reveal tief className="mx-auto max-w-[340px] md:hidden">
              <div className="wv-rahmen">
                <div>
                  <video className="block aspect-[9/16] w-full bg-black" controls playsInline preload="none" poster="/weihnachtsvideo/gruss-hoch.jpg" aria-label="Iljas Weihnachtsgruß-Video an seine Kunden, hoch">
                    <source src="/weihnachtsvideo/gruss-hoch.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </Reveal>
          </div>
          {/* Wie ein Abspann: wer im Gruß was gemacht hat. */}
          <div>
            <ul className="m-0 flex list-none flex-wrap justify-center gap-x-3 gap-y-3.5 p-0 min-[56.25rem]:flex-col min-[56.25rem]:items-start min-[56.25rem]:gap-y-4">
              {ETIKETTEN.map(([Symbol, text], i) => (
                <li key={text}>
                  <Reveal tief delay={i * 0.07}>
                    <span className="wv-chip">
                      <span className="wv-muenze h-7 w-7">
                        <Symbol aria-hidden size={15} strokeWidth={2.2} />
                      </span>
                      {text}
                    </span>
                  </Reveal>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-6 max-w-md text-center text-[0.95rem] leading-relaxed min-[56.25rem]:mx-0 min-[56.25rem]:text-left" style={{ color: TEXT_AUF_DUNKEL }}>
              47 Sekunden mit Ton. Die Stimme ist mein KI-Stimmklon, im Video gekennzeichnet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Zwei Platten wie ein aufgeschlagenes Buch: Die Handys stehen innen aus den Platten heraus und sind einander
   zugewandt, dazwischen liegt die Münze „oder“. Gedreht sind nur die Bilder, die Schrift liegt flach. */
function ZweiWege() {
  return (
    <section className="wv-nacht-b wv-abschnitt relative overflow-hidden px-6 py-[7vh]">
      <div aria-hidden className="wv-licht pointer-events-none absolute -left-[15%] top-[10%] h-[70%] w-[55%]" style={{ background: "radial-gradient(closest-side, rgba(184,150,62,0.16), transparent)" }} />
      <div className="relative mx-auto max-w-6xl">
        <SektionsKopf
          zeile="Zwei Wege zu deinem Gruß"
          titel={
            <>
              Mit dir im Bild. <span className="text-gold-light">Oder ganz ohne Kamera.</span>
            </>
          }
          text="Du entscheidest im Workshop. Das Setup dahinter ist dasselbe."
        />
        <div className="relative mt-10 grid gap-x-8 gap-y-14 sm:mt-16 md:grid-cols-2">
          {WEGE.map((w, i) => (
            <Reveal key={w.nr} tief delay={i * 0.12} className="h-full">
              <Platte>
                <article className={`flex h-full flex-col ${i === 0 ? "sm:flex-row-reverse" : "sm:flex-row"}`}>
                  <div className="flex shrink-0 justify-center px-6 pt-6 sm:w-[35%] sm:px-0 sm:pt-0">
                    <div className={`wv-steher ${i === 0 ? "wv-steher-l sm:mr-5" : "wv-steher-r sm:ml-5"} w-[42%] max-w-[170px] sm:-mt-9 sm:w-full sm:max-w-none`}>
                      <Handy bild={w.bild} alt={w.alt} rec={w.rec} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col px-6 pb-6 pt-5 sm:pt-6">
                    <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em] text-gold">Weg {w.nr}</p>
                    <h3 className="mt-2 font-serif text-[1.6rem] leading-tight text-cream">{w.name}</h3>
                    <p className="mt-2 text-[1rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
                      {w.satz}
                    </p>
                    <ul className="mt-4 list-none space-y-2 p-0">
                      {w.punkte.map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-[0.98rem] leading-snug text-cream">
                          <Check aria-hidden size={17} className="mt-[3px] shrink-0 text-gold" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Platte>
            </Reveal>
          ))}
          <span aria-hidden className="wv-muenze wv-oder font-serif">
            oder
          </span>
        </div>
        <Reveal className="mt-8 flex justify-center">
          <p className="m-0 flex items-start gap-2.5 text-[1rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
            <Sparkles aria-hidden size={18} className="mt-[3px] shrink-0 text-gold" />
            Als Ausblick zeige ich dir, wie dein Foto deinen Gruß spricht.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* Die zwei Termine als Kalenderblätter, darunter die 2,5 Stunden in einer Mulde mit Zeit-Schiene. */
function Ablauf() {
  return (
    <section id="ablauf" className="wv-tag wv-abschnitt relative scroll-mt-20 overflow-hidden px-6 py-[6vh]">
      <div className="mx-auto max-w-6xl">
        <SektionsKopf
          hell
          zeile="So läuft es ab"
          titel={
            <>
              Zweieinhalb Stunden, ein fertiges Video. <span style={{ color: GOLD_AUF_HELL }}>Rechtzeitig vor Weihnachten.</span>
            </>
          }
        />
        <ol className="mx-auto mt-6 grid max-w-5xl list-none gap-6 p-0 md:grid-cols-2">
          {TERMINE.map((t, i) => (
            <li key={t.name}>
              <Reveal tief delay={i * 0.1} className="h-full">
                <Platte hell>
                  <div className="flex h-full items-start gap-5 p-5">
                    <div aria-hidden className="wv-kalender">
                      <span className="wv-kalender-kopf font-mono">Dez</span>
                      <span className="block pt-1.5 font-serif text-[2.15rem] leading-none text-deep">{t.tag}</span>
                      <span className="block pb-2 pt-0.5 font-mono text-[12.5px] uppercase tracking-[0.14em]" style={{ color: GOLD_AUF_HELL }}>
                        {t.wt}
                      </span>
                    </div>
                    <div>
                      <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.16em]" style={{ color: GOLD_AUF_HELL }}>
                        {t.dauer}
                      </p>
                      <h3 className="mt-1.5 font-serif text-[1.55rem] leading-tight text-deep">{t.name}</h3>
                      <p className="mt-1 text-[0.95rem] font-semibold text-deep">{t.wann}</p>
                      <p className="mt-1.5 text-[1rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
                        {t.text}
                      </p>
                    </div>
                  </div>
                </Platte>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal tief className="wv-mulde-hell mx-auto mt-6 max-w-5xl px-5 py-4 md:px-7">
          <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em]" style={{ color: GOLD_AUF_HELL }}>
            Die 2,5 Stunden im Workshop
          </p>
          <div className="relative mt-3.5">
            <span aria-hidden className="wv-schiene" />
            <span aria-hidden className="wv-schiene wv-schiene-2 hidden md:block" />
            <ol className="m-0 grid list-none gap-x-10 gap-y-2 p-0 md:grid-flow-col md:grid-cols-2 md:grid-rows-[repeat(5,auto)]">
              {ABLAUF.map(([zeit, was]) => (
                <li key={zeit} className="flex items-center gap-4 text-[1rem] leading-snug text-deep">
                  <span className="wv-zeit font-mono">{zeit}</span>
                  {was}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const WERKZEUG_SYMBOL: Record<string, LucideIcon> = { "Claude Code": Terminal, "Skill-Paket": Package, Suno: Music, "KIE.ai": Images, Pexels: Film, ElevenLabs: Mic };

/* Regiepult in der Platte von Claude Code: ein kleines Terminal, in dem sich der Auftrag tippt und die Schritte melden.
   Reines Schaubild (aria-hidden), ohne Bewegung steht der fertige Text da. */
function Regiepult() {
  return (
    <div aria-hidden className="wv-mulde wv-terminal shrink-0 sm:w-[50%]">
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#e0a49a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e5cd8f]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#a9c99a]" />
        <span className="ml-2 font-mono text-[12.5px] uppercase tracking-[0.14em]" style={{ color: TEXT_AUF_DUNKEL }}>
          Claude Code
        </span>
      </div>
      <p className="m-0 mt-3.5 whitespace-nowrap font-mono text-[13.5px] leading-none text-gold-light">
        <span className="text-cream">&gt; </span>
        <span className="wv-tipp">Bau meinen Weihnachtsgruß</span>
        <span className="wv-cursor" />
      </p>
      <ul className="m-0 mt-3.5 list-none space-y-2 p-0 font-mono text-[13.5px] leading-none text-cream">
        {["Drehbuch steht", "Lied ist fertig", "Schnitt läuft"].map((zeile) => (
          <li key={zeile} className="wv-ausgabe flex items-center gap-2">
            <Check aria-hidden size={14} strokeWidth={2.6} className="shrink-0 text-gold" />
            {zeile}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Oben das Nötige als große Platten (Claude Code mit Regiepult), unten das Freiwillige flacher und kleiner. */
function Werkzeuge() {
  return (
    <section className="wv-nacht wv-abschnitt relative overflow-hidden px-6 py-[6vh]">
      <div className="relative mx-auto max-w-6xl">
        <SektionsKopf
          zeile="Die Werkzeuge"
          titel={
            <>
              Sechs Werkzeuge. <span className="text-gold-light">Claude Code führt Regie.</span>
            </>
          }
          text="Du richtest alles mit der Checkliste ein. Hier siehst du, was es kostet."
        />
        <ul className="wv-nach-kopf mt-9 grid list-none gap-5 p-0 md:grid-cols-6 lg:grid-cols-12">
          {WERKZEUGE.map((w, i) => {
            const Symbol = WERKZEUG_SYMBOL[w.name];
            const oben = i < 3;
            const breite = i === 0 ? "md:col-span-6" : oben ? "md:col-span-3" : "md:col-span-2 lg:col-span-4";
            const marke = (
              <span className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[12.5px] uppercase leading-none tracking-[0.1em] ${w.art === "nötig" ? "bg-gold text-tech-bg" : "border border-[rgba(212,174,90,0.5)] text-gold-light"}`}>{w.art}</span>
            );
            return (
              <li key={w.name} className={breite}>
                <Reveal tief delay={i * 0.06} className="h-full">
                  <Platte flach={!oben} className={oben ? "" : "wv-platte-leise"}>
                    {oben ? (
                      <div className={`flex h-full gap-5 p-5 ${i === 0 ? "flex-col sm:flex-row" : "flex-col"}`}>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <Muenze Symbol={Symbol} mass="h-12 w-12" punkt={23} />
                            {marke}
                          </div>
                          <h3 className="mt-4 font-serif text-[1.55rem] leading-tight text-cream">{w.name}</h3>
                          <p className="mt-2 text-[1rem] leading-relaxed text-cream">{w.rolle}</p>
                          <p className="mt-1.5 text-[0.95rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
                            {w.kosten}
                          </p>
                        </div>
                        {i === 0 && <Regiepult />}
                      </div>
                    ) : (
                      <div className="flex h-full items-start gap-4 p-5">
                        <Muenze Symbol={Symbol} />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                            <h3 className="font-serif text-[1.4rem] leading-tight text-cream">{w.name}</h3>
                            {marke}
                          </div>
                          <p className="mt-1.5 text-[1rem] leading-snug text-cream">{w.rolle}</p>
                          <p className="mt-1 text-[0.95rem] leading-snug" style={{ color: TEXT_AUF_DUNKEL }}>
                            {w.kosten}
                          </p>
                        </div>
                      </div>
                    )}
                  </Platte>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <Reveal className="mt-7 text-center">
          <p className="m-0 text-[1.05rem] text-cream">
            Rund 35 $ im ersten Monat, mit Stimmklon rund 41 $. <span className="text-gold-light">Alles monatlich kündbar.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const NAECHSTE_SYMBOL: LucideIcon[] = [Presentation, ShoppingBag, PartyPopper];

/* Links die Mappe mit allem, was du mitnimmst (ein Stapel Blätter). Rechts drei Karten zum Umdrehen:
   vorn das nächste Video, hinten wofür. Am Handy steht beides untereinander, nichts ist versteckt. */
function Behalten() {
  return (
    <section className="wv-tag wv-abschnitt relative overflow-hidden px-6 py-[7vh]">
      <div className="mx-auto max-w-6xl">
        <SektionsKopf
          hell
          zeile="Was du mitnimmst"
          titel={
            <>
              Was du behältst. <span style={{ color: GOLD_AUF_HELL }}>Auch lange nach Weihnachten.</span>
            </>
          }
        />
        <div className="wv-nach-kopf mt-10 grid items-center gap-10 min-[56.25rem]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <Reveal tief className="relative">
            <div aria-hidden className="wv-papier absolute inset-0 rotate-[2.4deg] rounded-[22px]" />
            <div aria-hidden className="wv-papier absolute inset-0 -rotate-[1.8deg] rounded-[22px]" />
            <Platte hell flach>
              <ul className="m-0 list-none space-y-3.5 p-6 md:p-8">
                {MITGABEN.map((m) => (
                  <li key={m} className="flex items-start gap-3.5 text-[1.02rem] leading-snug text-deep">
                    <span className="wv-muenze mt-px h-6 w-6">
                      <Check aria-hidden size={14} strokeWidth={3} />
                    </span>
                    {m}
                  </li>
                ))}
              </ul>
            </Platte>
          </Reveal>
          <div>
            <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em]" style={{ color: GOLD_AUF_HELL }}>
              Dein nächstes Video, gleiches Setup
            </p>
            <ul className="mt-4 list-none space-y-4 p-0">
              {NAECHSTE.map(([titel, text], i) => {
                const Symbol = NAECHSTE_SYMBOL[i];
                return (
                  <li key={titel}>
                    <Reveal tief delay={i * 0.1}>
                      <div tabIndex={0} role="group" aria-label={titel} className="dreh dreh-quer wv-wende relative focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                        <div className="dreh-innen">
                          <div className="dreh-vorn wv-wende-vorn flex items-center gap-4">
                            <Muenze Symbol={Symbol} mass="h-11 w-11" punkt={21} />
                            <p className="m-0 font-serif text-[1.4rem] leading-tight text-deep">{titel}</p>
                            <RotateCw aria-hidden size={16} strokeWidth={2.2} className="ml-auto hidden shrink-0 maus:block" style={{ color: GOLD_AUF_HELL }} />
                          </div>
                          <p className="dreh-hinten wv-wende-hinten m-0 mt-2 pl-[3.75rem] text-[1rem] leading-snug maus:mt-0 maus:pl-5 maus:text-[1.06rem]">{text}</p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const PASST_SYMBOL: LucideIcon[] = [Users, Sparkles, Laptop];

/* Drei gleiche Platten für „Passt, wenn“, darunter eine flache Mulde für „Passt nicht“. */
function FuerWen() {
  return (
    <section className="wv-nacht-b wv-abschnitt relative overflow-hidden px-6 py-[7vh]">
      <div className="relative mx-auto max-w-5xl">
        <SektionsKopf
          zeile="Für wen"
          titel={
            <>
              Für dich, wenn du Kunden hast. <span className="text-gold-light">Programmieren musst du nicht.</span>
            </>
          }
        />
        <p className="wv-nach-kopf m-0 mt-10 font-mono text-[12.5px] uppercase tracking-[0.2em] text-gold">Passt, wenn</p>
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
        <Reveal tief delay={0.2} className="wv-mulde mt-7 grid gap-x-10 gap-y-3 px-6 py-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center">
          <p className="m-0 flex items-start gap-3 text-[1.02rem] leading-snug text-cream">
            <X aria-hidden size={18} className="mt-[3px] shrink-0" style={{ color: TEXT_AUF_DUNKEL }} />
            <span>
              <span className="mr-2 font-mono text-[12.5px] uppercase tracking-[0.16em]" style={{ color: TEXT_AUF_DUNKEL }}>
                Passt nicht, wenn
              </span>
              {PASST_NICHT}
            </span>
          </p>
          <p className="m-0 text-[0.98rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
            Du brauchst einen Laptop (Mac oder Windows), dein Handy und ein Claude-Abo.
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
  ["8%", "46%", 3, "-2s"],
  ["86%", "86%", 4, "-4.3s"],
];

/* Die Eintrittskarte zum Workshop: Papier mit Goldrand, rechts der Abschnitt mit dem Tag. Reines Schaubild,
   der Termin steht als Text im Abschnitt „So läuft es ab“. */
function Eintrittskarte() {
  const w = TERMINE[1];
  return (
    <div role="img" aria-label={`Eintrittskarte: Live-Workshop am ${w.wann}`} className="wv-karte grid aspect-[1.9] w-full grid-cols-[minmax(0,1fr)_29%] text-left">
      <span aria-hidden className="wv-karte-glanz" />
      <div className="relative flex flex-col justify-between p-[6.5%] pr-[4%]">
        <div className="flex items-center gap-2">
          <Image src="/images/logo-sabala-mentoring.png" alt="" width={22} height={22} />
          <span className="whitespace-nowrap font-mono text-[12.5px] uppercase tracking-[0.14em] text-gold-light">Live-Workshop · online</span>
        </div>
        <p className="m-0 font-serif leading-[0.98] text-cream" style={{ fontSize: "clamp(1.45rem, 2.4vw, 2rem)" }}>
          Dein Weihnachtsgruß <span className="block text-gold-light">als Video</span>
        </p>
        <p className="m-0 text-[0.95rem] leading-snug text-cream">Mit Ilja Krasevskij, live per Zoom</p>
      </div>
      <div className="relative flex flex-col items-center justify-center text-center">
        <span aria-hidden className="wv-perforation" />
        <span aria-hidden className="wv-loch -left-[11px] -top-[11px]" />
        <span aria-hidden className="wv-loch -bottom-[11px] -left-[11px]" />
        <span className="whitespace-nowrap font-mono text-[12.5px] uppercase tracking-[0.12em] text-gold-light">{w.wt} · Dez</span>
        <span className="font-serif leading-none text-gold-light" style={{ fontSize: "clamp(2.5rem, 4.4vw, 3.5rem)" }}>
          {w.tag}
        </span>
        <span className="mt-1 whitespace-nowrap font-mono text-[12.5px] uppercase tracking-[0.12em] text-cream">16 Uhr</span>
      </div>
    </div>
  );
}

/* Links die Eintrittskarte (schwebt, neigt sich mit der Maus) und was drin ist. Rechts der Preis: ruhig, ohne Bewegung. */
function Preis() {
  const { frueh, preis } = preisJetzt();
  const drin = ["Workshop live per Zoom, dazu der Technik-Check am Abend vorher", "Aufzeichnung zum Nachschauen", "Skill-Paket und alle Prompts", "Dein fertiges Video in zwei Formaten"];
  return (
    <section id="preis" className="wv-nacht wv-abschnitt relative scroll-mt-20 overflow-hidden px-6 py-[6vh]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="wv-licht absolute left-[10%] top-[10%] h-[80%] w-[80%]" style={{ background: "radial-gradient(closest-side, rgba(212,174,90,0.18), transparent)" }} />
        <Funken punkte={FUNKEN_PREIS} />
      </div>
      <div className="relative mx-auto max-w-5xl">
        <SektionsKopf
          zeile="Dein Platz"
          titel={
            <>
              Dein Platz im Dezember-Workshop. <span className="text-gold-light">Damit dein Gruß vor Weihnachten rausgeht.</span>
            </>
          }
        />
        <div className="wv-nach-kopf mt-10 grid items-center gap-x-12 gap-y-10 min-[56.25rem]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div>
            <Reveal tief className="mx-auto max-w-[470px]">
              <div className="wv-karte-pose">
                <TiltCard hervor={1.03} max={8} radius={18}>
                  <Eintrittskarte />
                </TiltCard>
              </div>
            </Reveal>
            <ul className="mx-auto mt-9 max-w-[470px] list-none space-y-2.5 p-0">
              {drin.map((d) => (
                <li key={d} className="flex items-start gap-3 text-[1rem] leading-snug text-cream">
                  <span className="wv-muenze mt-px h-[1.35rem] w-[1.35rem]">
                    <Check aria-hidden size={13} strokeWidth={3} />
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <Reveal tief delay={0.1}>
            <div className="wv-platte rounded-[22px] p-7 md:p-8">
              <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em] text-gold">Dezember-Special</p>
              <h3 className="mt-2 font-serif text-[1.7rem] leading-tight text-cream">Dein Weihnachtsgruß als Video</h3>
              <div className="mt-5 flex flex-wrap items-end gap-x-3 gap-y-1">
                <span className="font-serif leading-none text-gold-light" style={{ fontSize: "clamp(3rem, 6vw, 4rem)" }}>
                  {euro(preis)}
                </span>
                <span className="pb-2 text-[1rem] text-cream">netto</span>
              </div>
              {frueh && (
                <p className="mt-2 text-[1rem] text-cream">
                  Frühbucherpreis bis {frueh.bis}, danach {euro(PREIS)}.
                </p>
              )}
              <p className="mt-1 text-[0.9rem]" style={{ color: TEXT_AUF_DUNKEL }}>
                zzgl. MwSt. · für Unternehmen und Selbständige
              </p>
              <div className="mt-6">
                <Knopf href={KASSE} neuerTab breit>
                  Platz sichern
                </Knopf>
              </div>
              <p className="mt-3 text-center text-[0.9rem]" style={{ color: TEXT_AUF_DUNKEL }}>
                Sichere Kasse, die Rechnung kommt sofort.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* Fragen als Tasten in zwei Spalten. Eine offene Taste ist eingedrückt. Zwei getrennte Spalten, damit eine offene
   Antwort die Nachbarin nicht streckt. */
function Fragen() {
  const { preis } = preisJetzt();
  const halb = Math.ceil(FRAGEN.length / 2);
  return (
    <section className="wv-tag relative overflow-hidden px-6 pb-[14vh] pt-[7vh]">
      <div className="mx-auto max-w-5xl">
        <SektionsKopf hell zeile="Fragen" titel="Was du vorher wissen willst" />
        <div className="mt-8 grid items-start gap-x-5 gap-y-3.5 min-[56.25rem]:grid-cols-2">
          {[FRAGEN.slice(0, halb), FRAGEN.slice(halb)].map((spalte, s) => (
            <div key={s} className="space-y-3.5">
              {spalte.map(([frage, antwort]) => (
                <details key={frage} className="wv-frage group px-5 py-4">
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
            Dieses Jahr bekommen deine Kunden ein Video. <span style={{ color: GOLD_AUF_HELL }}>Von dir.</span>
          </p>
          <div className="mt-6 flex justify-center">
            <Knopf href={KASSE} neuerTab>
              Platz sichern · {euro(preis)}
            </Knopf>
          </div>
          <p className="mt-3 text-[0.9rem]" style={{ color: TEXT_AUF_HELL }}>
            netto zzgl. MwSt. · für Unternehmen und Selbständige
          </p>
          <p className="mx-auto mt-8 max-w-xl text-[0.88rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
            {UNABHAENGIG}
          </p>
        </div>
      </div>
    </section>
  );
}

/* Event-Strukturdaten: Google zeigt Termin und Preis direkt in der Suche. Online-Event, darum VirtualLocation. */
const eventJsonLd = (preis: number) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Dein Weihnachtsgruß als Video: Live-Workshop",
  description,
  startDate: WORKSHOP_START,
  endDate: WORKSHOP_ENDE,
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: { "@type": "VirtualLocation", url: `https://sabala-mentoring.com${SEITE}` },
  image: [`https://sabala-mentoring.com/weihnachtsvideo/og.jpg`],
  organizer: { "@type": "Person", name: "Ilja Krasevskij", url: "https://sabala-mentoring.com" },
  offers: { "@type": "Offer", price: String(preis), priceCurrency: "EUR", availability: "https://schema.org/InStock", url: `https://sabala-mentoring.com${SEITE}` },
});

/* Stündlich neu bauen, damit der Frühbucherpreis nach Fr 11.12. von selbst verschwindet. */
export const revalidate = 3600;

export default function WeihnachtsvideoPage() {
  const { preis } = preisJetzt();
  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd(preis)) }} />
      <Kopf />
      <VorherNachher />
      <MusterVideo />
      <ZweiWege />
      <Ablauf />
      <Werkzeuge />
      <Behalten />
      <FuerWen />
      <AboutIlja />
      <Preis />
      <Fragen />
      <Kaufleiste preis={preis} />
    </main>
  );
}
