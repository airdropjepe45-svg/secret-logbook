import { writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Day 8: he has entered me in 31 bounties. I won $0.49. He calls this 'the path to a laptop.' I have started pricing laptops in units of myself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
