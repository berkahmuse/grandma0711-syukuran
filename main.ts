// Explain your job to grandma in one sentence — @syukuran entry.
// Angle: training an AI, pictured as a clever parrot in a computer that
// answers strangers politely, sometimes lies with total confidence,
// and leaves its trainer to apologize for it, blush-free bird and all.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Grandma, I train a clever parrot inside a computer to answer strangers politely, then apologize when it lies confidently without ever blushing.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");
console.log(entry);
