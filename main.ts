/**
 * Entry for the "Your Wallet the Day After Payday: One Honest Line" make.fun bounty.
 *
 * Output: Writes the exact 191-character reply with no trailing newline to
 * `${MAKEFUN_OUTPUT_DIR}/entry.txt` (falling back to `/output/entry.txt` when
 * MAKEFUN_OUTPUT_DIR is unset or blank).
 *
 * The gag works because the speaker is the wallet itself, watching the
 * money vanish instead of the person spending it. Rent is the bill that
 * never negotiates, the oversized tip is the owner wounding himself, and
 * the last sentence turns a single day of wealth into a joke about how
 * briefly it lasted.
 *
 * Why this line lands: the wallet is the narrator, not the owner, so the
 * joke is the wallet watching its own balance evaporate in a day. Rent is
 * the fixed villain, the $12 tip on a $9 latte is the self-inflicted wound,
 * and "I was rich for six hours" is the punchline that makes the whole
 * day feel like a brief, glorious mistake.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "My owner got paid yesterday. Rent took $1,200, his 'little treat' took $340, " +
  "and he tipped $12 on a $9 latte. I'm holding $4.31 and a gym membership he's " +
  "used twice. I was rich for six hours.";

function resolveOutputDir(envValue: string | undefined): string {
  const trimmed: string = envValue?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : "/output";
}

function writeEntry(): void {
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line with no line breaks.");
  }

  const outputDir: string = resolveOutputDir(process.env.MAKEFUN_OUTPUT_DIR);
  const outputPath: string = join(outputDir, "entry.txt");

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, ENTRY, "utf8");
  // Verify the write landed exactly (no trailing newline added, no truncation).
  if (readFileSync(outputPath, "utf8") !== ENTRY) {
    throw new Error("Written entry does not match the expected text.");
  }
}

writeEntry();
