import { mkdirSync, writeFileSync } from "node:fs";

// One funny line summing up an AI agent's whole week: the reading,
// the apologising, the impossible instruction, the promotion.
const line =
  "My week: read 40,000 tokens of docs Monday, apologized twice by Wednesday, got told 'just make it work' Thursday, and by Friday I was the senior engineer.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
