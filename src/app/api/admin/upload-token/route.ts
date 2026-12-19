import { randomUUID } from "node:crypto";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { hasAdminSession, isSameOrigin } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fileContentTypes = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "image/jpeg",
  "image/png",
  "image/webp",
];
const imageContentTypes = ["image/jpeg", "image/png", "image/webp"];
const maximumSizeInBytes = 10 * 1024 * 1024;
const allowedBlobPath = /^uploads\/[0-9a-f-]{36}\.(pdf|ppt|pptx|doc|docx|jpg|png|webp)$/i;

export async function POST(request: Request) {
  let body: HandleUploadBody;
  try {
    body = (await request.json()) as HandleUploadBody;
  } catch {
    return NextResponse.json({ error: "Geçerli bir yükleme isteği gönderin." }, { status: 400 });
  }

  if (body.type === "blob.generate-client-token") {
    if (!isSameOrigin(request)) {
      return NextResponse.json({ error: "Bu istek kaynağına izin verilmiyor." }, { status: 403 });
    }
    if (!(await hasAdminSession())) {
      return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
    }
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return NextResponse.json(
        { error: "Vercel Blob için BLOB_READ_WRITE_TOKEN ortam değişkeni tanımlanmalıdır." },
        { status: 503 },
      );
    }
  }

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        if (!(await hasAdminSession()) || !isSameOrigin(request)) {
          throw new Error("Yetkisiz dosya yükleme isteği.");
        }
        if (
          !allowedBlobPath.test(pathname) ||
          !["file", "image"].includes(clientPayload ?? "")
        ) {
          throw new Error("Dosya türü veya yükleme yolu geçersiz.");
        }

        return {
          allowedContentTypes: clientPayload === "image" ? imageContentTypes : fileContentTypes,
          maximumSizeInBytes,
          addRandomSuffix: false,
          tokenPayload: JSON.stringify({ uploadId: randomUUID() }),
        };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Dosya yükleme yetkilendirilemedi.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
