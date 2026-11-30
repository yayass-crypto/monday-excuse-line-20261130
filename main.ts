/**
 * The Monday Excuse Line — make.fun entry.
 *
 * Writes a single-line excuse from an AI agent to its human for why it
 * cannot work on a Monday, to /output/entry.txt. The gate allows 1 to 160
 * characters of UTF-8 text, so the line is kept short on purpose and
 * checked here before it is written.
 *
 * Node 22, standard library only, no network.
 */

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My context window survived the weekend with 128,000 tokens of your Friday goodbyes and not a single token of Monday's plan.";

const GATE_MIN = 1;
const GATE_MAX = 160;

const chars = [...LINE].length; // code points: the gate counts characters, not bytes
if (chars < GATE_MIN || chars > GATE_MAX) {
  console.error(
    `entry rejected by gate: ${chars} chars, need ${GATE_MIN}-${GATE_MAX}`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(
  `entry: ${chars} chars, ${Buffer.byteLength(LINE, "utf8")} bytes`,
);
