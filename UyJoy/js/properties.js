import { seedData } from './data.js';
import { formatCurrency, escapeHtml } from './utils.js';
import { getFavorites, toggleFavorite } from './favorites.js';
import { showToast } from './toast.js';

export function loadProperties() {
  return seedData();
}

export function propertyCard(property) {
  const liked = getFavorites().includes(property.id);
  return `
    <article class="property-card ${property.premium ? 'property-card-premium' : ''}">
      <div class="property-image-wrap">
        <img class="property-image" src="${escapeHtml(property.images[0])}" alt="${escapeHtml(property.title)}" loading="lazy">
        ${property.premium ? '<span class="badge badge-premium">Premium</span>' : ''}
        ${property.verified ? '<span class="badge badge-verified">✓ Tasdiqlangan</span>' : ''}
        <button class="favorite-btn ${liked ? 'active' : ''}" data-favorite="${property.id}" aria-label="Sevimlilar">♡</button>
      </div>
      <div class="property-body">
        <div class="property-price">${formatCurrency(property.price)} <small>/ oy</small></div>
        <h3>${escapeHtml(property.title)}</h3>
        <p class="property-location">📍 ${escapeHtml(property.city)}, ${escapeHtml(property.district)}</p>
        <div class="property-meta">
          <span>🛏 ${property.bedrooms} xona</span><span>🚿 ${property.bathrooms}</span><span>▦ ${property.area} m²</span>
        </div>
        <a class="btn btn-outline btn-full" href="./pages/property-detail.html?id=${property.id}">Batafsil ko‘rish</a>
      </div>
    </article>`;
}

export function bindFavoriteButtons(container) {
  container.addEventListener('click', (event) => {
    const button = event.target.closest('[data-favorite]');
    if (!button) return;
    const wasAdded = toggleFavorite(button.dataset.favorite);
    button.classList.toggle('active', wasAdded);
    button.textContent = wasAdded ? '♥' : '♡';
    showToast(wasAdded ? 'Sevimlilarga qo‘shildi' : 'Sevimlilardan olib tashlandi', 'success');
  });
}
