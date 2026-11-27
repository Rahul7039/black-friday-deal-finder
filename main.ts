// Deal Radar — hand-in entrypoint (Node 22+, standard library only).
//
// The site itself is plain static files in app/ (index.html, CSS, ES modules,
// and the deal data in data.js); nothing it runs or shows loads over the
// network, and every deal links out to the store that sells it.
//
// This script is what turns the repository into a submission: it stages a
// clean copy of app/ and screenshots/ under the output directory, then asks
// the vendored make.fun library (vendor/makefun-frontend.ts, copied from the
// kit and left untouched — the scorer requires dossier.json to be exactly
// what that library writes) to write /output/dossier.json, the summary the
// judge reads: the screenshots, the first load's files and bytes, and the
// source.
//
// Run it outside the grader's container with MAKEFUN_OUTPUT_DIR standing
// in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Where this file lives, and where the staged copy goes. The grader passes
// /output; locally MAKEFUN_OUTPUT_DIR overrides it.
const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// --- stage the site -------------------------------------------------------
// Copy app/ wholesale, then screenshots/ on top of a fresh folder so a
// stale image from an earlier run can never sneak into the submission.
mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(outDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), shotsDir, { recursive: true });
}

// --- sanity checks before anything is written -----------------------------
// A dossier with no screenshots is not a real entry: the cover is the first
// thing the judge sees, and a missing screenshots/ folder means the build
// never ran. Refuse loudly instead of handing in an empty shell.
const shots = readdirSync(shotsDir).filter((f) => /\.(png|jpe?g)$/i.test(f));
if (shots.length === 0) {
  throw new Error('no screenshots found in screenshots/ — take them first (see README.md), then re-run');
}

// Keep the entry inside the scorer's caps, and say so if it is not: at most
// 4 screenshots, each at most 256 KiB; at most 993 files and directories in
// app/, 16 MiB of app files in total (the caps in reference/gate.json —
// only text_max_bytes shapes the dossier bytes, the rest refuse an entry
// the scorer would refuse).
const tooBig = shots.filter((f) => statSync(join(shotsDir, f)).size > 262144);
if (shots.length > 4 || tooBig.length > 0) {
  throw new Error(
    `screenshots exceed the caps: ${shots.length} files (max 4)` +
      (tooBig.length ? `; over 256 KiB: ${tooBig.join(', ')}` : ''),
  );
}

// --- write the dossier ----------------------------------------------------
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// --- report what was handed in --------------------------------------------
const appFiles = readdirSync(join(outDir, 'app'));
console.log(`Deal Radar handed in to ${outDir}:`);
console.log(`  app/            ${appFiles.join(', ')} (${appFiles.length} files)`);
console.log(`  screenshots/    ${shots.length} shot(s): ${shots.sort().join(', ')}`);
console.log('  dossier.json    written (byte-for-byte what vendor/makefun-frontend.ts writes)');
