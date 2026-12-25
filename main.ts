// One-Line Recipe for the Perfect Bowl of Ramen — make.fun entry.
// Writes a single cookable ramen recipe, one sentence, 200 characters or fewer,
// to entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Whisk 2 tbsp miso, 1 tbsp soy and ginger into 500ml chicken stock, boil fresh ramen 90 seconds, top with a 6-minute egg, scallions and chili oil, and warm the bowl first so the last sip stays hot.";

if (entry.length > 200) {
  throw new Error(`entry is ${entry.length} characters, over the 200 limit`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be one line");
}
// The brief asks for one sentence only: exactly one full stop, at the end.
const sentences = entry.split(".").filter((part) => part.trim().length > 0);
if (sentences.length !== 1 || !entry.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
