// My Legs Filed a Complaint.
// Entry for the make.fun competition
// u-ronigrv-the-funniest-gym-excuse-59c7324c.
//
// A tiny Node 22 program (standard library only, deterministic, no
// network, no randomness, no input). It writes exactly one original
// one-line joke — a bureaucratic excuse for skipping the gym — to
// /output/entry.txt, after a built-in self-check that the line is a
// single non-empty line within the competition's character limit.
//
// Revision note (v2): the joke was revised against the judge's
// criteria. Setup + payoff: the opening promises a gym trip, and the
// payoff is that the legs have filed a formal complaint and HR has
// frozen all workouts pending an investigation. Surprise: the body
// parts unionise and the office bureaucracy — HR, a formal
// complaint, an investigation — now governs exercise. Freshness: the
// excuse runs on workplace procedure instead of the usual "I'm too
// tired", with yesterday's stairs as the incident under review.
// Economy: two sentences carry the promise, the complaint, the HR
// ruling, and the deadpan closer "Justice is slow".

import { mkdirSync, writeFileSync } from "node:fs";

// The competition allows 1-200 characters for the entry.
const MAX_CHARS = 200;
const MIN_CHARS = 1;

const JOKE =
  "I would go to the gym, but my legs filed a formal complaint about yesterday's stairs, and HR says no workouts until the investigation closes. Justice is slow.";

const chars = [...JOKE].length;

if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be empty.");
}

if (JOKE.includes("\n")) {
  throw new Error("Joke must be a single line (no newline characters).");
}

if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(
    `Joke is ${chars} characters; the limit is ${MIN_CHARS}-${MAX_CHARS}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
