const fs = require('fs');
const path = require('path');

// Hot take: speed without review just moves the bugs downstream — and calls it velocity.
const text =
  "AI coding agents don't make you faster — they let you ship mistakes at a speed your code review can no longer catch, then call it velocity.\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text, 'utf8');
