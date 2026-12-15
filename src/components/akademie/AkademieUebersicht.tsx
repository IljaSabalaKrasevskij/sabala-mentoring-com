import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, BookOpen, Check, FileText, Globe2, MessageCircle, MoveUpRight, Plus, ShieldCheck, Workflow } from "lucide-react";
import AkademieBewegung from "./AkademieBewegung";
import FliegendeBibliothek from "./FliegendeBibliothek";
import AcademyNewsletter from "./AcademyNewsletter";
import TrainingFakten from "./TrainingFakten";
import { beratungFakten, secondBrainFakten, sparringsraumFakten, webkursFakten, type TrainingInfo } from "./training-fakten";
import { offeneLaeufe, formatShortDate, type Cohort } from "./cohorts";
import { naechsterSparringTermin } from "@/app/sparringsraum/daten";
import { UMFRAGE } from "@/components/umfrage/fragen";
import { ANGEBOT_ENDE, PREIS_SB, PREIS_WEB } from "@/app/special-offer-2026/angebot";
import "./akademie-uebersicht.css";
import "./akademie-raeume.css";

const WELT = "/akademie/webkurs/werkstatt";
// Nur im Serverbaum aufgerufen; ISR wertet die Fristen stündlich neu aus.
function fristen(jetzt = Date.now()) {
  return { aktion: jetzt < ANGEBOT_ENDE, umfrage: jetzt < Date.parse("2027-01-18T00:00:00+01:00") };
}
const SCHRITTE = [
  { titel: "Die Aufgabe klären", text: "Was soll entstehen? Für wen? Woran erkennst du ein gutes Ergebnis?" },
  { titel: "Kontext geben", text: "Die KI bekommt dein Wissen, passende Beispiele und klare Grenzen." },
  { titel: "Ergebnisse prüfen", text: "Quellen, Qualität und sensible Daten bewusst beurteilen." },
  { titel: "Im Alltag anwenden", text: "Aus einem Versuch wird ein Ablauf, den du selbst weiterentwickelst." },
];
const WEGE = [
  { ziel: "#second-brain", name: "Mit Claude Code starten", kurs: "Claude Code Kickstarter", hinweis: "Mit Second-Brain-Einrichtung", Icon: BookOpen, bild: "/akademie/ki-library-bg.jpg" },
  { ziel: "#webseiten-kurs", name: "Meine eigene Webseite bauen", kurs: "Webseiten-Kurs", hinweis: "Mit erster Claude-Code-Erfahrung", Icon: Globe2, bild: `${WELT}/closed.png` },
  { ziel: "#sparringsraum", name: "Mit meinem Projekt weiterkommen", kurs: "KI-Sparringsraum", hinweis: "Wenn du KI schon anwendest", Icon: Workflow, bild: "/sparringsraum/idee.jpg" },
  { ziel: "#persoenlich", name: "Eine konkrete Frage klären", kurs: "Persönliche Beratung", hinweis: "Für jedes Erfahrungsniveau", Icon: MessageCircle, bild: "/hero/ilja-default.png" },
];

function Knopf({ href, children, zweit = false }: { href: string; children: React.ReactNode; zweit?: boolean }) {
  return <Link className={zweit ? "ak-link" : "ak-knopf"} href={href}>{children}<ArrowUpRight aria-hidden size={22} /></Link>;
}

function KursFuss({ info, href, cta, notiz }: { info: TrainingInfo; href: string; cta: string; notiz?: string }) {
  return <div className="ak-kursfuss ak-innen">
    <TrainingFakten angebot={info} />
    <div className="ak-abschluss"><Knopf href={href}>{cta}</Knopf>{notiz && <p>{notiz}</p>}</div>
  </div>;
}

