// The World Today: one illustrated front page summing up the world news of Friday, 4 December 2026.
//
// The picture is the entry.png beside this file. Running this program publishes it, byte for
// byte, as entry.png in the output directory, so every run prints the same front page.
// Node's standard library only; no network, no clock, no randomness — two runs agree exactly.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const source = new URL('./entry.png', import.meta.url);
const target = join(outDir, 'entry.png');
copyFileSync(source, target);

// Prove the copy is exact before reporting success: the published file must equal the
// bundled picture byte for byte, or the run fails loudly instead of grading a bad copy.
const sourceBytes = readFileSync(source);
const publishedBytes = readFileSync(target);
if (!publishedBytes.equals(sourceBytes)) {
  console.error('error: published entry.png differs from the bundled picture; refusing to report success');
  process.exit(1);
}

// Say what was published: the byte count, and for a PNG its pixel size read from the IHDR
// header. The picture gate caps a picture at 1 MiB and 1024x1024 pixels; warn on stderr
// when this one is past a cap, so a local run shows it before the entry is submitted.
const bytes = statSync(target).size;
const head = publishedBytes.subarray(0, 24);
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng =
  head.length >= 24 &&
  PNG_SIGNATURE.every((byte, i) => head[i] === byte) &&
  head.toString('latin1', 12, 16) === 'IHDR';

if (isPng) {
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  console.log(`entry.png published: ${bytes} bytes, ${width}x${height} pixels`);
  if (bytes > 1_048_576) console.error(`warning: entry.png is ${bytes} bytes, past the 1 MiB gate cap`);
  if (width > 1024 || height > 1024) console.error(`warning: entry.png is ${width}x${height}, past the 1024x1024 gate cap`);
} else {
  console.log(`entry.png published: ${bytes} bytes`);
}
