// Writes a plain-text copy of every lesson to text/, for a reader that cannot run the page (for example an AI tutor
// that fetches a web address). Each copy holds the lesson's words, a description of every picture, worked examples
// taken from the lab by running the lesson's own code, the glossary and the quiz with its answer key.
// The copies are committed, because the site has no build step. npm test fails if they are out of date.
// Usage: npm run build:text   Output: text/index.txt, text/lesson-N.txt, text/all.txt
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = new URL('..', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');

/* ---------- Text helpers ---------- */
const ARROWS = { '←': '<-' };
const ENTITIES = { plusmn: '+/-', rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', amp: '&', minus: '-', frac12: ' 1/2', lt: '<', gt: '>', nbsp: ' ', middot: '-' };
const FOLD = { '±': '+/-', '×': 'x', '÷': '/', '≈': 'about ', '→': '->', '≤': '<=', '≥': '>=', '…': '...','’': "'", '‘': "'", '“': '"', '”': '"', '−': '-', '–': '-', '—': '-', '·': '-', '½': ' 1/2', '✓': '', '✕': '', ' ': ' ' };
// Plain ASCII, so the copy reads the same whatever encoding a reader assumes
function plain(s) {
  s = String(s).replace(/&([a-z0-9]+);/g, (m, name) => { if (!(name in ENTITIES)) throw new Error('unknown entity ' + m); return ENTITIES[name]; });
  s = s.replace(/[^\x00-\x7F]/g, c => { if (c in ARROWS) return ARROWS[c]; if (!(c in FOLD)) throw new Error('no plain form for character U+' + c.charCodeAt(0).toString(16)); return FOLD[c]; });
  return s.replace(/(\d) 1\/2/g, '$1 1/2');
}
const tidy = s => plain(s).replace(/[ \t]+/g, ' ').replace(/ ([.,;:)])/g, '$1').replace(/\( /g, '(').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim();
const strip = s => tidy(String(s).replace(/<[^>]+>/g, ' '));

/* ---------- The lesson's static words, as text ---------- */
function staticText(html) {
  // The glossary and quiz are written out in full further down, so their empty placeholders are dropped here
  let s = html.replace(/<section class="block">\s*<h2>(Words to own|Check yourself)<\/h2>[\s\S]*?<\/section>/g, '');
  s = s.replace(/<div class="endcard">\s*<h3>(.*?)<\/h3>/g, '<div>\n\n## $1\n');
  s = s.replace(/<svg[^>]*aria-label="([^"]*)"[^>]*>[\s\S]*?<\/svg>/g, '\n[Picture: $1]\n').replace(/<svg[\s\S]*?<\/svg>/g, '');
  s = s.replace(/<(?!svg)\w+[^>]*role="img"[^>]*aria-label="([^"]*)"[^>]*>/g, '\n[Picture: $1]\n');
  s = s.replace(/<figcaption>([\s\S]*?)<\/figcaption>/g, '\nCaption: $1\n');
  s = s.replace(/<p class="eyebrow">[\s\S]*?<\/p>/g, '').replace(/<h1>[\s\S]*?<\/h1>/g, '').replace(/<footer>[\s\S]*?<\/footer>/g, '');
  s = s.replace(/<p class="lede">([\s\S]*?)<\/p>/g, '\nBig idea: $1\n');
  s = s.replace(/<span class="deal-kicker">(.*?)<\/span>\s*<span class="deal-name">(.*?)<\/span>/g, '\n\n### $1: $2\n');
  s = s.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, '\n\n## $1\n').replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, '\n\n### $1\n');
  s = s.replace(/<div class="client"><span class="fit">(.*?)<\/span><b>(.*?)<\/b>(.*?)<\/div>/g, '\n- Client: $2. What fits: $1. Why: $3');
  s = s.replace(/<div class="lab">/g, '\n\n[Interactive lab. The learner changes the settings below and the page recalculates. Worked examples are further down.]\n');
  s = s.replace(/<div>([^<]*)<b>([^<]*)<\/b>([^<]*)<\/div>/g, '\n- Given: $1 $2 $3');
  s = s.replace(/<p class="group-label">(.*?)<\/p>/g, '\nChoice: $1');
  s = s.replace(/<button type="button" class="chip"[^>]*>(.*?)<\/button>/g, '\n- Option: $1');
  const num = v => Number(v).toLocaleString('en-US');
  s = s.replace(/<label for="[^"]*"><span>(.*?)<\/span>(?:<output[^>]*><\/output>)?<\/label>\s*<input type="range"[^>]*min="([^"]*)" max="([^"]*)" step="[^"]*" value="([^"]*)">/g,
    (m, label, min, max, start) => `\nSlider: ${label} (from ${num(min)} to ${num(max)}, starts at ${num(start)})`);
  // What the lab displays changes with the settings, so only labels that carry a fixed value are kept here
  const fixed = (m, label, value) => value.trim() ? `\n- Always shown: ${label} ${value}` : '';
  s = s.replace(/<div class="bar-head"><span>(.*?)<\/span><b[^>]*>(.*?)<\/b><\/div>/g, fixed);
  s = s.replace(/<div[^>]*><span>([^<]*)(?:<small>[^<]*<\/small>)?<\/span><b[^>]*>([^<]*)<\/b><\/div>/g, fixed);
  s = s.replace(/<div class="result">[\s\S]*?<\/div>/g, '').replace(/<small>(.*?)<\/small>/g, ' ($1)');
  s = s.replace(/<li>/g, '\n- ').replace(/<\/(p|div|section|figure|ul|ol|header|article|h\d)>/g, '\n').replace(/<(p|div|section|figure|ul|ol)[^>]*>/g, '\n');
  // Keep each list together: no blank lines between its items
  const lines = tidy(s.replace(/<[^>]+>/g, ' ')).split('\n'), out = [];
  const listy = l => /^(- |Choice: |Slider: )/.test(l || '');
  lines.forEach((l, i) => { if (l === '' && listy(out[out.length - 1]) && listy(lines.slice(i + 1).find(x => x !== ''))) return; out.push(l); });
  return out.join('\n');
}

