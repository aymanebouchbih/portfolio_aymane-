const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

for (const file of files) {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');

  // Fix linear-gradient backgrounds
  content = content.replace(
    /background:\s*['`]linear-gradient\(180deg, #0A0F1E 0%, #0D1526 100%\)['`],/g,
    "background: (theme) => theme.palette.mode === 'dark' ? 'linear-gradient(180deg, #0A0F1E 0%, #0D1526 100%)' : 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)',"
  );
  content = content.replace(
    /background:\s*['`]linear-gradient\(180deg, #0D1526 0%, #0A0F1E 100%\)['`],/g,
    "background: (theme) => theme.palette.mode === 'dark' ? 'linear-gradient(180deg, #0D1526 0%, #0A0F1E 100%)' : 'linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)',"
  );

  // Fix paper backgrounds
  content = content.replace(
    /background:\s*['`]rgba\(17,24,39,0\.([0-9]+)\)['`],/g,
    "background: (theme) => theme.palette.mode === 'dark' ? 'rgba(17,24,39,0.$1)' : 'rgba(255,255,255,0.$1)',"
  );
  
  // Fix #0D1526 backgrounds/borders
  content = content.replace(
    /background:\s*['`]#0D1526['`],/g,
    "background: (theme) => theme.palette.mode === 'dark' ? '#0D1526' : '#F8FAFC',"
  );
  content = content.replace(
    /border:\s*['`]3px solid #0D1526['`],/g,
    "border: (theme) => `3px solid ${theme.palette.mode === 'dark' ? '#0D1526' : '#FFFFFF'}`, "
  );

  // Fix #0A0F1E colors
  content = content.replace(
    /color:\s*['`]#0A0F1E['`]/g,
    "color: (theme) => theme.palette.mode === 'dark' ? '#0A0F1E' : '#FFFFFF'"
  );

  // Special for Hero
  if (file === 'Hero.jsx') {
    content = content.replace(
      /#0A0F1E\s+`,/g,
      "${theme.palette.mode === 'dark' ? '#0A0F1E' : '#F8FAFC'}\n        `,"
    );
    content = content.replace(
      /background: `\s+radial-gradient/g,
      "background: (theme) => `\n          radial-gradient"
    );
  }

  // Ensure typography #E2E8F0 is not hardcoded if they can just use text.primary
  // content = content.replace(/color:\s*['`]#E2E8F0['`]/g, "color: 'text.primary'");
  
  fs.writeFileSync(path.join(dir, file), content);
}
console.log('Fixed themes successfully!');
