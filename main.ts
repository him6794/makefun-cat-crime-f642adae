// Cat Crime Scene: Wordless Comedy — writes our original generated
// 1024x1024 ink-and-watercolor illustration (scene.jpg, 316 KB) to /output/entry.png.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(ROOT, 'scene.jpg'), join(OUTPUT_DIR, 'entry.png'));
