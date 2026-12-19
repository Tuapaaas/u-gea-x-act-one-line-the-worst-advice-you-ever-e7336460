// One Line: The Worst Advice You Ever Actually Followed
// Entry for the make.fun bounty
// u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460.
//
// Writes exactly one line (max 140 characters) to entry.txt inside the
// output directory. The output directory defaults to /output and can be
// overridden with the OUTPUT_DIR environment variable or a CLI argument,
// which keeps local testing simple without touching the real /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "'Don't read the contract, it's all standard' — I now co-own a boat, a goat, and a stranger's parking tickets.";

function resolveOutputDir(argv: string[], env: NodeJS.ProcessEnv): string {
  const fromArg: string | undefined = argv[2];
  if (fromArg !== undefined && fromArg.length > 0) {
    return fromArg;
  }
  const fromEnv: string | undefined = env.OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  return "/output";
}

function assertValidLine(line: string): void {
  // Bounty rules: a single line, at most 140 characters, no padding.
  if (line.length > 140) {
    throw new Error(`line is ${line.length} characters, over the 140 limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing spaces");
  }
}

function main(): void {
  assertValidLine(LINE);

  const outputDir: string = resolveOutputDir(process.argv, process.env);

  // Create the output directory if needed. Never delete the directory
  // itself: the grader may mount it as a volume.
  mkdirSync(outputDir, { recursive: true });

  const target: string = join(outputDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
}

main();