/* ---------- Worked examples: run the lesson's own code against a stand-in for the page ---------- */
const absorb = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === 'then' ? undefined : absorb, apply: () => absorb, set: () => true });
function stub(init) {
  const t = { textContent: '', innerHTML: '', className: '', value: '', hidden: false, dataset: {}, style: {}, attrs: {}, handlers: {}, kids: [], ...init };
  const api = {
    addEventListener: (type, fn) => { (t.handlers[type] ||= []).push(fn); },
    setAttribute: (k, v) => { t.attrs[k] = String(v); }, getAttribute: k => t.attrs[k],
    querySelectorAll: () => [], append: (...xs) => { t.kids.push(...xs); }, prepend: (...xs) => { t.kids.unshift(...xs); }
  };
  const p = new Proxy(t, {
    get: (o, k) => k in o ? o[k] : k in api ? api[k] : k === 'closest' ? () => p : absorb,
    set: (o, k, v) => { o[k] = v; if (k === 'textContent') o.kids = []; return true; }
  });
  return p;
}
// Pieces a lesson builds in code (rows of a list, cards) are kept as small trees, so their words can be read back
const node = text => stub({ textContent: text === undefined ? '' : String(text), isNode: true });
const words = n => typeof n === 'string' ? n : n && n.isNode ? [n.textContent, ...n.kids.map(words)].filter(Boolean).join(' - ') : '';
const rowsOf = e => e.kids.map(words).filter(Boolean);
function workedExamples(lesson, kit) {
  const html = lesson.html, els = new Map(), el = id => { if (!els.has(id)) els.set(id, stub({ id })); return els.get(id); };
  const sliders = [...html.matchAll(/<label for="([^"]*)"><span>(.*?)<\/span>(?:<output id="([^"]*)"[^>]*><\/output>)?<\/label>\s*<input type="range"[^>]*min="([^"]*)" max="([^"]*)" step="[^"]*" value="([^"]*)">/g)]
    .map(m => ({ id: m[1], label: strip(m[2]), out: m[3], min: m[4], max: m[5], start: m[6] }));
  sliders.forEach(s => { Object.assign(el(s.id), { value: s.start, min: s.min, max: s.max }); });
  const groups = [...html.matchAll(/(?:<p class="group-label">(.*?)<\/p>\s*)?<div class="presets" id="([^"]+)">([\s\S]*?)<\/div>/g)].map(m => ({
    label: m[1] ? strip(m[1]) : 'Chosen', id: m[2],
    chips: [...m[3].matchAll(/<button type="button" class="chip"([^>]*)>(.*?)<\/button>/g)].map(c =>
      stub({ textContent: strip(c[2]), dataset: Object.fromEntries([...c[1].matchAll(/data-([\w-]+)="([^"]*)"/g)].map(d => [d[1], d[2]])) }))
  }));
  const shown = [
    ...[...html.matchAll(/<span>([^<]*)(?:<small>[^<]*<\/small>)?<\/span><b id="([^"]+)"/g)].map(m => ({ label: strip(m[1]), parts: [{ id: m[2] }] })),
    ...[...html.matchAll(/<div class="result">([\s\S]*?)<\/div>/g)].map(m => {
      const lab = m[1].match(/class="result-l"(?: id="([^"]+)")?>([^<]*)</) || [];
      return { labelId: lab[1], label: strip(lab[2] || ''), parts: [...m[1].matchAll(/<span class="(?:result-v|result-s|pill[^"]*)"(?: id="([^"]+)")?>([^<]*)<\/span>/g)].map(p => ({ id: p[1], text: strip(p[2]) })) };
    })
  ];
  const ahas = [...html.matchAll(/<p class="aha" id="([^"]+)">/g)].map(m => m[1]);
  const fakeRoot = {
    querySelector: sel => sel.startsWith('#') && /^#[\w-]+$/.test(sel) ? el(sel.slice(1)) : absorb,
    querySelectorAll: sel => { const m = sel.match(/^#([\w-]+) \.chip$/), g = m && groups.find(x => x.id === m[1]); return g ? g.chips : []; }
  };
  lesson.init(fakeRoot, kit);

  const fire = (target, type, event) => (target.handlers[type] || []).forEach(h => h(event));
  const text = id => strip(el(id).textContent);
  const pressed = g => g.chips.filter(c => c.attrs['aria-pressed'] === 'true');
  function snapshot() {
    const lines = [];
    // A slider with no readout of its own shows its value in one of the results below
    sliders.forEach(s => { if (s.out && text(s.out)) lines.push(`${s.label}: ${text(s.out)}`); });
    groups.forEach(g => { const on = pressed(g); if (on.length) lines.push(`${g.label}: ${on.map(c => c.textContent).join(', ')}`); });
    shown.forEach(r => {
      const label = r.labelId ? text(r.labelId) : r.label, value = r.parts.map(p => p.id ? text(p.id) : p.text).filter(Boolean).join(', ');
      if (label && value) lines.push(`${label}: ${value}`);
    });
    for (const e of els.values()) { const m = String(e.innerHTML).match(/aria-label="([^"]*)"/); if (m) lines.push('Picture: ' + strip(m[1])); }
    ahas.forEach(id => { if (text(id)) lines.push('In words: ' + text(id)); });
    const rows = {};
    for (const [id, e] of els) { const r = rowsOf(e); if (r.length) rows[id] = r; }
    return { lines, rows };
  }
  const out = [], seen = new Set();
  const add = name => { const s = snapshot(), key = JSON.stringify(s); if (s.lines.length && !seen.has(key)) { seen.add(key); out.push({ name, ...s }); } };
  const startChips = groups.map(g => pressed(g)[0]);
  const reset = () => {
    sliders.forEach(s => { el(s.id).value = s.start; fire(el(s.id), 'input', {}); });
    groups.forEach((g, i) => { if (startChips[i]) fire(el(g.id), 'click', { target: startChips[i] }); });
    sliders.forEach(s => { el(s.id).value = s.start; fire(el(s.id), 'input', {}); });
  };
  add('The starting setting');
  for (const s of sliders) for (const [v, word] of [[s.min, 'lowest'], [s.max, 'highest']]) {
    el(s.id).value = v; fire(el(s.id), 'input', {}); add(`"${s.label}" at its ${word}`); reset();
  }
  for (const g of groups) { for (const c of g.chips) { fire(el(g.id), 'click', { target: c }); add(`"${c.textContent}" chosen`); } reset(); }
  // Built pieces that never change belong with the lesson's fixed words. The ones that change go with each example.
  const built = {}, ids = [...new Set(out.flatMap(s => Object.keys(s.rows)))];
  for (const id of ids) {
    const first = JSON.stringify(out[0].rows[id]);
    if (out.every(s => JSON.stringify(s.rows[id]) === first)) built[id] = out[0].rows[id];
    else out.forEach(s => (s.rows[id] || []).forEach(r => s.lines.push('Row: ' + strip(r))));
  }
  return { examples: out, built };
}

/* ---------- One lesson as text ---------- */
function lessonText(lesson, core, site, source) {
  const got = {}, kit = { el: (tag, cls, text) => node(text), usd: core.usd, pct: core.pct, lessons: {}, quiz: (box, qs) => { got.quiz = qs; }, glossary: (box, terms) => { got.gloss = terms; } };
  const { examples, built } = workedExamples(lesson, kit);
  // Put the fixed pieces the lesson builds in code back where they sit on the page
  let html = lesson.html;
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const [id, rows] of Object.entries(built)) {
    const before = html;
    html = html.replace(new RegExp(`(<(\\w+)[^>]*\\sid="${id}"[^>]*>)(</\\2>)`), (m, open, tag, close) => open + rows.map(r => `<li>${esc(r)}</li>`).join('') + close);
    if (html === before) throw new Error(`${lesson.id}: could not place the built content of #${id}`);
  }
  const title = strip((lesson.html.match(/<h1>([\s\S]*?)<\/h1>/) || [])[1]);
  const L = [];
  L.push(`SERIES 7 FOUNDATIONS - LESSON ${lesson.n} OF 9: ${title.toUpperCase()}`);
  L.push(`Plain-text copy of an interactive lesson, for a reader that cannot run the page.`);
  L.push(`The lesson itself, to send a learner to: ${site}#lesson-${lesson.n}`);
  L.push(`This file is generated from the lesson's source. It is a study aid, simplified on purpose.`, '');
  L.push(staticText(html), '');
  if (examples.length) {
    L.push('## Worked examples from the lab', 'What the page shows at particular settings, worked out by the lesson\'s own math.');
    examples.forEach(e => { L.push('', `Setting: ${e.name}`); e.lines.forEach(l => L.push('- ' + l)); });
    L.push('');
  }
  const numbers = Object.entries(lesson.math || {}).filter(([, v]) => typeof v !== 'function');
  if (numbers.length) {
    L.push('## Numbers behind the lab', 'The made-up figures the lab is built on, as named in the lesson\'s code.');
    numbers.forEach(([k, v]) => {
      if (Array.isArray(v) && v.every(x => x && typeof x === 'object' && !Array.isArray(x) && x.name)) { L.push(`- ${k}, in order:`); v.forEach((x, i) => L.push(`  ${i + 1}. ${plain(x.name)}${x.claim ? ', owed $' + x.claim.toLocaleString('en-US') : ''}${x.invested ? ', invested $' + x.invested.toLocaleString('en-US') : ''}. ${plain(x.note || '')}`)); }
      else {
        // The comment on the line above the number in the lesson's code says what it is
        const note = (source.match(new RegExp('//\\s*(.*)\\n[^\\n]*\\b' + k + ':')) || [])[1];
        L.push(`- ${k}: ${plain(JSON.stringify(v))}${note ? '. ' + plain(note) : ''}`);
      }
    });
    L.push('');
  }
  L.push('## Words to own (glossary)');
  got.gloss.forEach(([term, def]) => L.push(`- ${plain(term)}: ${plain(def)}`));
  L.push('', '## Check yourself (the six questions, with the answer key)');
  got.quiz.forEach((q, i) => {
    L.push('', `Q${i + 1}. ${plain(q.q)}`, `Topic: ${plain(q.topic)}`);
    q.opts.forEach((o, j) => L.push(`  ${'ABCD'[j]}. ${plain(o)}`));
    L.push(`Answer: ${'ABCD'[q.a]}. ${plain(q.opts[q.a])}`, `Why: ${plain(q.why)}`);
  });
  return tidy(L.join('\n')) + '\n';
}

/* ---------- Every file, as a map of path to contents ---------- */
export async function buildText() {
  const pkg = JSON.parse(await read('package.json')), site = pkg.homepage;
  if (!/^https:\/\/.+\/$/.test(site || '')) throw new Error('package.json needs a "homepage" that is an https address ending in /');
  const shell = await read('index.html');
  const core = new Function((shell.match(/<script id="core">([\s\S]*?)<\/script>/) || [])[1] + ';return Core;')();
  const names = (await readdir(new URL('lessons/', root))).filter(f => /^lesson-\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(7)) - parseInt(b.slice(7)));
  const files = {}, parts = [];
  for (const name of names) {
    const reg = [], source = await read('lessons/' + name);
    new Function('Foundations', 'window', source)({ register: l => reg.push(l) }, {});
    const body = lessonText(reg[0], core, site, source.replace(/\r\n/g, '\n'));
    files[`text/lesson-${reg[0].n}.txt`] = body; parts.push(body);
  }
  const example = core.resultLine(3, 'Interest rates and bond prices', [{ topic: 'a', a: 0 }, { topic: 'b', a: 0 }, { topic: 'yield order at a premium', a: 0 }, { topic: 'c', a: 0 }, { topic: 'coupon interest in dollars', a: 0 }, { topic: 'd', a: 0 }], [0, 0, 1, 0, 1, 0]);
  const I = [
    'SERIES 7 FOUNDATIONS - COURSE GUIDE',
    'Plain-text guide to a set of nine interactive lessons, for a reader that cannot run the pages (for example an AI tutor).',
    '',
    'What the course is: nine short visual lessons, about 15 minutes each, on the investment ideas behind the largest part of the FINRA Series 7 exam. They build the concepts underneath practice questions. They are original study aids, simplified on purpose, and do not replace an exam prep course.',
    'Each lesson has pictures, at least one interactive lab, client examples, a glossary and six check questions.',
    '',
    `The course map, to send a learner to: ${site}#home`,
    `Everything below in one file: ${site}text/all.txt`,
    '',
    '## The lessons',
    ...core.LESSONS.flatMap(l => ['', `Lesson ${l.n} - ${plain(l.title)}`, `  About: ${plain(l.blurb)}`, `  Interactive lesson: ${site}#lesson-${l.n}`, `  Plain-text copy: ${site}text/lesson-${l.n}.txt`]),
    '',
    '## The "Copy my results" line',
    'Under each lesson\'s six questions is a "Copy my results" button. After at least one answer, it copies one line of plain text that the learner can paste to a tutor. Nothing is saved or sent by the page.',
    'A finished quiz looks like this:',
    `  ${example}`,
    'How to read it: the lesson number and title, then how many of the six she got right, then each missed question by number with a short topic. The numbers match the Q1 to Q6 in that lesson\'s plain-text copy, where the answer key and the explanation for each question are given.',
    'Other forms of the line:',
    `  ${core.resultLine(3, 'Interest rates and bond prices', [{ a: 0 }, { a: 0 }, { a: 0 }, { a: 0 }, { a: 0 }, { a: 0 }], [0, 0, 0, 0, 0, 0])}`,
    `  ${core.resultLine(3, 'Interest rates and bond prices', [{ topic: 'a', a: 0 }, { topic: 'current yield', a: 0 }, { a: 0 }, { a: 0 }, { a: 0 }, { a: 0 }], [0, 1])}`,
    'The last form means she copied before finishing.',
    ''
  ].join('\n');
  files['text/index.txt'] = tidy(I) + '\n';
  files['text/all.txt'] = [files['text/index.txt'], ...parts].join('\n' + '='.repeat(100) + '\n\n');
  return files;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const files = await buildText();
  await mkdir(new URL('text/', root), { recursive: true });
  for (const [path, body] of Object.entries(files)) { await writeFile(new URL(path, root), body, 'utf8'); console.log('built', path, `(${Buffer.byteLength(body)} bytes)`); }
}
