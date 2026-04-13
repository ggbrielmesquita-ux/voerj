const fs = require('fs');

const flights = [
  {
    file: 'flight-doors-off.html',
    title: 'Voo Doors OFF',
    duration: 35,
    price: 1399,
    subtitle: 'Adrenalina'
  },
  {
    file: 'flight-errejota.html',
    title: 'Voo #Errejota',
    duration: 35,
    price: 999,
    subtitle: 'Extraordinário'
  },
  {
    file: 'flight-exclusivo-vip.html',
    title: 'Voo Exclusivo VIP',
    duration: 35,
    price: 2499,
    subtitle: 'Para 2 pessoas'
  },
  {
    file: 'flight-rio-40-graus.html',
    title: 'Voo Rio 40 Graus',
    duration: 45,
    price: 1599,
    subtitle: 'Voo Completo'
  },
  {
    file: 'flight-cidade-maravilhosa.html',
    title: 'Voo Cidade Maravilhosa',
    duration: 60,
    price: 1999,
    subtitle: 'Melhor do Rio'
  }
];

const fmt = (n) => n.toLocaleString('pt-BR');

flights.forEach(f => {
  if (!fs.existsSync(f.file)) return;
  let content = fs.readFileSync(f.file, 'utf8');

  // Title
  content = content.replace(/<title>.*?<\/title>/, `<title>${f.title} — ${f.duration} min | VOE RJ Helicóptero Rio de Janeiro</title>`);
  
  // H1
  const titleParts = f.title.split(' ');
  const firstWord = titleParts.shift();
  content = content.replace(/<h1 class="page-title">.*?<\/h1>/s, `<h1 class="page-title">${firstWord} <span>${titleParts.join(' ')}</span></h1>`);
  
  // Subtitle P
  content = content.replace(/<p style="color:rgba\(255,255,255,0\.75\);font-size:1\.125rem;font-weight:300;max-width:500px;">.*?<\/p>/s, `<p style="color:rgba(255,255,255,0.75);font-size:1.125rem;font-weight:300;max-width:500px;">${f.subtitle} · ${f.duration} minutos de pura beleza</p>`);

  // Duration Pill
  content = content.replace(/<span class="highlight-pill gold"><i class="fa-regular fa-clock"><\/i>.*?<\/span>/, `<span class="highlight-pill gold"><i class="fa-regular fa-clock"></i> ${f.duration} minutos</span>`);

  // Price
  content = content.replace(/data-base-price="[0-9]+"/, `data-base-price="${f.price}"`);
  content = content.replace(/<div class="booking-price-amount" data-base-price="\d+">R\$ [0-9.,]+<\/div>/, `<div class="booking-price-amount" data-base-price="${f.price}">R$ ${fmt(f.price)}</div>`);
  content = content.replace(/id="pixPerPax">1× R\$ [0-9.,]+<\/span>/, `id="pixPerPax">1× R$ ${fmt(f.price)}</span>`);
  content = content.replace(/id="pixTotal">R\$ [0-9.,]+<\/span>/, `id="pixTotal">R$ ${fmt(f.price)}</span>`);
  content = content.replace(/id="pixTotalBold">R\$ [0-9.,]+<\/span>/, `id="pixTotalBold">R$ ${fmt(f.price)}</span>`);

  // WhatsApp Link
  content = content.replace(/text=.*?%20para/s, `text=Olá!%20Quero%20reservar%20o%20${encodeURIComponent(f.title)}%20(${f.duration}%20min)%20para`);

  fs.writeFileSync(f.file, content);
});

console.log('Flight pages updated.');
