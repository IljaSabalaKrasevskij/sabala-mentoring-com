"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Telefon from "@/components/formular/Telefon";
import { bestaetigungsHinweis } from "@/components/formular/Einwilligung";
import { EINWILLIGUNG_EN, EINWILLIGUNG_VERSION, EINWILLIGUNGEN } from "@/lib/einwilligung-text";
import { formularBeruehrt, formularSenden } from "@/lib/formular-senden";
import { FRAGEN, THEMEN, UMFRAGE, gefuellt, label, sichtbar, type Frage, type Option } from "./fragen";
import { UMFRAGE_EN } from "./fragen.en";

/* ────────────────────────────────────────────────────────────────────────────
   Umfrage „KI im Business-Alltag 2027“: eine Frage pro Bildschirm, Deutsch und Englisch, mit Gewinnspiel.
   Nachbau der freigegebenen Klick-Vorschau vom 8.12.2026. Fragen und Texte: fragen.ts und fragen.en.ts.

   - Gespeichert wird der deutsche Wortlaut (POST /api/umfrage). Wer die Sprache wechselt, behält seine Antworten.
   - Sprachnachrichten nimmt der Browser auf. Beim Absenden gehen sie direkt an die Annahme-Stelle (vorschau-feedback,
     Projekt umfrage-2027), die nur Anfragen von sabala-mentoring.com annimmt. „sendung“ verbindet sie mit den Antworten.
     Vor der ersten Aufnahme steht der Satz zur Einwilligung, Fassung 1 der Annahme-Stelle.
   - Tastatur: Buchstaben wählen eine Antwort, Ziffern die Skala, Enter geht weiter.
   ──────────────────────────────────────────────────────────────────────────── */

const EINWILLIGUNG_STIMME = 1;
const MAX_SEKUNDEN = 180;
const TASTEN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LINK = "https://sabala-mentoring.com/umfrage";

type Sprache = "de" | "en";
type Ton = { blob: Blob; url: string; sekunden: number };
type Offen = { text: string; ton: Ton | null };
type Antwort = string | string[] | number | Offen;
type Antworten = Record<string, Antwort>;
type Kontakt = { vorname: string; email: string; telefon: string; newsletter: boolean };

const TX = {
  de: {
    marke: "Umfrage 2027", kicker: "Umfrage für Selbständige und Unternehmer",
    teileListe: (n: number, l: string) => `${n} Teile: ${l}`,
    teilVon: (t: number, n: number) => `Teil ${t} von ${n}`, frage: (n: number) => `Frage ${n}`,
    zurueck: "Zurück", weiter: "Weiter", los: "Los geht's", absenden: "Absenden", senden: "Wird gesendet …", oder: "oder",
    vonOben: "Eine Umfrage von", rolle: "KI-Trainer, Sabala Mentoring", dankVon: "Danke von", ersteAuswertung: "Die Auswertung bekommst du als Erstes.",
    freiwillig: "Freiwillig", gewaehlt: (a: number, m: number) => `${a} von ${m} gewählt`, nimmRaus: ". Nimm erst eine raus.",
    schreibHier: "Schreib hier, oder tipp unten aufs Mikrofon.", nurSchreiben: "Schreib hier.", waehle: "Bitte wähl erst eine Antwort.",
    vorname: "Vorname", email: "E-Mail", telefon: "Telefon mit Ländervorwahl", fehltKontakt: "Bitte füll Vorname, E-Mail und Telefon aus.",
    freiwilligHaken: "Das Häkchen ist freiwillig.",
    speichern: "Mit dem Absenden speichere ich deine Antworten für die Auswertung und die Auslosung. Mehr in der ", datenschutz: "Datenschutzerklärung",
    fehler: "Das hat gerade nicht geklappt. Versuch es bitte gleich noch einmal.",
    fehltSpeicher: "Gerade kann ich nichts speichern. Versuch es bitte später noch einmal oder schreib mir an sabala@sabala-mentoring.com.",
    geschafft: "Geschafft", danke: "Danke dir!", angekommen: "Deine Antworten sind angekommen. Die Auswertung schicke ich dir, sobald sie fertig ist.",
    tonFehlt: "Eine Sprachnachricht kam leider nicht bei mir an. Alles andere ist gespeichert.",
    teilen: "Kennst du jemanden, der auch selbständig ist? Teil die Umfrage gern.", kopieren: "Link kopieren", kopiert: "Kopiert",
    gewinnspiel: "Gewinnspiel", gewinne: "Gewinne", bedingungen: "Teilnahmebedingungen", schliessen: "Schließen",
    preis: (n: number) => `${n}. Preis`, lostopf: "Du bist im Lostopf",
    keinMikro: "Dein Browser kann hier nicht aufnehmen. Schreiben geht immer.", abspielen: "Abspielen", anhalten: "Anhalten", neuAufnehmen: "Neu aufnehmen", loeschen: "Löschen",
    einsprechen: "Einsprechen", bisDrei: "Bis zu drei Minuten. Schreiben und Sprechen geht auch zusammen.", okAufnehmen: "Okay, aufnehmen", lieberSchreiben: "Lieber schreiben",
    mikroAus: "Das Mikrofon ist nicht freigegeben. Schreiben geht immer.", aufnahmeLaeuft: "Aufnahme läuft", verwerfen: "Aufnahme verwerfen", beenden: "Aufnahme beenden",
  },
  en: {
    marke: "Survey 2027", kicker: "A survey for freelancers and business owners",
    teileListe: (n: number, l: string) => `${n} parts: ${l}`,
    teilVon: (t: number, n: number) => `Part ${t} of ${n}`, frage: (n: number) => `Question ${n}`,
    zurueck: "Back", weiter: "Next", los: "Let's go", absenden: "Submit", senden: "Sending …", oder: "or",
    vonOben: "A survey by", rolle: "AI trainer, Sabala Mentoring", dankVon: "Thank you from", ersteAuswertung: "You’ll get the results first.",
    freiwillig: "Optional", gewaehlt: (a: number, m: number) => `${a} of ${m} selected`, nimmRaus: ". Remove one first.",
    schreibHier: "Type here, or tap the microphone below.", nurSchreiben: "Type here.", waehle: "Please pick an answer first.",
    vorname: "First name", email: "Email", telefon: "Phone with country code", fehltKontakt: "Please fill in your first name, email and phone.",
    freiwilligHaken: "Ticking the box is optional.",
    speichern: "When you submit, I save your answers for the results and the draw. More in the ", datenschutz: "privacy policy (in German)",
    fehler: "That didn’t work just now. Please try again in a moment.",
    fehltSpeicher: "I can’t save anything right now. Please try again later or email me at sabala@sabala-mentoring.com.",
    geschafft: "Done", danke: "Thank you!", angekommen: "Your answers have arrived. I’ll send you the results as soon as they’re ready.",
    tonFehlt: "One voice message didn’t reach me, sorry. Everything else is saved.",
    teilen: "Know someone else who runs their own business? Feel free to share the survey.", kopieren: "Copy link", kopiert: "Copied",
    gewinnspiel: "Prize draw", gewinne: "Win", bedingungen: "Terms of the prize draw", schliessen: "Close",
    preis: (n: number) => `${["1st", "2nd", "3rd"][n - 1]} prize`, lostopf: "You’re in the prize draw",
    keinMikro: "Your browser can’t record here. You can always type.", abspielen: "Play", anhalten: "Pause", neuAufnehmen: "Record again", loeschen: "Delete",
    einsprechen: "Record", bisDrei: "Up to three minutes. You can type and talk, too.", okAufnehmen: "Okay, record", lieberSchreiben: "I’d rather type",
    mikroAus: "The microphone isn’t allowed. You can always type.", aufnahmeLaeuft: "Recording", verwerfen: "Discard recording", beenden: "Stop recording",
  },
};
type Tx = (typeof TX)["de"];

