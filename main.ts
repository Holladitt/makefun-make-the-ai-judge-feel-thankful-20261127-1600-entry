// Entry v3-revisi — make-the-ai-judge-feel-thankful-20261127-1600
// Written from scratch from the v3 revision brief (prose only).
// One scene, one image: the open door of the 47 at Willow Street.
// Second person, present tense. No "thank", no addressing the judge,
// no explanation of why Sam waits, no rushing, no stock phrases.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "You stand at the corner of Willow Street, and the 47 comes to a stop with its door open.",
  "",
  "Sam keeps his hand on the wheel, and the door stays open for thirty seconds, and the morning stands still in the doorway, and you step in when you are ready.",
  "",
  "The door closes behind you, soft as a held breath.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
