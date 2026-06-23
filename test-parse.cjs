const fs = require('fs')
const acorn = require('acorn')
const jsx = require('acorn-jsx')

const parser = acorn.Parser.extend(jsx())

function parse(src) {
  return parser.parse(src, { ecmaVersion: 'latest', sourceType: 'module' })
}

const files = [
  'HRPage.jsx',
  'InventoryPage.jsx',
  'DepartmentsPage.jsx',
  'ProjectsPage.jsx',
  'AIAssistantPage.jsx',
]

for (const f of files) {
  const src = fs.readFileSync('./src/pages/' + f, 'utf8')
  try {
    parse(src)
    console.log(f + ': OK')
  } catch(e) {
    console.log(f + ': ' + e.message + ' at L' + e.loc?.line + ':' + e.loc?.column)
    const lines = src.split('\n')
    const idx = (e.loc?.line || 1) - 1
    console.log('  ' + JSON.stringify(lines[idx]?.substring(Math.max(0, (e.loc?.column || 0) - 20), (e.loc?.column || 0) + 20)))
  }
}
