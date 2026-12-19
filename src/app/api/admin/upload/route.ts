import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { hasAdminSession, isSameOrigin } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowedTypes: Record<string, string> = {
  "application/pdf": ".pdf",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": ".pptx",
  "application/vnd.ms-powerpoint": ".ppt",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
  "application/msword": ".doc",
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};
const maxBytes = 10 * 1024 * 1024;

export async function POST(request: Request) {
  if (process.env.VERCEL) {
    return NextResponse.json(
      { error: "Vercel'de dosyaları doğrudan Blob'a yükleyin." },
      { status: 410 },
    );
  }
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Bu istek kaynağına izin verilmiyor." }, { status: 403 });
  }
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > maxBytes + 1024 * 1024) {
    return NextResponse.json({ error: "Dosya 10 MB'dan küçük olmalıdır." }, { status: 413 });
  }
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Dosya yükleme isteği okunamadı." }, { status: 400 });
  }
  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Yüklenecek dosyayı seçin." }, { status: 400 });
  }
  const extension = allowedTypes[file.type];
  if (!extension) {
    return NextResponse.json({ error: "Bu dosya türüne izin verilmiyor." }, { status: 415 });
  }
  if (file.size === 0 || file.size > maxBytes) {
    return NextResponse.json({ error: "Dosya 10 MB'dan küçük olmalıdır." }, { status: 413 });
  }
  const filename = `${randomUUID()}${extension}`;
  const directory = path.join(process.cwd(), "data", "uploads");
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()), {
    flag: "wx",
  });
  return NextResponse.json({
    url: `/api/uploads/${filename}`,
    name: file.name,
    size: file.size,
    type: file.type,
  });
}
