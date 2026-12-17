import { CONFIG } from './config.js';
import { read, remove } from './storage.js';
import { toggleTheme } from './theme.js';

export function renderHeader() {
  const session = read(CONFIG.storageKeys.session, null);
  const header = document.querySelector('[data-header]');
  if (!header) return;
  const base = header.dataset.base || '.';
  header.innerHTML = `
    <a class="brand" href="${base}/index.html" aria-label="UyJoy bosh sahifasi">
      <span class="brand-mark">U</span><span>UyJoy</span>
    </a>
    <button class="nav-toggle" data-nav-toggle aria-expanded="false" aria-label="Menyuni ochish">☰</button>
    <nav class="main-nav" data-nav>
      <a href="${base}/index.html">Bosh sahifa</a>
      <a href="${base}/pages/search.html">Uy topish</a>
      <a href="${base}/pages/add-property.html">Uy ijaraga berish</a>
      <a href="${base}/pages/favorites.html">Sevimlilar</a>
      <a href="${base}/index.html#regions">Biz haqimizda</a>
    </nav>
    <div class="header-actions">
      <button class="icon-btn" data-theme-toggle aria-label="Mavzuni almashtirish"></button>
      ${session ? `<a class="btn btn-outline" href="${base}/pages/dashboard.html">${session.firstName}</a><button class="btn btn-ghost" data-logout>Chiqish</button>` : `<a class="btn btn-ghost" href="${base}/login.html">Kirish</a><a class="btn btn-primary" href="${base}/register.html">Ro‘yxatdan o‘tish</a>`}
    </div>`;

  header.querySelector('[data-nav-toggle]').addEventListener('click', (event) => {
    const nav = header.querySelector('[data-nav]');
    nav.classList.toggle('open');
    event.currentTarget.setAttribute('aria-expanded', nav.classList.contains('open'));
  });
  header.querySelectorAll('[data-theme-toggle]').forEach((button) => button.addEventListener('click', toggleTheme));
  const logout = header.querySelector('[data-logout]');
  if (logout) logout.addEventListener('click', () => {
    remove(CONFIG.storageKeys.session);
    window.location.href = `${base}/index.html`;
  });
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20), { passive: true });
}
