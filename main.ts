// Seven-Day Desk-Break Plan — make.fun bounty
// u-kiencx-seven-day-desk-break-plan-ca8b5309
//
// Writes one short seven-day desk-break plan for office workers to
// /output/entry.txt. One routine per day, five minutes or less, no
// equipment. Every day names its exact moves, how long to hold or
// repeat them, and when in the workday to do it; every day ends with
// the same eye rest and breathing reset. All moves are gentle,
// seated or standing at the desk, with no risky positions.

import { mkdirSync, writeFileSync } from "node:fs";

const PLAN = [
  "7-DAY DESK-BREAK PLAN: 5 min/day, no equipment. Move slowly; stop if it hurts. Each day ends: look 6 m away 20 s, breathe in 4 s, out 6 s, 3x.",
  "",
  "DAY 1 - NECK, 10:30. Shoulder rolls back 10x. Slow neck half-circles, 5 each way. Chin tuck, hold 5 s, 5x.",
  "DAY 2 - SHOULDERS, 11:00. Shrug up, hold 3 s, 8x. Small arm circles, 10x each way. Shoulder-blade squeeze, hold 5 s, 5x.",
  "DAY 3 - BACK, 14:00. Reach arms up, hold 10 s. Seated twist, hold 15 s each side. Chair cat-cow: round back, then arch, 5 slow rounds.",
  "DAY 4 - EYES & WRISTS, 15:30. Look far 20 s, then near 10 s, 3x. Blink slowly 10x. Wrist circles, 10x each way.",
  "DAY 5 - POSTURE, 10:00. Sit tall, feet flat. Chin tuck, hold 5 s, 5x. Shoulder-blade squeeze, hold 5 s, 8x.",
  "DAY 6 - HIPS & LEGS, 16:00. Seated march, 10x each leg. Ankle circles, 10x each way. Standing calf raises, 10x.",
  "DAY 7 - FULL RESET, 11:30. Shoulder rolls 10x. Neck half-circles, 5 each way. Seated twist, hold 15 s each side.",
].join("\n");

const text = PLAN.trim() + "\n";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry is ${text.length} characters, must be 1-1000`);
}
if (!text.trim()) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${text.length} characters)`);
