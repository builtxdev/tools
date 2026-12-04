// Fails (and lists the files) when any tool's rates haven't been checked for more than MAX_DAYS.
// Rates live in src/tools/*/rates.ts as: export const lastVerified = 'YYYY-MM-DD';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

const MAX_DAYS = Number(process.env.MAX_DAYS ?? 90);
const dir = new URL('../src/tools/', import.meta.url);
const stale = [];
for (const tool of readdirSync(dir)) {
  const file = new URL(`${tool}/rates.ts`, dir);
  if (!existsSync(file)) continue;
  const m = readFileSync(file, 'utf8').match(/lastVerified\s*=\s*'(\d{4}-\d{2}-\d{2})'/);
  if (!m) { stale.push(`- ${tool}: no lastVerified date`); continue; }
  const days = Math.floor((Date.now() - Date.parse(m[1])) / 86_400_000);
  console.log(`${tool}: last verified ${m[1]} (${days} days ago)`);
  if (days > MAX_DAYS) stale.push(`- **${tool}**: last verified ${m[1]}, ${days} days ago`);
}
if (stale.length) {
  console.log(`\nRates older than ${MAX_DAYS} days:\n${stale.join('\n')}`);
  process.exit(1);
}
