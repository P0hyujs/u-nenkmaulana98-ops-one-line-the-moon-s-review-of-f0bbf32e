import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the Moon reviewing Earth after four billion years.
// Candidates considered:
// 1. Four billion years I've pulled your tides; you finally looked up,
//    left footprints, and never wrote again.
// 2. Beautiful oceans, I do all the tidal work, and the tenants now
//    stare back and argue about my phases.
// 3. Lovely blue, lights blink on nightly, one species learned to
//    stare back — then taught its machines to.
// 4. I watched you grow oceans, then cities that outshine me; the
//    view is gorgeous, the tenants are loud.
// 5. Four billion years of tides, and you named my dark side for
//    the half you couldn't see.
// 6. I pull your seas twice a day; you repaid me with footprints,
//    a flag, and 56 years of silence.
// Winner below: tides + staring back + footprints in one sting.
const line =
  "★★★★☆ Four billion years pulling your tides, and the first species to stare back left footprints and stopped calling.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 140 || line.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${charCount} characters (need 1-140)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${charCount} characters) to ${outDir}`);
