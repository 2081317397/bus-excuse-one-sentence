// One-sentence excuse, spoken by the bus itself.
// The program writes exactly that sentence to entry.txt in the
// output directory the grader provides, and nothing else.
import * as fs from "node:fs";
import * as path from "node:path";

const excuse =
  "Sorry, I saw you waving and kept rolling anyway, because the last " +
  "time I stopped for you, you climbed aboard, patted every pocket " +
  "twice, and found your transit card in the coat you were already wearing.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), excuse + "\n");
