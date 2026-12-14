// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
const SNOOZES = 9;
const confession =
  "I did ring — you hit snooze nine times, so I assumed we were in a long-distance relationship and stopped calling.";

const n = [...confession].length;
if (n === 0 || n > LIMIT) throw new Error(`alarm confession is ${n} chars (limit ${LIMIT})`);
if (/[\r\n]/.test(confession)) throw new Error("single line required");
if (!confession.includes("nine")) throw new Error(`expected ${SNOOZES} snoozes`);

const dir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), confession + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), confession + "\n", "utf8");
}
console.log(confession);
