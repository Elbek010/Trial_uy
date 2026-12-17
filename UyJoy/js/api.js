export async function request(url, options = {}) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn('API mavjud emas, demo maʼlumotlar ishlatilmoqda:', error.message);
    throw error;
  }
}
