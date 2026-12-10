import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const root = process.cwd();
const ignored = new Set(['node_modules', '.git', '.temp_plugins']);
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && full.endsWith('.js')) files.push(full);
  }
}
walk(root);
let failed = 0;
for (const file of files) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (result.status !== 0) {
    failed++;
    process.stderr.write(`\n[SYNTAX ERROR] ${path.relative(root, file)}\n${result.stderr || result.stdout}`);
  }
}
console.log(`[ALEXA-MD] Checked ${files.length} JavaScript files; failures: ${failed}`);
if (failed) process.exit(1);
