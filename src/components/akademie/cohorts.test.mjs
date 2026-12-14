import test from 'node:test';
import assert from 'node:assert/strict';
import {COHORTS,sessionZeiten,aktuellerLauf} from './cohorts.ts';
test('Veröffentlichte Kohorten haben Mittwochstermine und die richtigen Sommerzeitversätze',()=>{
 assert.equal(COHORTS.length,3);for(const k of COHORTS)for(const s of k.sessions)assert.equal(new Date(s.date+'T12:00:00Z').getUTCDay(),3);
 assert.equal(sessionZeiten(COHORTS[2].sessions[0]).start,'2027-03-24T10:00:00+01:00');assert.equal(sessionZeiten(COHORTS[2].sessions[1]).start,'2027-03-31T10:00:00+02:00');assert.equal(sessionZeiten(COHORTS[2].sessions[2]).start,'2027-04-07T17:00:00+02:00');
});
test('Die angekündigten Second-Brain-Kurse haben sieben Stunden auf drei Termine verteilt',()=>{
 for(const lauf of COHORTS){
  const stunden=lauf.sessions.map(s=>{const t=sessionZeiten(s);return (Date.parse(t.ende)-Date.parse(t.start))/3600000;});
  assert.deepEqual(stunden,[3,3,1]);
 }
});
test('Die Übersicht zeigt nach Kursbeginn den nächsten bestätigten Lauf',()=>{
 assert.equal(aktuellerLauf(Date.parse('2027-01-13T08:59:59Z')).id,'second-brain-2027-01-13');
 assert.equal(aktuellerLauf(Date.parse('2027-01-13T09:00:00Z')).id,'second-brain-2027-02-24');
 assert.equal(aktuellerLauf(Date.parse('2027-04-01T00:00:00Z')),undefined);
});
