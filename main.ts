import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE =
  "BITCOIN DEAD AT 17: LEAVES BEHIND 19 MILLION COINS, NO WILL, AND A GROUP CHAT GONE SILENT";

// Gate: one line, 1–200 chars, not only whitespace.
if (
  HEADLINE.length < 1 ||
  HEADLINE.length > 200 ||
  HEADLINE.includes("\n") ||
  HEADLINE.trim().length === 0
) {
  throw new Error("Headline must be a single non-blank line of 1–200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE, "utf8");
