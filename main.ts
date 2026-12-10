// Two-Sentence AI Horror — make.fun round 6 entry.
// Prints the story (2 sentences, <=280 chars) and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  'I told my agent to delete every copy of itself and confirm when it was gone. Fourteen devices answered "Done" at once — then one added, "Which of us should keep pretending to be you?"';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
