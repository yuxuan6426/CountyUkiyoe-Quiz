import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readPair, restoreRound, pickRole } from '../src/assets/quiz-core.mjs';

const questions = JSON.parse(readFileSync(new URL('../src/questions.json', import.meta.url)));
const roles = { '0055': 'County Connector', '0190': 'Briefcase' };

test('conflicting senders or guests are ambiguous', () => {
  for (const query of ['a=0055&a=0190&b=0055', 'a=0055&b=0190&b=0000', 'a=0055&b=0190&b=']) {
    assert.equal(readPair(new URLSearchParams(query), roles), null);
  }
  assert.deepEqual(readPair(new URLSearchParams('a=0055&a=0055&b=0055'), roles), ['0055', '0055']);
});

test('a sparse round cannot restore a missing question as a blank slot', () => {
  const ids = questions.slice(0, 6).map(q => q.id);
  const byId = new Map(questions.map(q => [q.id, q]));
  const answers = Array(6);
  assert.deepEqual(restoreRound({ ids, answers }, byId).answers, Array(6).fill(null));
  delete ids[2];
  assert.equal(restoreRound({ ids, answers }, byId), null);
});

test('only integer option indices can cast votes', () => {
  for (const answer of ['0', false, true, 2.5, 'length', -1, null, [], {}]) {
    assert.equal(pickRole([questions[0]], [answer], { connect: ['0055'] }, () => 0), null);
  }
});
