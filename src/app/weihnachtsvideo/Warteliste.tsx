"use client";

import { useId, useState } from "react";
import { Check } from "lucide-react";
import Einwilligung, { bestaetigungsHinweis } from "@/components/formular/Einwilligung";
import Telefon, { FeldMeldung } from "@/components/formular/Telefon";
import { EINWILLIGUNG_VERSION } from "@/lib/einwilligung-text";
import { formularBeruehrt, formularSenden } from "@/lib/formular-senden";

/* Warteliste für alle, die den Workshop am 17.12. nicht schaffen (Ilja, 2.12.2026: „mit einer warteliste eintragung,
   falls man nicht kann“). Gleiche Felder und gleicher Weg wie die Warteliste des Webseiten-Kurses: Vorname, Nachname,
   E-Mail, Telefon und das Häkchen für Mails, alles Pflicht. Geht an /api/akademie-newsletter mit warteliste: "workshop",
   im CRM als Quelle „Warteliste Workshop“. Danach kommt die Bestätigungsmail, erst der Klick darin zählt.
   Das Formular liegt auf einer dunklen Platte, weil Häkchen und Telefonfeld für dunklen Grund gebaut sind.
   Der Anker #warteliste ist das Ziel des Hinweises auf der Akademie-Übersicht. */

type Status = "idle" | "loading" | "success" | "error" | "unconfigured";

const FELD =
  "min-h-[52px] w-full min-w-0 rounded-[12px] border border-[rgba(250,248,245,0.22)] bg-[rgba(250,248,245,0.06)] px-4 text-[1rem] text-cream outline-none transition-colors placeholder:text-[rgba(250,248,245,0.6)] focus:border-gold-light focus:bg-[rgba(250,248,245,0.09)]";

export default function Warteliste() {
  const id = useId();
  const [vorname, setVorname] = useState("");
  const [nachname, setNachname] = useState("");
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const [einwilligung, setEinwilligung] = useState(false);
  const [fax, setFax] = useState(""); // unsichtbares Feld gegen Roboter
  const [status, setStatus] = useState<Status>("idle");
  const [meldung, setMeldung] = useState<{ feld: string; text: string }>(); // der Server beanstandet ein Feld
  const tippt = () => { if (status !== "idle") setStatus("idle"); };

  async function senden(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    const r = await formularSenden("/api/akademie-newsletter", { warteliste: "workshop", vorname, nachname, email, telefon, einwilligung, einwilligungVersion: EINWILLIGUNG_VERSION, fax });
    if (r.art === "eingabe") setMeldung({ feld: r.feld, text: r.meldung });
    setStatus(r.art === "ok" ? "success" : r.art === "eingabe" ? "idle" : r.art === "fehlt" ? "unconfigured" : "error");
  }

  return (
    <div id="warteliste" className="wv-platte mx-auto mt-14 max-w-4xl scroll-mt-24 rounded-[22px] p-6 text-left md:p-8">
      <div className="grid gap-x-10 gap-y-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <p className="m-0 font-mono text-[12.5px] uppercase tracking-[0.2em] text-gold">Warteliste</p>
          <h3 className="mt-2 font-serif text-[1.75rem] leading-tight text-cream">
            Am 17. Dezember keine Zeit? <span className="text-gold-light">Dann bist du beim nächsten Termin dabei.</span>
          </h3>
          <ul className="mt-4 list-none space-y-2 p-0">
            {["Du erfährst den nächsten Termin zuerst.", "Eintragen verpflichtet dich zu nichts."].map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[1rem] leading-snug text-cream">
                <Check aria-hidden size={17} className="mt-[3px] shrink-0 text-gold" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        {status === "success" ? (
          <p role="status" className="m-0 flex items-start gap-3 self-center rounded-[14px] border border-[rgba(212,174,90,0.4)] bg-[rgba(212,174,90,0.1)] px-5 py-4 text-[1.02rem] leading-relaxed text-cream">
            <Check aria-hidden size={22} className="mt-0.5 shrink-0 text-gold-light" />
            <span>Fast geschafft. {bestaetigungsHinweis("gesendet")}</span>
          </p>
        ) : (
          <form className="grid gap-3 sm:grid-cols-2" onSubmit={senden} onFocus={formularBeruehrt} onInput={() => setMeldung(undefined)}>
            <input
              type="text"
              name="fax"
              value={fax}
              onChange={(e) => setFax(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
            />
            <input className={FELD} type="text" required value={vorname} onChange={(e) => { setVorname(e.target.value); tippt(); }} placeholder="Vorname" aria-label="Vorname" autoComplete="given-name" />
            <input className={FELD} type="text" required value={nachname} onChange={(e) => { setNachname(e.target.value); tippt(); }} placeholder="Nachname" aria-label="Nachname" autoComplete="family-name" />
            <input className={`${FELD} sm:col-span-2`} type="email" required value={email} onChange={(e) => { setEmail(e.target.value); tippt(); }} placeholder="deine@email.de" aria-label="E-Mail-Adresse" autoComplete="email" />
            <Telefon onChange={(t) => { setTelefon(t); tippt(); }} fehler={meldung?.feld === "telefon" ? meldung.text : undefined} className={FELD} huelle="sm:col-span-2" />
            <div className="py-1 sm:col-span-2">
              <Einwilligung id={`${id}-mails`} an={einwilligung} setAn={(an) => { setEinwilligung(an); tippt(); }} pflicht />
            </div>
            <FeldMeldung meldung={meldung} className="sm:col-span-2" />
            <button
              type="submit"
              disabled={status === "loading"}
              className="min-h-[52px] bg-gold px-7 py-3 font-sans text-[1rem] font-semibold tracking-[0.05em] text-tech-bg transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light disabled:cursor-default disabled:opacity-70 sm:col-span-2"
            >
              {status === "loading" ? "Moment …" : "Auf die Warteliste"}
            </button>
            {(status === "error" || status === "unconfigured") && (
              <p role="alert" className="m-0 text-[15px] leading-snug text-[#F0B48A] sm:col-span-2">
                {status === "unconfigured"
                  ? "Die Anmeldung ist gleich startklar. Schreib mir solange direkt an ilja@sabala-mentoring.com."
                  : "Das hat gerade nicht geklappt. Versuch es bitte noch einmal."}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
