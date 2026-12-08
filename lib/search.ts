// Forgiving search: synonyms, prefixes and typo tolerance. Runs on the device, no AI calls.
import type { Content, Topic } from './types';

const STOP = new Set('a an and are as at be by can do does for from get how i in is it my of on or the this to vs what when why with work works your me about explain happens happen if gets got two people same'.split(' '));
// student words -> words used in the topic data
const SYN: Record<string, string> = {
  db: 'database', databases: 'database', fast: 'speed performance cache', slow: 'speed performance', crash: 'spike traffic outage',
  scale: 'scaling scalability', login: 'auth session password', signin: 'auth login', hack: 'security attack', hacking: 'security attack',
  money: 'payment bank', pay: 'payment', twice: 'double duplicate', website: 'web url browser', net: 'network internet',
  chatbot: 'llm chatgpt', ai: 'model learning llm', server: 'server backend', deploy: 'deployment release deploy', hardware: 'chip cpu gpu',
  booking: 'seat reservation tatkal', irctc: 'tatkal', gpay: 'upi', video: 'streaming cdn', app: 'application app',
};
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);

// edit distance where a swapped pair counts once
function distance(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
function similar(q: string, w: string) {
  if (q === w) return 1;
  if (q.length >= 2 && w.startsWith(q)) return 0.85;
  if (q.length >= 4 && w.includes(q)) return 0.65;
  if (w.length >= 3 && q.startsWith(w) && /^(s|es|ed|ing)$/.test(q.slice(w.length))) return 0.9; // plurals, -ing
  if (q.length >= 4 && distance(q, w) <= 1) return 0.7;
  if (q.length >= 4 && w.length > q.length && distance(q, w.slice(0, q.length)) <= 1) return 0.55; // typo while still typing
  if (q.length >= 7 && distance(q, w) <= 2) return 0.5;
  return 0;
}

/** Which abbreviations is this query about? */
export function findAbbr(query: string, dict: Content['abbr']): string[] {
  const typed = words(query);
  if (!typed.length) return [];
  const phrase = typed.join(' ');
  return Object.keys(dict).filter((k) => {
    const low = k.toLowerCase();
    return typed.includes(low) || typed.includes(low + 's') || (phrase.length >= 6 && words(dict[k][0]).join(' ').startsWith(phrase));
  }).slice(0, 3);
}

export function searchTopics(query: string, content: Pick<Content, 'topics' | 'tracks' | 'abbr'>): Topic[] {
  const names = Object.fromEntries(content.tracks.map((t) => [t.id, t.name]));
  const run = (text: string) => rank(text, content.topics, names);
  // "domain name system" should also search for "dns"
  const extra = findAbbr(query, content.abbr).filter((k) => !words(query).includes(k.toLowerCase()));
  return extra.length ? [...new Set([...run(extra.join(' ')), ...run(query)])].slice(0, 12) : run(query);
}

function rank(query: string, topics: Topic[], names: Record<string, string>): Topic[] {
  let q = words(query).filter((w) => !STOP.has(w));
  if (!q.length) q = words(query);
  if (!q.length) return [];
  const results: { topic: Topic; score: number }[] = [];
  for (const topic of topics) {
    const fields: [string[], number][] = [[words(topic.title), 3], [words(topic.keywords), 2], [words(names[topic.track]), 1]];
    let total = 0, hit = 0;
    for (const word of q) {
      const alternatives: [string, number][] = [[word, 1], ...(SYN[word] ?? '').split(' ').filter(Boolean).map((s): [string, number] => [s, 0.75])];
      let best = 0;
      for (const [alt, aw] of alternatives) for (const [list, fw] of fields) for (const w of list) best = Math.max(best, similar(alt, w) * aw * fw);
      if (best >= 0.9) hit++;
      total += best;
    }
    if (hit >= Math.ceil(q.length / 2)) results.push({ topic, score: total * (0.5 + hit / q.length) });
  }
  results.sort((a, b) => b.score - a.score);
  const top = results[0]?.score ?? 0;
  return results.filter((r) => r.score >= top * 0.35).slice(0, 12).map((r) => r.topic);
}
