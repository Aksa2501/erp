const fs = require('fs')
const path = require('path')
const acorn = require('acorn')
const jsx = require('acorn-jsx')

const parser = acorn.Parser.extend(jsx())

function parse(src) {
  return parser.parse(src, { ecmaVersion: 'latest', sourceType: 'module' })
}

const srcDir = './src'
const errors = []

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') walk(full)
    else if (entry.isFile() && /\.(jsx?|tsx?)$/.test(entry.name)) {
      const src = fs.readFileSync(full, 'utf8')
      try { parse(src) } catch(e) {
        errors.push({ file: full, message: e.message, line: e.loc?.line, col: e.loc?.column })
      }
    }
  }
}

walk(srcDir)

if (errors.length === 0) {
  console.log('ALL FILES PARSE OK')
} else {
  for (const e of errors) {
    console.log(`${e.file}: ${e.message} (L${e.line}:${e.col})`)
  }
}
