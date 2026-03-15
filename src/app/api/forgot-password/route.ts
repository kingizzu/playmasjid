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

function generateToken(email: string, secret: string, expiresInMs = 15 * 60 * 1000) {
  const payload = JSON.stringify({ email, exp: Date.now() + expiresInMs });
  const payloadB64 = base64url(payload);
  const sig = sign(payloadB64, secret);
  return `${payloadB64}.${sig}`;
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const secret = process.env.RESET_TOKEN_SECRET || 'dev-reset-secret';

  let body: { email?: string } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Permintaan tidak sah.' }, { status: 400 });
  }

  const email = body.email?.trim();
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: 'Emel tidak sah.' }, { status: 400 });
  }

  const token = generateToken(email, secret);
  const origin = request.headers.get('origin') || (request.headers.get('host') ? `http://${request.headers.get('host')}` : 'http://localhost:3000');
  const resetUrl = `${origin}/reset-password?token=${encodeURIComponent(token)}`;

  if (!apiKey || !from) {
    return NextResponse.json({
      ok: true,
      resetUrl,
      note: 'Konfigurasi emel belum lengkap. Gunakan pautan reset ini secara manual.',
    });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: 'Reset Kata Laluan PlayMasjid',
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Reset Kata Laluan</h2>
          <p>Kami menerima permintaan untuk reset kata laluan akaun PlayMasjid anda.</p>
          <p><a href="${resetUrl}">Klik di sini untuk reset kata laluan</a></p>
          <p>Pautan ini sah selama 15 minit.</p>
          <p>Jika anda tidak meminta reset, sila abaikan emel ini.</p>
        </div>
      `,
    }),
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => '');
    return NextResponse.json(
      { error: 'Gagal menghantar emel reset.', detail: errorText },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
