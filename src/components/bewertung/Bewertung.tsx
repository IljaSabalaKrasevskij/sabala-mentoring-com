"use client";

import Image from "next/image";
import { useState } from "react";
import Telefon from "@/components/formular/Telefon";
import { BewertungSchema, FREIGABE_IDS, FREIGABEN, KURS, STERNE, TEXTE, type Freigabe } from "@/lib/bewertung";
import { formularBeruehrt, formularSenden } from "@/lib/formular-senden";
import "./bewertung.css";

/* Bewertung eines Kurses, alles auf einer Seite (rund drei Minuten). Gestaltung der Umfrage (u-Klassen), dazu Sterne (b-Klassen).
   Der Browser prüft mit demselben Schema wie der Server, Meldungen stehen am Feld. Fragen und Wortlaut: src/lib/bewertung.ts */

const BILD = { src: "/umfrage/ilja.jpg", fokus: "50% 22%" };
const FUENF = [1, 2, 3, 4, 5];
const STERN = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" />
  </svg>
);

const ETIKETT = (
  <div>
    <p className="u-e-teil">Deine Bewertung</p>
    <p className="u-e-name">{KURS.name}</p>
    <p className="u-e-satz">{KURS.zeit}</p>
  </div>
);

type Person = { vorname: string; nachname: string; email: string; telefon: string; taetigkeit: string };

