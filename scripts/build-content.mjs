// Validates every article, then writes public/data/content.json for the app
// and the design/ files for the prototype. --quiet prints problems only.
// Run from the project root: node scripts/build-content.mjs
import fs from 'node:fs';
import path from 'node:path';

const { topics } = JSON.parse(fs.readFileSync('content/topics.json', 'utf8'));
const tracksById = Object.fromEntries(JSON.parse(fs.readFileSync('content/topics.json', 'utf8')).tracks.map(t => [t.id, t]));
const out = {};
const abbr = Object.fromEntries(fs.readFileSync('content/abbreviations.txt', 'utf8').trim().split(/\r?\n/).map(l => { const [k, full, mean] = l.split('|'); return [k, [full, mean]]; }));
// words written in capitals that are not abbreviations to expand (SQL keywords, HTTP verbs, sample values)
const NOT_ABBR = new Set('SELECT FROM WHERE CREATE INDEX ON USING HASH EXPLAIN ANALYZE INSERT UPDATE DELETE BETWEEN IN LIKE UNIQUE CONCURRENTLY SET GET EX POST PUT PATCH GRANT COMMIT ROLLBACK HELD BOOKED PAID FAILED PENDING NEW OK AND OR NOT NULL BEGIN FOR DELIVERED SHIPPED PLACED CANCELLED FREE IDEA F12 UP DOWN IDLE SKIP LOCKED TIME WAIT WS TRUNCATE DROP ALTER LEFT JOIN INNER RIGHT FULL OUTER CROSS VACUUM WITH GROUP BY OVER PARTITION ORDER RANK BANANA NVIDIA STM32 ASM APM A220 A320 A330 A350 A380 RTX S1 III FSN ZEE5 MMT R21 ZEIT KTM EMC ACC JRD EIH ATR JW OYO K9 XUV EPYC SK OPTIONS HAVING COUNT SUM'.split(' '));
const unknown = new Set();
function checkAbbr(text) {
  const plain = text.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, ' ');
  for (const w of plain.match(/\b[A-Z][A-Z0-9]*[A-Z0-9]s?\b/g) || []) {
    const k = abbr[w] ? w : w.replace(/s$/, '');
    if (!abbr[k] && !NOT_ABBR.has(k)) unknown.add(k);
  }
}
let errors = 0;

for (const dir of fs.readdirSync('content', { withFileTypes: true }).filter(d => d.isDirectory())) {
  for (const file of fs.readdirSync(path.join('content', dir.name)).filter(f => f.endsWith('.md'))) {
    const raw = fs.readFileSync(path.join('content', dir.name, file), 'utf8').replace(/\r\n/g, '\n');
    const fail = msg => { errors++; console.log(`FAIL ${file}: ${msg}`); };
    const m = raw.match(/^---\n([\s\S]*?)\n---\n\n([\s\S]*)$/);
    if (!m) { fail('missing frontmatter'); continue; }
    const meta = JSON.parse(m[1]), body = m[2];
    const words = body.replace(/```[\s\S]*?```/g, ' ').replace('{{predict}}', ' ').replace(/==/g, '').split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length;
    if (!topics.some(t => t.slug === meta.slug && t.track === dir.name)) fail('slug not in topics.json');
    const biz = tracksById[dir.name]?.mode === 'biz'; // Business notes are short fact banks
    if (words < (biz ? 160 : 280) || words > 520) fail(`word count ${words}`);
    if (raw.includes('—')) fail('contains an em dash');
    for (const k of ['title', 'hook', 'byte', 'teaser', 'explain']) if (!meta[k]) fail(`missing ${k}`);
    if (!meta.sources?.length) fail('no sources');
    const marks = (body.replace(/```[\s\S]*?```|`[^`]*`/g, '').match(/==/g) || []).length;
    if (marks % 2 || marks < 4) fail('needs at least 2 highlighted ==key points==');
    if (meta.quiz?.length !== 2) fail('needs 2 quiz questions');
    if (!meta.blocks?.length || !body.includes('{{predict}}')) fail('missing hands-on block');
    for (const q of [...meta.quiz, ...meta.blocks.map(b => b.data)]) if (!(q.answer >= 0 && q.answer < q.options.length)) fail('bad answer index');
    out[meta.slug] = { ...meta, body, words };
    checkAbbr([meta.title, meta.hook, meta.byte, meta.explain, body, JSON.stringify([meta.quiz, meta.blocks, meta.glossary])].join(' '));
    if (!process.argv.includes('--quiet')) console.log(`ok   ${meta.slug} (${words} words)`);
  }
}

for (const t of topics) checkAbbr(t.title);
if (unknown.size) { errors++; console.log('FAIL abbreviations without a full form: ' + [...unknown].join(' ')); }
fs.writeFileSync('design/abbr.js', 'window.ABBR=' + JSON.stringify(abbr) + ';\n');
fs.writeFileSync('design/articles.js', 'window.ARTICLES=' + JSON.stringify(out) + ';\n');
const { tracks } = JSON.parse(fs.readFileSync('content/topics.json', 'utf8'));
for (const t of topics) if (!out[t.slug]) { errors++; console.log(`FAIL ${t.slug}: planned but not written`); }
fs.mkdirSync('public/data', { recursive: true });
fs.writeFileSync('public/data/content.json', JSON.stringify({ tracks, topics, articles: out, abbr }));
console.log(`${Object.keys(out).length} articles, ${errors} problems`);
process.exit(errors ? 1 : 0);
