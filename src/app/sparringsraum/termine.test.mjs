import test from 'node:test';
import assert from 'node:assert/strict';
import { naechsterSparringTermin } from './daten.ts';

test('Der nächste Sparring-Termin wechselt zum Beginn der Sitzung, deutsche Zeit', () => {
  assert.equal(naechsterSparringTermin(Date.parse('2026-12-14T10:00:00Z')), '15.01.2027');
  assert.equal(naechsterSparringTermin(Date.parse('2027-01-15T13:59:59Z')), '15.01.2027');
  assert.equal(naechsterSparringTermin(Date.parse('2027-01-15T14:00:00Z')), '29.01.2027');
  assert.equal(naechsterSparringTermin(Date.parse('2027-04-09T12:59:59Z')), '09.04.2027');
  assert.equal(naechsterSparringTermin(Date.parse('2027-04-09T13:00:00Z')), '23.04.2027');
});

test('Nach dem letzten bestätigten Termin wird kein Datum erfunden', () => {
  assert.equal(naechsterSparringTermin(Date.parse('2027-04-23T13:00:00Z')), 'Termine folgen');
});
