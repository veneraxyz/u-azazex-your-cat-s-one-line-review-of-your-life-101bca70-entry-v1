// Your Cat's One-Line Review of Your Life Choices
//
// Voice choices: the cat rates its human like a disappointing service,
// but by a purely feline standard — the stars go to the sunbeam, not
// the human. Work and rent exist only to fund that sunbeam, dating is
// a territorial invasion of the lap spot, and the review lands on one
// final image: the cat defending its territory from atop the fridge.
// No name, no personal facts: any working, dating human fits.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Two stars, both awarded to the sunbeam you abandon ten hours a day to pay its rent — then your dates take my lap spot, so I defend my territory from atop the fridge.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), REVIEW + "\n", "utf8");