function Reise() {
  return <div className="ak-reise">
    <div className="ak-raum" aria-hidden="true"><div className="ak-raum-fest">
      <div className="ak-raum-bild"><Image src="/akademie/bibliothek-raum-2026.webp" alt="" fill priority sizes="100vw" /></div>
      <div className="ak-raum-mitte"><Image src="/akademie/bibliothek-raum-2026.webp" alt="" fill sizes="100vw" /></div>
      <div className="ak-raum-vorne"><Image src="/akademie/bibliothek-raum-2026.webp" alt="" fill sizes="100vw" /></div>
      <div className="ak-raum-staub"><i /><i /><i /><i /><i /></div>
      <div className="ak-raum-schatten" />
      <svg className="ak-reiselinie" viewBox="0 0 900 700" preserveAspectRatio="none"><path d="M880 15C530 10 900 310 560 330S310 630 80 680" /></svg>
    </div></div>
    <section className="ak-hero ak-innen" aria-labelledby="ak-titel">
      <div className="ak-hero-raster">
      <div className="ak-hero-text">
        <p className="ak-kicker">Sabala KI-Akademie · Live lernen</p>
        <h1 id="ak-titel">KI verstehen.<br /><em>Deine Ideen<br />selbst umsetzen.</em></h1>
        <p className="ak-lead">Du willst mit KI etwas Eigenes schaffen. Hier lernst du live, dein Wissen zu nutzen, Webseiten zu bauen und Projekte umzusetzen.</p>
        <p className="ak-format">Für Selbständige und Teams.<br />An deiner Aufgabe. Persönlich begleitet.</p>
        <div className="ak-aktionen"><Knopf href="#einstieg">Deinen Einstieg finden</Knopf><Knopf href="#termine" zweit>Kurse und Termine</Knopf></div>
      </div>
      <FliegendeBibliothek />
      </div>
      <div className="ak-hero-fuss"><span>Willkommen in deiner KI-Werkstatt.</span><a data-ak-ruhe href="?bewegung=aus#top">Ohne Bewegung ansehen</a><a href="#kompetenz">Was du hier lernst <ArrowDown size={20} aria-hidden /></a></div>
    </section>
    <section id="kompetenz" className="ak-kompetenz ak-innen" aria-labelledby="ak-kompetenz-titel">
      <div className="ak-kompetenz-text">
        <p className="ak-kicker">Was KI-Kompetenz für dich bedeutet</p>
        <h2 id="ak-kompetenz-titel">Du gibst<br /> <em>die Richtung vor.</em></h2>
        <p className="ak-lead">Ein gutes Ergebnis beginnt mit deinem Urteil. Du lernst, eine Aufgabe mit KI zu lösen und zu erkennen, ob die Lösung wirklich passt.</p>
        <ol className="ak-schritte">{SCHRITTE.map((s, i) => <li key={s.titel}><span className="ak-schritt-nr" aria-hidden>0{i + 1}</span><div><h3>{s.titel}</h3><p>{s.text}</p></div></li>)}</ol>
        <p className="ak-kompetenz-notiz"><ShieldCheck size={24} aria-hidden />Du entscheidest, welche Daten und Ergebnisse du weitergibst.</p>
      </div>
      <aside className="ak-denkprobe" aria-label="Beispiel für die Arbeit mit KI"><p className="ak-kicker">Zum Beispiel: deine Webseite</p><p className="ak-denkprobe-frage">„Bau mir<br /><em>eine Webseite.“</em></p><ArrowDown aria-hidden size={30} /><p className="ak-denkprobe-antwort">Für wen ist sie?<br />Was soll sie bewirken?<br />Woran prüfen wir das?</p><p>Du lernst, die richtigen Fragen zu stellen. So bekommt die KI eine Richtung, die zu dir passt.</p></aside>
    </section>
  </div>;
}

