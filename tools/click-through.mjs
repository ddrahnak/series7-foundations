// Clicks through every lesson in a real headless browser at phone width: every slider position, every chip,
// the glossary button, all six questions and the "Copy my results" button. It checks the site and, if they
// have been built, the standalone copies in dist/standalone/.
// It needs Microsoft Edge or Google Chrome, and the preview server running (npm run serve). No packages.
// Usage: npm run test:browser
import { spawn } from 'node:child_process';
import { existsSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const base = process.argv[2] || 'http://localhost:4173';
const standaloneDir = fileURLToPath(new URL('../dist/standalone/', import.meta.url));
const EDGE = [
  process.env.BROWSER,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'
].find(p => p && existsSync(p));
if (!EDGE) { console.log('No Edge or Chrome was found. Set the BROWSER environment variable to the path of one.'); process.exit(1); }
try { await fetch(base + '/'); } catch { console.log('The preview server is not running. Start it in another terminal with: npm run serve'); process.exit(1); }
const PORT = 9333;
const profile = join(tmpdir(), 'foundations-click-through-' + Date.now());
const sleep = ms => new Promise(r => setTimeout(r, ms));

const edge = spawn(EDGE, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
let version;
for (let i = 0; i < 50 && !version; i++) { await sleep(200); try { version = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); } catch {} }
if (!version) { edge.kill(); throw new Error('browser did not start'); }
const target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0; const waiting = new Map(), errors = []; let onLoad = null;
ws.onmessage = ev => {
  const m = JSON.parse(ev.data);
  if (m.id && waiting.has(m.id)) { const { res, rej } = waiting.get(m.id); waiting.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); return; }
  if (m.method === 'Page.loadEventFired' && onLoad) { onLoad(); onLoad = null; }
  if (m.method === 'Runtime.exceptionThrown') errors.push('exception: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push('console.error: ' + m.params.args.map(a => a.description || a.value).join(' '));
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push('log: ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
};
const send = (method, params = {}) => new Promise((res, rej) => { const id = ++seq; waiting.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
try { await send('Emulation.setFocusEmulationEnabled', { enabled: true }); } catch {}
try { await send('Browser.grantPermissions', { permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'] }); } catch {}

async function go(url) {
  await send('Page.navigate', { url: 'about:blank' }); await sleep(150);
  const loaded = new Promise(r => { onLoad = r; });
  await send('Page.navigate', { url });
  await Promise.race([loaded, sleep(8000)]); await sleep(500);
}
async function run(fn, arg) {
  const r = await send('Runtime.evaluate', { expression: `(${fn.toString()})(${JSON.stringify(arg)})`, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
}

/* Runs inside the page */
async function probe(n) {
  const out = { n, problems: [], states: 0, chips: 0, sliders: 0 };
  const bad = m => { if (!out.problems.includes(m) && out.problems.length < 40) out.problems.push(m); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const art = document.getElementById('view-lesson-' + n);
  if (!art || art.hidden) { bad('the lesson view is missing or hidden'); return out; }
  out.title = art.querySelector('h1').textContent;
  const others = [...document.querySelectorAll('main.wrap > article, #view-home')].filter(a => a !== art && !a.hidden);
  if (others.length && location.protocol !== 'file:') bad('another view is showing at the same time');

  const scan = where => {
    out.states++;
    const m = art.innerText.match(/NaN|undefined|Infinity|\[object|\bnull\b/);
    if (m) bad(`${where}: the page shows "${m[0]}"`);
    if (document.documentElement.scrollWidth > window.innerWidth + 1) bad(`${where}: the page scrolls sideways (${document.documentElement.scrollWidth}px wide in a ${window.innerWidth}px window)`);
    art.querySelectorAll('.track .bar, .tier-fill').forEach(b => {
      const w = parseFloat(b.style.width || '0'), l = parseFloat(b.style.left || '0');
      if (w < -0.01 || l < -0.01 || l + w > 100.5) bad(`${where}: a bar runs off its track (left ${l}%, width ${w}%)`);
    });
    art.querySelectorAll('.aha').forEach(a => { if (!a.textContent.trim()) bad(`${where}: an explanation sentence is empty`); });
    art.querySelectorAll('output, .result-v').forEach(o => { if (!o.textContent.trim()) bad(`${where}: a result is blank`); });
  };
  const pictures = where => {
    art.querySelectorAll('svg').forEach((svg, si) => {
      const vb = svg.viewBox.baseVal; if (!vb || !vb.width || svg.getAttribute('preserveAspectRatio') === 'none') return;
      const texts = [...svg.querySelectorAll('text')].map(t => ({ s: t.textContent, b: t.getBBox() }));
      texts.forEach(({ s, b }) => { if (b.x < vb.x - 1 || b.x + b.width > vb.x + vb.width + 1 || b.y < vb.y - 2 || b.y + b.height > vb.y + vb.height + 3) bad(`${where}: in diagram ${si + 1}, "${s}" runs outside the picture`); });
      for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
        const a = texts[i].b, c = texts[j].b;
        const ox = Math.min(a.x + a.width, c.x + c.width) - Math.max(a.x, c.x), oy = Math.min(a.y + a.height, c.y + c.height) - Math.max(a.y, c.y);
        if (ox > 2 && oy > 4) bad(`${where}: in diagram ${si + 1}, "${texts[i].s}" overlaps "${texts[j].s}"`);
      }
    });
  };

  /* Labs */
  const sliders = [...art.querySelectorAll('input[type=range]')], groups = [...art.querySelectorAll('.presets')];
  const set = (s, v) => { s.value = v; s.dispatchEvent(new Event('input', { bubbles: true })); };
  out.sliders = sliders.length;
  scan('at the start'); pictures('at the start');
  for (const s of sliders) {
    const min = +s.min, max = +s.max, step = +s.step || 1, steps = Math.round((max - min) / step);
    for (let i = 0; i <= steps; i++) {
      set(s, min + i * step); scan(`${s.id} at ${s.value}`);
      if (i === 0 || i === steps || i === Math.round(steps / 2)) pictures(`${s.id} at ${s.value}`);
    }
  }
  for (const g of groups) for (const c of g.querySelectorAll('.chip')) {
    c.click(); out.chips++;
    const label = `chip "${c.textContent}"`;
    if (c.getAttribute('aria-pressed') !== 'true') bad(`${label}: it does not show as selected after a tap`);
    if (g.querySelectorAll('.chip[aria-pressed="true"]').length !== 1) bad(`${label}: its group does not have exactly one selected chip`);
    scan(label); pictures(label);
    for (const s of sliders) {
      const keep = s.value;
      for (const v of [s.min, s.max]) { set(s, v); scan(`${label}, ${s.id} at ${v}`); pictures(`${label}, ${s.id} at ${v}`); }
      set(s, keep);
    }
  }

  /* Glossary */
  const gbtn = art.querySelector('.gloss-box .btn'), terms = [...art.querySelectorAll('.gloss details')];
  out.terms = terms.length;
  if (!gbtn || terms.length < 8) bad('the glossary is missing or short');
  else {
    gbtn.click(); if (terms.some(d => d.open) || gbtn.textContent !== 'Show the definitions') bad('the glossary did not hide its definitions');
    gbtn.click(); if (terms.some(d => !d.open) || gbtn.textContent !== 'Hide the definitions') bad('the glossary did not show its definitions again');
  }

  /* Quiz */
  const qz = () => [...art.querySelectorAll('.quiz .q')];
  const btn = text => [...art.querySelectorAll('.btn')].find(b => b.textContent === text);
  const copy = btn('Copy my results'), reset = btn('Start the questions over');
  const share = copy && copy.parentElement, note = art.querySelector('.copied'), manual = art.querySelector('.copybox');
  const score = reset && reset.parentElement.querySelector('span');
  if (qz().length !== 6 || !copy || !reset || !note || !manual) { bad('the quiz or its buttons are missing'); return out; }
  if (!share.hidden) bad('the copy button shows before any answer');
  if (score.textContent !== '6 questions') bad(`the score starts as "${score.textContent}"`);

  // First pass: tap option A everywhere, to learn the answers and check the feedback
  const answers = [];
  qz().forEach((q, i) => {
    const opts = [...q.querySelectorAll('.opt')];
    if (opts.length !== 4) bad(`question ${i + 1} does not have four options`);
    opts[0].click();
    answers[i] = opts.findIndex(o => o.classList.contains('right'));
    if (answers[i] < 0) bad(`question ${i + 1} marks no option as right`);
    if (opts.some(o => !o.disabled)) bad(`question ${i + 1} can still be answered after a tap`);
    const fb = q.querySelector('.fb');
    if (fb.hidden || !/^(Correct|Not quite)\. .{20,}/.test(fb.textContent)) bad(`question ${i + 1} shows no explanation`);
    if (answers[i] !== 0 && !opts[0].classList.contains('wrong')) bad(`question ${i + 1} does not mark the wrong pick`);
  });
  const firstRight = answers.filter(a => a === 0).length;
  if (score.textContent !== `${firstRight} of 6 correct so far`) bad(`after six answers the score reads "${score.textContent}"`);
  out.answerKey = answers.map(a => 'ABCD'[a]).join('');

  reset.click();
  if (score.textContent !== '6 questions' || !share.hidden || qz().some(q => q.querySelector('.opt:disabled'))) bad('starting over does not clear the quiz');

  // Second pass: miss questions 3 and 5 on purpose, get the rest right, then copy
  qz().forEach((q, i) => {
    const opts = [...q.querySelectorAll('.opt')], pick = (i === 2 || i === 4) ? (answers[i] + 1) % 4 : answers[i];
    opts[pick].click();
    if (i === 0 && share.hidden) bad('the copy button does not appear after the first answer');
  });
  if (score.textContent !== '4 of 6 correct so far') bad(`with two misses the score reads "${score.textContent}"`);
  const shape = new RegExp(`^Lesson ${n}, .+: 4 of 6\\. Missed: Q3 \\S+( \\S+){1,4}, Q5 \\S+( \\S+){1,4}\\.$`);

  copy.click(); await wait(500);
  if (note.textContent.startsWith('Copied')) {
    out.copied = 'clipboard';
    try { const clip = await navigator.clipboard.readText(); out.line = clip; if (!shape.test(clip)) bad(`the copied line has the wrong shape: "${clip}"`); } catch (e) { out.copied = 'clipboard (could not read it back)'; }
  } else if (!manual.hidden && note.textContent === 'Copy the line below.') {
    out.copied = 'shown to copy by hand';
    out.line = manual.value; if (!shape.test(manual.value)) bad(`the line to copy has the wrong shape: "${manual.value}"`);
  } else bad(`the copy button did nothing visible (note: "${note.textContent}")`);

  // Force the fallback: make the browser refuse to copy
  try {
    Object.defineProperty(navigator.clipboard, 'writeText', { value: () => Promise.reject(new Error('refused')), configurable: true });
    copy.click(); await wait(300);
    if (manual.hidden || note.textContent !== 'Copy the line below.' || !shape.test(manual.value)) bad('when copying is refused, the line is not shown to copy by hand');
    else { out.fallback = 'works'; out.line = out.line || manual.value; if (manual.scrollWidth > manual.clientWidth + 1) bad('the copy-by-hand box scrolls sideways'); }
  } catch (e) { out.fallback = 'not tested: ' + e.message; }
  scan('after the quiz');

  reset.click();
  if (!share.hidden || !manual.hidden || note.textContent) bad('starting over leaves the copy row showing');
  return out;
}

async function home() {
  const rows = [...document.querySelectorAll('#lesson-list li')];
  const ready = rows.filter(r => r.querySelector('.state.ready') && r.querySelector('a')).length;
  return { showing: !document.getElementById('view-home').hidden, rows: rows.length, ready, wide: document.documentElement.scrollWidth > window.innerWidth + 1 };
}

const report = [];
await go(base + '/#home');
const map = await run(home);
for (let n = 1; n <= 9; n++) {
  await go(base + '/#lesson-' + n);
  report.push({ where: 'site', ...(await run(probe, n)) });
}
await go(base + '/');
const opensOnLesson1 = await run(() => { const a = document.getElementById('view-lesson-1'); return !!a && !a.hidden; });
if (existsSync(standaloneDir)) {
  for (const f of readdirSync(standaloneDir).filter(f => /^Lesson \d+ .*\.html$/.test(f)).sort()) {
    await go(pathToFileURL(join(standaloneDir, f)).href);
    report.push({ where: 'standalone copy', ...(await run(probe, Number(f.match(/Lesson (\d+)/)[1]))) });
  }
}
ws.close(); edge.kill();
await sleep(400); try { rmSync(profile, { recursive: true, force: true }); } catch {}

let failed = 0;
const fail = (what, lines = []) => { failed++; console.log('FAIL  ' + what); lines.forEach(l => console.log('        ' + l)); };
if (!map.showing || map.rows !== 9 || map.ready !== 9 || map.wide) fail('course map: ' + JSON.stringify(map));
else console.log('ok    course map: nine lessons, all linked');
if (!opensOnLesson1) fail('the site does not open on Lesson 1 when the address has no lesson in it');
for (const r of report) {
  const name = r.where + ', Lesson ' + r.n;
  if (r.problems.length) fail(name, r.problems);
  else console.log('ok    ' + name + ': ' + r.states + ' lab settings, quiz key ' + r.answerKey + ', copy: ' + r.copied + ', copy by hand: ' + r.fallback);
}
errors.forEach(e => fail('browser error: ' + e));
if (!report.some(r => r.where === 'standalone copy')) console.log('note  no standalone copies found. Run npm run build:drive first to check them too.');
console.log(failed ? '\n' + failed + ' problem' + (failed === 1 ? '' : 's') + ' found' : '\nEvery lesson clicked through with no problems');
process.exit(failed ? 1 : 0);
