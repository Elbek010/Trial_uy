import { CONFIG } from './config.js';

export function read(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.error('Storage read error:', error);
    return fallback;
  }
}

export function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error('Storage write error:', error);
    return false;
  }
}

export function remove(key) {
  localStorage.removeItem(key);
}

export function getProperties() {
  return read(CONFIG.storageKeys.properties, null);
}

export function setProperties(properties) {
  return write(CONFIG.storageKeys.properties, properties);
}