function Einstieg() {
  return <section id="einstieg" className="ak-einstieg ak-innen" aria-labelledby="ak-einstieg-titel">
    <div className="ak-sektionskopf"><p className="ak-kicker">Dein nächster Schritt</p><h2 id="ak-einstieg-titel">Was willst du<br /><em>als Nächstes können?</em></h2><p>Wähle dein Vorhaben. Du siehst direkt, was du mitbringen solltest.</p></div>
    <div className="ak-wege">{WEGE.map(({ ziel, name, kurs, hinweis, Icon, bild }, i) => <Link href={ziel} key={ziel} className="ak-weg">
      <span className="ak-weg-nr" aria-hidden>0{i + 1}</span><Icon className="ak-weg-icon" size={32} strokeWidth={1.3} aria-hidden />
      <div><h3>{name}</h3><p>{kurs} <span>· {hinweis}</span></p></div>
      <div className="ak-weg-bild" aria-hidden><Image src={bild} alt="" fill sizes="180px" /></div><ArrowUpRight className="ak-weg-pfeil" size={30} aria-hidden />
    </Link>)}</div>
    <p className="ak-einstieg-hilfe">Noch unsicher? <Link href="/beratung">In einer persönlichen Stunde klären wir deinen Einstieg.<ArrowUpRight size={20} aria-hidden /></Link></p>
  </section>;
}

function SecondBrain({ lauf }: { lauf?: Cohort }) {
  return <section id="second-brain" className="ak-angebot ak-second" aria-labelledby="ak-second-titel">
    <div className="ak-bildszene" data-ak-tiefe>
      <div className="ak-hintergrund" aria-hidden><Image src="/akademie/ki-library-bg.jpg" alt="" fill sizes="100vw" /><div /></div>
      <div className="ak-innen ak-szene-innen"><div className="ak-szene-text"><p className="ak-kicker">01 / Claude Code Kickstarter</p><h2 id="ak-second-titel">Dein Start.<br /><em>Dein Wissen.<br />Dein erstes Projekt.</em></h2><p className="ak-kursuntertitel">+ Second-Brain-Einrichtung</p><p className="ak-lead">Du willst mit Claude Code arbeiten, aber Setup, Dateien und Werkzeuge sind noch ungeordnet. Wir richten sie gemeinsam ein und verbinden dein Wissen mit deiner Arbeit.</p><p>Du gehst mit einem eingerichteten Wissenssystem, passenden Skills und den ersten Schritten an deinem eigenen Projekt weiter.</p><Knopf href="/akademie" zweit>Den Kickstarter entdecken</Knopf></div>
        <div className="ak-wissensraum" aria-hidden data-ak-neigen><div className="ak-wissenskreis" /><span className="ak-wissenskarte ak-wk-eins"><FileText />Deine Projekte</span><span className="ak-wissenskarte ak-wk-zwei"><BookOpen />Dein Wissen</span><span className="ak-wissenskarte ak-wk-drei"><Workflow />Deine Skills</span><div className="ak-wissenskern"><span>Verbundener Kontext</span><strong>Second<br /><em>Brain.</em></strong></div></div>
      </div>
    </div>
    <KursFuss info={secondBrainFakten(lauf)} href="/akademie" cta="Inhalte und Termine ansehen" notiz="2 Workshops zum Mitmachen. Danach eine Fragestunde für dein Setup und deine nächsten Schritte." />
  </section>;
}

