// Indonesia in Numbers — the hand-in program (Node 22, standard library
// only). The site lives in this directory's app/ folder: plain static files a
// browser opens at app/index.html, with no build step and nothing loaded over
// the network. This program copies app/ and screenshots/ beside it to
// /output and writes /output/dossier.json — the summary the judge reads
// (the screenshots, the first load's files and bytes, and the source) — using
// the vendored make.fun library. vendor/makefun-frontend.ts stays exactly as
// the kit shipped it: the scorer rebuilds the dossier with its own copy and
// requires the two to match byte for byte.
//
// Run it locally with:   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site with:   node serve.ts   (then http://localhost:8080)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files in app/ or 16 MiB
// of app files, app/ counting beside /output's own 1000-entry cap).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
