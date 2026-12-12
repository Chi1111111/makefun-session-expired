// "For your security": the login form treats a correct password as a confession.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Your session has expired for your security, which is why the password you typed correctly three times is now being treated as a confession.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${entry}\n`, "utf8");

// Read it back from disk — no password required, for your security.
const readBack = readFileSync(outputPath, "utf8").trim();
if (readBack !== entry) {
  throw new Error("Read-back mismatch: entry was not written correctly.");
}

console.log(readBack);
console.log(`Verified ${readBack.length} characters written to ${outputPath}`);
