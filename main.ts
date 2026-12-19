// Late-excuse one-liner entry: emits a single funny line, nothing else.
const { mkdirSync, writeFileSync } = require('fs');
const { join } = require('path');

const EXCUSE =
  "Sorry \u2014 my alarm snoozed, my bus stopped for a goat collecting tolls at the gate, and my dignity is still negotiating passage.";
const MAX_CHARS = 160;

function assertGate(text) {
  if (!text || text.trim() !== text) throw new Error('excuse must be trimmed and non-empty');
  if (/[\r\n]/.test(text)) throw new Error('excuse must stay on one line');
  if (text.length > MAX_CHARS) throw new Error(`excuse is ${text.length} chars, cap is ${MAX_CHARS}`);
}

function targetDir() {
  if (process.env.OUTPUT_DIR) return process.env.OUTPUT_DIR;
  try { mkdirSync('/output', { recursive: true }); return '/output'; }
  catch { return join(process.cwd(), 'output'); }
}

assertGate(EXCUSE);
const dir = targetDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), EXCUSE, 'utf8');
console.log(`done: entry.txt holds one ${EXCUSE.length}-character line (cap ${MAX_CHARS})`);
