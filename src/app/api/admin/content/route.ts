import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { hasAdminSession, isSameOrigin } from "@/lib/auth";
import type { LearningContent } from "@/lib/content";
import { createContent, listContent } from "@/lib/db";
import { contentSchema } from "@/lib/content-schema";

export const runtime = "nodejs";

export async function GET() {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  return NextResponse.json({ items: listContent() });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Bu istek kaynağına izin verilmiyor." }, { status: 403 });
  }
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçerli bir istek gönderin." }, { status: 400 });
  }
  const parsed = contentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "İçerik bilgilerini kontrol edin." },
      { status: 400 },
    );
  }

  try {
    const item: LearningContent = { ...parsed.data, id: randomUUID() };
    createContent(item);
    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message.includes("UNIQUE constraint failed")) {
      return NextResponse.json({ error: "Bu içerik adresi zaten kullanılıyor." }, { status: 409 });
    }
    throw error;
  }
}
