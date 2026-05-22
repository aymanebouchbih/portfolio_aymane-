const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

for (const file of files) {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');

  // Fix Footer background
  content = content.replace(
    /background: '#070C1A',/g,
    "background: (theme) => theme.palette.mode === 'dark' ? '#070C1A' : '#FFFFFF',"
  );

  // Add shadow to the translucent white boxes in light mode
  content = content.replace(
    /background: \(theme\) => theme.palette.mode === 'dark' \? 'rgba\(17,24,39,0.([0-9]+)\)' : 'rgba\(255,255,255,0.([0-9]+)\)',/g,
    "background: (theme) => theme.palette.mode === 'dark' ? 'rgba(17,24,39,0.$1)' : 'rgba(255,255,255,0.95)',\n                  boxShadow: (theme) => theme.palette.mode === 'dark' ? 'none' : '0 8px 32px rgba(0,0,0,0.08)',"
  );
  
  // Replace white gradients with a slightly better light gradient
  content = content.replace(
    /'linear-gradient\(180deg, #FFFFFF 0%, #F8FAFC 100%\)'/g,
    "'linear-gradient(180deg, #F0F4F8 0%, #FFFFFF 100%)'"
  );
  content = content.replace(
    /'linear-gradient\(180deg, #F8FAFC 0%, #FFFFFF 100%\)'/g,
    "'linear-gradient(180deg, #FFFFFF 0%, #F0F4F8 100%)'"
  );

  // Fix text colors in About chips and text that might be too light
  content = content.replace(
    /color: '#E2E8F0'/g,
    "color: 'text.primary'"
  );

  // Fix borders in light mode to be slightly more visible
  content = content.replace(
    /border: '1px solid rgba\(0,180,216,0.12\)',/g,
    "border: (theme) => `1px solid ${theme.palette.mode === 'dark' ? 'rgba(0,180,216,0.12)' : 'rgba(0,180,216,0.3)'}`,"
  );

  fs.writeFileSync(path.join(dir, file), content);
}
console.log('Fixed light mode successfully!');
