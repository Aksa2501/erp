const fs = require('fs')

const files = [
  'src/components/ui/Button.jsx',
  'src/components/ui/Input.jsx',
  'src/components/ui/Skeleton.jsx',
  'src/context/DataContext.jsx',
]

for (const f of files) {
  let src = fs.readFileSync(f, 'utf8')
  const before = src
  // Replace literal \n (backslash + n) with real newlines
  src = src.replace(/\\n/g, '\n')
  if (src !== before) {
    fs.writeFileSync(f, src, 'utf8')
    console.log(f.split('/').pop() + ': fixed')
  } else {
    console.log(f.split('/').pop() + ': no change needed')
  }
}
