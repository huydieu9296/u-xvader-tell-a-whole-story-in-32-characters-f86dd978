// Tell a Whole Story in 32 Characters — make.fun entry
// Writes a single Wi-Fi network name (<=32 chars) to /output/entry.txt.
//
// The name: "WiFiWentOutForMilkNeverBack" (27 characters)
// The joke: a twist on the classic "dad went out for milk and never came
// back" meme — except here it is the Wi-Fi itself that left. A passer-by
// scanning the network list instantly gets the whole story: someone's
// Wi-Fi walked out for milk one day and never came home, and the household
// has been living with the loss ever since. One line, one character
// (the router), one thing that happened — a whole tiny tragedy in 27 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "WiFiWentOutForMilkNeverBack";

if ([...ENTRY].length > 32) {
  throw new Error(`entry is ${[...ENTRY].length} chars, over the 32-char cap`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length}-char entry to ${outPath}`);
