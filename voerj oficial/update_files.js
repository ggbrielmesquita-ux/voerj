const fs = require('fs');

const glob = fs.readdirSync('.');

const htmlFiles = glob.filter(f => f.endsWith('.html'));

const newNavbarNavDropMenu = `
        <a href="flight-errejota.html" class="nav-dropdown-item"><span>⚡</span> Voo #Errejota <span class="duration">35 min</span></a>
        <a href="flight-rio-40-graus.html" class="nav-dropdown-item"><span>🏆</span> Voo Rio 40 Graus <span class="duration">45 min</span></a>
        <a href="flight-doors-off.html" class="nav-dropdown-item"><span>📸</span> Voo Doors OFF <span class="duration">35 min</span></a>
        <a href="flight-cidade-maravilhosa.html" class="nav-dropdown-item"><span>👑</span> Voo Cidade Maravilhosa <span class="duration">60 min</span></a>
        <a href="flight-exclusivo-vip.html" class="nav-dropdown-item"><span>❤️</span> Voo Exclusivo VIP <span class="duration">35 min</span></a>
`.trim();

const newFooterLinks = `
          <a href="flight-errejota.html" class="footer-link">Voo #Errejota — 35 min</a>
          <a href="flight-rio-40-graus.html" class="footer-link">Voo Rio 40 Graus — 45 min</a>
          <a href="flight-doors-off.html" class="footer-link">Voo Doors OFF — 35 min</a>
          <a href="flight-cidade-maravilhosa.html" class="footer-link">Voo Cidade Maravilhosa — 60 min</a>
          <a href="flight-exclusivo-vip.html" class="footer-link">Voo Exclusivo VIP</a>
`.trim();

const newNavbarNoEmoji = `
        <a href="flight-errejota.html" class="nav-dropdown-item">Voo #Errejota <span class="duration">35 min</span></a>
        <a href="flight-rio-40-graus.html" class="nav-dropdown-item">Voo Rio 40 Graus <span class="duration">45 min</span></a>
        <a href="flight-doors-off.html" class="nav-dropdown-item">Voo Doors OFF <span class="duration">35 min</span></a>
        <a href="flight-cidade-maravilhosa.html" class="nav-dropdown-item">Voo Cidade Maravilhosa <span class="duration">60 min</span></a>
        <a href="flight-exclusivo-vip.html" class="nav-dropdown-item">Voo Exclusivo VIP <span class="duration">35 min</span></a>
`.trim();

const newOutrosRoteiros = `Outros Roteiros</p>
          <a href="flight-rio-40-graus.html" style="display:flex;align-items:center;gap:.75rem;padding:.625rem 0;border-bottom:1px solid rgba(255,255,255,0.05);color:rgba(255,255,255,.7);font-size:.875rem;transition:color .2s;font-family:var(--font-heading);font-weight:600;">
            <span>🏆</span> Voo Rio 40 Graus — 45 min <span style="margin-left:auto;color:var(--primary);font-family:var(--font-mono);">R$ 1.599</span>
          </a>
          <a href="flight-cidade-maravilhosa.html" style="display:flex;align-items:center;gap:.75rem;padding:.625rem 0;border-bottom:1px solid rgba(255,255,255,0.05);color:rgba(255,255,255,.7);font-size:.875rem;transition:color .2s;font-family:var(--font-heading);font-weight:600;">
            <span>👑</span> Cidade Maravilhosa — 60 min <span style="margin-left:auto;color:var(--primary);font-family:var(--font-mono);">R$ 1.999</span>
          </a>
          <a href="flight-exclusivo-vip.html" style="display:flex;align-items:center;gap:.75rem;padding:.625rem 0;color:rgba(255,255,255,.7);font-size:.875rem;transition:color .2s;font-family:var(--font-heading);font-weight:600;">
            <span>❤️</span> Voo Exclusivo VIP <span style="margin-left:auto;color:var(--primary);font-family:var(--font-mono);">R$ 2.499</span>
          </a>
        </div>`;

htmlFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  // Navbars
  content = content.replace(/<div class="nav-dropdown-menu">[\s\S]*?<\/div>/i, `<div class="nav-dropdown-menu">\n        ${file === 'index.html' || file === 'flights.html' ? newNavbarNoEmoji : newNavbarNavDropMenu}\n      </div>`);

  // Footer Links
  content = content.replace(/<div class="footer-col-title">Roteiros<\/div>\s*<div class="footer-links">[\s\S]*?<\/div>/i, `<div class="footer-col-title">Roteiros</div>\n        <div class="footer-links">\n${newFooterLinks}\n        </div>`);

  // Outros Roteiros sidebar
  content = content.replace(/Outros Roteiros<\/p>[\s\S]*?<\/div>/, newOutrosRoteiros);

  // General links replacements for the ones that don't pass through the blocks above
  content = content.replace(/flight-expresso\.html/g, 'flight-errejota.html');
  content = content.replace(/flight-classico\.html/g, 'flight-rio-40-graus.html');
  content = content.replace(/flight-romantico\.html/g, 'flight-exclusivo-vip.html');
  
  fs.writeFileSync(file, content);
});

console.log('Update script completed.');
