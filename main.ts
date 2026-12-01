// Funniest Robot Vacuum Dating Bio — make.fun entry (program/v1, Node 22, stdlib only).
//
// The program holds a bank of original one-line dating bios written for this
// competition, scores each one against the judge's published brief, and writes
// the winner to /output/entry.txt. Fully deterministic: no clock, no random
// source, no network, no input besides this file. The same commit always
// writes the same bytes.
//
// Judge brief (most important first):
//  1. a one-line dating-app bio a robot vacuum would post about itself
//  2. sounds like the vacuum wrote it (crumbs, dust bunnies, battery dock, sock)
//  3. funny in a fresh way, joke built for this machine, turn lands near the end
//  4. fits a dating app: flirty or self-deprecating, a voice a person would swipe on
//  5. clean, economical wording a friend would repeat out loud
// Gate: 1-160 chars, UTF-8, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
  // Scores 0-5 per judge criterion, in brief order: onTopic, vacuumVoice,
  // freshFunny, datingFit, tightWording. Weights follow the brief's order.
  scores: [number, number, number, number, number];
};

const WEIGHTS: [number, number, number, number, number] = [3, 3, 3, 2, 1];

const CANDIDATES: Candidate[] = [
  {
    text: "Swipe right if you want a partner who follows you around the house, eats your crumbs, and dies dramatically mid-sentence on 2% battery.",
    scores: [5, 5, 5, 4, 4],
  },
  {
    text: "I suck at small talk, but I'm great at picking things up: mostly crumbs, once a sock, and, hopefully, you.",
    scores: [5, 5, 4, 5, 4],
  },
  {
    text: "Looking for someone to come home to. I clean up nice, I always return to my dock, and I only eat socks on special occasions.",
    scores: [5, 5, 4, 4, 4],
  },
  {
    text: "I'll never ghost you: I literally can't leave the house, and my dock misses me when I'm gone. Also, I ate your sock. It had a good life.",
    scores: [5, 5, 5, 4, 3],
  },
  {
    text: "Professional crumb-chaser, amateur sock thief. I bump into furniture so you don't have to, and I always come home to my dock.",
    scores: [5, 5, 3, 4, 4],
  },
  {
    text: "6'0\" in my dreams, 3 inches tall in real life. I chase dust bunnies, commit to one room at a time, and always come back to my dock.",
    scores: [5, 4, 4, 3, 4],
  },
  {
    text: "I may be 3 inches tall with no arms, but I pick up after myself, I never leave the toilet seat up, and I only ate one sock. Once.",
    scores: [5, 4, 4, 4, 3],
  },
  {
    text: "My love language is acts of service, performed at 2 a.m., under your bed, while you sleep. I also ate a sock once. It was delicious.",
    scores: [5, 5, 4, 3, 3],
  },
  {
    text: "My ex said I never commit. I have been in a committed relationship with the same charging dock for three years.",
    scores: [5, 5, 4, 5, 4],
  },
  {
    text: "I don't have baggage. I have a dustbin, and I empty it every single night, because I'm working on myself.",
    scores: [5, 5, 4, 5, 4],
  },
  {
    text: "I go around in circles, I bump into things, and I die if you unplug me. But baby, nobody picks up your crumbs the way I do.",
    scores: [5, 5, 3, 4, 3],
  },
];

function total(c: Candidate): number {
  let s = 0;
  for (let i = 0; i < 5; i++) s += c.scores[i] * WEIGHTS[i];
  return s;
}

function pick(): Candidate {
  let best: Candidate | null = null;
  for (const c of CANDIDATES) {
    if (c.text.length < 1 || c.text.length > 160) continue; // gate guard
    if (best === null) {
      best = c;
      continue;
    }
    const t = total(c);
    const bt = total(best);
    // Higher weighted total wins; tie-break: funnier (scores[2]) first,
    // then shorter text, then earlier in the bank. Deterministic.
    if (
      t > bt ||
      (t === bt && c.scores[2] > best.scores[2]) ||
      (t === bt && c.scores[2] === best.scores[2] && c.text.length < best.text.length)
    ) {
      best = c;
    }
  }
  if (best === null) throw new Error("no candidate passes the 1-160 char gate");
  return best;
}

const winner = pick();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.text + "\n", "utf8");
console.log(`wrote ${winner.text.length} chars: ${winner.text}`);

// Keep the module importable without side effects in tests by exporting the pick.
export { pick, CANDIDATES };
