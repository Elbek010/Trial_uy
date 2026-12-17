import { CONFIG } from './config.js';
import { read, write } from './storage.js';
import { createId } from './utils.js';

export function getSession() {
  return read(CONFIG.storageKeys.session, null);
}

export function registerUser(form) {
  const data = Object.fromEntries(new FormData(form));
  if (data.password !== data.confirmPassword) throw new Error('Parollar bir xil emas');
  if (data.password.length < 6) throw new Error('Parol kamida 6 belgidan iborat bo‘lsin');
  const users = read(CONFIG.storageKeys.users, []);
  if (users.some((user) => user.email.toLowerCase() === data.email.toLowerCase())) throw new Error('Bu email allaqachon ro‘yxatdan o‘tgan');
  const user = { id:createId('user'), firstName:data.firstName, lastName:data.lastName, username:data.username, email:data.email, phone:data.phone, role:data.role, passwordHash:hashPassword(data.password) };
  users.push(user);
  write(CONFIG.storageKeys.users, users);
  write(CONFIG.storageKeys.session, { id:user.id, firstName:user.firstName, role:user.role, email:user.email });
  return user;
}

export function loginUser(form) {
  const data = Object.fromEntries(new FormData(form));
  const users = read(CONFIG.storageKeys.users, []);
  const user = users.find((item) => (item.email.toLowerCase() === data.identity.toLowerCase() || item.username.toLowerCase() === data.identity.toLowerCase()) && item.passwordHash === hashPassword(data.password));
  if (!user) throw new Error('Email/username yoki parol noto‘g‘ri');
  write(CONFIG.storageKeys.session, { id:user.id, firstName:user.firstName, role:user.role, email:user.email });
  return user;
}

export function requireSession() {
  return getSession();
}

function hashPassword(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) hash = ((hash << 5) - hash + value.charCodeAt(i)) | 0;
  return `demo-${Math.abs(hash).toString(36)}`;
}
