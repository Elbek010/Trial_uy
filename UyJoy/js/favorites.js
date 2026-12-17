import { CONFIG } from './config.js';
import { read, write } from './storage.js';

export function getFavorites() {
  return read(CONFIG.storageKeys.favorites, []);
}

export function toggleFavorite(id) {
  const favorites = getFavorites();
  const index = favorites.indexOf(id);
  if (index >= 0) favorites.splice(index, 1);
  else favorites.push(id);
  write(CONFIG.storageKeys.favorites, favorites);
  document.dispatchEvent(new CustomEvent('favorites:changed'));
  return index < 0;
}
