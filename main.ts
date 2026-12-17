import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Don't tell your mother I gave you $20, dear. Say $10 — she'll match it out of guilt. - Grandma";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
