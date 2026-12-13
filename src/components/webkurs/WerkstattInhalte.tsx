import Image from "next/image";
import Link from "next/link";
import { FRAGEN, MITGABEN, RAHMEN, WEBKURS_PREIS_TEXT, WEBSITE_AUFGABEN } from "./daten";
import WerkstattGalerie from "./WerkstattGalerie";
import WerkstattSpirale from "./WerkstattSpirale";
import WerkstattAtelier from "./WerkstattAtelier";
import WerkstattMentor from "./WerkstattMentor";

export function WerkstattKurs() {
  return <>
    <WerkstattAtelier />

    <section className="ww-abschnitt ww-bildwelten" aria-labelledby="ww-bildwelten-titel">
      <div className="ww-innen">
        <div className="ww-bildwelten-kopf"><p className="ww-kicker">Bilder, Bewegung und Interaktion</p><h2 id="ww-bildwelten-titel">So bekommt deine<br /><em>Seite ihren Stil.</em></h2><p>Du lernst, eigene Bildwelten zu entwickeln und passende Effekte einzusetzen. Dieses Bildakkordeon zeigt eine Möglichkeit: ein Motiv wählen, den Raum öffnen, Inhalte entdecken.</p></div>
        <WerkstattGalerie />
      </div>
    </section>

    <section className="ww-abschnitt ww-fundament" aria-labelledby="ww-fundament-titel">
      <div className="ww-innen ww-fundament-innen"><header><p className="ww-kicker">Was deine Webseite leisten soll</p><h2 id="ww-fundament-titel">Verstanden werden.<br /><em>Anfragen ermöglichen.</em></h2><p>Im Kurs verbindest du Strategie, Gestaltung und Technik. Die passenden Tools und Skills bekommst du dazu.</p></header>
        <ol className="ww-aufgaben">{WEBSITE_AUFGABEN.map((aufgabe, i) => <li key={aufgabe.titel}><span className="ww-aufgabe-nummer" aria-hidden="true">0{i + 1}</span><div><p className="ww-aufgabe-frage">{aufgabe.frage}</p><h3>{aufgabe.titel}</h3><p>{aufgabe.text}</p><p className="ww-aufgabe-werkzeug">{aufgabe.werkzeug}</p></div></li>)}</ol>
      </div>
    </section>

    <section className="ww-archiv" id="mitgaben" aria-labelledby="ww-material-titel">
      <div className="ww-archiv-hintergrund" aria-hidden="true"><Image src="/akademie/webkurs/werkstatt/academy.png" alt="" fill sizes="100vw" /><div /></div>
      <div className="ww-innen"><header className="ww-archiv-kopf"><p className="ww-kicker">Im Kurs enthalten</p><h2 id="ww-material-titel">Damit baust du.<br /><em>Auch nach dem Kurs.</em></h2><p className="ww-material-intro">Du bekommst meine Werkzeuge und lernst, sie für deine eigene Webseite zu nutzen. Von der ersten Botschaft bis zur Prüfung vor dem Launch.</p></header>
        <div className="ww-mappen">{MITGABEN.map(([titel, text], i) => <details className={`ww-mappe ww-mappe-${i + 1}`} key={titel} open={i === 0}><summary><span className="ww-mappen-reiter">0{i + 1}</span><span className="ww-mappen-symbol" aria-hidden="true">{["✳", "</>", "Aa", "▷"][i]}</span><h3>{titel}</h3><span className="ww-mappen-oeffnen" aria-hidden="true">↗</span></summary><div className="ww-mappen-inhalt"><p>{text}</p></div></details>)}</div>
      </div>
    </section>

    <section className="ww-abschnitt ww-bibliothek-welt" aria-labelledby="ww-bibliothek-titel">
      <div className="ww-innen"><div className="ww-bibliothek-kopf"><p className="ww-kicker">Beispiele aus deiner Code-Bibliothek</p><h2 id="ww-bibliothek-titel">Fertige Bausteine.<br /><em>Deine Gestaltung.</em></h2><p>Du bekommst Sektionen und Animationen als Code. Im Kurs lernst du, Texte, Bilder, Farben und Bewegung an dein Angebot anzupassen.</p></div><WerkstattSpirale /></div>
    </section>

    <WerkstattMentor />

    <section className="ww-kurspass-welt" id="rahmen" aria-labelledby="ww-rahmen-titel">
      <div className="ww-pass-hintergrund" aria-hidden="true"><Image src="/akademie/webkurs/werkstatt/evening.png" alt="" fill sizes="100vw" /><div /></div>
      <div className="ww-kurspass"><header className="ww-pass-kopf"><p className="ww-kicker">Dein Live-Training im Überblick</p></header><div className="ww-pass-titel"><h2 id="ww-rahmen-titel">Deine Webseite bauen.<br /><em>Selbst weiterentwickeln.</em></h2></div>
        <div className="ww-pass-preis"><strong>{WEBKURS_PREIS_TEXT}</strong><p>netto je Platz, zzgl. MwSt.<br />Für Unternehmen und Selbständige.</p></div>
        <dl className="ww-pass-fakten">{RAHMEN.map(([titel, wert]) => <div key={titel}><dt>{titel}</dt><dd>{wert}</dd></div>)}</dl>
        <div className="ww-pass-mitgabe"><span aria-hidden="true">✳</span><p>Enthalten: Skills, Code-Bibliothek, Prompts, Vorlagen und alle Workshop-Aufzeichnungen.</p></div>
        <div className="ww-pass-voraussetzung"><h3>Das bringst du mit.</h3><p>Dein eigenes Webseitenprojekt, erste Erfahrung mit Claude Code und Zeit zum Weiterbauen zwischen den Terminen. Programmierkenntnisse brauchst du nicht.</p><p>Claude-Abo, Domain und Hosting kommen zum Kurspreis hinzu. Wir klären vor dem Start, was dein Projekt braucht.</p><Link className="ww-textlink" href="/akademie">Dein Einstieg in Claude Code <span aria-hidden="true">↗</span></Link></div>
        <footer className="ww-pass-abriss"><div><strong>Der Termin steht noch nicht fest.</strong><p>Die Warteliste ist unverbindlich.</p></div><a className="ww-knopf ww-knopf-gold" href="#warteliste">Auf die Warteliste <span aria-hidden="true">↗</span></a></footer>
      </div>
    </section>
  </>;
}

export function WerkstattFragen() {
  return <section className="ww-abschnitt ww-fragen ww-fragen-neu" id="fragen" aria-labelledby="ww-fragen-titel">
    <div className="ww-innen"><header className="ww-fragen-kopf"><span aria-hidden="true">?</span><div><p className="ww-kicker">Bevor du dich entscheidest</p><h2 id="ww-fragen-titel">Deine Fragen<br /><em>zum Kurs.</em></h2><p>Deine Frage fehlt? <a href="mailto:sabala@sabala-mentoring.com">Schreib mir ↗</a></p></div></header><div className="ww-fragen-liste">{FRAGEN.map(([frage, antwort], i) => <details key={frage}><summary><b>{String(i + 1).padStart(2, "0")}</b>{frage}<span aria-hidden="true">+</span></summary><p>{antwort}</p></details>)}</div></div>
    <div className="ww-schluss ww-innen"><p>Du möchtest deine eigene Webseite bauen?</p><a href="#warteliste">Erfahre, wann der Kurs startet. <span aria-hidden="true">↗</span></a><Link href="/akademie-hub">Alle Angebote der KI-Akademie ansehen</Link></div>
  </section>;
}