function WebseitenKurs() {
  return <section id="webseiten-kurs" className="ak-angebot ak-web" aria-labelledby="ak-web-titel">
    <div className="ak-innen ak-web-einstieg"><p className="ak-kicker">02 / Webseiten bauen mit Claude Code</p><h2 id="ak-web-titel">Deine Idee wird<br /><em>deine Webseite.</em></h2><p className="ak-lead">Du willst deine eigene Seite gestalten und selbst ändern können. Im Live-Kurs baust du sie Schritt für Schritt: von deiner Zielgruppe bis zum Launch und Hosting.</p></div>
    <div className="ak-web-welt" data-ak-tiefe data-ak-neigen>
      <div className="ak-hintergrund" aria-hidden><Image src={`${WELT}/inside.png`} alt="" fill sizes="100vw" /><div /></div>
      <div className="ak-innen ak-web-werkbank">
        <div className="ak-web-botschaft"><p className="ak-kicker">Die Werkstatt für deine eigene Seite</p><p className="ak-grosser-satz">Du baust.<br />Du verstehst.<br /><em>Du veröffentlichst.</em></p><Knopf href="/akademie/webseiten-mit-claude-code">Den Webseiten-Kurs ansehen</Knopf></div>
        <div className="ak-browser-objekt" aria-hidden>
          <div className="ak-browser-code"><span>&lt;deine-idee&gt;</span><i /><i /><i /><span>&lt;/deine-webseite&gt;</span></div>
          <div className="ak-browser-design"><span>Deine Bildwelt</span><Image src="/akademie/webkurs/holo/bildwelt.png" alt="" fill sizes="(max-width: 760px) 80vw, 440px" /></div>
          <div className="ak-browser-seite"><div className="ak-browser-leiste"><i /><i /><i /><span>Deine Webseite</span></div><div className="ak-browser-inhalt"><Image src={`${WELT}/closed.png`} alt="" fill sizes="(max-width: 760px) 80vw, 500px" /><div /><p>Deine Idee.<br /><em>Dein eigener Auftritt.</em></p><span>Entdecken ↗</span></div><div className="ak-browser-unten"><span>Dein Angebot</span><span>Deine Geschichte</span><span>Kontakt</span></div></div>
        </div>
      </div>
    </div>
    <div className="ak-innen ak-web-inhalt"><p>Du bekommst Skills, Code für Sektionen und Animationen, Vorlagen und Aufzeichnungen. Du lernst auch, was hinter der Gestaltung steckt:</p><ul>{["Zielgruppe & Conversion", "Texte, Bilder & Bewegung", "Formulare & E-Mail-Abläufe", "Hosting & Sicherheitsgrundlagen", "SEO & KI-Suche (GEO)"].map(t => <li key={t}><Check size={20} aria-hidden />{t}</li>)}</ul></div>
    <KursFuss info={webkursFakten} href="/akademie/webseiten-mit-claude-code" cta="Kurs entdecken & Warteliste" notiz="Du arbeitest an deiner eigenen Unternehmenswebseite oder Landingpage." />
  </section>;
}

function Sparringsraum({ termin }: { termin: string }) {
  return <section id="sparringsraum" className="ak-angebot ak-sparring" aria-labelledby="ak-sparring-titel">
    <div className="ak-innen ak-werkbank">
      <div><p className="ak-kicker">03 / KI-Sparringsraum</p><h2 id="ak-sparring-titel">Hier geht<br /><em>dein Projekt weiter.</em></h2><p className="ak-lead">Du hast schon angefangen. Jetzt hakt es an einer Stelle. Bring deine Frage mit: Wir schauen auf echte Fälle, probieren Werkzeuge aus und arbeiten am nächsten Schritt.</p><p className="ak-werkzeuge">Claude Code oder Codex.<br /><strong>Dein Werkzeug ist willkommen.</strong></p><Knopf href="/sparringsraum" zweit>Den Sparringsraum kennenlernen</Knopf></div>
      <div className="ak-projekt-tisch" data-ak-neigen><div className="ak-tisch-raster" aria-hidden /><figure className="ak-projekt-bild ak-projekt-hinten"><Image src="/akademie/mailprogramm/rundmail.jpg" alt="Einblick in Iljas selbst entwickeltes Mailprogramm" width={900} height={650} sizes="(max-width: 760px) 75vw, 430px" /><figcaption>Eine eigene Anwendung</figcaption></figure><figure className="ak-projekt-bild ak-projekt-vorn"><Image src="/akademie/cockpit/wochenplan.webp" alt="Wochenplan im Social Media Cockpit von Sabala" width={900} height={650} sizes="(max-width: 760px) 80vw, 500px" /><figcaption>Ein Ablauf für deinen Alltag</figcaption></figure><span className="ak-tisch-notiz"><MessageCircle aria-hidden />Was brauchst du<br />für den nächsten Schritt?</span></div>
    </div>
    <KursFuss info={sparringsraumFakten(termin)} href="/sparringsraum" cta="Ablauf, Termine & Teilnahme" notiz="Du kannst deinen Fall zeigen, Fragen stellen oder mitlernen." />
  </section>;
}

