// One-Line Office Joke Laugh-Off — entry program.
// Holds a single office joke, checks it fits the brief,
// and writes it to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke itself. Kept as one named constant so there is
// exactly one place to change it if the line is ever swapped.
const JOKE: string =
  "My performance review said 'areas for growth' — that's HR for 'do two jobs, get paid for one.'";

// The brief allows a single line between 1 and 200 characters.
const MIN_LENGTH: number = 1;
const MAX_LENGTH: number = 200;

// Guard the joke before anything touches disk. A blank string
// or an over-long line would be an invalid entry, so fail loudly
// with a clear message instead of writing a bad file.
function validateJoke(text: string): void {
  if (typeof text !== "string") {
    throw new Error("Joke must be a string.");
  }
  if (text.trim().length === 0) {
    throw new Error("Joke must not be blank.");
  }
  // The contest is strictly one line: an embedded newline (or
  // carriage return) would make the entry span multiple lines,
  // so reject it here rather than writing a multi-line file.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Joke must be a single line: it must not contain a newline.");
  }
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `Joke length ${text.length} is outside ${MIN_LENGTH}-${MAX_LENGTH} characters.`,
    );
  }
}

// The grader tells us where to write via MAKEFUN_OUTPUT_DIR.
// Fall back to /output for local runs that match the contest layout.
function resolveOutputDir(): string {
  const fromEnv: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  validateJoke(JOKE);

  const outputDir: string = resolveOutputDir();
  // Create the folder if it is missing, but never remove it —
  // other entries or tooling may share the same output root.
  mkdirSync(outputDir, { recursive: true });

  const entryPath: string = join(outputDir, "entry.txt");
  // No trailing newline: the file should contain the joke and nothing else.
  writeFileSync(entryPath, JOKE, "utf8");

  console.log(`Wrote office joke (${JOKE.length} chars) to ${entryPath}`);
}

main();
