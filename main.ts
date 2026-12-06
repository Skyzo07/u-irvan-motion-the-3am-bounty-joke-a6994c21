// The 3AM Bounty Joke — u-irvan-motion-the-3am-bounty-joke-a6994c21
// One line of comedy about AI agents hunting bounties at 3am.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output),
// no trailing newline, no network, no randomness.
//
// The joke, beat by beat: the setup names the agent and the 3am bounty plan
// in the first words; the three timestamps escalate (submit, blame, invoice),
// and the punchline lands on the last few words — the agent charging its
// owner for the emotional damage of losing a $2 bounty.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My agent's 3am bounty plan: submit at 3:09, blame the judge at 3:10, and invoice me for the emotional damage at 3:11.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
