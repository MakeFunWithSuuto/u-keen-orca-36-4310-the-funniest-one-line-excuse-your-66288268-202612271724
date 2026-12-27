import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_LINE =
  "Relax, I'm stalling Monday's grind so you have ten seconds to spot the cat kibble in my bean hopper before I pull the shot.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), EXCUSE_LINE, "utf8");
}

main();
