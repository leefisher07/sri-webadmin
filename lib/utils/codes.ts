import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import type { AccessCode } from '@/lib/types/codes';

// 易于识别的字符集，排除容易混淆的字符（I、L、O、0、1等）
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

/**
 * 生成随机验证码
 * 使用易于识别的字符集
 */
export function generatePlainCode(length = 12): string {
  const bytes = crypto.randomBytes(length);
  const chars: string[] = [];
  for (let i = 0; i < length; i++) {
    const index = bytes[i] % ALPHABET.length;
    chars.push(ALPHABET[index]);
  }
  return chars.join('');
}

/**
 * 使用 bcrypt 哈希验证码
 */
export async function hashCode(plain: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plain, salt);
}

/**
 * 验证验证码（bcrypt 比较）
 */
export async function verifyCodeHash(plain: string, hash: string): Promise<boolean> {
  try {
    return await bcrypt.compare(plain, hash);
  } catch (error) {
    console.error('验证码哈希比较失败:', error);
    return false;
  }
}

/**
 * 根据验证码的过期时间和使用次数判断状态
 */
export function deriveCodeStatus(
  code: Pick<AccessCode, 'expires_at' | 'used_count' | 'max_uses'>
): 'active' | 'inactive' {
  const now = Date.now();
  const expiresAt = new Date(code.expires_at).getTime();

  if (Number.isNaN(expiresAt) || expiresAt <= now) {
    return 'inactive';
  }

  if (code.used_count >= code.max_uses) {
    return 'inactive';
  }

  return 'active';
}

/**
 * 格式化显示代码（遮罩哈希）
 */
export function maskHash(hash: string): string {
  return `${hash.slice(0, 3)}****${hash.slice(-3)}`;
}

/**
 * 格式化显示代码
 */
export function formatDisplayCode(code: AccessCode): string {
  return code.plain_code?.trim() || maskHash(code.code_hash);
}

/**
 * 验证码常量
 */
export const CODE_CONSTANTS = {
  // 最大批量生成数量
  BULK_GENERATION_LIMIT: 100,
  // 无限使用次数的标记
  UNLIMITED_MAX_USES: 999999,
  // 默认验证码长度
  DEFAULT_CODE_LENGTH: 12,
  // 最小验证码长度
  MIN_CODE_LENGTH: 6,
  // 验证有效期（24小时）
  VERIFICATION_DURATION: 24 * 60 * 60 * 1000,
};
