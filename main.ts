// u-pucuys-the-one-sentence-office-joke-off-58c79c87: one office joke, written to entry.txt.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const filePath = join(dir, 'entry.txt');
const joke = "My manager asked me to rate my own flaws during my review, which felt like setting the coordinates for my own drone strike.";

writeFileSync(filePath, joke, 'utf8');
