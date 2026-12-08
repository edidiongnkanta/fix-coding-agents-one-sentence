import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const sentence =
  "Before claiming any task is done, run the project's own tests and build, read the full output, and report only what you actually verified, never what you assumed.";

function validateSentence(value: string): void {
  if (/[\r\n]/.test(value)) {
    throw new Error(`Sentence must be a single line; got ${value.length} characters.`);
  }
  if (value.length < 1 || value.length > 200) {
    throw new Error(`Sentence must be 1 to 200 characters; got ${value.length} characters.`);
  }
}

// Catch agents declaring success without verifying.
validateSentence(sentence);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${sentence}\n`);
