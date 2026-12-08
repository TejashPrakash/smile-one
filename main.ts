import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Somewhere a dog just heard the word 'walk' and lost its entire mind, " +
  "which is proof that joy is still running loose out here.";

console.log(SENTENCE);

// /output is preferred, MAKEFUN_OUTPUT_DIR is the fallback; stdout always has it.
const candidateDirs = ["/output", process.env.MAKEFUN_OUTPUT_DIR].filter(
  (dir): dir is string => Boolean(dir),
);

for (const dir of candidateDirs) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), `${SENTENCE}\n`, "utf8");
    break;
  } catch (error) {
    console.warn(`Skipping ${dir}: ${(error as Error).message}`);
  }
}
