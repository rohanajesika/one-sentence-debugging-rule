// The One-Sentence Debugging Rule
// Competition: u-makoyo-del-the-one-sentence-debugging-rule-b76110ed
//
// The entry writes exactly one debugging rule to /output/entry.txt.
// The rule is one sentence, under 200 characters, for developers and
// AI coding agents.
//
// Trap chosen in Riset: the STALE BUILD. The code actually running is
// not the code you just changed — a rebuilt binary never deployed, a
// cached artifact, an old container still serving. You then debug a bug
// that is already fixed, in code that no longer exists on disk. The
// field is saturated with silent-failure and environment-diff rules
// (~80-90 titles each); the stale-build trap is nearly absent
// (git: 1 title, cache: 9), so the rule also stands out pairwise.
//
// The move is concrete and same-day: print the build hash before you
// debug anything else. If the hash is not the one you just built, stop
// debugging and fix the deploy, not the code.
//
// The vivid hook is "yesterday's binary" — a concrete image, not a
// literal statement — plus an explicit time cost ("an hour") so the
// leverage is named, not implied.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single debugging rule. One string literal, so the output is
// byte-deterministic across runs: no timestamps, no randomness, no
// environment reads, no network.
// v2 revision (after mock-judge, see debugging-rule-mockjudge.md): added
// ", a ten-second check" — the check's cost (ten seconds) now contrasts
// explicitly with the cost of skipping it (an hour), sharpening the
// concreteness and leverage criteria against the strongest rival in the
// field (the "200 OK, 0 rows changed" receipt rule).
const RULE =
  "Prove the running code is the code you just changed \u2014 print its " +
  "build hash first, a ten-second check, or you will spend an hour " +
  "debugging yesterday\u2019s binary.";

// The gate allows 1..200 UTF-8 characters, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function main(): void {
  const text = RULE.trim();

  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `rule must be ${MIN_CHARS}..${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.split("\n").length !== 1) {
    throw new Error("rule must be a single line");
  }
  if (!text.endsWith(".")) {
    throw new Error("rule must be one sentence ending with a period");
  }

  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");

  console.log(`wrote ${text.length} characters to ${outPath}`);
  console.log(text);
}

main();
