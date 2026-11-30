// Builds one self-contained HTML file per lesson module, for sharing a single lesson
// (for example as a copy in a Drive folder that an AI tutor reads).
// It reuses the page's own styles and shared lesson kit, so the copies cannot drift from the course.
// Usage: npm run build:drive   Output: dist/standalone/
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url);
const out = new URL('dist/standalone/', root);
const src = await readFile(new URL('index.html', root), 'utf8');

const line = re => { const m = src.match(re); if (!m) throw new Error('index.html: could not find ' + re); return m[0]; };
const css = src.slice(src.indexOf('<style>') + 7, src.indexOf('</style>')).replace(/\/\* fonts:start[\s\S]*?fonts:end \*\/\n?/, '');
const el = line(/^  const el = .*$/m), usd = line(/^  const usd = .*$/m), pct = line(/^  const pct = .*$/m);
const lineStart = src.indexOf('  // result-line:start'), lineEnd = src.indexOf('  // result-line:end');
if (lineStart < 0 || lineEnd < lineStart) throw new Error('index.html: could not find the result-line block');
const resultLine = src.slice(lineStart, lineEnd).trimEnd();
const kitStart = src.indexOf('  const F = window.Foundations = {');
const kit = src.slice(kitStart, src.indexOf('\n  };\n', kitStart) + 6);
if (kitStart < 0 || !kit.includes('start()')) throw new Error('index.html: could not find the shared lesson kit');

// A single file cannot carry the font files, so standalone copies load the same families from Google Fonts.
const fonts = '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
  '<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet">';

await mkdir(out, { recursive: true });
const files = (await readdir(new URL('lessons/', root))).filter(f => /^lesson-\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(7)) - parseInt(b.slice(7)));
for (const file of files) {
  const js = await readFile(new URL('lessons/' + file, root), 'utf8');
  const n = Number(file.match(/\d+/)[0]);
  const title = (js.match(/<h1>([^<]+)<\/h1>/) || [])[1];
  if (!title) throw new Error(file + ': no <h1> title found');
  const plain = title.replace(/&amp;/g, 'and').replace(/&[a-z]+;/g, '').replace(/[\\/:*?"<>|]/g, '').trim();
  const page = `<!DOCTYPE html>
<html lang="en">
<head>
<!-- Lesson ${n} of Series 7 Foundations, as one self-contained file. Open it in a browser to use it.
     The lesson text sits in the "html" block of the script near the end of this file. Original study material. -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lesson ${n}: ${plain} | Series 7 Foundations</title>
${fonts}
<style>${css}</style>
</head>
<body>
<main class="wrap">
  <nav class="topbar" aria-label="Course"><span class="brand">Series 7 Foundations</span></nav>
</main>
<script id="kit">
(() => {
${el}
${usd}
${pct}
${resultLine}
  /* A single lesson: no course map and no routing */
  const VIEWS = [], buildMap = () => {};
  const route = () => {
    document.querySelectorAll('main.wrap > article').forEach(a => { a.hidden = false; });
    document.querySelectorAll('a[href^="#lesson-"]').forEach(a => { a.replaceWith(a.textContent.replace(/^Next: /, 'Next in the course: ')); });
  };
${kit}})();
</script>
<script id="lesson">
${js}</script>
<script>Foundations.start();</script>
</body>
</html>
`;
  const name = `Lesson ${n} - ${plain}.html`;
  await writeFile(new URL(encodeURIComponent(name), out), page, 'utf8');
  console.log('built dist/standalone/' + name, `(${Buffer.byteLength(page)} bytes)`);
}
