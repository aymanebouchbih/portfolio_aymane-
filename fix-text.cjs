const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

for (const file of files) {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');

  // Fix text colors
  content = content.replace(/color:\s*['`]#E2E8F0['`]/g, "color: 'text.primary'");
  content = content.replace(/color:\s*['`]#94A3B8['`]/g, "color: 'text.secondary'");
  
  fs.writeFileSync(path.join(dir, file), content);
}
console.log('Fixed text colors successfully!');
