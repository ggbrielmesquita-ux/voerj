const fs = require('fs');

const FLIGHTS = [
  {
    id: 'errejota',
    name: 'Voo #Errejota',
    subtitle: 'Extraordinário',
    duration: '35 min',
    priceOld: 1399,
    priceNew: 999,
    badge: '⚡ Entrada Perfeita',
    badgeClass: 'badge-express',
    description: 'Perfeito para conhecer as principais maravilhas do Rio em um trajeto extraordinário pela cidade maravilhosa.',
    features: ['Orla de Copacabana', 'Praias Zona Sul', 'Maravilhas'],
    rating: 4.9,
    reviews: 1240,
    image: 'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?w=600&q=80',
    href: 'flight-errejota.html',
    featured: false,
    category: 'rapido'
  },
  {
    id: 'rio-40-graus',
    name: 'Voo Rio 40 Graus',
    subtitle: 'Voo Completo',
    duration: '45 min',
    priceOld: 1999,
    priceNew: 1599,
    badge: '🏆 Mais Vendido',
    badgeClass: 'badge-classic',
    description: 'Conheça todas as maravilhas do Rio de Janeiro em um voo completo pelos principais pontos da cidade.',
    features: ['Cristo Redentor', 'Pão de Açúcar', 'Baía de Guanabara'],
    rating: 4.9,
    reviews: 3870,
    image: 'https://images.unsplash.com/photo-1544989164-31e7e08c1793?w=600&q=80',
    href: 'flight-rio-40-graus.html',
    featured: true,
    category: 'premium'
  },
  {
    id: 'doors-off',
    name: 'Voo Doors OFF',
    subtitle: 'Adrenalina',
    duration: '35 min',
    priceOld: 1799,
    priceNew: 1399,
    badge: '📸 Aventura',
    badgeClass: 'badge-doorsoff',
    description: 'Voo repleto de emoção e adrenalina com helicóptero sem portas num passeio perfeito para quem quer fotografar a cidade maravilhosa de um angulo inesquecível com todo conforto e segurança.',
    features: ['Portas Removidas', 'Ideal para Fotos', 'Adrenalina Total'],
    rating: 4.9,
    reviews: 620,
    image: 'https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?w=600&q=80',
    href: 'flight-doors-off.html',
    featured: false,
    category: 'premium'
  },
  {
    id: 'cidade-maravilhosa',
    name: 'Voo Cidade Maravilhosa',
    subtitle: 'Melhor do Rio',
    duration: '60 min',
    priceOld: 2499,
    priceNew: 1999,
    badge: '👑 Experiência Completa',
    badgeClass: 'badge-vip',
    description: 'Passeio de Helicóptero perfeito para você conhecer tudo o que há de melhor na cidade maravilhosa.',
    features: ['Niterói + MAC', 'Prainha + Grumari', '60 min de voo'],
    rating: 5.0,
    reviews: 410,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80',
    href: 'flight-cidade-maravilhosa.html',
    featured: false,
    category: 'premium'
  },
  {
    id: 'exclusivo-vip',
    name: 'Voo Exclusivo VIP',
    subtitle: 'Para 2 pessoas',
    duration: '35 min',
    priceOld: 2999,
    priceNew: 2499,
    badge: '❤️ Exclusivo',
    badgeClass: 'badge-romantic',
    description: 'Voo privativo para apenas 2 pessoas mais o piloto. Perfeito para você viver uma experiência inesquecível com privacidade.',
    features: ['Aeronave Privativa', 'Para Casais', 'Privacidade Total'],
    rating: 5.0,
    reviews: 184,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    href: 'flight-exclusivo-vip.html',
    featured: true,
    category: 'premium'
  }
];

const fmt = (n) => n.toLocaleString('pt-BR');

const htmlCards = FLIGHTS.map(f => `      <!-- ${f.name} -->
      <div class="flight-card ${f.featured ? 'featured' : ''} reveal" data-category="${f.category}">
        <div class="flight-card-img">
          <img src="${f.image}" alt="${f.name} — VOE RJ" loading="lazy" />
          <div class="flight-card-img-overlay"></div>
          <span class="flight-card-badge ${f.badgeClass}">${f.badge}</span>
          <div class="flight-card-duration"><i class="fa-regular fa-clock"></i> ${f.duration}</div>
        </div>
        <div class="flight-card-body">
          <div>
            <div class="flight-card-title">${f.name}</div>
            <div class="flight-card-subtitle">${f.subtitle}</div>
          </div>
          <p class="flight-card-desc">${f.description}</p>
          <div class="flight-features">
            ${f.features.map(ft => `<span class="flight-feature-pill"><i class="fa-solid fa-check" style="color:var(--primary);font-size:.6rem;"></i>${ft}</span>`).join('\n            ')}
          </div>
          <div class="flight-rating">
            <span class="flight-stars">${'★'.repeat(Math.floor(f.rating))}</span>
            <strong style="font-family:var(--font-mono);font-size:.8125rem;">${f.rating.toFixed(1)}</strong>
            <span class="flight-reviews">(${fmt(f.reviews)} avaliações)</span>
          </div>
          <div class="flight-pricing">
            <div class="flight-price-old">De R$ ${fmt(f.priceOld)}</div>
            <div class="flight-price-row">
              <span class="flight-price-new">R$ ${fmt(f.priceNew)}</span>
              <span class="flight-price-note">no PIX · por pessoa</span>
            </div>
          </div>
          <div class="flight-card-cta">
            <a href="${f.href}" class="btn btn-primary w-full"><i class="fa-solid fa-helicopter"></i> Ver Detalhes</a>
          </div>
        </div>
      </div>`).join('\n\n');

let indexHtml = fs.readFileSync('index.html', 'utf8');

indexHtml = indexHtml.replace(/<div class="flights-grid" id="flightsGrid">[\s\S]*?<div class="flights-cta-row reveal">/i, `<div class="flights-grid" id="flightsGrid">\n\n${htmlCards}\n\n    </div>\n\n    <div class="flights-cta-row reveal">`);

fs.writeFileSync('index.html', indexHtml);
console.log('Fixed index.html flights grid');
