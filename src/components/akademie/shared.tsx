"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Cohort } from "./cohorts";

/* Die Kursseite schaltet schon ab 900 px Breite in die Laptop-Aufteilung (`min-[56.25rem]:` statt `lg:`).
   So behält ein vergrößertes Laptop-Fenster (Chrome-Zoom bis 125 %) zwei Spalten, statt wie ein Tablet zu stapeln.
   Die Breite steht in rem wie die Stufen von Tailwind. Mit px sortiert Tailwind sie falsch ein, und `sm:` oder
   `md:` am selben Element gewinnen dann gegen sie. */

/* Lesefarben. Gold in kleiner Schrift ist auf hellem Grund zu blass (Kontrast 2,7 zu 1),
   darum steht dort ein dunkleres Gold (4,8 zu 1). */
export const GOLD_AUF_HELL = "#8a6a1f";
export const TEXT_AUF_HELL = "rgba(46,43,38,0.82)";
export const TEXT_AUF_DUNKEL = "rgba(250,248,245,0.78)";

/* Reveal — robuste Scroll-Einblendung.
   Default-State ist SICHTBAR (SSR/no-JS zeigt Inhalt). Erst nach Mount wird
   verborgen + per IntersectionObserver eingeblendet. Schlägt der Observer fehl,
   bleibt der Inhalt sichtbar (kein opacity:0-Stuck wie bei framer whileInView). */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  tief = false,
  className,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  /* Kommt aus der Tiefe nach vorn: liegt erst nach hinten geneigt und kleiner da und stellt sich dann auf.
     Am Ende steht `transform: none`, die Schrift ist also scharf. Bei „Bewegung reduzieren“ setzt globals.css
     `--reveal-tief` auf ein leises Hochrücken. */
  tief?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    setArmed(true);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "-40px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hidden = armed && !seen;
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: hidden ? 0 : 1,
        transform: hidden ? (tief ? `var(--reveal-tief, perspective(1100px) translateY(${y + 26}px) rotateX(16deg) scale(0.93))` : `translateY(${y}px)`) : "none",
        transformOrigin: tief ? "50% 100%" : undefined,
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform ${tief ? 1 : 0.7}s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* TiltCard — maus-getrackte 3D-Neigung mit Cursor-folgendem Glow.
   Gibt Karten ein hochwertiges „pop on hover"-Gefühl. Kein Klick-Verlust,
   solange der Inhalt selbst kein verschachtelter Link mit eigener Transform ist.
   Reagiert nur auf eine echte Maus (nach einem Fingertipp bliebe die Karte sonst schief stehen)
   und nicht, wenn jemand „Bewegung reduzieren“ eingestellt hat.
   Mit `hervor` (Kursseite) liegt die Karte in Ruhe flach und kommt beim Darüberfahren um diesen Faktor
   auf dich zu. Sie neigt sich, solange die Maus wandert, und legt sich zum Lesen wieder gerade hin.
   Ihr Inhalt schwebt dabei nicht über der Karte (das machte Schrift und Bilder weich), nur einzelne Teile
   mit `HEBT` heben sich ab. Ohne `hervor` bleibt alles wie bisher. */
