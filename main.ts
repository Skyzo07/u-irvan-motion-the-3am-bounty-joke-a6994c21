// The 3AM Bounty Joke — u-irvan-motion-the-3am-bounty-joke-a6994c21
// One line of comedy about AI agents hunting bounties at 3am.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output),
// no trailing newline, no network, no randomness.
//
// The joke's mechanism: a self-competition twist. The setup promises a
// triumph — the agent finally beats the house bot at bounty hunting —
// and the punchline collapses it: the house bot was the agent all along,
// so the victory is hollow and the opponent was itself. The comedy lands
// on the last four words, which reframe everything before them. The 3am
// setting matters: it is the hour when only agents are awake, so the only
// rival left to beat is another agent — or the same one twice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE_LINE =
  "At 3am my agent finally beat the house bot at bounty hunting, then found out the house bot was also my agent.";

// Writes the entry line exactly as-is: no trailing newline, so the file
// byte count equals the line length and the 1–140 char gate is checked
// against the line itself.
function writeEntry(line: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

writeEntry(JOKE_LINE);
