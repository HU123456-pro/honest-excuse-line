// The excuse that is a little too honest to argue with.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sorry it's late: I spent Tuesday making the deck look done, then Wednesday discovering the numbers underneath weren't.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
