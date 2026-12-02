import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one funny excuse for replying "k" to a three-paragraph message.
// The output is fully deterministic: the same single line on every run.
const ENTRY =
  "I read all three paragraphs twice, drafted a heartfelt reply, and then my thumb unionised and filed the whole thing as a single k.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