const BESTAETIGUNG_EN = {
  gesendet: "I’ve just sent you an email (in German). Click „Jetzt bestätigen“ there and then „Adresse bestätigen“, only then you’re signed up. Nothing there? Check your spam folder.",
  fehlt: "I couldn’t send the confirmation email for the newsletter just now. Please sign up again later.",
};

const T = UMFRAGE.teile;
const zwei = (n: number) => String(n).padStart(2, "0");
const uhr = (s: number) => `${Math.floor(s / 60)}:${zwei(Math.floor(s % 60))}`;
const BILD_START = { src: UMFRAGE.bilder.start, fokus: "50% 22%" };
const BILD_ENDE = { src: UMFRAGE.bilder.ende, fokus: "50% 30%" };
const BILDER = [BILD_START, BILD_ENDE, ...T.map((t) => ({ src: t.bild, fokus: t.fokus }))];

/* ── Zeichen ── */
const Svg = ({ children, voll }: { children: React.ReactNode; voll?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill={voll ? "currentColor" : "none"} stroke={voll ? "none" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);
const ICON = {
  mic: <Svg><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></Svg>,
  play: <Svg voll><path d="M8 5.5v13l10.5-6.5z" /></Svg>,
  pause: <Svg voll><rect x="7" y="5" width="3.5" height="14" rx="1" /><rect x="13.5" y="5" width="3.5" height="14" rx="1" /></Svg>,
  check: <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>,
  weg: <Svg><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13" /></Svg>,
  auswertung: <Svg><path d="M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3" /></Svg>,
  training: <Svg><path d="M21.4 10.9a1 1 0 0 0 0-1.8L12.8 5.2a2 2 0 0 0-1.6 0L2.6 9.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.6 0zM22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5" /></Svg>,
  geschenk: <Svg><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" /></Svg>,
  brief: <Svg><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5l8.5 6.5 8.5-6.5" /></Svg>,
  zurueck: <Svg><path d="M15 18l-6-6 6-6" /></Svg>,
  weiter: <Svg><path d="M9 18l6-6-6-6" /></Svg>,
};

function Etikett({ nummer, oben, name, satz }: { nummer?: string; oben: string; name: string; satz?: string }) {
  return (
    <>
      {nummer && <span className="u-nummer">{nummer}</span>}
      <div>
        <p className="u-e-teil">{oben}</p>
        <p className="u-e-name">{name}</p>
        {satz && <p className="u-e-satz">{satz}</p>}
      </div>
    </>
  );
}

/* Eine Antwort zum Antippen. Links die Taste, mit der sie auch per Tastatur geht. */
function Wahl({ i, zeig, an, gesperrt, onClick }: { i: number; zeig: Option; an: boolean; gesperrt?: boolean; onClick: () => void }) {
  const t = TASTEN[i] ?? "";
  return (
    <button className="u-wahl" type="button" style={{ "--i": Math.min(i, 14) } as React.CSSProperties} aria-pressed={an} aria-disabled={gesperrt || undefined} data-taste={t} onClick={onClick}>
      <span className="u-taste" aria-hidden="true"><b>{t}</b>{ICON.check}</span>
      <span>{label(zeig)}{typeof zeig !== "string" && <small>{zeig[1]}</small>}</span>
    </button>
  );
}

/* Kapitelbild als Band über der ersten Frage eines Teils (unter 1100 px) */
function Band({ src, fokus, portraet, erstes, children }: { src: string; fokus: string; portraet?: boolean; erstes?: boolean; children: React.ReactNode }) {
  return (
    <figure className={`u-band${portraet ? " u-band-portraet" : ""}`}>
      <Image src={src} alt="" fill sizes="(max-width: 680px) 100vw, 640px" style={{ objectPosition: fokus }} priority={erstes} />
      <figcaption className="u-etikett">{children}</figcaption>
    </figure>
  );
}

/** annahme: Adresse der Annahme-Stelle samt Einsende-Schlüssel, kommt vom Server (page.tsx). Leer = keine Sprachnachrichten. */
export default function Umfrage({ start, von, annahme }: { start: Sprache; von: string; annahme: string }) {
  const [sprache, setSprache] = useState<Sprache>(start);
  const [jetzt, setJetzt] = useState("intro");
  const [antworten, setAntworten] = useState<Antworten>({});
  const [kontakt, setKontakt] = useState<Kontakt>({ vorname: "", email: "", telefon: "", newsletter: false });
  const [fax, setFax] = useState("");
  const [stimmeOk, setStimmeOk] = useState(false);
  const [fehlt, setFehlt] = useState("");
  const [voll, setVoll] = useState(false);
  const [feldFehler, setFeldFehler] = useState<{ feld: string; meldung: string } | null>(null);
  const [senden, setSenden] = useState(false);
  const [ergebnis, setErgebnis] = useState<{ bestaetigung?: string; tonFehlt: boolean } | null>(null);
  const [kopiert, setKopiert] = useState(false);
  const sendung = useRef("");
  const hochgeladen = useRef(new Set<string>());
  const timer = useRef(0);
  const bed = useRef<HTMLDialogElement>(null);
  const ersterBildschirm = useRef(true);

  const tx = TX[sprache];
  const D = sprache === "en" ? UMFRAGE_EN : UMFRAGE;
  const euro = (n: number) => (sprache === "en" ? `€${n}` : `${n} €`); // festes Leerzeichen: „€“ bricht nie allein um
  /* {1} {2} {3} im Text werden zu den drei Preisen; gross hebt den Betrag als Goldzahl hervor. */
  const mitPreisen = (t: string, gross?: boolean) =>
    t.split(/\{(\d)\}/).map((s, i) => {
      if (i % 2 === 0) return s;
      const betrag = euro(UMFRAGE.gewinnspiel.preise[Number(s) - 1]);
      return gross ? <em key={i}>{betrag}</em> : betrag;
    });
  const anzeige = (f: Frage): Frage => (sprache === "en" ? { ...f, ...UMFRAGE_EN.fragen[f.id] } : f);
  const sichtbare = FRAGEN.filter((f) => sichtbar(f, antworten));
  const f = FRAGEN.find((x) => x.id === jetzt);
  const ersteImTeil = (x: Frage) => sichtbare.find((y) => y.teil === x.teil)?.id === x.id;
  const teilEtikett = (t: number) => <Etikett nummer={zwei(t)} oben={tx.teilVon(t, T.length)} name={D.teile[t - 1].name} satz={D.teile[t - 1].satz} />;
  const START = <Etikett oben={tx.vonOben} name="Ilja Krasevskij" satz={tx.rolle} />;
  const SCHLUSS = <Etikett oben={tx.dankVon} name="Ilja Krasevskij" satz={tx.ersteAuswertung} />;

  /* Kennung dieser Teilnahme: verbindet Sprachnachrichten mit den Antworten. Erst im Browser, sonst hätte jede Seite dieselbe. */
  useEffect(() => {
    sendung.current = crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  }, []);

  /* Neuer Bildschirm: nach oben und die Überschrift für Screenreader ansagen. Nicht beim ersten Laden der Seite. */
  useEffect(() => {
    if (ersterBildschirm.current) { ersterBildschirm.current = false; return; }
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelector<HTMLElement>(".u-buehne [data-fokus]")?.focus({ preventScroll: true });
  }, [jetzt]);

  /* Sprache der Seite für Vorlesen und Silbentrennung. Beim Verlassen wieder Deutsch, wie im Rest der Webseite. */
  useEffect(() => {
    document.documentElement.lang = sprache;
    return () => { document.documentElement.lang = "de"; };
  }, [sprache]);

  /* Wer mitten in der Umfrage die Seite schließt, verliert seine Antworten. Der Browser fragt vorher nach. */
  const angefangen = Object.keys(antworten).length > 0 && jetzt !== "ende";
  useEffect(() => {
    if (!angefangen) return;
    const halt = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", halt);
    return () => removeEventListener("beforeunload", halt);
  }, [angefangen]);

  /* ── Wege durch die Fragen ── */
  const naechste = (id: string, a: Antworten) => {
    const i = FRAGEN.findIndex((x) => x.id === id);
    return FRAGEN.slice(i + 1).find((x) => sichtbar(x, a))?.id ?? "ende";
  };
  function geheZu(id: string) {
    clearTimeout(timer.current);
    setFehlt("");
    setVoll(false);
    setFeldFehler(null);
    // Das Telefonfeld fängt beim Wiederkommen leer an, darum auch die gemerkte Nummer
    if (id === "kontakt") setKontakt((k) => ({ ...k, telefon: "" }));
    setJetzt(id);
  }
  function weiter() {
    if (senden) return;
    if (jetzt === "intro") {
      formularBeruehrt(); // Stempel für den Botschutz schon jetzt holen
      return geheZu(naechste("intro", antworten));
    }
    if (!f) return;
    if (f.art === "kontakt") return absenden();
    if (f.pflicht && !gefuellt(antworten[f.id])) return setFehlt(tx.waehle);
    geheZu(naechste(f.id, antworten));
  }
  function zurueck() {
    if (senden) return;
    const i = FRAGEN.findIndex((x) => x.id === jetzt);
    geheZu(FRAGEN.slice(0, i).reverse().find((x) => sichtbar(x, antworten))?.id ?? "intro");
  }

  /* ── Antworten ── */
  function setze(id: string, wert: Antwort, springen = false) {
    const neu = { ...antworten, [id]: wert };
    setAntworten(neu);
    setFehlt("");
    if (!springen) return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => geheZu(naechste(id, neu)), 280);
  }
  function schalte(x: Frage, wert: string) {
    const liste = (antworten[x.id] as string[] | undefined) ?? [];
    let neu: string[];
    if (liste.includes(wert)) neu = liste.filter((w) => w !== wert);
    else if (wert === x.exklusiv) neu = [wert];
    else if (x.max && liste.length >= x.max) return setVoll(true);
    else neu = [...liste.filter((w) => w !== x.exklusiv), wert];
    setVoll(false);
    setze(x.id, neu);
  }
  const offen = (id: string): Offen => (antworten[id] as Offen | undefined) ?? { text: "", ton: null };
  const setzeTon = (id: string, ton: Ton | null) =>
    setAntworten((a) => {
      const alt = (a[id] as Offen | undefined) ?? { text: "", ton: null };
      if (alt.ton && alt.ton !== ton) URL.revokeObjectURL(alt.ton.url);
      return { ...a, [id]: { ...alt, ton } };
    });

  /* ── Absenden: erst die Sprachnachrichten an die Annahme-Stelle, dann die Antworten ── */
  async function hochladen(x: Frage, ton: Ton): Promise<boolean> {
    if (hochgeladen.current.has(ton.url)) return true;
    const daten = new FormData();
    const endung = ton.blob.type.includes("mp4") ? "m4a" : ton.blob.type.includes("ogg") ? "ogg" : "webm";
    for (const [k, v] of Object.entries({ art: "sprache", seite: "/umfrage", sendung: sendung.current, sektion: x.id, titel: x.frage.slice(0, 160), fassung: sprache, sekunden: String(ton.sekunden), einwilligung: String(EINWILLIGUNG_STIMME), breite: String(innerWidth) }))
      daten.set(k, v);
    daten.set("ton", new File([ton.blob], `stimme.${endung}`, { type: ton.blob.type }));
    try {
      const res = await fetch(annahme, { method: "POST", body: daten, signal: AbortSignal.timeout(60_000) });
      if (res.ok) hochgeladen.current.add(ton.url);
      return res.ok;
    } catch {
      return false;
    }
  }

  async function absenden() {
    if (!kontakt.vorname.trim() || !kontakt.email.trim() || !kontakt.telefon.trim()) return setFehlt(tx.fehltKontakt);
    setSenden(true);
    setFehlt("");
    setFeldFehler(null);
    let tonFehlt = false;
    const raus: Record<string, unknown> = {};
    await Promise.all(
      sichtbare.map(async (x) => {
        const a = antworten[x.id];
        if (a === undefined || x.art === "kontakt") return;
        if (x.art === "offen") {
          const o = a as Offen;
          const eintrag: { text: string; sekunden?: number; tonFehler?: true } = { text: o.text.trim() };
          if (o.ton && (await hochladen(x, o.ton))) eintrag.sekunden = Math.min(200, o.ton.sekunden);
          else if (o.ton) { tonFehlt = true; eintrag.tonFehler = true; }
          if (eintrag.text || eintrag.sekunden || eintrag.tonFehler) raus[x.id] = eintrag;
        } else if (x.art === "zuerst") {
          if (((antworten.themen as string[] | undefined) ?? []).includes(a as string)) raus[x.id] = a;
        } else if (!Array.isArray(a) || a.length) raus[x.id] = a;
      }),
    );
    const r = await formularSenden("/api/umfrage", {
      sprache, quelle: von, sendung: sendung.current, antworten: raus, fax,
      vorname: kontakt.vorname.trim(), email: kontakt.email.trim(), telefon: kontakt.telefon, newsletter: kontakt.newsletter,
      ...(kontakt.newsletter && { einwilligungVersion: sprache === "en" ? EINWILLIGUNG_EN : EINWILLIGUNG_VERSION }),
    });
    setSenden(false);
    if (r.art === "ok") {
      setErgebnis({ bestaetigung: r.bestaetigung, tonFehlt });
      geheZu("ende");
    } else if (r.art === "eingabe") {
      if (r.feld) setFeldFehler({ feld: r.feld, meldung: r.meldung });
      else setFehlt(r.meldung);
    } else setFehlt(r.art === "fehlt" ? tx.fehltSpeicher : tx.fehler);
  }

  /* ── Sprache wechseln: gleiche Frage, Antworten bleiben ── */
  function wechsle(neu: Sprache) {
    if (neu === sprache) return;
    setSprache(neu);
    setFehlt(""); // Meldungen kamen in der alten Sprache
    setFeldFehler(null);
    const url = new URL(location.href);
    if (neu === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    history.replaceState(history.state, "", url);
    document.title = `${neu === "en" ? "Survey" : "Umfrage"}: ${(neu === "en" ? UMFRAGE_EN : UMFRAGE).titel} · Sabala Studios`;
  }

  /* ── Tastatur: Buchstaben wählen, Ziffern auf der Skala, Enter = weiter ── */
  useEffect(() => {
    const taste = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || document.querySelector("dialog[open]")) return;
      const ziel = e.target instanceof Element ? e.target : document.body;
      if (ziel.closest("textarea, select")) return;
      if (ziel.closest("input")) {
        if (e.key === "Enter" && (ziel as HTMLInputElement).type !== "checkbox") { e.preventDefault(); weiter(); }
        return;
      }
      if (e.key === "Enter") {
        if (!ziel.closest("button, a, summary")) { e.preventDefault(); weiter(); }
        return;
      }
      const z = e.key.length === 1 ? e.key.toUpperCase() : "";
      const knopf = /^[A-Z]$/.test(z)
        ? document.querySelector<HTMLElement>(`.u-buehne .u-wahl[data-taste="${z}"]`)
        : /^[0-9]$/.test(z)
          ? document.querySelectorAll<HTMLElement>(".u-buehne .u-skala-reihe button")[Number(z)]
          : null;
      if (knopf) { e.preventDefault(); knopf.click(); }
    };
    addEventListener("keydown", taste);
    return () => removeEventListener("keydown", taste);
  });

  /* ── Bausteine ── */
  const bedingungen = (
    <button className="u-bed" type="button" onClick={() => bed.current?.showModal()}>
      {tx.bedingungen}
    </button>
  );
  const gewinnKarte = (drin: boolean) => (
    <section className="u-gewinn" aria-label={tx.gewinnspiel}>
      <p className="u-gewinn-kopf"><i>{drin ? ICON.check : ICON.geschenk}</i>{drin ? tx.lostopf : D.gewinnspiel.titel}</p>
      <ol className="u-preise">
        {UMFRAGE.gewinnspiel.preise.map((w, i) => <li key={w}><b>{euro(w)}</b><span>{tx.preis(i + 1)}</span></li>)}
      </ol>
      <p>{drin ? D.gewinnspiel.danke : D.gewinnspiel.satz} {bedingungen}</p>
    </section>
  );
  const siegel = (
    <>
      <small>{tx.gewinne}</small>
      <b>{euro(UMFRAGE.gewinnspiel.preise[0])}</b>
      <small>{UMFRAGE.gewinnspiel.preise.slice(1).map(euro).join(" · ")}</small>
    </>
  );
  const reise = (fertig: boolean) => (
    <ol className={`u-reise${fertig ? " u-fertig" : ""}`} aria-label={tx.teileListe(T.length, D.teile.map((t) => t.name).join(", "))}>
      {T.map((t, i) => (
        <li key={t.bild} style={{ "--i": i } as React.CSSProperties} title={D.teile[i].name}>
          <Image src={t.bild} alt="" width={88} height={88} style={{ objectPosition: t.fokus }} />
          <span>{fertig ? ICON.check : i + 1}</span>
        </li>
      ))}
    </ol>
  );

  /* ── Bildschirme ── */
  function bildschirm() {
    if (jetzt === "intro")
      return (
        <div className="u-intro">
          <div className="u-band-halter">
            <Band src={UMFRAGE.bilder.start} fokus="50% 27%" portraet erstes>{START}</Band>
            <div className="u-siegel" aria-hidden="true">{siegel}</div>
          </div>
          <p className="u-kicker">{tx.kicker}</p>
          <h1 className="u-titel" tabIndex={-1} data-fokus>{D.titel}</h1>
          <p className="u-lead">{D.intro}</p>
          {/* Was du davon hast: drei Zeilen in der Gutschein-Karte (u-gewinn gibt Karte und Goldkante) */}
          <ul className="u-gewinn u-nutzen">
            {D.nutzen.map(([titel, satz], i) => (
              <li key={titel}>
                <i>{[ICON.geschenk, ICON.auswertung, ICON.training][i]}</i>
                <div><b>{mitPreisen(titel, true)}</b><span>{mitPreisen(satz)}</span></div>
              </li>
            ))}
          </ul>
          <p className="u-frist">{D.gewinnspiel.frist} · {bedingungen}</p>
        </div>
      );
    if (jetzt === "ende")
      return (
        <div className="u-intro">
          <Band src={UMFRAGE.bilder.ende} fokus="50% 24%" portraet>{SCHLUSS}</Band>
          <p className="u-kicker">{tx.geschafft}</p>
          <h1 className="u-titel" tabIndex={-1} data-fokus>{tx.danke}</h1>
          <p className="u-lead">{tx.angekommen}</p>
          {ergebnis?.bestaetigung && (
            <p className="u-lostopf"><i>{ICON.brief}</i><span>{sprache === "en" ? BESTAETIGUNG_EN[ergebnis.bestaetigung as "gesendet" | "fehlt"] ?? "" : bestaetigungsHinweis(ergebnis.bestaetigung)}</span></p>
          )}
          {ergebnis?.tonFehlt && <p className="u-meldung">{tx.tonFehlt}</p>}
          {gewinnKarte(true)}
          {reise(true)}
          <div className="u-teilen">
            <p>{tx.teilen}</p>
            <button className="u-knopf u-knopf-voll" type="button" onClick={() => navigator.clipboard?.writeText(LINK + (sprache === "en" ? "?lang=en" : "")).then(() => setKopiert(true), () => {})}>
              {kopiert ? tx.kopiert : tx.kopieren}
            </button>
          </div>
        </div>
      );
    if (!f) return null;
    const x = anzeige(f);
    const hinweis = f.stimme && !annahme ? "" : (x.hinweis ?? "");
    const frei = f.pflicht ? "" : hinweis ? ` · ${tx.freiwillig.toLowerCase()}` : tx.freiwillig;
    const k = T[f.teil - 1];
    return (
      <>
        {ersteImTeil(f) && <Band src={k.bild} fokus={k.fokus}>{teilEtikett(f.teil)}</Band>}
        <h1 className="u-frage" id="u-frage-titel" tabIndex={-1} data-fokus>{x.frage}</h1>
        {(hinweis || frei) && <p className="u-hinweis">{hinweis + frei}</p>}
        {feld(f, x)}
        {fehlt && <p className="u-fehlt" role="alert">{fehlt}</p>}
      </>
    );
  }

  function feld(f: Frage, x: Frage) {
    if (f.art === "eins" || f.art === "zuerst") {
      const werte = f.art === "zuerst" ? ((antworten.themen as string[] | undefined) ?? []) : (f.optionen ?? []);
      const themenEn = UMFRAGE_EN.fragen.themen.gruppen!.flatMap((g) => g[1]);
      const zeig = (o: Option, i: number) =>
        f.art === "zuerst" ? (sprache === "en" ? (themenEn[THEMEN.indexOf(label(o))] ?? o) : o) : (x.optionen?.[i] ?? o);
      return (
        <div className={`u-antworten${werte.length > 6 ? " u-zwei" : ""}`} role="group" aria-labelledby="u-frage-titel">
          {werte.map((o, i) => <Wahl key={label(o)} i={i} zeig={zeig(o, i)} an={antworten[f.id] === label(o)} onClick={() => setze(f.id, label(o), true)} />)}
        </div>
      );
    }
    if (f.art === "mehrere" || f.art === "themen") {
      const liste = (antworten[f.id] as string[] | undefined) ?? [];
      const gesperrt = (w: string) => Boolean(f.max && !liste.includes(w) && liste.length >= f.max);
      if (f.art === "themen")
        return f.gruppen!.map(([, themen], gi) => {
          const vorher = f.gruppen!.slice(0, gi).reduce((n, g) => n + g[1].length, 0); // Tasten laufen über alle Gruppen weiter
          return (
            <div className="u-gruppe" key={gi}>
              <span className="u-gruppe-name">{x.gruppen![gi][0]}</span>
              <div className="u-antworten" role="group" aria-label={x.gruppen![gi][0]}>
                {themen.map((o, oi) => <Wahl key={o} i={vorher + oi} zeig={x.gruppen![gi][1][oi]} an={liste.includes(o)} onClick={() => schalte(f, o)} />)}
              </div>
            </div>
          );
        });
      const werte = f.optionen ?? [];
      return (
        <>
          <div className={`u-antworten${werte.length > 6 ? " u-zwei" : ""}`} role="group" aria-labelledby="u-frage-titel">
            {werte.map((o, i) => <Wahl key={label(o)} i={i} zeig={x.optionen?.[i] ?? o} an={liste.includes(label(o))} gesperrt={gesperrt(label(o))} onClick={() => schalte(f, label(o))} />)}
          </div>
          {f.max && <p className={`u-zahl${voll ? " u-voll" : ""}`} aria-live="polite">{tx.gewaehlt(liste.length, f.max)}{voll ? tx.nimmRaus : ""}</p>}
        </>
      );
    }
    if (f.art === "skala") {
      const [links, rechts] = x.enden!;
      return (
        <div className="u-skala">
          <div className="u-skala-reihe" role="group" aria-labelledby="u-frage-titel">
            {Array.from({ length: 11 }, (_, n) => (
              <button key={n} type="button" style={{ "--i": n } as React.CSSProperties} aria-pressed={antworten[f.id] === n}
                aria-label={`${n}${n === 0 ? `, ${links}` : n === 10 ? `, ${rechts}` : ""}`} onClick={() => setze(f.id, n, true)}>
                {n}
              </button>
            ))}
          </div>
          <div className="u-verlauf" aria-hidden="true" />
          <div className="u-skala-enden" aria-hidden="true"><span>0 = {links}</span><span>10 = {rechts}</span></div>
        </div>
      );
    }
    if (f.art === "offen") {
      const a = offen(f.id);
      const text = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setze(f.id, { ...a, text: e.target.value });
      return f.kurz ? (
        <input className="u-feld" type="text" maxLength={120} placeholder={x.platzhalter} aria-labelledby="u-frage-titel" value={a.text} onChange={text} />
      ) : (
        <>
          <textarea className="u-feld" maxLength={4000} placeholder={annahme ? tx.schreibHier : tx.nurSchreiben} aria-labelledby="u-frage-titel" value={a.text} onChange={text} />
          {f.stimme && annahme && (
            <Stimme key={f.id} tx={tx} ton={a.ton} setTon={(t) => setzeTon(f.id, t)} ok={stimmeOk} setOk={setStimmeOk} einwilligung={D.einwilligungStimme} />
          )}
        </>
      );
    }
    // Kontakt
    const fehlerBei = (name: string) => (feldFehler?.feld === name ? feldFehler.meldung : undefined);
    const tippe = (name: "vorname" | "email") => (e: React.ChangeEvent<HTMLInputElement>) => setKontakt((k) => ({ ...k, [name]: e.target.value }));
    return (
      <div className="u-kontakt">
        {/* Unsichtbares Feld gegen Roboter, Menschen sehen und füllen es nicht */}
        <input type="text" name="fax" value={fax} onChange={(e) => setFax(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
        <label>
          {tx.vorname}
          <input className="u-feld" name="vorname" autoComplete="given-name" required value={kontakt.vorname} onChange={tippe("vorname")} aria-invalid={fehlerBei("vorname") ? true : undefined} />
          {fehlerBei("vorname") && <span className="u-feldmeldung" role="alert">{fehlerBei("vorname")}</span>}
        </label>
        <label>
          {tx.email}
          <input className="u-feld" name="email" type="email" inputMode="email" autoComplete="email" required value={kontakt.email} onChange={tippe("email")} aria-invalid={fehlerBei("email") ? true : undefined} />
          {fehlerBei("email") && <span className="u-feldmeldung" role="alert">{fehlerBei("email")}</span>}
        </label>
        <div>
          <span className="u-beschriftung">{tx.telefon}</span>
          <Telefon en={sprache === "en"} className="u-feld" onChange={(v) => setKontakt((k) => ({ ...k, telefon: v }))} huelleStil={{ marginTop: 6 }}
            eingabe={fehlerBei("telefon") ? { "aria-invalid": true, "aria-describedby": "u-tel-fehler" } : undefined} />
          {fehlerBei("telefon") && <span className="u-feldmeldung" id="u-tel-fehler" role="alert">{fehlerBei("telefon")}</span>}
        </div>
        <label className="u-haken">
          <input type="checkbox" checked={kontakt.newsletter} onChange={(e) => setKontakt((k) => ({ ...k, newsletter: e.target.checked }))} />
          <span>{EINWILLIGUNGEN[sprache === "en" ? EINWILLIGUNG_EN : EINWILLIGUNG_VERSION]} {tx.freiwilligHaken}</span>
        </label>
        <p className="u-lostopf"><i>{ICON.geschenk}</i><span>{D.gewinnspiel.lostopf} {bedingungen}</span></p>
        <p className="u-klein">{tx.speichern}<a href="/datenschutz" target="_blank" rel="noopener">{tx.datenschutz}</a>.</p>
      </div>
    );
  }

  /* ── Kopf ── */
  const nr = sichtbare.findIndex((x) => x.id === jetzt);
  const balken = T.map((_, t) => {
    if (jetzt === "ende") return 1;
    if (!f) return 0;
    if (t + 1 < f.teil) return 1;
    if (t + 1 > f.teil) return 0;
    const imTeil = sichtbare.filter((x) => x.teil === t + 1);
    return (Math.max(0, imTeil.findIndex((x) => x.id === f.id)) + 1) / Math.max(1, imTeil.length);
  });
  const bild = f ? { src: T[f.teil - 1].bild, fokus: T[f.teil - 1].fokus } : jetzt === "ende" ? BILD_ENDE : BILD_START;
  const weiterText = senden ? tx.senden : jetzt === "intro" ? tx.los : jetzt === "kontakt" ? tx.absenden : tx.weiter;

  return (
    <div className="u-raster" lang={sprache}>
      <div className="u-spalte">
        <div className="u-spalte-innen">
          <header className={`u-kopf${jetzt === "intro" ? " u-start" : ""}${jetzt === "ende" ? " u-schluss" : ""}`}>
            <div className="u-kopf-zeile">
              <p className="u-marke">{tx.marke}</p>
              <div className="u-kopf-rechts">
                {f && <p className="u-zaehler">{tx.frage(nr + 1)}</p>}
                <div className="u-sprache" role="group" aria-label="Sprache / Language">
                  <button type="button" lang="de" aria-label="Deutsch" aria-pressed={sprache === "de"} onClick={() => wechsle("de")}>DE</button>
                  <button type="button" lang="en" aria-label="English" aria-pressed={sprache === "en"} onClick={() => wechsle("en")}>EN</button>
                </div>
              </div>
            </div>
            <div className="u-balken" aria-hidden="true">
              {balken.map((anteil, t) => <span key={t}><i style={{ "--f": `${Math.round(anteil * 100)}%` } as React.CSSProperties} /></span>)}
            </div>
            {f && (
              <p className="u-teil">
                {/* Über der ersten Frage eines Teils steht schon das große Band, dann ohne Bildchen */}
                {!ersteImTeil(f) && <Image src={T[f.teil - 1].bild} alt="" width={60} height={60} style={{ objectPosition: T[f.teil - 1].fokus }} />}
                {tx.teilVon(f.teil, T.length)} · {D.teile[f.teil - 1].name}
              </p>
            )}
          </header>

          <section className="u-buehne" key={jetzt}>
            {bildschirm()}
          </section>

          {jetzt !== "ende" && (
            <footer className="u-fuss">
              <button className="u-zurueck" type="button" onClick={zurueck} style={{ visibility: jetzt === "intro" ? "hidden" : "visible" }}>
                {ICON.zurueck}<span>{tx.zurueck}</span>
              </button>
              <div className="u-rechts">
                <span className="u-enter" aria-hidden="true">{tx.oder} <kbd>Enter ↵</kbd></span>
                <button className="u-weiter" type="button" onClick={weiter} disabled={senden}>
                  <span>{weiterText}</span>{ICON.weiter}
                </button>
              </div>
            </footer>
          )}
        </div>
      </div>

      {/* Ab 1100 px: Kapitelbild rechts. Alle Bilder liegen übereinander, das aktuelle blendet ein. */}
      <aside className="u-bildflaeche" aria-hidden="true">
        <div className="u-bildrahmen">
          {BILDER.map((b) => (
            <Image key={b.src} src={b.src} alt="" fill sizes="54vw" className={b.src === bild.src ? "u-an" : undefined} style={{ objectPosition: b.src === bild.src ? bild.fokus : b.fokus }} priority={b === BILD_START} />
          ))}
          <div className="u-etikett">{f ? teilEtikett(f.teil) : jetzt === "ende" ? SCHLUSS : START}</div>
          {jetzt === "intro" && <div className="u-siegel">{siegel}</div>}
        </div>
      </aside>

      <dialog className="u-dialog" ref={bed} aria-labelledby="u-bed-titel" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <div className="u-dialog-kopf">
          <b id="u-bed-titel">{tx.bedingungen}</b>
          <button className="u-knopf u-knopf-leer" type="button" onClick={() => bed.current?.close()}>{tx.schliessen}</button>
        </div>
        <div className="u-bed-text">
          {D.gewinnspiel.bedingungen.map(([h, t]) => (
            <section key={h}>
              <h3>{h}</h3>
              <p>{mitPreisen(t)}</p>
            </section>
          ))}
        </div>
      </dialog>
    </div>
  );
}

/* ── Sprachnachricht: aufnehmen, anhören, neu aufnehmen. Hochgeladen wird erst beim Absenden. ── */
function Stimme({ tx, ton, setTon, ok, setOk, einwilligung }: {
  tx: Tx; ton: Ton | null; setTon: (t: Ton | null) => void; ok: boolean; setOk: (ok: boolean) => void; einwilligung: string;
}) {
  const [modus, setModus] = useState<"knopf" | "frage" | "aufnahme">("knopf");
  const [meldung, setMeldung] = useState("");
  const [spielt, setSpielt] = useState(false);
  const rec = useRef<{ rekorder: MediaRecorder; verwerfen: boolean; raf: number } | null>(null);
  const spieler = useRef<HTMLAudioElement | null>(null);
  const aktiv = useRef(true);
  const zeit = useRef<HTMLTimeElement>(null);
  const pegel = useRef<HTMLSpanElement>(null);
  const lauf = useRef<HTMLElement>(null);
  const kann = typeof navigator !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia) && typeof MediaRecorder !== "undefined";

  // Wer weitergeht, während die Aufnahme läuft, behält sie: Die Aufnahme endet und bleibt gespeichert.
  useEffect(() => {
    aktiv.current = true;
    return () => {
      aktiv.current = false;
      if (rec.current && rec.current.rekorder.state !== "inactive") rec.current.rekorder.stop();
      spieler.current?.pause();
    };
  }, []);

  const stoppe = (verwerfen = false) => {
    const r = rec.current;
    if (!r) return;
    r.verwerfen = verwerfen;
    if (r.rekorder.state !== "inactive") r.rekorder.stop();
  };

  async function starte() {
    setMeldung("");
    let strom: MediaStream;
    try {
      strom = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setMeldung(tx.mikroAus);
      return setModus("knopf");
    }
    if (!aktiv.current) return strom.getTracks().forEach((t) => t.stop());
    const art = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg"].find((k) => MediaRecorder.isTypeSupported(k));
    const rekorder = new MediaRecorder(strom, art ? { mimeType: art, audioBitsPerSecond: 64000 } : undefined);
    const teile: Blob[] = [];
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    void ctx.resume?.();
    const analyse = ctx.createAnalyser();
    analyse.fftSize = 512;
    ctx.createMediaStreamSource(strom).connect(analyse);
    const welle = new Uint8Array(analyse.fftSize);
    const beginn = performance.now();
    const r = { rekorder, verwerfen: false, raf: 0 };
    rec.current = r;
    setModus("aufnahme");
    // Pegel und Uhr direkt im DOM: React muss dafür nicht 60-mal in der Sekunde neu zeichnen
    const takt = () => {
      const s = (performance.now() - beginn) / 1000;
      analyse.getByteTimeDomainData(welle);
      let summe = 0;
      for (const w of welle) summe += ((w - 128) / 128) ** 2;
      const stark = Math.min(1, Math.sqrt(summe / welle.length) * 4);
      pegel.current?.querySelectorAll("i").forEach((b, i) => b.style.setProperty("--h", `${Math.round(14 + stark * 86 * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7 + s * 6))))}%`));
      if (zeit.current) zeit.current.textContent = uhr(s);
      if (s >= MAX_SEKUNDEN) return stoppe();
      r.raf = requestAnimationFrame(takt);
    };
    rekorder.ondataavailable = (e) => { if (e.data.size) teile.push(e.data); };
    rekorder.onstop = () => {
      cancelAnimationFrame(r.raf);
      strom.getTracks().forEach((t) => t.stop());
      void ctx.close();
      if (rec.current === r) rec.current = null;
      const sekunden = Math.max(1, Math.min(MAX_SEKUNDEN, Math.round((performance.now() - beginn) / 1000)));
      if (!r.verwerfen && teile.length) {
        const blob = new Blob(teile, { type: rekorder.mimeType || art || "audio/webm" });
        setTon({ blob, url: URL.createObjectURL(blob), sekunden });
      }
      if (aktiv.current) setModus("knopf");
    };
    rekorder.start(1000);
    takt();
  }

  function abspielen() {
    if (!ton) return;
    const s = spieler.current;
    if (s && !s.paused) return s.pause();
    if (!s) {
      const neu = new Audio(ton.url);
      neu.ontimeupdate = () => lauf.current?.style.setProperty("--p", `${Math.min(100, (neu.currentTime / ton.sekunden) * 100)}%`);
      neu.onplay = () => setSpielt(true);
      neu.onpause = neu.onended = () => setSpielt(false);
      spieler.current = neu;
    }
    void spieler.current!.play();
  }
  function wegmit() {
    spieler.current?.pause();
    spieler.current = null;
    setSpielt(false);
    setTon(null);
  }

  if (!kann) return <div className="u-stimme"><p className="u-stimme-hinweis">{tx.keinMikro}</p></div>;
  if (modus === "aufnahme")
    return (
      <div className="u-stimme">
        <div className="u-leiste" role="group" aria-label={tx.aufnahmeLaeuft}>
          <span className="u-rec" />
          <time ref={zeit}>0:00</time>
          <span className="u-pegel" ref={pegel}>{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</span>
          <button className="u-rund u-weg" type="button" aria-label={tx.verwerfen} onClick={() => stoppe(true)}>{ICON.weg}</button>
          <button className="u-rund u-fertig" type="button" aria-label={tx.beenden} onClick={() => stoppe()}>{ICON.check}</button>
        </div>
      </div>
    );
  if (ton)
    return (
      <div className="u-stimme">
        <div className="u-aufnahme">
          <button className="u-rund u-play" type="button" aria-label={spielt ? tx.anhalten : tx.abspielen} onClick={abspielen}>{spielt ? ICON.pause : ICON.play}</button>
          <span className="u-lauf"><i ref={lauf} /></span>
          <time>{uhr(ton.sekunden)}</time>
        </div>
        <div className="u-knoepfe">
          <button className="u-textknopf" type="button" onClick={() => { wegmit(); void starte(); }}>{tx.neuAufnehmen}</button>
          <button className="u-textknopf" type="button" onClick={wegmit}>{tx.loeschen}</button>
        </div>
      </div>
    );
  if (modus === "frage")
    return (
      <div className="u-stimme">
        <div className="u-erlaubnis">
          <p>{einwilligung}</p>
          <div className="u-knoepfe">
            <button className="u-knopf u-knopf-voll" type="button" onClick={() => { setOk(true); void starte(); }}>{tx.okAufnehmen}</button>
            <button className="u-knopf u-knopf-leer" type="button" onClick={() => setModus("knopf")}>{tx.lieberSchreiben}</button>
          </div>
        </div>
      </div>
    );
  return (
    <div className="u-stimme">
      <button className="u-mic" type="button" onClick={() => (ok ? void starte() : setModus("frage"))}><i>{ICON.mic}</i>{tx.einsprechen}</button>
      <p className="u-stimme-hinweis">{tx.bisDrei}</p>
      {meldung && <p className="u-meldung">{meldung}</p>}
    </div>
  );
}
