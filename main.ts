import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const sentence =
  "Before claiming any task is done, run the project's own tests and build, read the full output, and report only what you actually verified, never what you assumed.";

// Catch agents declaring success without verifying.
if (sentence.length < 1 || sentence.length > 200 || /[\r\n]/.test(sentence)) {
  throw new Error("Sentence must be a single line of 1 to 200 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${sentence}\n`);
