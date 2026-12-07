// THE UNSTEALING — a four-line game pitch for make.fun's
// "The Hundred-Play Pitch Jam" (u-stephenc98-the-hundred-play-pitch-jam-03cea4bd).
//
// The program writes the pitch, exactly four lines, as plain UTF-8 text to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output/entry.txt). It is fully
// deterministic: no clock, no randomness, no network, no input. The same
// bytes are written on every run.
//
// Gate (sealed scorer): entry.txt must be UTF-8 text of 1 to 800 characters,
// not only white space. This pitch is 4 lines, under 120 words and under
// 800 characters (verified locally; see README.md).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const PITCH: string = [
  "THE UNSTEALING",
  "Hook: A retired thief must sneak every stolen treasure back into the museum before dawn, without waking the guards she once outsmarted.",
  "Core loop: In the first 30 seconds, pick three items from your haul, study the night's patrol map, then slip through the skylight as the guard's flashlight sweeps past.",
  "Why replay: Every run deals a new museum wing, new guard routes, and new loot \u2014 and each item doubles as a tool, so a vase muffles footsteps and a portrait becomes a disguise; clean returns in a row unlock harder wings.",
].join("\n") + "\n";

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const outPath: string = join(OUTPUT_DIR, "entry.txt");
  writeFileSync(outPath, PITCH, { encoding: "utf8", mode: 0o644 });
  // writeFileSync's mode is masked by the process umask on creation, so set
  // 0644 explicitly: the entry file must be world-readable for the grader.
  chmodSync(outPath, 0o644);
}

main();
