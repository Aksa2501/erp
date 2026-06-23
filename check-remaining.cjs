const fs = require('fs')
const acorn = require('acorn')
const jsx = require('acorn-jsx')

const parser = acorn.Parser.extend(jsx())

function parse(src) {
  return parser.parse(src, { ecmaVersion: 'latest', sourceType: 'module' })
}

const files = [
  'src/components/layout/Sidebar.jsx',
  'src/components/ui/Avatar.jsx',
  'src/components/ui/Button.jsx',
  'src/components/ui/EmptyState.jsx',
  'src/components/ui/Input.jsx',
  'src/components/ui/Skeleton.jsx',
  'src/components/ui/Table.jsx',
  'src/components/ui/Tabs.jsx',
  'src/context/DataContext.jsx',
  'src/pages/AnalyticsPage.jsx',
  'src/pages/Dashboard.jsx',
  'src/pages/FinancePage.jsx',
  'src/pages/ProjectsPage.jsx',
  'src/pages/ReportsPage.jsx',
  'src/pages/SettingsPage.jsx',
  'src/pages/TasksPage.jsx',
]

for (const f of files) {
  const src = fs.readFileSync(f, 'utf8')
  try {
    parse(src)
  } catch(e) {
    console.log(f.split('/').pop() + ': ' + e.message)
  }
}
