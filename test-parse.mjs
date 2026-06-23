import { readFileSync } from 'fs'
import { parse } from './node_modules/acorn/dist/acorn.mjs'

const src = readFileSync('./src/pages/HRPage.jsx', 'utf8')
try {
  parse(src, { ecmaVersion: 'latest', sourceType: 'module', jsx: true })
  console.log('HRPage: OK')
} catch (e) {
  console.log('HRPage error:', e.message, 'at', e.loc?.line, ':', e.loc?.column)
  const lines = src.split('\n')
  const idx = (e.loc?.line || 1) - 1
  console.log('Line', e.loc?.line, 'col', e.loc?.column, 'char at col:', JSON.stringify(lines[idx]?.charAt(e.loc?.column - 1)))
  // Try parsing just the lines up to the error
  const partial = lines.slice(0, idx + 1).join('\n')
  try {
    parse(partial, { ecmaVersion: 'latest', sourceType: 'module', jsx: true })
    console.log('Partial up to error: OK')
  } catch (e2) {
    console.log('Partial error:', e2.message, 'at', e2.loc?.line, ':', e2.loc?.column)
  }
}
