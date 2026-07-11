import jwt from 'crypto-js';
import { prisma } from '../prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret-change-in-production';

interface ShareTokenPayload {
  planId: string;
  userId: string;
  exp: number;
}

export function generateShareToken(planId: string, userId: string): string {
  const payload: ShareTokenPayload = {
    planId,
    userId,
    exp: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days
  };

  const token = jwt.AES.encrypt(JSON.stringify(payload), JWT_SECRET).toString();
  return token;
}

export function verifyShareToken(token: string): ShareTokenPayload | null {
  try {
    const decrypted = jwt.AES.decrypt(token, JWT_SECRET);
    const payload = JSON.parse(decrypted.toString(jwt.enc.Utf8)) as ShareTokenPayload;
    
    if (payload.exp < Date.now()) {
      return null; // Token expired
    }
    
    return payload;
  } catch {
    return null; // Invalid token
  }
}

export async function createShareLink(planId: string, userId: string): Promise<string> {
  const plan = await prisma.plan.findUnique({
    where: { id: planId },
    select: { userId: true },
  });

  if (!plan || plan.userId !== userId) {
    throw new Error('Unauthorized');
  }

  const token = generateShareToken(planId, userId);
  const tokenHash = hashToken(token);

  await prisma.planShare.create({
    data: {
      planId,
      tokenHash,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  return token;
}

export async function validateShareLink(token: string): Promise<{ planId: string; valid: boolean }> {
  const payload = verifyShareToken(token);
  
  if (!payload) {
    return { planId: '', valid: false };
  }

  const tokenHash = hashToken(token);
  
  const share = await prisma.planShare.findUnique({
    where: { tokenHash },
  });

  if (!share || share.revoked || share.expiresAt < new Date()) {
    return { planId: '', valid: false };
  }

  return { planId: payload.planId, valid: true };
}

export async function revokeShareLink(token: string): Promise<void> {
  const tokenHash = hashToken(token);
  
  await prisma.planShare.update({
    where: { tokenHash },
    data: { revoked: true },
  });
}

function hashToken(token: string): string {
  // Simple hash for storage - in production, use SHA-256
  let hash = 0;
  for (let i = 0; i < token.length; i++) {
    const char = token.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash).toString(16).padStart(8, '0');
}
