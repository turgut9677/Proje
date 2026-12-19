import { NextResponse } from "next/server";
import { z } from "zod";
import { adminCookieName, createAdminSession, isSameOrigin, safeEqual } from "@/lib/auth";

const schema = z.object({ password: z.string().min(1).max(256) });
const failedAttempts = new Map<string, { count: number; resetAt: number }>();
const maxAttempts = 10;
const attemptWindowMs = 15 * 60 * 1000;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Bu istek kaynağına izin verilmiyor." }, { status: 403 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçerli bir istek gönderin." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Parola gerekli." }, { status: 400 });
  }
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.SESSION_SECRET;
  if (!password || password.length < 12 || !secret || secret.length < 32) {
    return NextResponse.json(
      { error: "Yönetici girişi yapılandırılmamış. .env.local dosyasını kontrol edin." },
      { status: 503 },
    );
  }
  const now = Date.now();
  for (const [key, attempt] of failedAttempts) {
    if (attempt.resetAt <= now) failedAttempts.delete(key);
  }
  const clientIp =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const attempt = failedAttempts.get(clientIp);
  if (attempt && attempt.count >= maxAttempts && attempt.resetAt > now) {
    return NextResponse.json(
      { error: "Çok fazla hatalı giriş denemesi. Bir süre sonra yeniden deneyin." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((attempt.resetAt - now) / 1000)) } },
    );
  }
  if (!safeEqual(parsed.data.password, password)) {
    const current = failedAttempts.get(clientIp);
    if (failedAttempts.size >= 1000 && !current) {
      const oldestKey = failedAttempts.keys().next().value;
      if (oldestKey) failedAttempts.delete(oldestKey);
    }
    failedAttempts.set(clientIp, {
      count: (current?.count ?? 0) + 1,
      resetAt: current?.resetAt ?? now + attemptWindowMs,
    });
    return NextResponse.json({ error: "Parola hatalı." }, { status: 401 });
  }

  failedAttempts.delete(clientIp);
  const session = createAdminSession();
  const response = NextResponse.json({ success: true });
  response.cookies.set(adminCookieName, session.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: session.maxAge,
  });
  return response;
}
