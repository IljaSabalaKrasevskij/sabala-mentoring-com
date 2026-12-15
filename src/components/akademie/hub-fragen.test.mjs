import test from 'node:test';
import assert from 'node:assert/strict';
import { FRAGEN, teile, ohneLinks } from './hub-fragen.ts';

test('Links in den Akademie-Fragen sind sauber geschrieben und fallen im Text für Suchmaschinen weg', () => {
  assert.equal(ohneLinks('Die [Vorbereitung](/akademie/vorbereitung) hilft.'), 'Die Vorbereitung hilft.');
  for (const [frage, antwort] of FRAGEN) {
    assert.doesNotMatch(ohneLinks(antwort), /\[|\]\(/, frage);
    teile(antwort).forEach((t, i) => { if (i % 3 === 2) assert.match(t, /^(\/|https:\/\/)/, frage); });
  }
});
