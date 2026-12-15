import { EINBAU_CSS, paket } from "./daten";
import KopierKnopf from "./KopierKnopf";

/* Text mit `Code` in Backticks, wie in den Steckbriefen. */
export function MitCode({ text }: { text: string }) {
  return <>{text.split("`").map((teil, i) => (i % 2 ? <code key={i}>{teil}</code> : teil))}</>;
}

/* Das dunkle Band „So kommt ein Baustein in dein Projekt“. Mit `name` gibt es dazu den Auftrag für Claude Code. */
export default function Einbau({ name, titel, pakete = [] }: { name?: string; titel?: string; pakete?: string[] }) {
  const auftrag =
    name &&
    `Lade das Paket https://sabala-mentoring.com${paket(name)} herunter und entpacke es in mein Projekt, zum Beispiel nach src/. ` +
      `Bau dann den Baustein „${titel}“ auf meiner Seite ein und halte dich dabei an die Anleitung in LIESMICH.md. ` +
      `Übernimm meine Farben und Schriften in einer eigenen Datei unter stile/.`;
  return (
    <section id="einbau" className="cb-einbau">
      <div className="cb-innen">
        <p className="cb-kicker">In drei Schritten</p>
        <h2>So kommt ein Baustein in dein Projekt.</h2>
        <ol className="cb-schritte">
          <li className="cb-schritt">
            <b>1</b>
            <h3>Paket laden</h3>
            <p>Jeder Baustein kommt als kleines Paket: der Code, ein Beispiel mit allen Angaben, drei Stile und eine Anleitung.</p>
          </li>
          <li className="cb-schritt">
            <b>2</b>
            <h3>Drei Zeilen CSS</h3>
            <p>Trag sie in deine Haupt-CSS-Datei ein, genau in dieser Reihenfolge.</p>
            <div className="cb-code">
              <pre>{EINBAU_CSS}</pre>
              <KopierKnopf text={EINBAU_CSS} />
            </div>
          </li>
          <li className="cb-schritt">
            <b>3</b>
            <h3>Einsetzen</h3>
            <p>Setz den Baustein auf deine Seite. Im Beispiel stehen alle Angaben mit Mustertexten. Tausch sie gegen deine, fertig.</p>
          </li>
        </ol>
        {auftrag && (
          <div className="cb-auftrag">
            <div>
              <h3>Oder lass deine KI einbauen.</h3>
              <p>Kopier diesen Auftrag in Claude Code oder Codex. Sie lädt das Paket, liest die Anleitung und baut den Baustein in deine Seite ein.</p>
            </div>
            <KopierKnopf text={auftrag} wort="Auftrag kopieren" />
          </div>
        )}
        <p className="cb-voraussetzung">
          Du brauchst React 19 und Tailwind 4, zum Beispiel in Next.js.{" "}
          {name ? (pakete.length ? `Dazu braucht dieser Baustein: ${pakete.join(", ")}.` : "Weitere Pakete braucht dieser Baustein nicht.") : "Was ein Baustein darüber hinaus braucht, steht in seiner Anleitung."}
        </p>
      </div>
    </section>
  );
}
