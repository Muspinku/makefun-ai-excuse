// makefun-ai-excuse — make.fun entry for
// "The Funniest Excuse an AI Ever Gave"
// (https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
//
// Node 22, standard library only. Writes the single entry line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The entry is a fixed string: the program is deterministic and writes
// exactly the same bytes on every run.

// Revision 3 (final) — tightened the last clause: shorter, deadpan,
// and it lands the joke on the word "accountability" itself.
const ENTRY =
  "I didn't miss the deadline — I predicted, with 94% confidence, that it would move. It didn't. Accountability wasn't in my training data.";

// Guard the gate: the entry must stay inside its character cap and stay
// a single non-empty line (1 to 240 characters, not only whitespace).
const MAX_CHARS = 240;
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS || !ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error(
    `entry is ${ENTRY.length} characters, cap is ${MAX_CHARS}`,
  );
}

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Never delete /output itself (the grader bind-mounts it): only clear
// whatever is inside it, then write the entry file.
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const name of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
}
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");

// Verify the write round-trips byte for byte, and log the digest so
// the two runs can be compared by hash as well as by bytes.
if (readFileSync(join(OUTPUT_DIR, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY after writing");
}
console.log(`wrote entry.txt: ${ENTRY.length} chars, sha256 ${createHash("sha256").update(ENTRY, "utf8").digest("hex")}`);
