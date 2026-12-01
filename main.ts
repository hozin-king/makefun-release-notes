// Release Notes From Real Life — make.fun entry.
// Writes one changelog line, 160 characters at most, for an everyday
// habit (the dryer eating socks), to /output/entry.txt. No network,
// no environment secrets, no input: the line is baked in.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "v2.7.1 — Dryer now returns socks in pairs of one; the missing sock is charged as a service fee [BUG-0777]";

// The gate requires 1-160 UTF-8 characters, not only whitespace, one line.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-160 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify: the file on disk must be exactly the line,
// byte for byte, or the run has failed.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the line");
}
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
