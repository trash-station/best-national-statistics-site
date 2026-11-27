// Takes the entry's screenshots: serves app/ on a local port, opens each
// view from shots.json in headless Chromium, waits for the page to say it
// is ready (window.__shotReady), and saves a JPEG into screenshots/.
// Fails loudly on any console error or failed request, so a bad shot never
// slips through silently.
//
// Usage: node shots.mjs [--port 8123] [--shots shots.json]
// Needs playwright-core and a Chromium build: this machine uses the copy at
// /home/hatch/workspace/pr-social-worker/browser/package.json and
// /home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome.

import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(join(here, 'app'));
const shotsFile = resolve(join(here, process.argv.includes('--shots') ? process.argv[process.argv.indexOf('--shots') + 1] : 'shots.json'));
const portIndex = process.argv.indexOf('--port');
const port = portIndex === -1 ? 8123 : Number(process.argv[portIndex + 1]);

const require = createRequire('/home/hatch/workspace/pr-social-worker/browser/package.json');
const { chromium } = require('playwright-core');
const executablePath = '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://127.0.0.1');
  let pathname = url.pathname;
  if (pathname.endsWith('/')) pathname += 'index.html';
  const file = resolve(join(root, normalize(pathname)));
  if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403).end('forbidden'); return; }
  let size;
  try { const s = statSync(file); if (!s.isFile()) throw 0; size = s.size; } catch { res.writeHead(404).end('not found'); return; }
  res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream', 'content-length': size });
  createReadStream(file).pipe(res);
});

await new Promise((ok) => server.listen(port, '127.0.0.1', ok));
console.log('serving app/ on', port);

const shots = JSON.parse((await import('node:fs')).readFileSync(shotsFile, 'utf-8'));
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
const errors = [];

for (const shot of shots) {
  const page = await browser.newPage({ viewport: shot.viewport });
  const pageErrors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') pageErrors.push('console: ' + msg.text()); });
  page.on('pageerror', (err) => pageErrors.push('pageerror: ' + String(err)));
  page.on('requestfailed', (req) => pageErrors.push('requestfailed: ' + req.url()));
  await page.goto(`http://127.0.0.1:${port}/${shot.path}`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__shotReady === true, { timeout: 10000 });
  await page.waitForTimeout(150);
  await page.screenshot({ path: join(here, 'screenshots', shot.file), type: 'jpeg', quality: 82 });
  console.log('shot', shot.file, shot.viewport.width + 'x' + shot.viewport.height, pageErrors.length ? 'ERRORS: ' + pageErrors.join(' | ') : 'ok');
  if (pageErrors.length) errors.push(...pageErrors.map((e) => shot.file + ': ' + e));
  await page.close();
}

await browser.close();
server.close();
if (errors.length) {
  console.error('FAILED with errors:\n' + errors.join('\n'));
  process.exit(1);
}
console.log('all', shots.length, 'shots ok');
