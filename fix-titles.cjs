const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

for (const file of files) {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');

  // Fix section titles
  content = content.replace(
    /background:\s*['`]linear-gradient\(135deg, #E2E8F0, #00B4D8\)['`],/g,
    "background: (theme) => theme.palette.mode === 'dark' ? 'linear-gradient(135deg, #E2E8F0, #00B4D8)' : 'linear-gradient(135deg, #0F172A, #00B4D8)',"
  );
  
  // There are some places that might use text.primary but are hardcoded to #E2E8F0 still. 
  // Wait, I fixed text colors earlier.

  fs.writeFileSync(path.join(dir, file), content);
}
console.log('Fixed titles successfully!');
