const acorn = require('acorn');
const jsx = require('acorn-jsx');
const parser = acorn.Parser.extend(jsx());

const tests = [
  `const x = (key) => { if (cond === key) foo((d) => (d === 1 ? 2 : 1)) else { bar(key); baz(1) } }`,
  `const handleChange = (index) => { if (onChange) onChange(index) else setInternalActive(index) }`,
  `const handleSort = (key) => { if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc')) else { setSortKey(key); setSortDir('asc') } }`,
];

for (const t of tests) {
  try {
    parser.parse(t, {ecmaVersion: 'latest', sourceType: 'module'});
    console.log('OK:', t.substring(0, 50));
  } catch(e) {
    console.log('FAIL:', e.message);
  }
}

// Test full Tabs.jsx line 5 in context
try {
  const full = [
    `import { useState } from 'react'`,
    `import { motion } from 'framer-motion'`,
    `import { cn } from '@/utils/cn'`,
    `export function Tabs({ tabs, activeTab, onChange, className }) { const [internalActive, setInternalActive] = useState(0)`,
    `const current = activeTab !== undefined ? activeTab : internalActive; const handleChange = (index) => { if (onChange) onChange(index) else setInternalActive(index) }`,
    `return (<div>...</div>) }`,
  ].join('\n');
  parser.parse(full, {ecmaVersion: 'latest', sourceType: 'module'});
  console.log('Tabs full OK');
} catch(e) {
  console.log('Tabs full FAIL:', e.message, 'at line', e.loc?.line, 'col', e.loc?.column);
}

// Test full Table.jsx lines 20-25 area
try {
  const f2 = [
    `const sorted = useMemo(() => {`,
    `if (!sortKey) return filtered`,
    `return [...filtered].sort((a, b) => {`,
    `const aVal = a[sortKey];`,
    `const bVal = b[sortKey]`,
    `if (aVal == null) return 1;`,
    `if (bVal == null) return -1`,
    `if (typeof aVal === 'string')`,
    `  return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)`,
    `return sortDir === 'asc' ? aVal - bVal : bVal - aVal`,
    `})`,
    `}, [filtered, sortKey, sortDir])`,
    `const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))`,
    `const paged = sorted.slice((page - 1) * pageSize, page * pageSize)`,
    `const handleSort = (key) => { if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc')) else { setSortKey(key); setSortDir('asc') } }`,
    `if (loading) { return (<div>...</div>) }`,
  ].join('\n');
  parser.parse(f2, {ecmaVersion: 'latest', sourceType: 'module'});
  console.log('Table area OK');
} catch(e) {
  console.log('Table area FAIL:', e.message, 'at line', e.loc?.line, 'col', e.loc?.column);
}
