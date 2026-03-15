import { NextResponse } from 'next/server';
import crypto from 'crypto';

function base64url(input: Buffer | string) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function sign(payloadB64: string, secret: string) {
  const sig = crypto.createHmac('sha256', secret).update(payloadB64).digest();
  return base64url(sig);
}

function generateToken(phone: string, otpHash: string, secret: string, expiresInMs = 10 * 60 * 1000) {
  const payload = JSON.stringify({ phone, otpHash, exp: Date.now() + expiresInMs });
  const payloadB64 = base64url(payload);
  const sig = sign(payloadB64, secret);
  return `${payloadB64}.${sig}`;
}

function hashOtp(phone: string, otp: string, secret: string) {
  return crypto.createHmac('sha256', secret).update(`${phone}:${otp}`).digest('hex');
}

export async function POST(request: Request) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_FROM_NUMBER;
  const secret = process.env.OTP_TOKEN_SECRET;

  if (!sid || !token || !from || !secret) {
    return NextResponse.json(
      { error: 'Konfigurasi SMS belum lengkap di server.' },
      { status: 500 }
    );
  }

  let body: { phone?: string } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Permintaan tidak sah.' }, { status: 400 });
  }

  const phone = body.phone?.trim();
  if (!phone || !/^\+?[1-9]\d{7,14}$/.test(phone)) {
    return NextResponse.json({ error: 'Nombor telefon tidak sah. Gunakan format antarabangsa (E.164).' }, { status: 400 });
  }

  const otp = String(crypto.randomInt(100000, 999999));
  const otpHash = hashOtp(phone, otp, secret);
  const otpToken = generateToken(phone, otpHash, secret);

  const auth = Buffer.from(`${sid}:${token}`).toString('base64');
  const params = new URLSearchParams({
    From: from,
    To: phone,
    Body: `Kod OTP PlayMasjid anda ialah ${otp}. Sah selama 10 minit.`,
  });

  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params.toString(),
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => '');
    return NextResponse.json(
      { error: 'Gagal menghantar OTP.', detail: errorText },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, otpToken });
}
