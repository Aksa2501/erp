const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, 'src');
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.jsx')) files.push(full);
  }
}
walk(srcDir);

let totalFixed = 0;
for (const file of files) {
  const bytes = fs.readFileSync(file);
  let changed = false;
  const out = [];
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] === 0x5C && i + 1 < bytes.length && bytes[i + 1] === 0x6E) {
      out.push(0x0A);
      i++;
      changed = true;
    } else {
      out.push(bytes[i]);
    }
  }
  if (changed) {
    fs.writeFileSync(file, Buffer.from(out));
    totalFixed++;
    console.log(`Fixed: ${file}`);
  }
}
console.log(`Done. Fixed ${totalFixed} files.`);