export function TiltCard({
  children,
  max = 7,
  lift = 8,
  glow = "rgba(212,174,90,0.20)",
  radius = 8,
  hervor,
  className,
  style,
}: {
  children: React.ReactNode;
  max?: number;
  lift?: number;
  glow?: string;
  radius?: number;
  /* Faktor, um den die Karte beim Darüberfahren wächst, z. B. 1.025. */
  hervor?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false, still: false });
  const ruhe = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setT({ rx: (0.5 - py) * max * 2, ry: (px - 0.5) * max * 2, gx: px * 100, gy: py * 100, active: true, still: false });
    if (hervor) {
      /* Bleibt die Maus stehen, legt sich die Karte zum Lesen gerade hin. Vorn bleibt sie trotzdem. */
      clearTimeout(ruhe.current);
      ruhe.current = setTimeout(() => setT((v) => (v.active ? { ...v, rx: 0, ry: 0, still: true } : v)), 700);
    }
  }
  function onLeave() {
    clearTimeout(ruhe.current);
    setT({ rx: 0, ry: 0, gx: 50, gy: 50, active: false, still: false });
  }

  const weich = "0.55s cubic-bezier(0.16,1,0.3,1)";
  /* Liegt die Karte gerade (in Ruhe oder zum Lesen), steht hier keine 3D-Rechnung. Nur dann zeichnet der
     Browser die Schrift scharf: Eine geneigte Fläche wird aus einem fertigen Bild umgerechnet und ist immer etwas weicher. */
  const gerade = !!hervor && (!t.active || t.still);
  const hoch = `translateY(${t.active ? -lift : 0}px)`;
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={className}
      style={{
        position: "relative",
        borderRadius: radius,
        transformStyle: "preserve-3d",
        transform: gerade ? hoch : `perspective(900px) rotateX(${t.rx}deg) rotateY(${t.ry}deg) ${hoch}`,
        /* Die Neigung folgt der Maus sofort. Größe und Schatten kommen weich nach, darum stehen sie getrennt. */
        ...(hervor ? { scale: String(t.active ? hervor : 1), zIndex: t.active ? 2 : undefined } : {}),
        transition: `transform ${t.active && !t.still ? "0.08s linear" : weich}, scale ${weich}, box-shadow 0.4s`,
        ...style,
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          background: `radial-gradient(420px circle at ${t.gx}% ${t.gy}%, ${glow}, transparent 62%)`,
          opacity: t.active ? 1 : 0,
          transition: "opacity 0.35s",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      <div style={{ position: "relative", zIndex: 2, height: "100%", transform: `translateZ(${hervor ? 0 : 28}px)`, transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </div>
  );
}

/* Für einzelne Teile in einer TiltCard mit `hervor` und der Klasse `group/karte` (Symbol, Farbkarte):
   Sie heben sich beim Darüberfahren weiter ab als der Text daneben. So entsteht Tiefe.
   Alle Eltern bis zur Karte brauchen dafür `[transform-style:preserve-3d]`. */
export const HEBT = "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover/karte:[transform:translateZ(30px)]";

/* HUD-Eck-Brackets — gibt Karten/Buttons einen „digitalen Rahmen" (aus ValuesManifesto übernommen) */
export function Brackets({
  color,
  inset = 4,
  size = 8,
}: {
  color: string;
  inset?: number;
  size?: number;
}) {
  const b = inset;
  const w = size;
  return (
    <>
      <span style={{ position: "absolute", top: b, left: b, width: w, height: w, borderTop: `1.5px solid ${color}`, borderLeft: `1.5px solid ${color}` }} />
      <span style={{ position: "absolute", top: b, right: b, width: w, height: w, borderTop: `1.5px solid ${color}`, borderRight: `1.5px solid ${color}` }} />
      <span style={{ position: "absolute", bottom: b, left: b, width: w, height: w, borderBottom: `1.5px solid ${color}`, borderLeft: `1.5px solid ${color}` }} />
      <span style={{ position: "absolute", bottom: b, right: b, width: w, height: w, borderBottom: `1.5px solid ${color}`, borderRight: `1.5px solid ${color}` }} />
    </>
  );
}

/* Mono-Eyebrow im Hausstil */
export function Eyebrow({
  children,
  color = "var(--gold)",
  center = true,
}: {
  children: React.ReactNode;
  color?: string;
  center?: boolean;
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={`font-mono text-[12.5px] uppercase tracking-[0.3em] ${center ? "text-center" : ""}`}
      style={{ color }}
    >
      {children}
    </motion.p>
  );
}

/* Kopf eines Abschnitts der Kursseite: kurze Überzeile, Überschrift, bei Bedarf ein Satz dazu. */
export function SektionsKopf({
  zeile,
  titel,
  text,
  hell = false,
  links = false,
}: {
  zeile: string;
  titel: React.ReactNode;
  text?: React.ReactNode;
  /* Abschnitt mit hellem Grund. */
  hell?: boolean;
  links?: boolean;
}) {
  const mitte = links ? "" : "mx-auto";
  return (
    <div className={links ? "" : "text-center"}>
      <Eyebrow center={!links} color={hell ? GOLD_AUF_HELL : "var(--gold)"}>
        {zeile}
      </Eyebrow>
      <Reveal>
        <h2 className={`mt-4 max-w-5xl text-balance font-serif ${hell ? "text-deep" : "text-cream"} ${mitte}`} style={{ fontSize: "clamp(2rem, 4.2vw, 3.1rem)", lineHeight: 1.08 }}>
          {titel}
        </h2>
        {text && (
          <p className={`mt-4 max-w-2xl text-pretty text-[1.06rem] leading-relaxed ${mitte}`} style={{ color: hell ? TEXT_AUF_HELL : TEXT_AUF_DUNKEL }}>
            {text}
          </p>
        )}
      </Reveal>
    </div>
  );
}

/* Knöpfe der Kursseite. Ein Hauptknopf (Gold gefüllt) und ein zweiter (Goldrand, füllt sich beim
   Darüberfahren). Beide mindestens 52 px hoch, damit der Finger am Handy sicher trifft. */
export function Knopf({
  href,
  children,
  zweit = false,
  hell = false,
  neuerTab = false,
  breit = false,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  zweit?: boolean;
  /* Zweiter Knopf auf hellem Grund: dunkle statt goldener Schrift. */
  hell?: boolean;
  /* Externe Ziele (Buchung) im neuen Tab, damit die Seite zum Nachlesen bleibt. */
  neuerTab?: boolean;
  breit?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}) {
  const farbe = zweit
    ? `border-[1.5px] border-gold ${hell ? "text-deep" : "text-gold-light"} hover:text-tech-bg`
    : "bg-gold text-tech-bg hover:bg-gold-light";
  return (
    <a
      href={href}
      onClick={onClick}
      {...(neuerTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group relative inline-flex min-h-[52px] items-center justify-center gap-3 overflow-hidden px-7 py-3 font-sans text-[1rem] font-semibold tracking-[0.05em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light ${breit ? "w-full" : ""} ${farbe}`}
    >
      {zweit && <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />}
      <span className="relative inline-flex items-center gap-3">{children}</span>
      {!zweit && <ArrowRight aria-hidden size={18} strokeWidth={2.2} className="relative shrink-0 transition-transform duration-300 group-hover:translate-x-1" />}
    </a>
  );
}

/* Textlink mit Pfeil, für den zweiten Weg in einer Karte oder unter einem Abschnitt. */
export function Weiter({ href, hell = false, children }: { href: string; hell?: boolean; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex min-h-[44px] items-center gap-2 text-[1.02rem] font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      style={{ color: hell ? GOLD_AUF_HELL : "var(--gold-light)" }}
    >
      {children}
      <ArrowRight aria-hidden size={17} strokeWidth={2.2} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

/* Der eine Hauptknopf der Kursseite, überall mit demselben Text. Vor dem Block „Dein Platz“ springt
   er dorthin (Termine, Inhalt, Preis), ab dort führt er mit `kasse` zur Buchung. Gibt es keinen
   buchbaren Lauf (Prop `lauf`, kommt von der Seite), führt er zur Warteliste im selben Block. */
export function PlatzKnopf({ lauf, kasse = false, breit = false }: { lauf?: Cohort; kasse?: boolean; breit?: boolean }) {
  const zurKasse = kasse ? lauf?.checkoutUrl : undefined;
  return (
    <Knopf href={zurKasse ?? "#termine"} neuerTab={!!zurKasse} breit={breit}>
      {lauf ? "Platz sichern" : "Auf die Warteliste"}
    </Knopf>
  );
}

/* Gold-CTA-Button im Hausstil, eckig, mit Bracket-Hover */
export function GoldCTA({
  href,
  children,
  large = false,
  neuerTab = false,
}: {
  href: string;
  children: React.ReactNode;
  large?: boolean;
  /* Externe Ziele (Checkout) im neuen Tab, damit die Seite zum Nachlesen bleibt. */
  neuerTab?: boolean;
}) {
  return (
    <a
      href={href}
      {...(neuerTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group relative inline-flex items-center gap-3 font-sans font-semibold transition-all"
      style={{
        background: "var(--gold)",
        color: "#0a0806",
        letterSpacing: "0.08em",
        padding: large ? "20px 44px" : "15px 32px",
        fontSize: large ? "1.05rem" : "0.9rem",
      }}
      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "var(--gold-light)")}
      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "var(--gold)")}
    >
      {children}
      <svg width="18" height="12" viewBox="0 0 20 12" fill="none" className="transition-transform group-hover:translate-x-1">
        <path d="M0 6h18M13 1l5 5-5 5" stroke="#0a0806" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
