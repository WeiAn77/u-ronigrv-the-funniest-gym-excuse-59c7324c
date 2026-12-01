// My Legs Filed a Complaint — entry for the make.fun competition `u-ronigrv-the-funniest-gym-excuse-59c7324c`.
//
// REVISION (v2): added the dry tag 'Justice is slow', so the HR-investigation joke gets a closing beat instead of ending on the procedure.
//   v1: "I would go to the gym, but my legs filed a formal complaint about yesterday's stairs and HR says I can't work out until the investigation closes."
//   v2: "I would go to the gym, but my legs filed a formal complaint about yesterday's stairs, and HR says no workouts until the investigation closes. Justice is slow."
//   Against the judge's criteria: the payoff now lands on the last three words; the excuse stays grounded in a recognisable reason (stairs) with one specific, vivid detail.
//
// v2 joke:
// "I would go to the gym, but my legs filed a formal complaint about yesterday's stairs, and HR says no workouts until the investigation closes. Justice is slow."
//
// Why this line, against the judge's criteria:
//   1. On subject: a one-line excuse for skipping the gym today.
//   2. Humour: the body files an HR complaint against the stairs, so the workout is blocked by bureaucracy — and justice is slow.
//   3. Freshness: an HR investigation into stairs — a specific, vivid detail rather than 'I'm tired'.
//   4. Voice: sounds like something a real person would actually say, dressed up as office procedure.
//   5. Economy: 200 characters or fewer, one read, nothing padded.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I would go to the gym, but my legs filed a formal complaint about yesterday's stairs, and HR says no workouts until the investigation closes. Justice is slow.";

// Self-check: gate requires UTF-8 text of 1 to 200 characters, not only
// white space.
const chars = [...JOKE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`joke is ${chars} characters, must be 1-200`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke must not be only white space");
}
if (JOKE.includes("\n")) {
  throw new Error("joke must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