function Lernen() {
  return <section className="ak-lernen" aria-labelledby="ak-lernen-titel" data-ak-tiefe>
    <div className="ak-hintergrund" aria-hidden><Image src="/hero/ilja-default.png" alt="" fill sizes="100vw" /><div /></div>
    <div className="ak-innen"><div className="ak-lernen-text"><p className="ak-kicker">So lernst du hier</p><h2 id="ak-lernen-titel">Selbst bauen.<br /><em>Gemeinsam weiterdenken.</em></h2><p className="ak-lead">Ich zeige dir, wie ich selbst mit KI arbeite. Du probierst es an deiner Aufgabe aus. Wir prüfen das Ergebnis und klären, wo du festhängst.</p><p>Ich bin Ilja, zertifizierter digitaler Trainer und KI-Dozent. In den Trainings geht es darum, dass du deine nächsten Schritte selbst gehen kannst.</p><Knopf href="/ueber-mich" zweit>Mehr über meine Arbeit</Knopf></div><ol className="ak-lernfolge"><li><span>01</span>Vormachen</li><li><span>02</span>Selbst ausprobieren</li><li><span>03</span>Gemeinsam prüfen</li></ol></div>
  </section>;
}

function Persoenlich() {
  return <section id="persoenlich" className="ak-persoenlich ak-innen" aria-labelledby="ak-persoenlich-titel"><p className="ak-kicker">Deine Frage. Dein Team.</p><h2 id="ak-persoenlich-titel">Manches braucht<br /><em>einen eigenen Raum.</em></h2>
    <div className="ak-hilfe-raster"><article className="ak-einzel"><MessageCircle size={34} strokeWidth={1.3} aria-hidden /><h3>Eine Stunde.<br />Dein Anliegen.</h3><p>Du willst eine Entscheidung treffen, einen Ablauf verstehen oder eine konkrete Hürde lösen. Wir arbeiten zu zweit an deinem Bildschirm.</p><TrainingFakten angebot={beratungFakten} kompakt /><Knopf href="/beratung">Deine Beratungsstunde ansehen</Knopf></article>
      <article className="ak-team"><div className="ak-team-bild" aria-hidden><Image src={`${WELT}/evening.png`} alt="" fill sizes="(max-width: 900px) 100vw, 600px" /></div><div className="ak-team-zeichnung" aria-hidden><span>Eure Aufgabe</span><Workflow size={76} strokeWidth={.8} /><span>Euer Weg</span></div><p className="ak-kicker">Für Unternehmen</p><h3>KI, die zu<br /><em>eurer Arbeit passt.</em></h3><p>Euer Team soll KI sinnvoll einsetzen? Wir klären eure Aufgaben, den Erfahrungsstand und das passende Training.</p><p>Inhalte, Gruppengröße, Dauer und Preis vereinbaren wir passend zu eurem Bedarf.</p><Knopf href="/#anfrage-team">Teamtraining anfragen</Knopf></article></div>
  </section>;
}

