/* Der Satz am Häkchen. Er ist der Beweis: Genau dieser Wortlaut wird mit Version, Zeit und IP gespeichert,
   wenn jemand zustimmt, und er steht noch einmal in der Bestätigungsmail.

   Text ändern = neue Nummer dazuschreiben und EINWILLIGUNG_VERSION hochzählen. Alte Einträge bleiben stehen:
   Wer die Seite noch offen hatte, schickt die Nummer mit, die er gesehen hat. */
export const EINWILLIGUNGEN: Record<number, string> = {
  2: "Ja, ich will den Sabala Newsletter: KI-Updates für mein Unternehmen, neue Kurse, Termine und Angebote. Abmelden geht jederzeit mit einem Klick.",
  // Englische Fassung von 2 für die Umfrage auf Englisch (/umfrage?lang=en). Der Newsletter selbst bleibt deutsch, darum steht es dabei.
  3: "Yes, I want the Sabala newsletter (in German): AI updates for my business, new courses, dates and offers. Unsubscribe anytime with one click.",
};
/** Die englische Fassung. Es gibt sie nur in der Umfrage, überall sonst gilt EINWILLIGUNG_VERSION. */
export const EINWILLIGUNG_EN = 3;
export const EINWILLIGUNG_VERSION = 2;
export const EINWILLIGUNG_TEXT = EINWILLIGUNGEN[EINWILLIGUNG_VERSION];
