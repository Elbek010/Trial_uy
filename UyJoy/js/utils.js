export function formatCurrency(value) {
  return new Intl.NumberFormat('uz-UZ').format(Number(value || 0)) + ' so‘m';
}

export function formatDate(value) {
  return new Intl.DateTimeFormat('uz-UZ', { dateStyle: 'medium' }).format(new Date(value));
}

export function createId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function escapeHtml(value) {
  const div = document.createElement('div');
  div.textContent = String(value ?? '');
  return div.innerHTML;
}

export function debounce(callback, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
}

export function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
