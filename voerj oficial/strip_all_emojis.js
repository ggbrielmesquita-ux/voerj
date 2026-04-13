const fs = require('fs');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  // Strip emojis from dropdown
  content = content.replace(/<a href="[^"]+" class="nav-dropdown-item"><span>[^<]+<\/span> (.*?)<\/a>/g, '<a href="$&" class="nav-dropdown-item">$1</a>');
  // the above regex might be faulty due to $&. Let's just do:
  content = content.replace(/<a href="([^"]+)" class="nav-dropdown-item"><span>(?:⚡|🏆|📸|👑|❤️)<\/span>\s*(.*?)<\/a>/g, '<a href="$1" class="nav-dropdown-item">$2</a>');

  // Also replace any generic ones left over
  content = content.replace(/<span>⚡<\/span> /g, '');
  content = content.replace(/<span>🏆<\/span> /g, '');
  content = content.replace(/<span>📸<\/span> /g, '');
  content = content.replace(/<span>👑<\/span> /g, '');
  content = content.replace(/<span>❤️<\/span> /g, '');

  fs.writeFileSync(file, content);
});