function Termine({ sparringTermin }: { sparringTermin: string }) {
  const laeufe = offeneLaeufe();
  const { aktion, umfrage } = fristen();
  const sparringDatum = /^\d{2}\.\d{2}\.\d{4}$/.test(sparringTermin) ? sparringTermin.split(".").reverse().join("-") : null;
  const termine = [
    ...laeufe.map(lauf => ({ datum: lauf.start, titel: "Claude Code Kickstarter", text: `Neuer Kurs · ${lauf.status === "ausgebucht" ? "Ausgebucht" : `maximal ${lauf.capacity} Teilnehmer`}`, href: "/akademie#termine" })),
    ...(sparringDatum ? [{ datum: sparringDatum, titel: "KI-Sparringsraum", text: "Nächster Termin · zweimal monatlich", href: "/sparringsraum" }] : []),
  ].sort((a, b) => a.datum.localeCompare(b.datum));
  return <><section id="termine" className="ak-termine" aria-labelledby="ak-termine-titel"><div className="ak-innen"><div className="ak-sektionskopf"><p className="ak-kicker">Dein Kalender</p><h2 id="ak-termine-titel">Wann geht’s<br /><em>für dich los?</em></h2><p>Alle Live-Termine finden online statt. Die Uhrzeiten gelten für Deutschland.</p></div>
    <div className="ak-terminliste">{termine.map(t => <Link key={`${t.datum}-${t.href}`} href={t.href}><time dateTime={t.datum}>{formatShortDate(t.datum)}</time><span><strong>{t.titel}</strong><span>{t.text}</span></span><ArrowUpRight aria-hidden /></Link>)}<Link href="/akademie/webseiten-mit-claude-code"><span className="ak-termin-datum">Termin folgt</span><span><strong>Webseiten-Kurs</strong><span>6 Wochen · Warteliste geöffnet</span></span><ArrowUpRight aria-hidden /></Link>{!sparringDatum && <Link href="/sparringsraum"><span className="ak-termin-datum">Termine folgen</span><span><strong>KI-Sparringsraum</strong><span>Zweimal monatlich · weitere Termine auf der Angebotsseite</span></span><ArrowUpRight aria-hidden /></Link>}</div>
    {aktion && <aside className="ak-aktion"><div><p className="ak-kicker">Gutscheinaktion bis 31.12.2026</p><h3>Jetzt für 2027 planen.</h3><p>Claude Code Kickstarter: {PREIS_SB} €. Webseiten-Kurs: {PREIS_WEB} €. Jeweils netto zzgl. MwSt. Bedingungen und verfügbare Gutscheine findest du im Angebot.</p></div><Knopf href="/special-offer-2026">Gutscheine ansehen</Knopf></aside>}
    </div></section>
    {/* Umfrage an der Stelle des abgesagten Workshops (Ilja, 15.12.2026). Verschwindet mit dem Ende der Umfrage. */}
    {umfrage && <section id="umfrage" className="ak-saison-abschnitt" aria-labelledby="ak-umfrage-titel"><div className="ak-innen ak-saison">
      <div className="ak-saison-bild" style={{ aspectRatio: "4 / 5", width: "100%", maxWidth: 440, justifySelf: "center" }}><Image src={UMFRAGE.bilder.start} alt="Ilja Krasevskij" fill sizes="(max-width: 900px) 100vw, 440px" style={{ objectPosition: "50% 22%" }} /><span>Gewinnspiel bis 17.1.2027</span></div>
      <div className="ak-saison-text"><p className="ak-kicker">Umfrage · rund 5 Minuten</p><h2 id="ak-umfrage-titel">Gewinne einen Gutschein<br /><em>für die KI-Akademie.</em></h2><p>Erzähl mir, wie du KI im Business nutzt und was du 2027 lernen willst. Unter allen, die mitmachen, verlose ich drei Gutscheine, einlösbar in allen meinen KI-Trainings.</p>
        <ol className="flex items-end gap-8" style={{ marginTop: 30 }}>{UMFRAGE.gewinnspiel.preise.map((wert, i) => <li key={wert} className="grid gap-1"><b className="font-serif font-normal leading-none" style={{ fontSize: i ? 34 : 46, color: "var(--ak-gold)" }}>{wert} €</b><span className="text-[16px]" style={{ color: "var(--ak-muted)" }}>{i + 1}. Preis</span></li>)}</ol>
        <Knopf href="/umfrage?von=akademie">Zur Umfrage</Knopf></div>
    </div></section>}
  </>;
}

