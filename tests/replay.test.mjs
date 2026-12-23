import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { pickRole, readRole, scoreRound } from '../src/assets/quiz-core.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const questions = read('../src/questions.json');
const pools = read('../src/pools.json');
const tool = fileURLToPath(new URL('../tools/round.mjs', import.meta.url));

function run(input, status = 0) {
  const child = spawnSync(process.execPath, [tool, ...input.split(' ')], { encoding: 'utf8' });
  assert.equal(child.status, status, input + ': ' + child.stderr);
  if (status === 0) return JSON.parse(child.stdout);
  assert.equal(child.stdout, '');
  assert.ok(child.stderr.trim());
}

test('six questions, every combination of answers and skips', () => {
  const round = questions.slice(0, 6);
  for (let n = 0; n < 5 ** 6; n++) {
    const answers = round.map((_, i) => Math.floor(n / 5 ** i) % 5);
    const votes = round.map((q, i) => q.options[answers[i]]?.[0]).filter(Boolean);
    const score = scoreRound(round, answers.map(i => i === 4 ? null : i));
    if (!votes.length) {
      assert.equal(score, null);
      continue;
    }
    const ranking = [...new Set(votes)].map(style => ({
      style, count: votes.filter(x => x === style).length, at: votes.lastIndexOf(style),
    })).sort((a, b) => b.count - a.count || b.at - a.at);
    assert.equal(score.answered, votes.length);
    assert.equal(score.style, ranking[0].style);
    assert.equal(score.tied, ranking[0].count === ranking[1]?.count);
    assert.deepEqual(score.counts, Object.fromEntries(ranking.map(r => [r.style, r.count])));
  }
});

test('every one of the 128 options reaches the full intended set of cards', () => {
  const seen = new Set();
  for (const question of questions) {
    question.options.forEach(([style], index) => {
      const cards = pools[style];
      cards.forEach((id, i) => {
        assert.equal(pickRole([question], [index], pools, () => (i + .5) / cards.length), id);
        seen.add(id);
      });
    });
  }
  assert.equal(seen.size, 427);
});

test('invitations require one unambiguous public sender', () => {
  const roles = { '0055': 'A', '0190': 'B' };
  const sender = query => readRole(new URLSearchParams(query), 'with', roles);
  for (const query of ['', 'with=', 'with=0190&with=0055', 'with=0000', 'with=constructor']) {
    assert.equal(sender(query), null);
  }
  assert.equal(sender('with=0055&lang=en'), '0055');
  assert.equal(sender('with=0190&with=0190'), '0190');
});

test('replay emits counts and links, never a guessed person', () => {
  const demo = run('demo');
  assert.deepEqual(demo.dinner, run('options q01'));
  assert.equal(demo.dinner.choices[0].candidates, 49);
  assert.deepEqual(run('score q01:A q03:B q02:-'), demo.next);
  assert.deepEqual(demo.next, { answered: 2, counts: { connect: 1, plan: 1 }, style: 'plan', tied: true, candidates: 95 });
  assert.equal(demo.swapped.style, 'connect');
  assert.equal(run('score q01:-').style, null);
  assert.equal(demo.links.archive, 'duo/v1/0055-0190/');
  const ordered = run('pair 0190 0055');
  assert.equal(ordered.result, 'duo/v2/?a=0190&b=0055');
  assert.equal(ordered.archive, demo.links.archive);
  assert.equal(run('pair 0005 2978').archive, null);
});

test('malformed commands reject the whole input without partial output', () => {
  for (const input of ['demo x', 'options q00', 'score', 'score q01:A q01:B',
    'score q01:A q02:B q03:- q04:A q05:B q06:C q07:D', 'score q00:C', 'score q01:4',
    'pair 0000 0005', 'pair 55 0190', 'pair 0055 0190 0055']) run(input, 2);
});
