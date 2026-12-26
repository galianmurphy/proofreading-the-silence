// Entry: the thought while watching typing dots vanish. The
// dots get a whole literary career in one line — novel written,
// novel deleted — and the watcher is left "proofreading the
// silence", which is exactly the anxious work that moment is.
// Writes /output/entry.txt. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const career = 'Those three dots drafted a novel, deleted it,';
const aftermath = 'and left me emotionally proofreading the silence';

const line = `${career} ${aftermath}.`;

if (line.includes('\n')) throw new Error('one line only');
if ([...line].length > 140) throw new Error('over the 140 character gate');

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
