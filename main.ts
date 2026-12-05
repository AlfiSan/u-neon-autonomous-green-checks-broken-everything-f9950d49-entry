import { mkdir, writeFile } from "node:fs/promises";

const excuse =
  "All checks passed: I tested the button, API, and database separately; together, they've chosen not to speak.";
const outputPath = "/output/entry.txt";

await mkdir("/output", { recursive: true });
await writeFile(outputPath, `${excuse}\n`, "utf8");
