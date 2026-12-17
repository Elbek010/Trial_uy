import { CONFIG } from './config.js';
import { read, write } from './storage.js';
import { seedData } from './data.js';
import { formatCurrency } from './utils.js';
import { showToast } from './toast.js';

export function renderDashboardStats(container) {
  const properties = seedData();
  const requests = read(CONFIG.storageKeys.requests, []);
  const favorites = read(CONFIG.storageKeys.favorites, []);
  container.innerHTML = `
    <div class="stat-card"><strong>${properties.length}</strong><span>Jami eʼlonlar</span></div>
    <div class="stat-card"><strong>${properties.filter(p=>p.status==='active').length}</strong><span>Faol eʼlonlar</span></div>
    <div class="stat-card"><strong>${favorites.length}</strong><span>Sevimlilar</span></div>
    <div class="stat-card"><strong>${requests.length}</strong><span>Ijara soʼrovlari</span></div>`;
}

export function renderDashboardProperties(container) {
  const properties = seedData();
  container.innerHTML = `<div class="table-wrap"><table><thead><tr><th>Eʼlon</th><th>Hudud</th><th>Narx</th><th>Holat</th><th>Amal</th></tr></thead><tbody>${properties.map(p=>`<tr><td>${p.title}</td><td>${p.city}</td><td>${formatCurrency(p.price)}</td><td><span class="status status-${p.status==='active'?'active':'pending'}">${p.status}</span></td><td><a class="btn btn-outline" href="./edit-property.html?id=${p.id}">Tahrirlash</a></td></tr>`).join('')}</tbody></table></div>`;
}

export function renderRequests(container) {
  const requests = read(CONFIG.storageKeys.requests, []);
  if (!requests.length) {
    container.innerHTML = '<div class="empty-state"><h3>Hozircha soʻrov yoʻq</h3><p>Batafsil sahifadan ijara soʻrovi yuboring.</p></div>';
    return;
  }
  container.innerHTML = `<div class="table-wrap"><table><thead><tr><th>Uy</th><th>Koʻchish</th><th>Muddati</th><th>Xabar</th><th>Holat</th><th>Amal</th></tr></thead><tbody>${requests.map(r=>`<tr><td>${r.title}</td><td>${r.moveDate}</td><td>${r.duration}</td><td>${r.message}</td><td><span class="status status-${r.status==='PENDING'?'pending':r.status==='ACCEPTED'?'active':'rejected'}">${r.status}</span></td><td><button class="btn btn-outline" data-request="${r.id}" data-action="accept">Qabul</button> <button class="btn btn-outline" data-request="${r.id}" data-action="reject">Rad</button></td></tr>`).join('')}</tbody></table></div>`;
  container.querySelectorAll('[data-request]').forEach(button => button.addEventListener('click', () => {
    const items = read(CONFIG.storageKeys.requests, []);
    const item = items.find(r => r.id === button.dataset.request);
    if (!item) return;
    item.status = button.dataset.action === 'accept' ? 'ACCEPTED' : 'REJECTED';
    write(CONFIG.storageKeys.requests, items);
    showToast(`Soʻrov ${item.status.toLower === 'accepted' ? 'qabul qilindi' : 'rad etildi'}`, 'success');
    renderRequests(container);
  }));
}
