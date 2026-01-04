/**
 * 简易管理员认证系统
 * 注意：这是一个简化版本，生产环境应使用更安全的认证方案
 */

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24小时

/**
 * 验证管理员密码
 */
export function verifyAdminPassword(password: string): boolean {
  return password === ADMIN_PASSWORD;
}

/**
 * 生成会话 token
 */
export function generateSessionToken(): string {
  const randomBytes = new Uint8Array(32);
  if (typeof window !== 'undefined') {
    crypto.getRandomValues(randomBytes);
  } else {
    const nodeCrypto = require('crypto');
    nodeCrypto.randomFillSync(randomBytes);
  }
  return Array.from(randomBytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * 创建管理员会话
 */
export function createAdminSession() {
  const token = generateSessionToken();
  const expiresAt = Date.now() + SESSION_DURATION;

  return {
    token,
    expiresAt,
  };
}

/**
 * 验证会话是否有效
 */
export function isValidAdminSession(token: string | undefined, expiresAt: number | undefined): boolean {
  if (!token || !expiresAt) return false;
  return Date.now() < expiresAt;
}

/**
 * 获取存储的管理员会话
 */
export function getStoredAdminSession() {
  if (typeof window === 'undefined') return null;

  try {
    const data = localStorage.getItem('admin-session');
    if (!data) return null;
    return JSON.parse(data);
  } catch (error) {
    return null;
  }
}

/**
 * 保存管理员会话
 */
export function saveAdminSession(token: string, expiresAt: number) {
  if (typeof window === 'undefined') return;

  localStorage.setItem(
    'admin-session',
    JSON.stringify({ token, expiresAt })
  );
}

/**
 * 清除管理员会话
 */
export function clearAdminSession() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('admin-session');
}
