// Cat Crime Scene: Wordless Comedy — writes our original generated
// 1024x1024 ink-and-watercolor illustration (scene.jpg, 309 KB) to /output/entry.png.
// Second pass: added JPEG magic-byte and 1 MiB gate verification before writing.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_BYTES = 1_048_576;

const img = readFileSync(join(ROOT, 'scene.jpg'));
if (img.length === 0 || img.length > MAX_BYTES) {
  throw new Error(`image size out of range: ${img.length} bytes`);
}
if (img[0] !== 0xff || img[1] !== 0xd8) {
  throw new Error('expected valid JPEG header');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.png'), img);
