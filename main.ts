import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "It works on my machine — my .env secretly points API_URL to localhost:3000, so it only dies at 2:47 a.m. with the client screen-sharing and my manager watching.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf-8");
