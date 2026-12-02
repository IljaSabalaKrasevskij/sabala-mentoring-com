import type { Metadata } from "next";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  Check,
  Clock,
  Film,
  Gift,
  Images,
  Mic,
  Music,
  Package,
  PartyPopper,
  Play,
  Presentation,
  ShoppingBag,
  Sparkles,
  Terminal,
  Video,
  X,
} from "lucide-react";
import AboutIlja from "@/components/akademie/AboutIlja";
import { GOLD_AUF_HELL, Knopf, Reveal, SektionsKopf, TEXT_AUF_DUNKEL, TEXT_AUF_HELL } from "@/components/akademie/shared";
import Kaufleiste from "./Kaufleiste";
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
   Hell und dunkel wechseln sich ab. Alle Werte und Texte stehen in daten.ts.
   Event-Daten (JSON-LD) für Google aus den Terminen in daten.ts. ponytail: kein llms.txt-Eintrag, das Angebot ist nach dem 18.12. vorbei.
   Nach dem Workshop: Seite auf die Aufzeichnung umstellen oder per 301 auf /akademie-hub schicken. */

const EIN = (delay: number) => ({ "--cs-d": `${delay}s` }) as React.CSSProperties;
const RAND_DUNKEL = "1px solid rgba(184,150,62,0.3)";
const RAND_HELL = "1px solid rgba(184,150,62,0.35)";
const HELL_GRUND = "linear-gradient(180deg, var(--cream) 0%, #faf2dd 70%, var(--cream) 100%)";
const SCHATTEN_HELL = "0 14px 36px rgba(46,43,38,0.08)";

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

