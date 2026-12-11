import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It works on my machine: it has the uncommitted hotfix, a .env from March, and Tuesday's cached login. Prod, unveiled at the 9 a.m. client demo, had none of them, only a polite blank page.";

if ([...line].length > 200 || line.includes("\n")) {
  throw new Error("entry must be one line of at most 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
