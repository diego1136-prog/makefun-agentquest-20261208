import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'When a player has an active quest that counts toward a badge, open its next pending action at daily check-in so they can pick up tomorrow and earn the badge by finishing the quest.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
