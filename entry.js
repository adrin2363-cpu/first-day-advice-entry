// Writes the line to repo output/entry.txt and MAKEFUN_OUTPUT_DIR/entry.txt (or /output).
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const line = 'Before changing anything, read the run instructions and make one small change you can verify.';

function writeOrVerify(filePath) {
  try {
    fs.writeFileSync(filePath, line, { encoding: 'utf8' });
  } catch (writeError) {
    try {
      if (fs.readFileSync(filePath, 'utf8') !== line) {
        throw new Error(`Failed to write or verify ${filePath}`, { cause: writeError });
      }
    } catch (readError) {
      throw new Error(`Failed to write or verify ${filePath}`, { cause: readError });
    }
  }
}

const repoOutput = path.join(__dirname, 'output', 'entry.txt');
fs.mkdirSync(path.dirname(repoOutput), { recursive: true });
writeOrVerify(repoOutput);
const graderDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
try {
  fs.mkdirSync(graderDir, { recursive: true });
} catch {}
writeOrVerify(path.join(graderDir, 'entry.txt'));
console.log([...line].length);
