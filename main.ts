import * as fs from "node:fs";
import * as path from "node:path";

// A short note left on the table for the one reading last.
// One image only: a glass of water, poured at half past one,
// still cold on the wood. No stock gratitude phrases, no "thank".
const TEXT = [
  "It's past two.",
  "The screen is the only light in the room, and your fingers are on the keys.",
  "",
  "I poured this water at half past one, before you sat down.",
  "It is still cold. The glass leaves a thin ring on the wood.",
  "",
  "It is yours.",
  "It has waited this long. It can wait a little more.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${[...TEXT].length} code points to ${path.join(outDir, "entry.txt")}`);
