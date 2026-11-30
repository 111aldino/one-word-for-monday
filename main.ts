import { mkdirSync, writeFileSync } from "node:fs";

const word = "Dragday";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf-8");
