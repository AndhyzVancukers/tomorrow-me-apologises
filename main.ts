// The Honest Excuse — one line for the boss, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised after a read-aloud: plainer confession up front, and the
// deadline itself gets the last beat instead of the apology alone.
const excuse =
  "Honestly? I kept handing it to tomorrow-me, who sounded extremely capable in every meeting — today he showed up, saw the deadline, and sent this apology instead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log(`(${excuse.length} characters)`);
