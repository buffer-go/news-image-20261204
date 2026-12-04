// news-image-20261204 — sum up 4 December 2026 world news in one image.
//
// The program copies the entry image the repository holds to the
// output directory the grader provides. It runs with no network and
// writes the same bytes on every run, so both graded runs agree.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(here, "entry.png");
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  throw new Error(`entry image not found: ${source}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Fail loudly rather than hand the grader a partial image: the copy
// must be byte-identical, so both graded runs write the same bytes.
if (statSync(source).size !== statSync(target).size) {
  throw new Error(`copy incomplete: ${source} -> ${target}`);
}
