import { createHash } from 'crypto';
import { jwtVerify } from 'jose';
import { headers } from 'next/headers';
import { ensureApiUser } from '@/lib/db/queries';

export function localIdFromApiUser(apiUserId: string) {
  const hash = createHash('sha256').update(`hoplias:${apiUserId}`).digest('hex');
  return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-a${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
}

export async function sessionFromBearer(token: string) {
  const secret = process.env.JWT_SIGNATURE_TOKEN;
  if (!secret || !token) return null;
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret));
    const apiUserId = String(payload.sub || '');
    if (!apiUserId) return null;
    const id = localIdFromApiUser(apiUserId);
    await ensureApiUser({ id, apiUserId });
    return {
      user: {
        id,
        email: `${apiUserId}@users.hoplias`.slice(0, 64),
        name: apiUserId.slice(0, 64),
        type: 'regular' as const,
      },
    };
  } catch {
    return null;
  }
}

export async function hopliasAuth() {
  const headerList = await headers();
  const header = headerList.get('authorization') || '';
  if (!header.startsWith('Bearer ')) return null;
  return sessionFromBearer(header.slice('Bearer '.length));
}
