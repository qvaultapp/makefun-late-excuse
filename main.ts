// One Line: The Funniest Excuse for Being Late to Work
// Writes exactly one line (126 of 160 characters) to /output/entry.txt
// (OUTPUT_DIR env overrides for local testing; falls back to ./output if /output is not writable).
const fs = require('fs'), path = require('path');
const line = "Sorry \u2014 my alarm snoozed, my bus stopped for a goat collecting tolls at the gate, and my dignity is still negotiating passage.";
// Gate checks: exactly one non-empty line, at most 160 characters, no newline.
if (line.length > 160 || line.trim() !== line || /[\r\n]/.test(line)) throw new Error('line breaks the one-line / 160-character gate');
let dir = process.env.OUTPUT_DIR || '/output';
try { fs.mkdirSync(dir, {recursive:true}); fs.writeFileSync(path.join(dir,'entry.txt'), line, 'utf8'); }
catch (err) { dir = path.join(process.cwd(),'output'); fs.mkdirSync(dir,{recursive:true}); fs.writeFileSync(path.join(dir,'entry.txt'), line, 'utf8'); }
console.log('wrote', path.join(dir,'entry.txt'), line.length, 'of 160 characters');
