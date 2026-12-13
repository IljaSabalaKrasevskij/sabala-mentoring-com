import test from 'node:test';
import assert from 'node:assert/strict';
import {COHORTS,sessionZeiten} from './cohorts.ts';
test('Veröffentlichte Kohorten haben Mittwochstermine und die richtigen Sommerzeitversätze',()=>{
 assert.equal(COHORTS.length,3);for(const k of COHORTS)for(const s of k.sessions)assert.equal(new Date(s.date+'T12:00:00Z').getUTCDay(),3);
 assert.equal(sessionZeiten(COHORTS[2].sessions[0]).start,'2027-03-24T10:00:00+01:00');assert.equal(sessionZeiten(COHORTS[2].sessions[1]).start,'2027-03-31T10:00:00+02:00');assert.equal(sessionZeiten(COHORTS[2].sessions[2]).start,'2027-04-07T17:00:00+02:00');
});
