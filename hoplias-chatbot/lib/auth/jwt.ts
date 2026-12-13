import { createHmac, timingSafeEqual } from 'crypto';

export function decodeHs256(token: string, secret: string) {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, payload, signature] = parts;
  const expected = createHmac('sha256', secret).update(`${header}.${payload}`).digest('base64url');
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null;
  const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  if (data.exp && data.exp * 1000 < Date.now()) return null;
  return data;
}

function bytesFromBase64Url(input: string) {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (input.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export async function bearerIsValid(token: string) {
  const secret = process.env.JWT_SIGNATURE_TOKEN;
  if (!secret || !token) return false;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return false;
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify'],
    );
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      bytesFromBase64Url(parts[2]),
      new TextEncoder().encode(`${parts[0]}.${parts[1]}`),
    );
    if (!valid) return false;
    const payload = JSON.parse(new TextDecoder().decode(bytesFromBase64Url(parts[1])));
    if (payload.exp && payload.exp * 1000 < Date.now()) return false;
    return Boolean(payload.sub);
  } catch {
    return false;
  }
}
