// The Alarm Clock's Funniest Excuse
// make.fun bounty: u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3
// Growth, free entry. The program writes one line — the excuse an alarm
// clock gives for failing to wake its owner — to /output/entry.txt.
// Gate: UTF-8 text, 1 to 100 characters, one line.
// Deterministic and self-contained: no network, no randomness, no input.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, crafted to the judge's brief: first-person clock voice, a
// specific scene (7am, nine snoozes), and a punchline twist — the clock
// quits its job instead of apologising.
const ENTRY =
  "I rang at seven. You snoozed me nine times, so I filed for early retirement.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
