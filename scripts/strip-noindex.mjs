import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function walk(dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) files.push(...walk(path));
    else files.push(path);
  }
  return files;
}

const files = walk("out");
let changed = 0;

for (const file of files) {
  if (!file.endsWith(".html") && !file.endsWith(".js")) continue;
  const before = readFileSync(file, "utf8");
  if (!before.includes("noindex")) continue;
  writeFileSync(file, before.replaceAll("noindex", "index, follow"));
  changed += 1;
}

const leftover = files.filter((file) => readFileSync(file, "utf8").includes("noindex"));
if (leftover.length) {
  console.error("noindex still present:", leftover);
  process.exit(1);
}

console.log(`Removed noindex from ${changed} exported files.`);
