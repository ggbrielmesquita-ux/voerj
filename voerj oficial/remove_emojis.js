const fs = require('fs');
const glob = fs.readdirSync('.').filter(f => f.endsWith('.html'));

glob.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  // Match the footer links div and replace emojis inside it
  content = content.replace(/(<div class="footer-col-title">Roteiros<\/div>\s*<div class="footer-links">)([\s\S]*?)(<\/div>)/gi, (match, p1, p2, p3) => {
    let cleaned = p2
      .replace(/⚡ /g, '')
      .replace(/🏆 /g, '')
      .replace(/📸 /g, '')
      .replace(/👑 /g, '')
      .replace(/❤️ /g, '')
      .replace(/💖 /g, '');
    return p1 + cleaned + p3;
  });

  fs.writeFileSync(file, content);
});

console.log('footer emojis separated and cleaned');
