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
  let content = fs.readFileSync(file, 'utf8');
  const orig = content;

  // Pattern: )\s+(?=function|const|let|var|export|return|if|for|while|switch|throw|try|catch)
  // But NOT inside if/for/while/switch/catch (...) conditions
  // Strategy: after closing paren of a call expression, before statement keyword
  // Add semicolon + newline
  
  // 1. ) followed by function/keyword (but not after if/for/while etc.)
  content = content.replace(
    /(\)\s*)function\b/g,
    ');\nfunction'
  );
  
  // 2. ] followed by function/const/export/return
  content = content.replace(
    /(\]\s*)function\b/g,
    '];\nfunction'
  );
  
  // 3. ) followed by const/let/var/export at start of a statement context
  // Don't match within if(...) / for(...) / while(...) conditions
  // These are always wrong: call() const, call() export, call() function
  // These might be correct: if (...) const <-- actually no, const can't follow if without braces
  // Actually const/let/var after ) is always wrong except in for(;;) loops
  // But we'll be conservative
  
  // Match ) + const/let/var/export only when followed by a statement
  // Not after if/for/while/switch/catch
  content = content.replace(
    /(\))(\s+)(const|let|var|export)\s+(?!\w+\s*[=:])/g,
    ');\n$3 '
  );
  
  // 4. } followed by function/const/let/var/export/return
  content = content.replace(
    /(})(\s+)(function|const|let|var|export)\b/g,
    '$1;\n$3'
  );
  
  // 5. Specific pattern: useMemo/useCallback/useEffect etc. )]+ followed by return/const
  content = content.replace(
    /(\]\))\s*(return|const|let|var|export)\b/g,
    '$1;\n$2'
  );
  
  // 6. Missing return before JSX in function body after {
  // function foo() { <div> ... }
  // should be function foo() { return <div> ... }
  // But only when { is followed by < directly (not const, if, etc.)
  // pattern: { followed by <[A-Z] (uppercase component) or <[a-z] (lowercase element)
  content = content.replace(
    /(\{\s*)(<[A-Z])/g,
    '$1return $2'
  );

  // 7. ) followed by return (THIS is often correct, but after callbacks it needs ;)
  // Only fix if preceded by ] (array deps): ]) return
  content = content.replace(
    /(\]\))\s*return\b/g,
    '$1;\nreturn'
  );

  if (content !== orig) {
    fs.writeFileSync(file, content, 'utf8');
    totalFixed++;
    console.log(`Fixed: ${file}`);
  }
}
console.log(`Done. Fixed ${totalFixed} files.`);
