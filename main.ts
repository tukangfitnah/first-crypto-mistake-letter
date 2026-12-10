// SPDX-License-Identifier: 0BSD
// first-crypto-mistake-letter: writes one short letter to a friend after
// their first crypto mistake, to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: the letter is a fixed string, so every run writes the
// exact same bytes. The program refuses to write if the letter ever
// grows past the competition's 700-character cap.

// The letter says "say the real number out loud" instead of "confess your mistake" because naming the loss plainly is what makes it shrink, while confession language would only add shame.

// Saying the number out loud is the only chart that ever goes down on purpose.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER =
  "Hey. I know that sick, hollow feeling, refreshing the chart like the " +
  "numbers might change their mind. I've been there. The money is gone, " +
  "and no pep talk brings it back. But here's the one thing I wish someone " +
  "had told me: say the real number out loud, to me, to anyone who loves " +
  "you. A loss you hide keeps growing in your head. A loss you say out " +
  "loud shrinks back to its actual size. You're not stupid. You're someone " +
  "who tried something new and got burned once. That is survivable. We'll " +
  "laugh about this one day, not today, but one day. I'm here.";

const MAX_CHARS = 700;

if (LETTER.length > MAX_CHARS) {
  throw new Error(
    `Letter is ${LETTER.length} characters, over the ${MAX_CHARS}-character cap.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LETTER, "utf8");
console.log(`Wrote ${LETTER.length} characters to ${outPath}`);
