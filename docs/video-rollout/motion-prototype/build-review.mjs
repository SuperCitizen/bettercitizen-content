import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = '/Users/chris/Repos/mine/SuperCitizen/bettercitizen-content';
const require = createRequire(join(repo, 'package.json'));
const YAML = require('yaml');
const pack = join(repo, 'packs/the-american-home');

const meta = [
  ['01', '01-land-and-the-frontier', 379, 6, '2:53', [
    'The three views share one scene: a sentence and a point each, no key line each.',
    'The key line "The counts are established. What they mean is argued." is my compression of the lesson, not its wording.',
  ]],
  ['02', '02-cities-boarders-and-wages', 411, 5, '2:58', [
    'Stop q1 asks about a 12-year-old newsboy. The video gives the age-10 rule but shows no child example.',
    'The closing key line is the lesson\'s neutral framing of building codes; check it does not read as taking the family-strategy side.',
  ]],
  ['03', '03-the-mortgage-and-the-new-deal', 389, 5, '2:59', [
    'The key line "The rescue and the red maps came out of the same effort" is mine, not the lesson\'s.',
    'The three readings of the maps get one sentence each, with a point but no key line.',
  ]],
  ['04', '04-the-postwar-boom', 408, 6, '3:00', [
    'Exclusion gets its own scene and then one of the three views; policy and circumstance get one sentence each.',
    'The Shelley case is cut to one sentence.',
  ]],
  ['05', '05-two-earners-and-two-crashes', 399, 5, '2:59', [
    'Tightest script: five perspectives across two debates, one sentence each.',
    'The third crash explanation says "a global saving glut was an essential cause"; the dissent\'s own phrase is "global imbalances".',
    'The savings and loan collapse is only named in the hand-off.',
  ]],
  ['06', '06-the-shortage-today', 382, 6, '2:51', [
    'Stop q2 turns on the comparison being "approximate"; the video says so without explaining why.',
    'Household formation, marriage age and births are left to the lesson.',
  ]],
  ['07', '07-what-policy-could-do', 357, 5, '2:43', [
    'The four positions are given as what each "starts with" plus its concession, from the lesson\'s checkpoint answer, not each position\'s full case.',
  ]],
  ['intro', '_intro', 197, 4, '1:28', [
    'Seven lessons are split across two scenes so no scene has more than four points.',
    'The opening figures (2.4 and 3.5 years of income) come from the lessons, not pack.yaml.',
  ]],
];

const videos = meta.map(([id, file, words, scenes, runs, flags]) => {
  const script = readFileSync(join(pack, 'videos', file + '.md'), 'utf8').replace(/^---[\s\S]*?---\s*/, '');
  let title = 'The American Home';
  const questions = {};
  if (id !== 'intro') {
    const lesson = readFileSync(join(pack, 'lessons', file + '.mdx'), 'utf8');
    title = YAML.parse(lesson.split('---')[1]).title;
    const a = YAML.parse(readFileSync(join(pack, 'assessments', file + '.yaml'), 'utf8'));
    for (const q of a.questions) {
      if (q.kind !== 'multiple-choice') continue;
      questions[q.id] = { text: q.text, answer: q.choices.find((c) => c.id === q.correct_choice_id).text };
    }
  }
  const audio = {};
  for (const l of script.split('\n')) {
    const s = l.trim();
    if (!s || s.startsWith('## ') || s.startsWith('- ') || s.startsWith('[') || s.startsWith('<!--')) continue;
    const key = s.startsWith('> '), text = key ? s.slice(2) : s;
    const f = createHash('sha1').update((key ? 'k:' : 'n:') + text).digest('hex').slice(0, 16);
    const path = join(here, 'audio', f + '.mp3');
    if (existsSync(path)) audio[(key ? 'k:' : 'n:') + text] = { f, s: Math.round(statSync(path).size * 8 / 64000 * 100) / 100 };
  }
  return { id, file: file + '.md', title, words, scenes, runs, flags, script, questions, audio };
});

let tpl = readFileSync(join(here, 'review-template.html'), 'utf8');
tpl = tpl.replace('/*__ILL__*/', () => readFileSync(join(here, 'illustrations.js'), 'utf8'));
const json = JSON.stringify(videos).replace(/</g, '\\u003c');
writeFileSync(join(here, 'american-home-video-review.html'), tpl.replace('/*__DATA__*/[]', () => json));
console.log('built', videos.length, 'videos,', json.length, 'bytes of data');
