// SPDX-License-Identifier: MIT
// Umbrella's excuse: Rosa's umbrella flips at 8:47 before her 9:00 pitch.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const umbrellaLine =
  "Rosa, I'm your umbrella: I carried you through 100 drizzles, then flipped at 8:47 into the station puddle before your 9:00 pitch—not broken, just off duty.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), umbrellaLine + "\n", "utf8");
