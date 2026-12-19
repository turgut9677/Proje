import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const cookieName = "egitim-admin";
const sessionLifetime = 60 * 60 * 8;

function getSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must contain at least 32 characters.");
  }
  return secret;
}

function sign(value: string) {
  return createHmac("sha256", getSecret()).update(value).digest("base64url");
}

export function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export function createAdminSession() {
  const expiresAt = Math.floor(Date.now() / 1000) + sessionLifetime;
  const payload = Buffer.from(`admin:${expiresAt}`).toString("base64url");
  return { token: `${payload}.${sign(payload)}`, maxAge: sessionLifetime };
}

export async function hasAdminSession() {
  const token = (await cookies()).get(cookieName)?.value;
  const secret = process.env.SESSION_SECRET;
  if (!token || !secret || secret.length < 32) return false;

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return false;
  if (!safeEqual(signature, sign(payload))) return false;

  const decoded = Buffer.from(payload, "base64url").toString();
  const match = /^admin:(\d+)$/.exec(decoded);
  return Boolean(match && Number(match[1]) > Math.floor(Date.now() / 1000));
}

export const adminCookieName = cookieName;
