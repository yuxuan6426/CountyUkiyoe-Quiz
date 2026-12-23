/** Inspect public questions, replay a score or compose local paths. No account, IO writes or network. */
import { readFileSync } from 'node:fs';
import { ROUND_SIZE, quizResultUrl, scoreRound } from '../src/assets/quiz-core.mjs';

const read = name => JSON.parse(readFileSync(new URL(`../src/${name}.json`, import.meta.url)));
const questions = new Map(read('questions').map(q => [q.id, q]));
const pools = read('pools');
const roles = new Set(Object.values(pools).flat());
const legacy = read('deck');
const base = new URL('https://example.invalid/');
const pathFor = (id, inviter = null) => quizResultUrl(base, 'v2', id, inviter).href.slice(base.href.length);

function check(condition, reason) {
  if (!condition) throw new Error(reason);
}

function question(id) {
  check(questions.has(id), 'Expected a question ID in q01..q32.');
  return questions.get(id);
}

function options(id) {
  const { scene, title, options } = question(id);
  return { id, scene, title, choices: options.map(([style, label], i) => ({
    letter: 'ABCD'[i], label, style, candidates: pools[style].length,
  })) };
}

function score(tokens) {
  check(tokens.length >= 1 && tokens.length <= ROUND_SIZE, 'Supply one to six ordered question:choice tokens.');
  const selected = [];
  const answers = [];
  for (const token of tokens) {
    const match = /^(q\d{2}):([A-D-])$/.exec(token);
    check(match, 'Use q01:A through q32:D or a dash for a skipped question.');
    const item = question(match[1]);
    check(!selected.includes(item), 'Each question may appear once in a round.');
    selected.push(item);
    answers.push(match[2] === '-' ? null : 'ABCD'.indexOf(match[2]));
  }
  const result = scoreRound(selected, answers);
  if (!result) return { answered: 0, counts: {}, style: null, tied: false, candidates: 0 };
  return { ...result, candidates: pools[result.style].length };
}

function pair(a, b) {
  check(roles.has(a) && roles.has(b), 'Expected two active four-digit public IDs in inviter, guest order.');
  const key = [a, b].sort().join('-');
  return {
    host: pathFor(a), guest: pathFor(b),
    invitation: `?with=${a}#quiz`,
    result: pathFor(b, a),
    archive: Object.hasOwn(legacy.pairs, key) ? `duo/${legacy.version}/${key}/` : null,
  };
}

function run([action, ...args]) {
  if (action === 'options' && args.length === 1) return options(args[0]);
  if (action === 'score') return score(args);
  if (action === 'pair' && args.length === 2) return pair(...args);
  if (action === 'demo' && !args.length) return {
    dinner: options('q01'), reunion: options('q03'),
    first: score(['q01:A']), next: score(['q01:A', 'q03:B']),
    swapped: score(['q03:B', 'q01:A']), links: pair('0055', '0190'),
  };
  throw new Error('Usage: node tools/round.mjs demo | options q01 | score q01:A q03:B | pair 0055 0190');
}

try {
  console.log(JSON.stringify(run(process.argv.slice(2)), null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
