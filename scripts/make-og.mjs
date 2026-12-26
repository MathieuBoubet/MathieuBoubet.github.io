/**
 * Images d'aperçu (1200 × 630) affichées quand on partage un lien : public/og/<page>.jpg
 * Usage : npm run og            (toutes les pages)
 *         npm run og -- kart    (celles dont le nom contient « kart »)
 * Chrome doit être installé ; CHROME_PATH permet d'indiquer un autre emplacement.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer } from 'vite';

const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const filter = process.argv[2] ?? '';
const outDir = path.resolve('public/og');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Espace insécable : le deux-points ne doit pas passer seul à la ligne.
const keepPunctuation = (text) => text.replace(/ (?=[:;?!%»])/g, '\u00a0');
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** Le tiret reste en bout de ligne. */
const heading = (s) => s.replace(/ — Mathieu Boubet$/, '').replace(/ — /g, '\u00a0— ');
/** Phrases entières seulement, pour ne pas finir sur « … » */
const firstSentences = (s) =>
  s.split(/(?<=[.!?]) (?=[A-ZÀ-Ý])/).reduce((out, next) => (!out ? next : (out + next).length < 165 ? `${out} ${next}` : out), '');

const template = (meta, origin) => `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@500&family=Space+Grotesk:wght@700&display=block">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;display:flex;background:#F4F3EE;color:#0B0F14;font-family:Inter,sans-serif;overflow:hidden}
.text{width:600px;padding:64px 44px 56px 64px;display:flex;flex-direction:column}
.kicker{font:500 19px/1.4 'JetBrains Mono',monospace;color:#047857}
h1{font:700 52px/1.08 'Space Grotesk',sans-serif;letter-spacing:-.02em;margin-top:18px;text-wrap:balance}
h1.long{font-size:43px}
p{font-size:23px;line-height:1.42;color:#4B5563;margin-top:22px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:6;overflow:hidden}
.me{margin-top:auto;display:flex;align-items:center;gap:16px;font-weight:500;font-size:22px}
.me img{width:56px;height:56px;border-radius:50%;object-fit:cover}
.me span{display:block;font:500 16px 'JetBrains Mono',monospace;color:#6B7280;margin-top:3px}
.pic{flex:1;background:#0B0F14;display:flex;align-items:center;justify-content:center}
.pic img{width:100%;height:100%;object-fit:cover}
.pic.wide img{width:540px;height:auto;max-height:540px;object-fit:contain;border-radius:12px;background:#fff}
</style>
<div class="text"><div class="kicker">${escape(meta.kicker)}</div><h1>${escape(keepPunctuation(heading(meta.title.fr)))}</h1>
<p>${escape(keepPunctuation(firstSentences(meta.description.fr)))}</p>
<div class="me"><img src="${origin}/media/portrait.webp"><div>Mathieu Boubet<span>mathieuboubet.github.io</span></div></div></div>
<div class="pic"><img id="cover" src="${origin}${meta.cover}"></div>`;

/** Exécuté dans la page : attend polices et images, puis choisit la mise en page. */
const layout = `Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]).then(() => {
  const h = document.querySelector('h1');
  if (h.textContent.length > 44) h.className = 'long';
  const c = document.getElementById('cover');
  if (!c.src.includes('/og/') && c.naturalWidth / c.naturalHeight > 1.15) c.parentElement.classList.add('wide');
  return document.images.length;
})`;

const server = await createServer({ server: { port: 4620, host: '127.0.0.1' }, logLevel: 'error' });
await server.listen();
const origin = server.resolvedUrls.local[0].replace(/\/$/, '');
const { pageMetas } = await server.ssrLoadModule('/src/content/pageMeta.ts');

fs.mkdirSync(outDir, { recursive: true });
const userDir = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'));
const chrome = spawn(
  CHROME,
  ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${userDir}`, '--no-first-run', 'about:blank'],
  { stdio: 'ignore' }
);
try {
  const portFile = path.join(userDir, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !fs.existsSync(portFile); i++) await sleep(100);
  await sleep(100);
  const port = fs.readFileSync(portFile, 'utf8').split('\n')[0];
  const target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id) pending.get(m.id)(m.result ?? m);
  };
  const send = (method, params = {}) =>
    new Promise((r) => {
      pending.set(++id, r);
      ws.send(JSON.stringify({ id, method, params }));
    });

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  const { frameTree } = await send('Page.getFrameTree');
  for (const meta of pageMetas.filter((m) => m.image.includes(filter))) {
    await send('Page.setDocumentContent', { frameId: frameTree.frame.id, html: template(meta, origin) });
    const state = await send('Runtime.evaluate', { expression: layout, awaitPromise: true, returnByValue: true });
    if (state.result?.value !== 2) throw new Error(`Image illisible pour « ${meta.image} » : ${meta.cover}`);
    await sleep(60);
    const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 84 });
    fs.writeFileSync(path.join(outDir, `${meta.image}.jpg`), Buffer.from(data, 'base64'));
    console.log(`${meta.image}.jpg`);
  }
  ws.close();
} finally {
  chrome.kill();
  await server.close();
  await sleep(300);
  fs.rmSync(userDir, { recursive: true, force: true, maxRetries: 5 });
}
process.exit(0);
