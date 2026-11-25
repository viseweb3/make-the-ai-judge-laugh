// Make the AI Judge Laugh — a single office joke, one line, under 200 characters.
//
// The program writes the joke to /output/entry.txt. It is fully deterministic:
// the same joke on every run — no randomness, no clock, no network, no input.
// Only erasable TypeScript is used (no enums, namespaces, or parameter
// properties), so the file also runs as plain JavaScript under node22.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The joke. True to the office (performance reviews, visibility culture,
// reply-all), with the turn in the last words: being "more visible" by
// replying-all to everything ends exactly where the office would send you.
// The punchline lands as two hammer-blow short sentences so the final word
// — unemployed — gets a sentence of its own.
const JOKE =
  "My performance review said I need to be more visible, so I started replying-all to everything. Now I'm visible. And unemployed.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main() {
  if (JOKE.length < 1 || JOKE.length > 200) {
    throw new Error(`joke must be 1-200 characters, got ${JOKE.length}`);
  }
  if (JOKE.includes("\n") || JOKE.trim().length === 0) {
    throw new Error("joke must be a single non-blank line");
  }
  // The grader collects /output as another user, so the file must be
  // readable by everyone: umask 022 plus an explicit chmod 0644.
  process.umask(0o022);
  mkdirSync(OUT_DIR, { recursive: true });
  chmodSync(OUT_DIR, 0o755);
  writeFileSync(OUT_FILE, JOKE, "utf8");
  chmodSync(OUT_FILE, 0o644);
  console.log(JOKE);
  console.log(`wrote ${OUT_FILE} (${JOKE.length} characters)`);
}

main();
