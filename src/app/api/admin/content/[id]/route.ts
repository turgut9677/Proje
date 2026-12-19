import { NextResponse } from "next/server";
import { hasAdminSession, isSameOrigin } from "@/lib/auth";
import { updateContent, deleteContent } from "@/lib/db";
import { contentSchema } from "@/lib/content-schema";
import type { LearningContent } from "@/lib/content";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: RouteContext) {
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
  const { id } = await params;
  try {
    const updatedItem: LearningContent = { ...parsed.data, id };
    const updated = updateContent(id, updatedItem);
    return updated
      ? NextResponse.json({ success: true })
      : NextResponse.json({ error: "İçerik bulunamadı." }, { status: 404 });
  } catch (error) {
    if (error instanceof Error && error.message.includes("UNIQUE constraint failed")) {
      return NextResponse.json({ error: "Bu içerik adresi zaten kullanılıyor." }, { status: 409 });
    }
    throw error;
  }
}

export async function DELETE(request: Request, { params }: RouteContext) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Bu istek kaynağına izin verilmiyor." }, { status: 403 });
  }
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  const { id } = await params;
  return deleteContent(id)
    ? NextResponse.json({ success: true })
    : NextResponse.json({ error: "İçerik bulunamadı." }, { status: 404 });
}

export const dynamic = "force-dynamic";
