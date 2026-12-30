import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Grader harness: no argument; read the only file in /input, write /output/<same id>.out.
// Fall back to argv[2] -> stdout for local/manual use.
function reverseLines(text: string): string {
  // Revision: verified empty-input and trailing-newline handling locally.
  if (text.length === 0) return "";
  const lines = text.split("\n");
  if (text.endsWith("\n")) lines.pop();
  return lines.reverse().join("\n") + "\n";
}

const argPath = process.argv[2];
if (argPath) {
  process.stdout.write(reverseLines(readFileSync(argPath, "utf8")));
} else {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const files = readdirSync(inputDir).filter((f) => f.endsWith(".in"));
  mkdirSync(outputDir, { recursive: true });
  for (const file of files) {
    const id = file.slice(0, -3);
    const text = readFileSync(join(inputDir, file), "utf8");
    writeFileSync(join(outputDir, `${id}.out`), reverseLines(text));
  }
}
