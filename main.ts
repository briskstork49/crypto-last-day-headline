import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE =
  "BITCOIN DEAD AT 17: LEAVES BEHIND 19 MILLION COINS, NO WILL, AND A GROUP CHAT GONE SILENT";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE, "utf8");
