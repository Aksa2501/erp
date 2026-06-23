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

// Patterns that cause "Expected a semicolon" in collapsed code
// Pattern: statement boundary where two statements are on the same line
// without a semicolon
for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  // 1. const/final declaration followed by function/const/export/if/for
  content = content.replace(
    /(;\s*|^\s*|[^;{])\s*(const|let|var)\s+\w+\s*=\s*[^;]*?[^;]\s+(const|let|var|function|export)\b/g,
    (match, before, kw1, kw2) => {
      return match.replace(new RegExp(`(const|let|var)\\s+\\w+\\s*=\\s*[^;]*?[^;])\\s+(${kw2})`), '$1;\n$2');
    }
  );
  
  // Simple patterns - add semicolon before keyword after expression
  // ) followed by const/function/return (but NOT if/for/while which use ) naturally)
  let orig;
  do {
    orig = content;
    // Pattern: "...) const" -> "...); const" but not "if (...) const"
    content = content.replace(
      /(;\s*|})\s*\)\s+(const|let|var|function|return|export|if|for|while|switch)\b/g,
      (match, before, keyword) => {
        return before + ')\n' + keyword;
      }
    );
  } while (content !== orig);

  // Simple: "} Name" -> "}; Name" when Name is uppercase or is a keyword
  // Skip JSX closing tags
  content = content.replace(/}(?=\s+(const|let|var|export|function|class|if|for|while|switch|try|catch|throw|return))/g, '};');

  // Simple: "]\s+(const|let|var|export|function|return)" -> "];\n$1"
  content = content.replace(/\]\s+(const|let|var|export|function|return)\b/g, '];\n$1');

  if (content !== orig) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Fixed: ${file}`);
    changed = true;
  }
}
console.log('Done.');
