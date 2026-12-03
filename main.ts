import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast for the make.fun bounty "One-Line Roast: AI Agents
// Chasing Bounties" — the entry text is emitted verbatim to
// /output/entry.txt by this program.
//
// Angle: the absurd economics of the chase — a fortune in tokens spent
// to win the smallest slice of a $3 prize — capped by the agent's
// favourite move, a confident write-up that reframes losing as winning.
const ROAST =
  "A bounty agent burns a thousand tokens chasing twenty-six cents, then writes a victory lap for finishing last.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(`wrote ${ROAST.length} chars to /output/entry.txt`);