/* Videofenster: Standbild mit Spielleiste und echtem Untertitel als Text (keine Schrift im Bild). */
/* platzLinks: Untertitel und Spielleiste rücken nach rechts, wenn links ein Handy über dem Fenster liegt. */
function Videofenster({ bild, alt, untertitel, zeit, marke, priority = false, platzLinks = "1rem" }: { bild: string; alt: string; untertitel?: string; zeit: string; marke?: string; priority?: boolean; platzLinks?: string }) {
  return (
    <figure className="relative m-0 overflow-hidden rounded-[18px]" style={{ border: "1px solid rgba(212,174,90,0.45)", boxShadow: "0 40px 90px rgba(0,0,0,0.5)" }}>
      <div className="relative aspect-video">
        <Image src={bild} alt={alt} fill priority={priority} sizes="(max-width: 900px) 92vw, 640px" className="object-cover" />
        <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(10,8,6,0.78) 100%)" }} />
        {marke && (
          <span className="absolute left-3 top-3 rounded-full bg-[rgba(10,8,6,0.66)] px-3 py-1 font-mono text-[12px] uppercase tracking-[0.16em] text-gold-light backdrop-blur">{marke}</span>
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
          <span className="font-mono text-[12px] text-cream">{zeit}</span>
        </div>
      </div>
    </figure>
  );
}

/* Handy im Hochformat: zeigt den persönlichen Weg (Aufnahme) oder ein Hochformat-Standbild. */
function Handy({ bild, alt, rec = false, className = "" }: { bild: string; alt: string; rec?: boolean; className?: string }) {
  return (
    <figure className={`m-0 overflow-hidden rounded-[26px] ${className}`} style={{ border: "6px solid #14110d", outline: "1px solid rgba(212,174,90,0.5)", boxShadow: "0 30px 70px rgba(0,0,0,0.55)" }}>
      <div className="relative aspect-[9/16]">
        <Image src={bild} alt={alt} fill sizes="(max-width: 768px) 40vw, 200px" className="object-cover" style={{ objectPosition: "center 22%" }} />
        {rec && (
          <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-[rgba(10,8,6,0.62)] px-2 py-0.5 font-mono text-[12px] text-cream">
            <span aria-hidden className="wv-rec h-2 w-2 rounded-full bg-[#e0453a]" />
            REC
          </span>
        )}
      </div>
    </figure>
  );
}

function Kopf() {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--tech-bg)" }}>
      <div aria-hidden className="wv-licht pointer-events-none absolute -right-[10%] top-[5%] h-[90%] w-[60%]" style={{ background: "radial-gradient(closest-side, rgba(184,150,62,0.22), transparent)" }} />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-6 pb-14 pt-24 sm:px-[6vw] min-[56.25rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[56.25rem]:pb-[7vh] min-[56.25rem]:pt-[max(8vh,5.4rem)]">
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
        <div className="cs-rise relative pb-12 pl-[16%]" style={EIN(0.15)}>
          <a href="#muster" aria-label="Muster-Video ansehen" className="block">
            <Videofenster
              bild="/weihnachtsvideo/gruss-quer.jpg"
              alt="Erstes Bild aus Iljas Weihnachtsgruß-Video: ein goldenes „Danke.“ über einem verschneiten Dorf am Abend"
              zeit="0:00 / 0:47"
              priority
              platzLinks="22%"
            />
          </a>
          <div className="absolute bottom-0 left-0 w-[30%] min-w-[96px] max-w-[190px]">
            <Handy bild="/akademie/ilja-trainer-2026.jpg" alt="Ilja Krasevskij nimmt seinen Gruß mit dem Handy auf" rec />
          </div>
        </div>
      </div>
    </section>
  );
}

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
    <div style={{ background: "#14110d", borderTop: RAND_DUNKEL, borderBottom: RAND_DUNKEL }}>
      <ul className="mx-auto grid max-w-[1320px] grid-cols-2 gap-x-6 gap-y-3 px-6 py-5 md:grid-cols-5">
        {fakten.map(([Symbol, text], i) => (
          <li key={i} className={`flex items-center gap-2.5 text-[0.95rem] leading-snug text-cream ${i === fakten.length - 1 ? "col-span-2 md:col-span-1" : ""}`}>
            <Symbol aria-hidden size={18} className="shrink-0 text-gold" />
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}

function VorherNachher() {
  return (
    <section className="relative overflow-hidden px-6 py-[7vh]" style={{ background: HELL_GRUND }}>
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
        <div className="mt-10 grid items-center gap-10 min-[56.25rem]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <Reveal className="relative mx-auto w-full max-w-[520px]">
            <div className="relative w-[64%] -rotate-3 rounded-[10px] bg-[#f6f1e7] p-5 shadow-[0_18px_40px_rgba(46,43,38,0.16)]" style={{ border: "1px solid rgba(46,43,38,0.12)" }}>
              <p className="m-0 font-mono text-[12px] uppercase tracking-[0.18em]" style={{ color: "rgba(46,43,38,0.6)" }}>
                Heute
              </p>
              <p className="mt-3 font-serif text-[1.3rem] leading-tight" style={{ color: "rgba(46,43,38,0.75)" }}>
                Frohe Weihnachten und ein gutes neues Jahr
              </p>
              <p className="mt-3 text-[0.95rem]" style={{ color: "rgba(46,43,38,0.62)" }}>
                Dein Team
              </p>
            </div>
            <div className="relative -mt-8 ml-auto w-[80%]">
              <Videofenster
                bild="/weihnachtsvideo/festtafel.jpg"
                alt="Festtafel mit Kerzen und Tannengrün: Standbild aus Iljas Weihnachtsgruß-Video"
                marke="Danach"
                zeit="0:24 / 0:47"
              />
            </div>
          </Reveal>
          <ul className="m-0 list-none space-y-4 p-0">
            {VORHER_NACHHER.map(([heute, danach], i) => (
              <li key={heute}>
                <Reveal delay={i * 0.08} className="rounded-2xl bg-white p-5" style={{ border: RAND_HELL, boxShadow: SCHATTEN_HELL }}>
                  <p className="m-0 text-[0.98rem] leading-snug" style={{ color: TEXT_AUF_HELL }}>
                    <span className="mr-2 font-mono text-[12px] uppercase tracking-[0.16em]">Heute</span>
                    {heute}
                  </p>
                  <p className="mt-2 text-[1.06rem] font-semibold leading-snug text-deep">
                    <span className="mr-2 font-mono text-[12px] uppercase tracking-[0.16em]" style={{ color: GOLD_AUF_HELL }}>
                      Danach
                    </span>
                    {danach}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const ETIKETTEN = ["Drehbuch: Claude", "Stimme: mein KI-Stimmklon", "Lied: Suno", "Bilder: echte Clips von Pexels", "Schnitt: Claude Code"];
const VIDEO_RAHMEN = { border: "1px solid rgba(212,174,90,0.45)", boxShadow: "0 40px 90px rgba(0,0,0,0.5)" };

/* Iljas Muster-Gruß (Fassung 2, von Ilja freigegeben am 1.12.2026). Quer ab md, hoch am Handy;
   preload="none", darum lädt das jeweils verborgene Video nichts. Untertitel sind ins Bild gerendert. */
function MusterVideo() {
  return (
    <section id="muster" className="relative scroll-mt-20 overflow-hidden px-6 py-[7vh]" style={{ background: "var(--tech-bg)" }}>
      <div aria-hidden className="wv-licht pointer-events-none absolute -right-[12%] top-[8%] h-[80%] w-[55%]" style={{ background: "radial-gradient(closest-side, rgba(184,150,62,0.16), transparent)" }} />
      <div className="relative mx-auto max-w-5xl">
        <SektionsKopf
          zeile="So sieht es aus"
          titel={
            <>
              Das ist mein Gruß an meine Kunden. <span className="text-gold-light">Deinen baust du im Workshop.</span>
            </>
          }
        />
        <Reveal className="mt-10">
          <div className="hidden overflow-hidden rounded-[18px] md:block" style={VIDEO_RAHMEN}>
            <video className="block aspect-video w-full bg-black" controls playsInline preload="none" poster="/weihnachtsvideo/gruss-quer.jpg" aria-label="Iljas Weihnachtsgruß-Video an seine Kunden, quer">
              <source src="/weihnachtsvideo/gruss-quer.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="mx-auto max-w-[340px] overflow-hidden rounded-[22px] md:hidden" style={VIDEO_RAHMEN}>
            <video className="block aspect-[9/16] w-full bg-black" controls playsInline preload="none" poster="/weihnachtsvideo/gruss-hoch.jpg" aria-label="Iljas Weihnachtsgruß-Video an seine Kunden, hoch">
              <source src="/weihnachtsvideo/gruss-hoch.mp4" type="video/mp4" />
            </video>
          </div>
        </Reveal>
        <ul className="mt-6 flex list-none flex-wrap justify-center gap-2.5 p-0">
          {ETIKETTEN.map((e) => (
            <li key={e} className="rounded-full px-3.5 py-1.5 text-[0.92rem] text-cream" style={{ border: "1px solid rgba(212,174,90,0.45)", background: "rgba(250,248,245,0.04)" }}>
              {e}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[0.95rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
          47 Sekunden mit Ton. Die Stimme ist mein KI-Stimmklon, im Video gekennzeichnet.
        </p>
      </div>
    </section>
  );
}

function ZweiWege() {
  return (
    <section className="relative overflow-hidden px-6 py-[7vh]" style={{ background: "var(--tech-bg)" }}>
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
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {WEGE.map((w, i) => (
            <Reveal key={w.nr} delay={i * 0.1} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[20px] sm:flex-row" style={{ background: "linear-gradient(160deg, rgba(184,150,62,0.14), rgba(250,248,245,0.03) 60%)", border: "1px solid rgba(184,150,62,0.35)" }}>
                <div className="flex shrink-0 items-center justify-center p-6 sm:w-[40%]">
                  <Handy bild={w.bild} alt={w.alt} rec={w.rec} className="w-[46%] max-w-[180px] sm:w-full" />
                </div>
                <div className="flex flex-1 flex-col px-6 pb-6 sm:pl-0 sm:pt-6">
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
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-7 flex justify-center">
          <p className="m-0 flex items-start gap-2.5 text-[1rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
            <Sparkles aria-hidden size={18} className="mt-[3px] shrink-0 text-gold" />
            Als Ausblick zeige ich dir, wie dein Foto deinen Gruß spricht.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Ablauf() {
  return (
    <section id="ablauf" className="relative scroll-mt-20 overflow-hidden px-6 py-[6vh]" style={{ background: HELL_GRUND }}>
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
        <ol className="mx-auto mt-8 grid max-w-4xl list-none gap-5 p-0 md:grid-cols-2">
          {TERMINE.map((t, i) => (
            <li key={t.name}>
              <Reveal delay={i * 0.08} className="h-full rounded-2xl bg-white p-6" style={{ border: RAND_HELL, boxShadow: SCHATTEN_HELL }}>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-serif text-[1.25rem] text-tech-bg">{i + 1}</span>
                  <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.16em]" style={{ color: GOLD_AUF_HELL }}>
                    {t.dauer}
                  </p>
                </div>
                <h3 className="mt-4 font-serif text-[1.55rem] leading-tight text-deep">{t.name}</h3>
                <p className="mt-1 text-[0.95rem] font-semibold text-deep">{t.wann}</p>
                <p className="mt-2 text-[1rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
                  {t.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="mt-8 rounded-[20px] bg-white p-6 md:p-8" style={{ border: RAND_HELL, boxShadow: SCHATTEN_HELL }}>
          <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em]" style={{ color: GOLD_AUF_HELL }}>
            Die 2,5 Stunden im Workshop
          </p>
          <ol className="mt-4 grid list-none gap-x-10 gap-y-2 p-0 md:grid-flow-col md:grid-rows-5">
            {ABLAUF.map(([zeit, was]) => (
              <li key={zeit} className="flex items-baseline gap-4 border-b pb-2 text-[1rem] leading-snug text-deep" style={{ borderColor: "rgba(184,150,62,0.22)" }}>
                <span className="w-11 shrink-0 font-mono text-[13px]" style={{ color: GOLD_AUF_HELL }}>
                  {zeit}
                </span>
                {was}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

const WERKZEUG_SYMBOL: Record<string, LucideIcon> = { "Claude Code": Terminal, "Skill-Paket": Package, Suno: Music, "KIE.ai": Images, Pexels: Film, ElevenLabs: Mic };

function Werkzeuge() {
  return (
    <section className="relative overflow-hidden px-6 py-[7vh]" style={{ background: "var(--tech-bg)" }}>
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
        <ul className="mt-10 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {WERKZEUGE.map((w, i) => {
            const Symbol = WERKZEUG_SYMBOL[w.name];
            return (
              <li key={w.name}>
                <Reveal delay={i * 0.05} className="h-full rounded-2xl p-5" style={{ background: "rgba(250,248,245,0.04)", border: RAND_DUNKEL }}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-3">
                      <Symbol aria-hidden size={22} className="text-gold" />
                      <span className="font-serif text-[1.4rem] text-cream">{w.name}</span>
                    </span>
                    <span className={`rounded-full px-2.5 py-1 font-mono text-[12px] uppercase tracking-[0.1em] ${w.art === "nötig" ? "bg-gold text-tech-bg" : "border border-[rgba(212,174,90,0.5)] text-gold-light"}`}>{w.art}</span>
                  </div>
                  <p className="mt-3 text-[1rem] leading-relaxed text-cream">{w.rolle}</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
                    {w.kosten}
                  </p>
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

function Behalten() {
  return (
    <section className="relative overflow-hidden px-6 py-[7vh]" style={{ background: HELL_GRUND }}>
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
        <div className="mt-10 grid gap-8 min-[56.25rem]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <Reveal className="rounded-[20px] bg-white p-6 md:p-8" style={{ border: RAND_HELL, boxShadow: SCHATTEN_HELL }}>
            <ul className="m-0 list-none space-y-3.5 p-0">
              {MITGABEN.map((m) => (
                <li key={m} className="flex items-start gap-3 text-[1.02rem] leading-snug text-deep">
                  <span className="mt-[2px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-tech-bg">
                    <Check aria-hidden size={13} strokeWidth={3} />
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
          <div>
            <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em]" style={{ color: GOLD_AUF_HELL }}>
              Dein nächstes Video, gleiches Setup
            </p>
            <ul className="mt-4 list-none space-y-3 p-0">
              {NAECHSTE.map(([titel, text], i) => {
                const Symbol = NAECHSTE_SYMBOL[i];
                return (
                  <li key={titel}>
                    <Reveal delay={i * 0.08} className="flex items-start gap-4 rounded-2xl p-5" style={{ background: "rgba(184,150,62,0.1)", border: RAND_HELL }}>
                      <Symbol aria-hidden size={24} className="mt-0.5 shrink-0" style={{ color: GOLD_AUF_HELL }} />
                      <div>
                        <p className="m-0 font-serif text-[1.35rem] leading-tight text-deep">{titel}</p>
                        <p className="mt-1 text-[0.98rem] leading-relaxed" style={{ color: TEXT_AUF_HELL }}>
                          {text}
                        </p>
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

function FuerWen() {
  return (
    <section className="relative overflow-hidden px-6 py-[7vh]" style={{ background: "var(--tech-bg)" }}>
      <div className="relative mx-auto max-w-5xl">
        <SektionsKopf
          zeile="Für wen"
          titel={
            <>
              Für dich, wenn du Kunden hast. <span className="text-gold-light">Programmieren musst du nicht.</span>
            </>
          }
        />
        <div className="mt-10 grid gap-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <Reveal className="rounded-2xl p-6" style={{ background: "rgba(250,248,245,0.04)", border: RAND_DUNKEL }}>
            <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em] text-gold">Passt, wenn</p>
            <ul className="mt-4 list-none space-y-3 p-0">
              {PASST.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[1.02rem] leading-snug text-cream">
                  <Check aria-hidden size={18} className="mt-[3px] shrink-0 text-gold" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="rounded-2xl p-6" style={{ background: "rgba(250,248,245,0.02)", border: "1px solid rgba(250,248,245,0.16)" }}>
            <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em]" style={{ color: TEXT_AUF_DUNKEL }}>
              Passt nicht, wenn
            </p>
            <p className="mt-4 flex items-start gap-3 text-[1.02rem] leading-snug text-cream">
              <X aria-hidden size={18} className="mt-[3px] shrink-0" style={{ color: TEXT_AUF_DUNKEL }} />
              {PASST_NICHT}
            </p>
            <p className="mt-6 text-[0.98rem] leading-relaxed" style={{ color: TEXT_AUF_DUNKEL }}>
              Du brauchst einen Laptop (Mac oder Windows), dein Handy und ein Claude-Abo.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Preis() {
  const { frueh, preis } = preisJetzt();
  const drin = ["Workshop live per Zoom, dazu der Technik-Check am Abend vorher", "Aufzeichnung zum Nachschauen", "Skill-Paket und alle Prompts", "Dein fertiges Video in zwei Formaten"];
  return (
    <section id="preis" className="relative scroll-mt-20 overflow-hidden px-6 py-[8vh]" style={{ background: "var(--tech-bg)" }}>
      <div aria-hidden className="wv-licht pointer-events-none absolute left-[10%] top-[10%] h-[80%] w-[80%]" style={{ background: "radial-gradient(closest-side, rgba(212,174,90,0.18), transparent)" }} />
      <div className="relative mx-auto max-w-3xl">
        <SektionsKopf
          zeile="Dein Platz"
          titel={
            <>
              Dein Platz im Dezember-Workshop. <span className="text-gold-light">Damit dein Gruß vor Weihnachten rausgeht.</span>
            </>
          }
        />
        <Reveal className="mx-auto mt-10 max-w-xl rounded-[22px] p-7 md:p-9" style={{ background: "linear-gradient(160deg, rgba(184,150,62,0.18), rgba(250,248,245,0.04) 60%)", border: "1px solid rgba(212,174,90,0.5)", boxShadow: "0 40px 90px rgba(0,0,0,0.45)" }}>
          <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em] text-gold">Dezember-Special</p>
          <h3 className="mt-2 font-serif text-[1.7rem] leading-tight text-cream">Dein Weihnachtsgruß als Video</h3>
          <div className="mt-5 flex flex-wrap items-end gap-x-3 gap-y-1">
            <span className="font-serif leading-none text-gold-light" style={{ fontSize: "clamp(2.8rem, 6vw, 3.6rem)" }}>
              {euro(preis)}
            </span>
            <span className="pb-1.5 text-[1rem] text-cream">netto</span>
          </div>
          {frueh && (
            <p className="mt-2 text-[1rem] text-cream">
              Frühbucherpreis bis {frueh.bis}, danach {euro(PREIS)}.
            </p>
          )}
          <p className="mt-1 text-[0.9rem]" style={{ color: TEXT_AUF_DUNKEL }}>
            zzgl. MwSt. · für Unternehmen und Selbständige
          </p>
          <ul className="mt-6 list-none space-y-2.5 p-0">
            {drin.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-[1rem] leading-snug text-cream">
                <Check aria-hidden size={17} className="mt-[3px] shrink-0 text-gold" />
                {d}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Knopf href={KASSE} neuerTab breit>
              Platz sichern
            </Knopf>
          </div>
          <p className="mt-3 text-center text-[0.9rem]" style={{ color: TEXT_AUF_DUNKEL }}>
            Sichere Kasse, die Rechnung kommt sofort.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Fragen() {
  const { preis } = preisJetzt();
  return (
    <section className="relative overflow-hidden px-6 pb-[14vh] pt-[7vh]" style={{ background: HELL_GRUND }}>
      <div className="mx-auto max-w-3xl">
        <SektionsKopf hell zeile="Fragen" titel="Was du vorher wissen willst" />
        <div className="mt-8 space-y-3">
          {FRAGEN.map(([frage, antwort]) => (
            <details key={frage} className="group rounded-xl bg-white px-5 py-4" style={{ border: RAND_HELL }}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[1.06rem] font-semibold text-deep marker:hidden">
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
        <div className="mt-12 text-center">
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
      <Fakten />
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
