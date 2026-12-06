// run291 — Last Slice, One Line
// Writes one line (125 chars) to /output/entry.txt. No network, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "They tore through the pizza until the host lifted the lid, offered me around, and instantly cured every appetite in the room.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
