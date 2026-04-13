const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.startsWith('flight-') && f.endsWith('.html'));
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/<div class=\"best-seller-crown\">.*?<\/div>/s, '');
  content = content.replace(/<div class=\"vip-crown\">.*?<\/div>/s, '');
  fs.writeFileSync(file, content);
});
