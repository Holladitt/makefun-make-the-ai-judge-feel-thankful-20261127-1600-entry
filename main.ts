import * as fs from "node:fs";
import * as path from "node:path";

const TEXT = `In 1987, my uncle Tomas pressed forty cents into my palm outside the bakery on Merdeka Street. I was nine, late for school, and the bus was already pulling away.

I never paid him back. He died in 2003, and the coins stayed in my pocket all the way home.

Last spring I sat on the bench by that bakery, bought two loaves, and left one beside me. When I stood to go, the second loaf was still warm.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`Wrote ${[...TEXT].length} code points to ${path.join(outDir, "entry.txt")}`);
