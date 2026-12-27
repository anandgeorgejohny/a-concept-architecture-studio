#!/usr/bin/env node
// Decode base64-encoded WebP assets from assets-src/ into public/media/.
// Source files: assets-src/<name>.webp.b64.txt  ->  public/media/<name>.webp
// Idempotent: safe to run repeatedly (predev/prebuild); unchanged files are left as-is.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "assets-src");
const outDir = join(root, "public", "media");

mkdirSync(outDir, { recursive: true });

if (!existsSync(srcDir)) {
  console.warn(`[prepare-assets] assets-src/ not found at ${srcDir} — skipping.`);
  process.exit(0);
}

const files = readdirSync(srcDir)
  .filter((f) => f.endsWith(".webp.b64.txt"))
  .sort();

if (files.length === 0) {
  console.warn("[prepare-assets] No *.webp.b64.txt files in assets-src/ — nothing to do.");
  process.exit(0);
}

let total = 0;
for (const file of files) {
  const outName = file.slice(0, -".b64.txt".length); // <name>.webp
  const outPath = join(outDir, outName);
  const b64 = readFileSync(join(srcDir, file), "utf8").replace(/\s+/g, "");
  const data = Buffer.from(b64, "base64");

  let status = "written";
  if (existsSync(outPath)) {
    const existing = readFileSync(outPath);
    if (existing.equals(data)) status = "unchanged";
  }
  if (status === "written") writeFileSync(outPath, data);

  total += data.length;
  console.log(
    `[prepare-assets] ${status.padEnd(9)} public/media/${outName}  ${(data.length / 1024).toFixed(1)} KB`,
  );
}

console.log(
  `[prepare-assets] Done: ${files.length} file(s), ${(total / 1024).toFixed(1)} KB total in public/media/`,
);
