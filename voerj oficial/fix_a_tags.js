const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  // Fix the inception
  content = content.replace(/<a href="<a href="([^"]+)" class="nav-dropdown-item">(.*?)<\/a>" class="nav-dropdown-item">.*?<\/a>/g, '<a href="$1" class="nav-dropdown-item">$2</a>');

  fs.writeFileSync(file, content);
});
