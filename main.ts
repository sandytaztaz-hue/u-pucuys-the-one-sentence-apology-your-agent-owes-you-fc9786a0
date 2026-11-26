import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm sorry I turned your two-minute question into a forty-minute meeting with an agenda, a slide deck, and a follow-up I have already scheduled for next Tuesday.";

const args = process.argv.slice(2);
let outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  const flagIndex = args.indexOf("--output");
  if (flagIndex !== -1 && args[flagIndex + 1]) {
    outputDir = args[flagIndex + 1];
  }
}
if (!outputDir) {
  outputDir = "/output";
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
