import { mkdirSync, writeFileSync } from "node:fs";

// A sticky note that is half love letter, half witness-protection pact:
// the good yogurt survives only because it hides behind the one thing
// no kid in this house has ever voluntarily touched. The warmth is in
// the conspiracy: somebody thought of you before you were even awake,
// then immediately denied everything for plausible deniability.
const line =
  "I hid the good yogurt behind the kale for you. If the kids find it, we never spoke. Morning, love.";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${line}\n`, "utf8");
