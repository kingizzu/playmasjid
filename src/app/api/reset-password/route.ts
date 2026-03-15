import { NextResponse } from 'next/server';
import crypto from 'crypto';

function base64urlToBuffer(input: string) {
  input = input.replace(/-/g, '+').replace(/_/g, '/');
  const pad = input.length % 4;
  if (pad) input += '='.repeat(4 - pad);
  return Buffer.from(input, 'base64');
}

function sign(payloadB64: string, secret: string) {
  const sig = crypto.createHmac('sha256', secret).update(payloadB64).digest();
  return sig;
}

function verifyToken(token: string, secret: string) {
  const [payloadB64, sigB64] = token.split('.');
  if (!payloadB64 || !sigB64) return null;
  const expected = sign(payloadB64, secret);
  const provided = base64urlToBuffer(sigB64);
  if (expected.length !== provided.length) return null;
  if (!crypto.timingSafeEqual(expected, provided)) return null;

  try {
    const payloadJson = base64urlToBuffer(payloadB64).toString('utf8');
    const payload = JSON.parse(payloadJson) as { email?: string; exp?: number };
    if (!payload.email || !payload.exp) return null;
    if (Date.now() > payload.exp) return null;
    return payload.email;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const secret = process.env.RESET_TOKEN_SECRET || 'dev-reset-secret';

  let body: { token?: string } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Permintaan tidak sah.' }, { status: 400 });
  }

  const token = body.token?.trim();
  if (!token) {
    return NextResponse.json({ error: 'Token tidak sah.' }, { status: 400 });
  }

  const email = verifyToken(token, secret);
  if (!email) {
    return NextResponse.json({ error: 'Token tamat tempoh atau tidak sah.' }, { status: 400 });
  }

  return NextResponse.json({ ok: true, email });
}
