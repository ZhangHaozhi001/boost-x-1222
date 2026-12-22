import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const sourcePath: string = join(botDir, "POSTS.json");
const destinationPath: string = join(outputDir, "POSTS.json");

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, destinationPath);
} catch {
  process.exit(1);
}
