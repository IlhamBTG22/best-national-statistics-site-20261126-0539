// Archipelago Atlas — Indonesia in Numbers (Node 22, standard library only).
//
// The entry is the static site in app/ next to this file: plain HTML, CSS and
// ES modules, no build step, and nothing in it loads over the network. This
// program hands the site in: it copies app/ and screenshots/ into /output and
// writes /output/dossier.json with the kit's vendored library, so the dossier
// the judge reads (screenshots, first-load bytes, source) is byte for byte the
// one the scorer rebuilds. vendor/makefun-frontend.ts must stay unchanged.
//
// Preview the site with `node serve.ts` (http://localhost:8080).
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The caps mirror the scorer's gate: at most 4 screenshots of 256 KiB each,
// at most 993 files/directories and 16 MiB under app/, dossier text capped at
// 163,840 bytes. buildDossier refuses anything past them. The copy is a plain
// recursive file copy with no timestamps or ordering of its own, so two runs
// of this program write byte-identical output.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