export default function Bewertung() {
  const [sterne, setSterne] = useState<Record<string, number>>({});
  const [texte, setTexte] = useState<Record<string, string>>(() => Object.fromEntries(TEXTE.map((t) => [t.id, ""])));
  const [freigabe, setFreigabe] = useState<Freigabe | "">("");
  const [person, setPerson] = useState<Person>({ vorname: "", nachname: "", email: "", telefon: "", taetigkeit: "" });
  const [fax, setFax] = useState("");
  const [fehler, setFehler] = useState<Record<string, string>>({});
  const [meldung, setMeldung] = useState("");
  const [senden, setSenden] = useState(false);
  const [fertig, setFertig] = useState(false);

  const bei = (feld: string) => fehler[feld] || undefined;
  const geklaert = (feld: string) => setFehler((f) => (f[feld] ? { ...f, [feld]: "" } : f));
  const tippe = (feld: keyof Person) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setPerson((p) => ({ ...p, [feld]: e.target.value }));
    geklaert(feld);
  };

  // Meldungen setzen und zum ersten beanstandeten Feld springen, damit niemand suchen muss
  function zeige(neu: Record<string, string>) {
    setFehler(neu);
    requestAnimationFrame(() => {
      const el = document.querySelector<HTMLElement>("[data-fehler]");
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      el?.querySelector<HTMLElement>("input:not([type=radio]), textarea")?.focus({ preventScroll: true });
    });
  }

  async function abschicken(e: React.FormEvent) {
    e.preventDefault();
    if (senden) return;
    setMeldung("");
    const daten = { sterne, texte, freigabe, ...person, taetigkeit: freigabe === "nein" ? "" : person.taetigkeit, fax };
    const geprueft = BewertungSchema.safeParse(daten, { error: () => "Bitte prüf deine Angaben." });
    if (!geprueft.success) {
      const neu: Record<string, string> = {};
      for (const i of geprueft.error.issues) neu[String(i.path.at(-1))] ||= i.message;
      return zeige(neu);
    }
    setSenden(true);
    const r = await formularSenden("/api/bewertung", daten);
    setSenden(false);
    if (r.art === "ok") {
      setFertig(true);
      window.scrollTo({ top: 0 });
    } else if (r.art === "eingabe" && r.feld) zeige({ [r.feld]: r.meldung });
    else if (r.art === "eingabe") setMeldung(r.meldung);
    else setMeldung(r.art === "fehlt" ? "Gerade lässt sich nichts speichern. Versuch es bitte später noch einmal." : "Das hat nicht geklappt. Prüf deine Verbindung und versuch es bitte noch einmal.");
  }

  const feldmeldung = (feld: string, id?: string) => bei(feld) && <span className="u-feldmeldung" id={id} role="alert">{bei(feld)}</span>;

  const formular = (
    <form onSubmit={abschicken} onFocus={formularBeruehrt} noValidate>
      {/* Unter 1100 px das Bild als Band. Ohne Etikett: Es läge auf dem Gesicht, und der Kurs steht gleich darunter. */}
      <figure className="u-band">
        <Image src={BILD.src} alt="" fill sizes="(max-width: 680px) 100vw, 640px" style={{ objectPosition: BILD.fokus }} priority />
      </figure>
      <div className="u-intro">
        <p className="u-kicker">{KURS.name} · {KURS.zeit}</p>
        <h1 className="u-titel">Wie war der Kurs für dich?</h1>
        <p className="u-lead">
          Rund drei Minuten. Deine ehrliche Meinung hilft mir, den Kurs besser zu machen. Und sie hilft anderen bei der
          Entscheidung, ob er zu ihnen passt.
        </p>
      </div>

      <h2 className="b-abschnitt">Deine Sterne</h2>
      <p className="u-hinweis">1 Stern heißt gar nicht, 5 Sterne heißen voll und ganz.</p>
      {STERNE.map((s) => (
        <fieldset key={s.id} className="b-gruppe" data-fehler={bei(s.id) && ""}>
          <legend className="b-frage">{s.frage}</legend>
          <div className="b-sterne">
            {FUENF.map((n) => (
              <label key={n} className="b-stern" data-an={(sterne[s.id] ?? 0) >= n ? "" : undefined}>
                <input type="radio" name={s.id} value={n} checked={sterne[s.id] === n} aria-label={`${n} von 5 Sternen`}
                  onChange={() => { setSterne((x) => ({ ...x, [s.id]: n })); geklaert(s.id); }} />
                {STERN}
              </label>
            ))}
          </div>
          {feldmeldung(s.id)}
        </fieldset>
      ))}

      <h2 className="b-abschnitt">In deinen Worten</h2>
      {TEXTE.map((t) => (
        <label key={t.id} className="b-gruppe" data-fehler={bei(t.id) && ""}>
          <span className="b-frage">{t.frage}{!t.pflicht && <small>freiwillig</small>}</span>
          {"hinweis" in t && <span className="b-hinweis">{t.hinweis}</span>}
          <textarea className="u-feld" maxLength={3000} placeholder={t.platzhalter} value={texte[t.id]} aria-invalid={bei(t.id) ? true : undefined}
            onChange={(e) => { setTexte((x) => ({ ...x, [t.id]: e.target.value })); geklaert(t.id); }} />
          {feldmeldung(t.id)}
        </label>
      ))}

      <h2 className="b-abschnitt">Auf meiner Webseite</h2>
      <fieldset className="b-gruppe" data-fehler={bei("freigabe") && ""}>
        <legend className="b-frage">Darf ich deine Bewertung auf meiner Webseite zeigen?</legend>
        <p className="b-hinweis">
          Ich zeige deine Worte so, wie du sie schreibst, höchstens gekürzt. Deine Antwort auf „Was kann ich besser machen?“
          zeige ich nie. Deine Zustimmung kannst du jederzeit per Mail an sabala@sabala-mentoring.com zurücknehmen.
        </p>
        <div className="u-kontakt">
          {FREIGABE_IDS.map((id) => (
            <label key={id} className="u-haken">
              <input type="radio" name="freigabe" value={id} checked={freigabe === id} onChange={() => { setFreigabe(id); geklaert("freigabe"); }} />
              <span>{FREIGABEN[id]}</span>
            </label>
          ))}
        </div>
        {feldmeldung("freigabe")}
      </fieldset>
      {freigabe && freigabe !== "nein" && (
        <label className="b-gruppe" data-fehler={bei("taetigkeit") && ""}>
          <span className="b-frage">Was machst du beruflich?<small>freiwillig</small></span>
          <span className="b-hinweis">Steht dann unter deiner Bewertung, zum Beispiel „Coach für Führungskräfte“.</span>
          <input className="u-feld" maxLength={80} value={person.taetigkeit} onChange={tippe("taetigkeit")} aria-invalid={bei("taetigkeit") ? true : undefined} />
          {feldmeldung("taetigkeit")}
        </label>
      )}

      <h2 className="b-abschnitt">Zu dir</h2>
      <p className="u-hinweis">Damit ich weiß, von wem die Bewertung kommt. Öffentlich steht nur, was du oben gewählt hast.</p>
      <div className="u-kontakt">
        {/* Unsichtbares Feld gegen Roboter, Menschen sehen und füllen es nicht */}
        <input type="text" name="fax" value={fax} onChange={(e) => setFax(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
        <label data-fehler={bei("vorname") && ""}>
          Vorname
          <input className="u-feld" name="vorname" autoComplete="given-name" required value={person.vorname} onChange={tippe("vorname")} aria-invalid={bei("vorname") ? true : undefined} />
          {feldmeldung("vorname")}
        </label>
        <label data-fehler={bei("nachname") && ""}>
          Nachname
          <input className="u-feld" name="nachname" autoComplete="family-name" required value={person.nachname} onChange={tippe("nachname")} aria-invalid={bei("nachname") ? true : undefined} />
          {feldmeldung("nachname")}
        </label>
        <label data-fehler={bei("email") && ""}>
          E-Mail-Adresse
          <input className="u-feld" name="email" type="email" inputMode="email" autoComplete="email" required value={person.email} onChange={tippe("email")} aria-invalid={bei("email") ? true : undefined} />
          {feldmeldung("email")}
        </label>
        <div data-fehler={bei("telefon") && ""}>
          <span className="u-beschriftung">Telefonnummer</span>
          <Telefon className="u-feld" huelleStil={{ marginTop: 6 }} onChange={(v) => { setPerson((p) => ({ ...p, telefon: v })); geklaert("telefon"); }}
            eingabe={bei("telefon") ? { "aria-invalid": true, "aria-describedby": "b-tel-fehler" } : undefined} />
          {feldmeldung("telefon", "b-tel-fehler")}
        </div>
      </div>

      <p className="u-klein b-klein">
        Ich speichere deine Angaben, um deine Bewertung auszuwerten und, wenn du zustimmst, zu zeigen. Mehr dazu in der{" "}
        <a href="/datenschutz" target="_blank" rel="noopener">Datenschutzerklärung</a>.
      </p>
      {meldung && <p className="u-fehlt" role="alert">{meldung}</p>}
      <button className="u-weiter b-senden" type="submit" disabled={senden}>
        <span>{senden ? "Wird gesendet …" : "Bewertung abschicken"}</span>
      </button>
    </form>
  );

  const danke = (
    <div className="u-intro">
      <p className="u-kicker">Angekommen</p>
      <h1 className="u-titel">Danke dir!</h1>
      <p className="u-lead">Deine Bewertung ist bei mir angekommen, und ich lese sie in Ruhe. Das hilft mir sehr.</p>
      <a className="u-knopf u-knopf-voll b-weiter" href="/akademie-hub">Zur KI-Akademie</a>
    </div>
  );

  return (
    <div className="u-raster" lang="de">
      <div className="u-spalte">
        <div className="u-spalte-innen">
          <header className="u-kopf u-start">
            <div className="u-kopf-zeile">
              <p className="u-marke">Kursbewertung</p>
            </div>
          </header>
          <section className="u-buehne">{fertig ? danke : formular}</section>
        </div>
      </div>
      {/* Ab 1100 px: Bild rechts, darunter steht es als Band über dem Formular */}
      <aside className="u-bildflaeche" aria-hidden="true">
        <div className="u-bildrahmen">
          <Image src={BILD.src} alt="" fill sizes="54vw" className="u-an" style={{ objectPosition: BILD.fokus }} priority />
          <div className="u-etikett">{ETIKETT}</div>
        </div>
      </aside>
    </div>
  );
}