function Fragen() {
  const fragen = [
    ["Welches Angebot passt zu meinem Vorwissen?", <>Du startest mit Claude Code? Der <Link href="/akademie">Kickstarter mit Second-Brain-Einrichtung</Link> führt dich durch Setup und erste Projekte. Für den Webseiten-Kurs bringst du erste Claude-Code-Erfahrung mit. Im Sparringsraum arbeitest du an einem laufenden Projekt. Bei einer einzelnen Frage passt die Beratungsstunde.</>],
    ["Muss ich programmieren können?", <>Für den Kickstarter und den Webseiten-Kurs brauchst du keine Programmierkenntnisse. Du solltest bereit sein, selbst auszuprobieren und dein Ergebnis zu prüfen. Im Kickstarter gehen wir auch die ersten Schritte mit dem Terminal durch.</>],
    ["Wie viel Zeit sollte ich einplanen?", <>Der Kickstarter hat zwei Workshops à drei Stunden und eine einstündige Fragestunde innerhalb von zwei Wochen. Der Webseiten-Kurs läuft sechs Wochen mit Workshops, Fragestunden und einer Einzelstunde. Plane zusätzlich Zeit für dein eigenes Projekt ein. Der Aufwand hängt davon ab, was du bauen willst.</>],
    ["Brauche ich eigene Software-Abos?", <>Ja, abhängig vom Angebot. Für die Claude-Code-Kurse brauchst du einen geeigneten Claude-Zugang. Eigene Software-Abos, API-Verbrauch und Hosting sind zusätzlich zum Kurspreis zu bezahlen. Die <Link href="/akademie/vorbereitung">Vorbereitung zum Kickstarter</Link> verlinkt die aktuellen Zugangsmöglichkeiten.</>],
    ["Was, wenn ich einen Live-Termin verpasse?", <>Plane im Kickstarter beide Workshops fest ein: Wir richten dein System gemeinsam ein. Dieser Kurs ist kein Aufzeichnungsprodukt. Beim Webseiten-Kurs und im Sparringsraum gehören Aufzeichnungen dazu. Die genauen Leistungen stehen auf der jeweiligen Angebotsseite.</>],
    ["Kann ich auch mit Codex teilnehmen?", <>Im KI-Sparringsraum sind Claude Code und Codex willkommen. Der Kickstarter und der Webseiten-Kurs arbeiten gezielt mit Claude Code. In einer persönlichen Beratung klären wir, was zu deiner Aufgabe passt.</>],
  ];
  return <section id="fragen" className="ak-fragen ak-innen" aria-labelledby="ak-fragen-titel"><div className="ak-fragen-kopf"><p className="ak-kicker">Vor deinem Einstieg</p><h2 id="ak-fragen-titel">Was du<br /><em>wissen möchtest.</em></h2><p>Damit du das Angebot wählst, das zu deiner Aufgabe und deinem Alltag passt.</p><Knopf href="mailto:sabala@sabala-mentoring.com" zweit>Eine andere Frage stellen</Knopf></div><div className="ak-fragen-liste">{fragen.map(([frage, antwort], i) => <details key={i}><summary><span>{frage}</span><Plus size={24} aria-hidden /></summary><div className="ak-fragen-antwort">{antwort}</div></details>)}</div></section>;
}

function Entdecken() {
  const { umfrage } = fristen();
  return <section id="entdecken" className="ak-entdecken" aria-labelledby="ak-entdecken-titel"><div className="ak-innen ak-weiterlernen"><div><p className="ak-kicker">Die Bibliothek bleibt offen</p><h2 id="ak-entdecken-titel">Nimm dir<br /><em>eine Idee mit.</em></h2><p>Anleitungen, Materialien und Einblicke, mit denen du direkt selbst anfangen kannst.</p></div><div><Link href="/ressourcen"><BookOpen size={28} aria-hidden /><span><strong>Kostenlose Ressourcen</strong><span>Materialien für deine eigene Arbeit mit KI</span></span><MoveUpRight aria-hidden /></Link><Link href="/blog"><FileText size={28} aria-hidden /><span><strong>Lesen und ausprobieren</strong><span>Anleitungen und Einblicke aus der Praxis</span></span><MoveUpRight aria-hidden /></Link>{umfrage && <Link href="/umfrage"><MessageCircle size={28} aria-hidden /><span><strong>Was willst du 2027 lernen?</strong><span>Forschungsumfrage · ca. 5 Minuten · Gewinnspiel bis 17.01.2027</span></span><MoveUpRight aria-hidden /></Link>}</div></div></section>;
}

export default function AkademieUebersicht({ lauf }: { lauf?: Cohort }) {
  const sparringTermin = naechsterSparringTermin();
  return <AkademieBewegung><a className="ak-sprung" href="#einstieg">Direkt zur Kursauswahl</a><Reise /><Einstieg /><SecondBrain lauf={lauf} /><WebseitenKurs /><Sparringsraum termin={sparringTermin} /><Lernen /><Persoenlich /><Termine sparringTermin={sparringTermin} /><Fragen /><Entdecken /><AcademyNewsletter /></AkademieBewegung>;
}
