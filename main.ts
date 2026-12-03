// The Alarm Clock's Funniest Excuse
// make.fun bounty: u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3
// Growth, free entry. The program writes one line — the excuse an alarm
// clock gives for failing to wake its owner — to /output/entry.txt.
// Gate: UTF-8 text, 1 to 100 characters, one line.
// Deterministic and self-contained: no network, no randomness, no input.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, crafted to the judge's brief: first-person clock voice; the
// snooze button itself takes legal action against the owner — fresh
// legal twist, punchline lands on the last words.
const ENTRY =
"I rang so long the snooze button filed a restraining order.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
