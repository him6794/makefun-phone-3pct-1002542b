import { writeFileSync, mkdirSync } from 'node:fs';

const LINE =
  '3% left — I am not dying, I am just on my lunch break, and the next phone can cover my shifts.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
