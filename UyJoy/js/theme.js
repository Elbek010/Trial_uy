import { CONFIG } from './config.js';
import { read, write } from './storage.js';

export function applyTheme() {
  const saved = read(CONFIG.storageKeys.theme, 'light');
  document.documentElement.dataset.theme = saved;
  updateThemeButton(saved);
}

export function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  write(CONFIG.storageKeys.theme, next);
  updateThemeButton(next);
}

function updateThemeButton(theme) {
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.textContent = theme === 'dark' ? '☀️' : '🌙';
    button.setAttribute('aria-label', theme === 'dark' ? 'Yorug‘ rejim' : 'Qorong‘i rejim');
  });
}
