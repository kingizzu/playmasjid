import { NextResponse } from 'next/server';
import crypto from 'crypto';

function base64urlToBuffer(input: string) {
  input = input.replace(/-/g, '+').replace(/_/g, '/');
  const pad = input.length % 4;
  if (pad) input += '='.repeat(4 - pad);
  return Buffer.from(input, 'base64');
}

function sign(payloadB64: string, secret: string) {
  return crypto.createHmac('sha256', secret).update(payloadB64).digest();
}

function hashOtp(phone: string, otp: string, secret: string) {
  return crypto.createHmac('sha256', secret).update(`${phone}:${otp}`).digest('hex');
}

type OtpPayload = { phone: string; otpHash: string; exp: number };

function verifyToken(token: string, secret: string): OtpPayload | null {
  const [payloadB64, sigB64] = token.split('.');
  if (!payloadB64 || !sigB64) return null;
  const expected = sign(payloadB64, secret);
  const provided = base64urlToBuffer(sigB64);
  if (expected.length !== provided.length) return null;
  if (!crypto.timingSafeEqual(expected, provided)) return null;

  try {
    const payloadJson = base64urlToBuffer(payloadB64).toString('utf8');
    const payload = JSON.parse(payloadJson) as Partial<OtpPayload>;
    if (!payload.phone || !payload.otpHash || !payload.exp) return null;
    if (Date.now() > payload.exp) return null;
    return payload as OtpPayload;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const secret = process.env.OTP_TOKEN_SECRET;
  if (!secret) {
    return NextResponse.json({ error: 'Konfigurasi OTP belum lengkap.' }, { status: 500 });
  }

  let body: { token?: string; otp?: string } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Permintaan tidak sah.' }, { status: 400 });
  }

  const token = body.token?.trim();
  const otp = body.otp?.trim();
  if (!token || !otp) {
    return NextResponse.json({ error: 'Token atau OTP tidak sah.' }, { status: 400 });
  }

  const payload = verifyToken(token, secret);
  if (!payload) {
    return NextResponse.json({ error: 'Token tamat tempoh atau tidak sah.' }, { status: 400 });
  }

  const checkHash = hashOtp(payload.phone, otp, secret);
  if (checkHash !== payload.otpHash) {
    return NextResponse.json({ error: 'OTP tidak sah.' }, { status: 400 });
  }

  return NextResponse.json({ ok: true, phone: payload.phone });
}
